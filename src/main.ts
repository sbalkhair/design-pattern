import { BrushTool } from "./status/brush-tool";
import { Canvas } from "./status/canvas";
import { EraserTool } from "./status/eraser-tool";
import { SelectionTool } from "./status/selection-tool";

const canvas = new Canvas();
canvas.setCurrentTool(new SelectionTool());
canvas.mouseDown();
canvas.mouseUp();

canvas.setCurrentTool(new BrushTool());
canvas.mouseDown();
canvas.mouseUp();

canvas.setCurrentTool(new EraserTool());
canvas.mouseDown();
canvas.mouseUp();
