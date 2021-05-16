import Mage from "../model/Mage";
import Nemesis from "../model/Nemesis";

import { createStore } from "vuex";
import { State } from "vue";

export const SELECT_NEMESIS = "SELECT_NEMESIS";
export const SELECT_MAGES = "SELECT_MAGES";
export const SELECT_NUMBER_OF_PLAYERS = "SELECT_NUMBER_OF_PLAYERS";
export const SELECTED_NEMESIS = "SELECTED_NEMESIS";
export const SELECTED_MAGES = "SELECTED_MAGES";
export const SELECTED_NUMBER_OF_PLAYERS = "SELECTED_NUMBER_OF_PLAYERS";
export const PLAYERS = "PLAYERS";

export const store = createStore<State>({
  state: {
    nemesis: "",
    players: [],
    mages: [],
    numberOfPlayers: 2,
    expedition: {
      battle: 1,
      mages: [],
      supplyCards: [],
      banishedSupplyCards: []
    }
  },
  mutations: {
    [SELECT_NEMESIS](state, payload) {
      state.nemesis = payload;
    },
    [SELECT_MAGES](state, payload) {
      state.mages = payload;
    },
    [SELECT_NUMBER_OF_PLAYERS](state, payload) {
      state.numberOfPlayers = payload;
    }
  },
  actions: {},
  getters: {
    [SELECTED_MAGES]: state => {
      return state.mages;
    },
    [SELECTED_NEMESIS]: state => {
      return state.nemesis;
    },
    [SELECTED_NUMBER_OF_PLAYERS]: state => {
      return state.numberOfPlayers;
    },
    [PLAYERS]: state => {
      const nemeses = new Array(2).fill(new Nemesis(state.nemesis || "Nemesis"));

      const mages = state.mages.length
        ? state.mages
        : [...Array(state.numberOfPlayers).keys()].map(index => (index + 1).toString());

      switch (mages.length) {
        case 1:
          return new Array(3).fill(new Mage(mages[0] === "1" ? "Player" : state.mages[0])).concat(nemeses);
        case 2:
          return mages
            .map(name => new Mage(name))
            .concat(mages.map(name => new Mage(name)))
            .concat(nemeses);
        case 3:
          return mages
            .map(name => new Mage(name))
            .concat(new Mage("Wild"))
            .concat(nemeses);
        case 4:
          return mages.map(name => new Mage(name)).concat(nemeses);
        default:
          throw new Error("Unapplicable number of players selected.");
      }
    }
  }
});
