import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

export const SELECT_NEMESIS = 'SELECT_NEMESIS';
export const NEMESIS_NAME = 'NEMESIS_NAME';

export default new Vuex.Store({
  state: {
    nemesis: ""
  },
  mutations: {
    [SELECT_NEMESIS] (state, payload) {
      state.nemesis = payload;
    }
  },
  actions: {},
  getters: {
    [NEMESIS_NAME]: state => {
      return state.nemesis;
    }
  }
});
