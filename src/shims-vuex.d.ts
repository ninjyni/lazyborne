import { ComponentCustomProperties } from "vue";
import { Store } from "vuex";

declare module "@vue/runtime-core" {
  interface State {
    nemesis: string;
    players: Player[];
    mages: string[];
    numberOfPlayers: number;
  }

  interface ComponentCustomProperties {
    $store: Store<State>;
  }
}
