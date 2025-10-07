export class RotatingShape {
  value;

  constructor(value) {
    this.value = value;
  }

  toString() {
    return this.value;
  }

  static fromString(shape) {



    let value = RotatingShape.normalize(shape);
    return new RotatingShape(value);
  }

  static normalize(s) {
    return s.replaceAll(" ", "").trim() + "\n";
  }

  rotateRight() {

  }
}
