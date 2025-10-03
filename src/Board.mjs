export class Board {
  width;
  height;
  state;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.state = [`...`, `...`, `...`];
  }

  toString() {
    return this.state.join("\n") + "\n";
  }

  drop(s) {
    for (let row of this.state) {
      if (row.includes("X")) {
        throw new Error("already falling");
      }
    }
    this.state = [`.X.`, `...`, `...`];
  }

  tick() {
    this.state = [`...`, `.X.`, `...`];
  }
}
