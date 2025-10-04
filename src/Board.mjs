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
  }

  tick() {
    for (let shape of this.state2) {
      if (shape.isFalling) {
        shape.fall();
      }
    }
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
    } else {
      for (let y = this.height - 1; y >= 0; y--) {
        let row = "";
        if (y === 2) {
          row += ".X.";
        } else {
          row += "...";
        }
        result.push(row);
      }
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

  fall() {
    this.yPos = this.yPos - 1;
  }
}
