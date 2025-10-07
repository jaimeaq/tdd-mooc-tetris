export class RotatingShape {
  static fromString(shape) {
    let result = RotatingShape.normalize(shape);
    return result;
  }

  static normalize(s) {
    return s.replaceAll(" ", "").trim() + "\n";
  }
}
