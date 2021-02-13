import Mage from "../model/Mage";
import Nemesis from "../model/Nemesis";
import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export const SELECT_NEMESIS = 'SELECT_NEMESIS';
export const SELECT_MAGES = 'SELECT_MAGES';
export const SELECTED_NEMESIS = 'SELECTED_NEMESIS';
export const SELECTED_MAGES = 'SELECTED_MAGES';
export const PLAYERS = 'PLAYERS';

export default new Vuex.Store({
  state: {
    nemesis: "",
    players: [],
    mages: ["1", "2"]
  },
  mutations: {
    [SELECT_NEMESIS] (state, payload) {
      state.nemesis = payload;
    },
    [SELECT_MAGES] (state, payload) {
      state.mages = payload;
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
    [PLAYERS]: state => {
      const nemeses = new Array(2).fill(new Nemesis(state.nemesis || "Nemesis"));

      //TODO hard-coded for two players
      return state.mages.map(name => new Mage(name)).concat(state.mages.map(name => new Mage(name))).concat(nemeses);
    }
  }
});
