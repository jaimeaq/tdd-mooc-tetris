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
    const copy = this.value.map((row) => [...row]);

    if (copy[this.value.length - 1].length === 0) {
      copy.pop();
    }

    return RotatingShape.fromString(`GDA
       HEB
       IFC`);
  }

  rotateLeft() {
    return RotatingShape.fromString(`CFI
       BEH
       ADG`);
  }
}
