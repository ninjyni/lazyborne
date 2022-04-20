import Player from "./Player";

export default class Nemesis extends Player {
  expeditionLevel?: number;

  isNemesis(): boolean {
    return true;
  }
}
