import { ComponentCustomProperties } from "vue";
import { Store } from "vuex";
import { Expansion } from "@/model/Expansion";
import { Mage } from "@/model/Mage";
import { Nemesis } from "@/model/Nemesis";
import { Player } from "@/model/Player";

declare module "@vue/runtime-core" {
  interface State {
    expansions: Expansion[];
    nemesis?: Nemesis;
    players: Player[];
    mages: Mage[];
    numberOfPlayers: number;
    expedition?: {
      battle: number,
      mages: [],
      supplyCards: [],
      banishedSupplyCards: []
    };
  }

  interface ComponentCustomProperties {
    $store: Store<State>;
  }
}
