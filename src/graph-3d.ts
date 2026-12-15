// 3D view of an entity's network, built as its own bundle (public/graph3d.js)
// and loaded by graph-client.ts only when the visitor picks the 3D layout —
// three.js is several times the size of the 2D client, and most visits never
// leave 2D.
//
// It draws the positions it is given (no force simulation: the 2D radial
// layout gives x/y, the caller sets z from each record's date) and asks the
// caller what is visible, so the 2D client's filters (dataset chips, the
// timeline) apply here unchanged. It knows nothing about graphology or the
// 2D client's state, on purpose: importing graph-client.ts would duplicate
// all of it in this bundle.
import ForceGraph3D from "3d-force-graph";
import * as THREE from "three";

export interface Node3D {
  id: string;
  label: string;
  color: string;
  size: number;
  x: number;
  y: number;
  z: number;
}

export interface Link3D {
  source: string;
  target: string;
}

export interface Tick3D {
  z: number;
  label: string;
  // The "sem data" floor: where undated records and the hubs sit.
  undated?: boolean;
}

export interface Mount3DOptions {
  nodes: Node3D[];
  links: Link3D[];
  // Year markers drawn as rings along the time axis.
  ticks: Tick3D[];
  ringRadius: number;
  isVisible: (id: string) => boolean;
  selectedId: () => string | null;
  onSelect: (id: string | null) => void;
}

export interface Graph3DHandle {
  refresh(): void;
  destroy(): void;
}

type FgNode = Node3D & { fx: number; fy: number; fz: number };
type FgLink = { source: string | FgNode; target: string | FgNode };

const COLOR_SELECTED = "#f0c060";
const COLOR_FADED = "#2a2a3a";

function endId(end: string | FgNode): string {
  return typeof end === "string" ? end : end.id;
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function textSprite(text: string, scale: number, color = "#e2e8ff"): THREE.Sprite {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = "700 46px 'Space Mono', monospace";
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 16;
  canvas.height = 60;
  ctx.font = font;
  // A dark outline keeps the year legible over edges and nodes behind it.
  ctx.lineWidth = 8;
  ctx.strokeStyle = "rgba(8, 8, 15, 0.85)";
  ctx.lineJoin = "round";
  ctx.strokeText(text, 8, 30);
  ctx.fillStyle = color;
  ctx.textBaseline = "middle";
  ctx.fillText(text, 8, 30);
  const texture = new THREE.CanvasTexture(canvas);
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  sprite.scale.set((canvas.width / 3) * scale, (canvas.height / 3) * scale, 1);
  return sprite;
}

export function mount3d(container: HTMLElement, opts: Mount3DOptions): Graph3DHandle {
  // The caller's z (time) becomes y, the vertical axis; its y goes to z.
  const nodes: FgNode[] = opts.nodes.map((n) => ({ ...n, fx: n.x, fy: n.z, fz: n.y }));
  const links: FgLink[] = opts.links.map((l) => ({ ...l }));
  const neighbors = new Map<string, Set<string>>();
  for (const l of opts.links) {
    if (!neighbors.has(l.source)) neighbors.set(l.source, new Set());
    if (!neighbors.has(l.target)) neighbors.set(l.target, new Set());
    neighbors.get(l.source)!.add(l.target);
    neighbors.get(l.target)!.add(l.source);
  }

  const nodeColor = (n: FgNode) => {
    const sel = opts.selectedId();
    if (!sel) return n.color;
    if (n.id === sel) return COLOR_SELECTED;
    return neighbors.get(sel)?.has(n.id) ? n.color : COLOR_FADED;
  };
  // Edges read against the dark background from any distance: a lighter
  // blue-gray than the 2D view's, and real thickness (thin cylinders, scaled
  // to the network's size) instead of 1 px GL lines.
  const linkTouchesSelection = (l: FgLink) => {
    const sel = opts.selectedId();
    return !!sel && (endId(l.source) === sel || endId(l.target) === sel);
  };
  const linkColor = (l: FgLink) => {
    if (linkTouchesSelection(l)) return "#a9c4ff";
    return opts.selectedId() ? "#2a3350" : "#93a6d0";
  };
  const LINK_WIDTH = Math.max(1, opts.ringRadius / 320);
  const linkWidth = (l: FgLink) => (linkTouchesSelection(l) ? LINK_WIDTH * 2.2 : LINK_WIDTH);

  // Clicks are told apart from camera drags here, not by the library: it
  // counts any move with the button down as a drag (one pixel of hand
  // jitter swallowed the click), and it only hits a node when the ray meets
  // the sphere exactly. A press that moves under CLICK_SLOP_PX and lasts
  // under CLICK_MAX_MS is a click, and it picks the nearest visible node
  // within PICK_RADIUS_PX on screen, like the 2D view's CPU picking.
  const CLICK_SLOP_PX = 6;
  const CLICK_MAX_MS = 600;
  const PICK_RADIUS_PX = 14;
  let press: { x: number; y: number; t: number } | null = null;

  const fg = new ForceGraph3D(container, { controlType: "orbit" })
    .backgroundColor("#08080f")
    .showNavInfo(false)
    .width(container.clientWidth)
    .height(container.clientHeight)
    // Positions are fixed (fx/fy/fz); nothing for a simulation to do.
    .cooldownTicks(0)
    .warmupTicks(0)
    .enableNodeDrag(false)
    // Radial layouts of big networks span thousands of units; keep the
    // spheres readable at the distance the camera ends up at.
    .nodeRelSize(Math.max(1.6, opts.ringRadius / 260))
    .nodeVal((n) => Math.pow((n as FgNode).size, 2) / 2)
    .nodeOpacity(0.95)
    .nodeColor((n) => nodeColor(n as FgNode))
    .nodeLabel((n) => {
      const node = n as FgNode;
      return `<span class="g3d-label">${escapeHtml(node.label)}</span>`;
    })
    .nodeVisibility((n) => opts.isVisible((n as FgNode).id))
    .linkVisibility(
      (l) =>
        opts.isVisible(endId((l as FgLink).source)) &&
        opts.isVisible(endId((l as FgLink).target)),
    )
    .linkColor((l) => linkColor(l as FgLink))
    .linkWidth((l) => linkWidth(l as FgLink))
    .linkResolution(4)
    .linkOpacity(0.85)
    // Selection goes through the pointer handlers below.
    .enablePointerInteraction(true)
    .graphData({ nodes, links });

  const nodeAtScreen = (x: number, y: number): FgNode | null => {
    let best: FgNode | null = null;
    let bestD = PICK_RADIUS_PX;
    const cam = fg.camera();
    for (const n of nodes) {
      if (!opts.isVisible(n.id)) continue;
      const p = fg.graph2ScreenCoords(n.fx, n.fy, n.fz);
      // Behind the camera projects to a mirrored point; skip it.
      const v = new THREE.Vector3(n.fx, n.fy, n.fz).project(cam);
      if (v.z > 1) continue;
      const d = Math.hypot(p.x - x, p.y - y);
      if (d < bestD) {
        best = n;
        bestD = d;
      }
    }
    return best;
  };

  // Orbit around what was picked: move the controls' target to the node,
  // keeping the camera's direction and coming a bit closer.
  const controls = fg.controls() as {
    target: THREE.Vector3;
    zoomToCursor?: boolean;
    screenSpacePanning?: boolean;
  };
  controls.zoomToCursor = true;
  controls.screenSpacePanning = true;
  const focusOn = (n: FgNode) => {
    const cam = fg.camera().position;
    const offset = cam.clone().sub(controls.target);
    const dist = Math.max(offset.length() * 0.7, opts.ringRadius * 0.35);
    offset.setLength(dist);
    fg.cameraPosition(
      { x: n.fx + offset.x, y: n.fy + offset.y, z: n.fz + offset.z },
      { x: n.fx, y: n.fy, z: n.fz },
      700,
    );
  };

  const el = fg.renderer().domElement;
  const onDown = (e: PointerEvent) => {
    press = e.button === 0 ? { x: e.offsetX, y: e.offsetY, t: performance.now() } : null;
  };
  const onUp = (e: PointerEvent) => {
    const p = press;
    press = null;
    if (!p || e.button !== 0) return;
    if (Math.hypot(e.offsetX - p.x, e.offsetY - p.y) > CLICK_SLOP_PX) return;
    if (performance.now() - p.t > CLICK_MAX_MS) return;
    const hit = nodeAtScreen(e.offsetX, e.offsetY);
    if (!hit) {
      opts.onSelect(null);
      return;
    }
    const deselect = opts.selectedId() === hit.id;
    opts.onSelect(deselect ? null : hit.id);
    if (!deselect) focusOn(hit);
  };
  // Double click on empty space: back to the whole network.
  const onDbl = (e: MouseEvent) => {
    if (!nodeAtScreen(e.offsetX, e.offsetY)) fg.zoomToFit(600, 40);
  };
  el.addEventListener("pointerdown", onDown);
  el.addEventListener("pointerup", onUp);
  el.addEventListener("dblclick", onDbl);

  // The time axis runs vertically (y): the camera's default up, so the
  // orbit controls turn the network around time like a turntable. Each
  // tick is a horizontal ring (a band wide enough to read from the framing
  // distance, over a faint disc marking that year's plane), labelled on
  // both sides so it still reads after turning the view; a vertical line
  // through the labels makes the axis itself visible.
  const R = opts.ringRadius;
  const axis = new THREE.Group();
  const flat = (mesh: THREE.Mesh, y: number) => {
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    mesh.renderOrder = -1; // behind the network's transparent edges
    axis.add(mesh);
  };
  const labelScale = Math.max(1, R / 230);
  for (const tick of opts.ticks) {
    flat(
      new THREE.Mesh(
        new THREE.RingGeometry(R, R * 1.012 + 2, 128),
        new THREE.MeshBasicMaterial({
          color: tick.undated ? 0xb08d48 : 0x7486c0,
          transparent: true,
          opacity: tick.undated ? 0.7 : 0.8,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      ),
      tick.z,
    );
    flat(
      new THREE.Mesh(
        new THREE.CircleGeometry(R, 96),
        new THREE.MeshBasicMaterial({
          color: tick.undated ? 0x8a7442 : 0x5a6aa0,
          transparent: true,
          opacity: tick.undated ? 0.07 : 0.045,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      ),
      tick.z,
    );
    for (const side of [1, -1]) {
      const label = textSprite(tick.label, labelScale, tick.undated ? "#e0bd73" : undefined);
      label.position.set(side * R * 1.12, tick.z, 0);
      axis.add(label);
    }
  }
  if (opts.ticks.length >= 2) {
    const ys = opts.ticks.map((t) => t.z);
    for (const side of [1, -1]) {
      const line = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(side * R * 1.012, Math.min(...ys), 0),
          new THREE.Vector3(side * R * 1.012, Math.max(...ys), 0),
        ]),
        new THREE.LineBasicMaterial({ color: 0x7486c0, transparent: true, opacity: 0.6 }),
      );
      axis.add(line);
    }
  }
  fg.scene().add(axis);

  // Look at the network from the side and a little above.
  const extent = Math.max(opts.ringRadius, ...opts.ticks.map((t) => Math.abs(t.z)), 200);
  fg.cameraPosition({ x: extent * 0.9, y: extent * 0.45, z: extent * 2.2 }, { x: 0, y: 0, z: 0 });
  // Then frame whatever is there (bounding box of the nodes), from that side.
  const frame = window.setTimeout(() => fg.zoomToFit(600, 40), 80);

  const resize = new ResizeObserver(() => {
    fg.width(container.clientWidth).height(container.clientHeight);
  });
  resize.observe(container);

  return {
    refresh() {
      // Re-setting the accessors makes three-forcegraph re-run them.
      fg.nodeVisibility(fg.nodeVisibility())
        .linkVisibility(fg.linkVisibility())
        .nodeColor(fg.nodeColor())
        .linkColor(fg.linkColor())
        .linkWidth(fg.linkWidth());
    },
    destroy() {
      window.clearTimeout(frame);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("dblclick", onDbl);
      resize.disconnect();
      axis.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose();
        const mat = mesh.material as THREE.Material | undefined;
        if (mat && "map" in mat) (mat as THREE.SpriteMaterial).map?.dispose();
        mat?.dispose();
      });
      // _destructor leaves the WebGL context alive; free it as well, since
      // the 2D view remounts its own and iOS caps live contexts per page.
      const gl = fg.renderer();
      fg._destructor();
      gl.dispose();
      gl.forceContextLoss();
      container.replaceChildren();
    },
  };
}

(window as unknown as { __mount3d: typeof mount3d }).__mount3d = mount3d;
