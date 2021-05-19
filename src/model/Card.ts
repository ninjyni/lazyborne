import { Nameable } from "./interfaces";

export default class Card implements Nameable {
  name: string;
  expansion: string;

  // TODO type for data?
  constructor(data: any) {
    this.name = data.name;
    this.expansion = data.expansion;
  }
}
