import { Nameable } from "./interfaces";

export default class Player implements Nameable {
  name: string;
  expansion: string;

  static empty(): Player {
    return new Player({ name: "" });
  }

  // TODO type for data?
  constructor(data: any) {
    this.name = data.name;
    this.expansion = data.expansion;
  }

  isNemesis(): boolean {
    return false;
  }

  isMage(): boolean {
    return false;
  }
}
