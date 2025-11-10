import type { Tool } from "./tool";

export class SelectionTool implements Tool {
  mouseDown(): void {
    console.log("Selection mouseDown");
  }
  mouseUp(): void {
    console.log("Selection mouseUp");
  }
}
