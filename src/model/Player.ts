import type { Nameable } from "./interfaces";
import Card from "@/model/Card";

export default class Player extends Card implements Nameable {

  static empty(): Player {
    return new Player({ name: "" });
  }

  isNemesis(): boolean {
    return false;
  }

  isMage(): boolean {
    return false;
  }
}
