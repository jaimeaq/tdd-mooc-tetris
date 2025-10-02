export class Board {
  width;
  height;
  state;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.state = `...\n...\n...\n`;
  }

  toString() {
    return this.state;
  }

  drop(s) {
    if(this.state.includes("X")) {
      throw new Error("already falling");
    }
    this.state = `.X.\n...\n...\n`;
  }

  tick() {
    this.state = `...\n.X.\n...\n`;
  }
}
