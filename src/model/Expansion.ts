import type { Nameable } from "./interfaces";

export default class Expansion implements Nameable {
  name: string;
  abbreviation: string;

  static empty(): Expansion {
    return new Expansion({ name: "", abbreviation: "" });
  }

  constructor(data: any) {
    this.name = data.name;
    this.abbreviation = data.abbreviation;
  }
}
