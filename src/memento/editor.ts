import { EditorState } from "./editor-state";

export class Editor {
  private _content: string;

  constructor() {
    this._content = "";
  }

  public createState(): EditorState {
    return new EditorState(this._content);
  }

  public restore(state: EditorState): void {
    this._content = state.getContent();
  }

  public get content(): string {
    return this._content;
  }

  public set content(value: string) {
    this._content = value;
  }
}
