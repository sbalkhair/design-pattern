import type { Tool } from "./tool";

export class BrushTool implements Tool {
  mouseDown(): void {
    console.log("Brush mouseDown");
  }
  mouseUp(): void {
    console.log("Brush mouseUp");
  }
}
