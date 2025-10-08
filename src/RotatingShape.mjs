import { normalize } from "../test/testing.mjs";

export class RotatingShape {
  value;

  constructor(value) {
    this.value = value;
  }

  toString() {
    let result = "";
    for (let row of this.value) {
      result += row.join("") + "\n";
    }
    return normalize(result);
  }

  static fromString(shape) {
    let normalized = RotatingShape.normalize(shape);
    let rows = normalized.split("\n");

    let result = [];
    for (let row of rows) {
      result.push(row.split(""));
    }
    return new RotatingShape(result);
  }

  static normalize(s) {
    return s.replaceAll(" ", "").trim() + "\n";
  }

  rotateRight() {
    const copy = this.copyAndPopLastElementIfEmpty();

    copy.reverse();
    const result = [];
    for (let x = 0; x < copy.length; x++) {
      let rotatedRow = "";
      for (let y = 0; y < copy[x].length; y++) {
        rotatedRow += copy[y][x];
      }
      result.push(rotatedRow.split(""));
    }
    return new RotatingShape(result);
  }

  rotateLeft() {
    const copy = this.copyAndPopLastElementIfEmpty();

    const result = [];
    for (let x = copy.length - 1; x >= 0; x--) {
      let rotatedRow = "";
      for (let y = 0; y < copy[x].length; y++) {
        rotatedRow += copy[y][x];
      }
      result.push(rotatedRow.split(""));
    }
    console.log(result);

    return new RotatingShape(result);
  }

  copyAndPopLastElementIfEmpty() {
    const copy = this.value.map((row) => [...row]);

    if (copy[this.value.length - 1].length === 0) {
      copy.pop();
    }
    return copy;
  }
}
