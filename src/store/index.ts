import type { State } from "vue";
import { createStore } from "vuex";

import Mage from "../model/Mage";
import Nemesis from "../model/Nemesis";

export const SELECT_EXPANSIONS = "SELECT_EXPANSIONS";
export const SELECT_NEMESIS = "SELECT_NEMESIS";
export const SELECT_MAGES = "SELECT_MAGES";
export const SELECT_NUMBER_OF_PLAYERS = "SELECT_NUMBER_OF_PLAYERS";
export const SELECTED_EXPANSIONS = "SELECTED_EXPANSIONS";
export const SELECTED_NEMESIS = "SELECTED_NEMESIS";
export const SELECTED_MAGES = "SELECTED_MAGES";
export const SELECTED_NUMBER_OF_PLAYERS = "SELECTED_NUMBER_OF_PLAYERS";
export const PLAYERS = "PLAYERS";

export const store = createStore<State>({
  state: {
    expansions: [],
    nemesis: undefined,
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
    [SELECT_EXPANSIONS](state, payload) {
      state.expansions = payload;
    },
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
    [SELECTED_EXPANSIONS]: state => {
      return state.expansions;
    },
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
      const nemeses = new Array(2).fill(state.nemesis || new Nemesis({ name: "Nemesis" }));

      if (state.nemesis?.name === "Thief of Dreams") {
        nemeses[0] = new Nemesis({name: "Delirium"});
      }

      const mages = state.mages.length
        ? state.mages
        : [...Array(state.numberOfPlayers).keys()].map(index => new Mage({ name: (index + 1).toString() }));

      switch (mages.length) {
        case 1:
          return new Array(3).fill(state.mages[0]).concat(nemeses);
        case 2:
          return mages.concat(mages).concat(nemeses);
        case 3:
          return mages.concat(new Mage({ name: "Wild" })).concat(nemeses);
        case 4:
          return mages.concat(nemeses);
        default:
          throw new Error("Inapplicable number of players selected.");
      }
    }
  }
});
