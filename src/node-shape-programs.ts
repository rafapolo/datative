import { sdfDiamond, sdfSquare } from "sigma/rendering";

// Sigma 4 node shapes are declarative SDF specs, not hand-written WebGL
// programs. To use one, add it to `primitives.nodes.shapes` of the Sigma
// options and pick it per node with the `shape` display attribute
// (`"square"` / `"diamond"`).

// Square: flat sides parallel to the axes.
export const nodeSquareShape = sdfSquare();

// Diamond: corners at the cardinal points (pointy shape).
export const nodeDiamondShape = sdfDiamond();
