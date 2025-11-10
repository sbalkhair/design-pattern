"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Canvas = void 0;
class Canvas {
    mouseDown() {
        this.currentTool.mouseDown();
    }
    mouseUp() {
        this.currentTool.mouseUp();
    }
    setCurrentTool(tool) {
        this.currentTool = tool;
    }
    getCurrentTool(p0) {
        return this.currentTool;
    }
}
exports.Canvas = Canvas;
