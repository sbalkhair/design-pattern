import type { BrushTool } from "./brush-tool";
import type { Tool } from "./tool";

export class Canvas {
  private currentTool!: Tool;

  mouseDown(): void {
    this.currentTool.mouseDown();
  }

  mouseUp(): void {
    this.currentTool.mouseUp();
  }
  setCurrentTool(tool: Tool) {
    this.currentTool = tool;
  }

  getCurrentTool(p0: BrushTool): Tool {
    return this.currentTool;
  }
}
