export class Board {
  width;
  height;
  state;
  floor;

  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.state = [];
    this.floor = [];
    for (let x = width - 1; x >= 0; x--) {
      this.floor.push(0);
    }
  }

  toString() {
    let result = [];
    if (this.state.length === 0) {
      result.push("...");
      result.push("...");
      result.push("...");
    } else {
      for (let y = this.height - 1; y >= 0; y--) {
        let row = "";
        for (let x = 0; x < this.width; x++) {
          let xy = ".";
          for (let shape of this.state) {
            if (shape.yPos === y && shape.xPos === x) {
              xy = shape.value;
              break;
            }
          }
          row += xy;
        }
        result.push(row);
      }
    }
    return result.join("\n") + "\n";
  }

  drop(s) {
    if (this.hasFalling()) {
      throw new Error("already falling");
    } else {
      let shape = new Shape(1, 2, s);
      this.state.push(shape);
    }
  }

  tick() {
    for (let shape of this.state) {
      if (shape.isFalling) {
        if (this.floor[shape.xPos] === shape.yPos) {
          this.floor[shape.xPos] = shape.yPos + 1;
          shape.stop();
        } else {
          shape.fall();
        }
      }
    }
  }

  hasFalling() {
    for (let shape of this.state) {
      if (shape.isFalling) {
        return true;
      }
    }
    return false;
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

  stop() {
    this.isFalling = false;
  }
}
