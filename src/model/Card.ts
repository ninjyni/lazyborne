import type { CardData, Nameable } from "./interfaces";
import Expansion from "@/model/Expansion";

export default class Card implements Nameable {
  name: string;
  expansion: Expansion;

  constructor(data: CardData) {
    this.name = data.name;
    this.expansion = data.expansion ? new Expansion(data.expansion) : Expansion.empty();
  }
}
