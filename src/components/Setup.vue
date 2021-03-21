<template>
  <div class="setup-container">
    <label for="nemesis-select" class="select-label">Nemesis</label>
    <select id="nemesis-select" :value="nemesisName">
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

      <multiselect
        v-model="selectedMages"
        :options="mages"
        :multiple="true"
        :searchable="false"
        :close-on-select="false"
        > </multiselect>

      <button class="randomize-btn" @click="selectRandomMages">
        Select random mages
      </button>
    </div>

    <h3>Supply Cards</h3>

    <button class="randomize-btn" @click="selectRandomSupplyCards">
      Select random supply cards
    </button>

    <h4 v-if="gems.length">Gems</h4>
    <ul>
      <li v-for="gem in gems" :key="gem">{{ gem }}</li>
    </ul>

    <h4 v-if="relics.length">Relics</h4>
    <ul>
      <li v-for="relic in relics" :key="relic">{{ relic }}</li>
    </ul>

    <h4 v-if="spells.length">Spells</h4>
    <ul>
      <li v-for="spell in spells" :key="spell">{{ spell }}</li>
    </ul>
  </div>
</template>

<script lang="ts">
import { shuffle } from "../helpers/array-helpers";
import Vue from "vue";
import { mapMutations } from "vuex";
import Multiselect from "vue-multiselect";
import { Gem, Mage, Nemesis, Relic, Spell } from "../enums/enums";
import { SELECT_MAGES, SELECT_NEMESIS } from "../store/index";

export default Vue.extend({
  name: "Setup",
  components: {
    Multiselect
  },
  data() {
    return {
      nemeses: Object.values(Nemesis),
      mages: Object.values(Mage),
      gems: [] as Array<Gem>,
      relics: [] as Array<Relic>,
      spells: [] as Array<Spell>
    };
  },
  computed: {
    selectedMages: {
      get () {
        return this.$store.getters.SELECTED_MAGES;
      },
      set (value) {
        this.setMages(value);
      }
    },
    nemesisName: {
      get() {
        return this.$store.getters.SELECTED_NEMESIS;
      },
      set (value) {
        this.setNemesis(value);
      }
    }
  },
  methods: {
    ...mapMutations({
      setNemesis: SELECT_NEMESIS,
      setMages: SELECT_MAGES
    }),
    // TODO enable selecting the number of mages, now hard-coded for two
    selectRandomMages() {
      const randomized = shuffle(this.mages);
      this.setMages(randomized.slice(0, 2));
    },
    selectRandomNemesis() {
      this.setNemesis(
        this.nemeses[Math.floor(Math.random() * this.nemeses.length)]
      );
    },
    // TODO save in store, if needed during play
    selectRandomSupplyCards() {
      this.gems = shuffle(Object.values(Gem)).slice(0, 3).sort();
      this.relics = shuffle(Object.values(Relic)).slice(0, 2).sort();
      this.spells = shuffle(Object.values(Spell)).slice(0, 4).sort();
    }
  }
});
</script>

<style src="vue-multiselect/dist/vue-multiselect.min.css"></style>

<style lang="scss">
.setup-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  margin: 10px;

  h4 {
    margin-top: 5px;
    margin-bottom: 5px;
  }

  ul {
    list-style-type: none;
    text-align: start;
    margin-top: 5px;
  }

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
    width: 90%;
  }

  // Override vue-multiselect styles
  .multiselect__tag, .multiselect__option--highlight, .multiselect__option--highlight::after {
    background: rgba(117, 2, 56, 0.8);
  }

  .multiselect__tag-icon::after {
    color: lightgrey;
  }
}
</style>
