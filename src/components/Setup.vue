<template>
  <div class="setup-container">
    <label for="nemesis-select" class="select-label">Nemesis</label>
    <select
      id="nemesis-select"
      :value="nemesisName"
      @change="nemesisSelected"
    >
      <option disabled value="">Select</option>
      <option v-for="nemesis in nemeses" :key="nemesis" :value="nemesis">
        {{ nemesis }}
      </option>
    </select>

    <button class="randomize-btn" @click="selectRandomNemesis">
      Select random nemesis
    </button>

    <div class="mage-setup">
      <h3>Mages</h3>
      <div v-for="mage in mages" :key="mage">
        <input
          :id="mage"
          :value="mage"
          name="mage"
          type="checkbox"
          v-model="selectedMages"
        />
        <label :for="mage">{{ mage }}</label>
      </div>

      <button class="randomize-btn" @click="selectRandomMages">
        Select random mages
      </button>
    </div>
  </div>
</template>

<script lang="ts">
import { shuffle } from "../helpers/array-helpers";
import Vue from "vue";
import { mapGetters, mapMutations } from "vuex";
import { Mage, Nemesis } from "../enums/enums";
import { SELECTED_MAGES, SELECTED_NEMESIS, SELECT_MAGES, SELECT_NEMESIS } from "../store/index";

export default Vue.extend({
  name: "Setup",
  data() {
    return {
      nemeses: Object.values(Nemesis),
      mages: Object.values(Mage)
    };
  },
  computed: {
    ...mapGetters({
      nemesisName: SELECTED_NEMESIS,
      selectedMages: SELECTED_MAGES
    })
  },
  methods: {
    ...mapMutations({
      setNemesis: SELECT_NEMESIS,
      setmages: SELECT_MAGES
    }),
    // @ts-ignore
    nemesisSelected(event) {
      this.setNemesis(event.target.value);
    },
    // TODO enable selecting the number of mages, now hard-coded for two
    selectRandomMages() {
      const randomized = shuffle(this.mages);
      this.setmages(randomized.slice(0, 2));
    },
    selectRandomNemesis() {
      this.setNemesis(
        this.nemeses[Math.floor(Math.random() * this.nemeses.length)]
      );
    }
  }
});
</script>

<style lang="scss">
.setup-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  margin: 10px;

  .select-label {
    margin-bottom: 5px;
    font-size: 1.17em;
    font-weight: bold;
  }

  .randomize-btn {
    margin-top: 10px;
  }

  .mage-setup {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
