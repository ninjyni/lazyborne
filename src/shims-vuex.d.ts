import { ComponentCustomProperties } from "vue";
import { Store } from "vuex";
import { Mage } from "./enums/enums";

declare module "@vue/runtime-core" {
  interface State {
    nemesis: string;
    players: Player[];
    mages: string[];
    numberOfPlayers: number;
    expedition: Expedition;
  }

  //TODO move somewehere more appropriate?
  interface Expedition {
    battle: number;
    mages: Mage[];
    supplyCards: string[];
    banishedSupplyCards: string[];
  }

  interface ComponentCustomProperties {
    $store: Store<State>;
  }
}
