import type { Tool } from "./tool";

export class EraserTool implements Tool {
  mouseDown(): void {
    console.log("Eraser tool mouseDown not implemented.");
  }
  mouseUp(): void {
    console.log("Eraser tool mouseUp not implemented.");
  }
}
