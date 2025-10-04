export class Board {
  width;
  height;
  state;
  state2;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.state = [`...`, `...`, `...`];
    this.state2 = [];
  }

  toString() {
    return this.state2ConvertedToState().join("\n") + "\n";
  }

  drop(s) {
    let shape = new Shape(1, 2, s);
    this.state2.push(shape);

    for (let row of this.state) {
      if (row.includes("X")) {
        throw new Error("already falling");
      }
    }
    this.state = [`.X.`, `...`, `...`];
  }

  tick() {
    this.state[2] = this.state[1];
    this.state[1] = this.state[0];
    this.state[0] = `...`;
  }

  hasFalling() {
    return true;
  }

  state2ConvertedToState() {
    let result = [];
    if (this.state2.length === 0) {
      result.push("...");
      result.push("...");
      result.push("...");
    }
    return result;
  }
}

class Shape {
  constructor(xPos, yPos, value) {
    this.xPos = xPos;
    this.yPos = yPos;
    this.value = value;
    this.isFalling = true;
  }
}
