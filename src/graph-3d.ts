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

function textSprite(text: string, scale: number): THREE.Sprite {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = "600 44px 'Space Mono', monospace";
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 16;
  canvas.height = 60;
  ctx.font = font;
  ctx.fillStyle = "#8a93b8";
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
  const nodes: FgNode[] = opts.nodes.map((n) => ({ ...n, fx: n.x, fy: n.y, fz: n.z }));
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
  const linkColor = (l: FgLink) => {
    const sel = opts.selectedId();
    const touches = sel && (endId(l.source) === sel || endId(l.target) === sel);
    return touches ? "#6a8ab0" : sel ? "#1e2436" : "#3a4a6a";
  };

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
    .nodeRelSize(Math.max(1.6, opts.ringRadius / 400))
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
    .linkOpacity(0.55)
    .onNodeClick((n) => {
      const id = (n as FgNode).id;
      opts.onSelect(opts.selectedId() === id ? null : id);
    })
    .onBackgroundClick(() => opts.onSelect(null))
    .graphData({ nodes, links });

  // The time axis: a faint ring and a year label per tick, centred on it.
  const axis = new THREE.Group();
  for (const tick of opts.ticks) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(opts.ringRadius, opts.ringRadius * 1.004 + 1.5, 96),
      new THREE.MeshBasicMaterial({
        color: 0x2b3352,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    ring.position.z = tick.z;
    axis.add(ring);
    // Labels grow with the network, so they read at the framing distance.
    const label = textSprite(tick.label, Math.max(1, opts.ringRadius / 300));
    label.position.set(opts.ringRadius * 1.08, 0, tick.z);
    axis.add(label);
  }
  fg.scene().add(axis);

  // Look at the network from the side, so the time axis reads left to right.
  const extent = Math.max(opts.ringRadius, ...opts.ticks.map((t) => Math.abs(t.z)), 200);
  fg.camera().up.set(0, 0, 1);
  fg.cameraPosition({ x: extent * 2.2, y: -extent * 0.9, z: extent * 0.35 }, { x: 0, y: 0, z: 0 });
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
        .linkColor(fg.linkColor());
    },
    destroy() {
      window.clearTimeout(frame);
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
