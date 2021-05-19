import { ComponentCustomProperties } from "vue";
import { Store } from "vuex";
import { Mage } from "@/model/Mage";
import { Nemesis } from "@/model/Nemesis";
import { Player } from "@/model/Player";

declare module "@vue/runtime-core" {
  interface State {
    expansions: string[];
    nemesis: Nemesis;
    players: Player[];
    mages: Mage[];
    numberOfPlayers: number;
    expedition: Expedition;
  }

  interface ComponentCustomProperties {
    $store: Store<State>;
  }
}
