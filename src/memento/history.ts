import type { EditorState } from "./editor-state";

export class History {
  private states: EditorState[] = [];

  public push(state: EditorState) {
    this.states.push(state);
  }

  public pop(): EditorState | undefined {
    return this.states.pop();
  }
}
