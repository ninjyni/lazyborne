<template>
  <div class="setup-container">
    <PlayerCountSelector></PlayerCountSelector>

    <ExpansionSelector></ExpansionSelector>

    <h3>Nemesis</h3>

    <multiselect
      v-model="selectedNemesis"
      :options="nemeses"
      track-by="name"
      label="name"
      :searchable="false"
      :show-labels="false"
      placeholder="Select nemesis"
    >
      <template v-slot:singleLabel="props">
        <CardLabel :card="props.option" :show-expansion="showExpansion"></CardLabel>
      </template>
    </multiselect>

    <button class="randomize-btn" @click="selectRandomNemesis">
      Select random nemesis
    </button>

    <h3>Mages</h3>

    <multiselect
      v-model="selectedMages"
      :options="mages"
      track-by="name"
      label="name"
      :multiple="true"
      :searchable="false"
      :close-on-select="false"
      :show-labels="false"
      placeholder="Select mages"
    >
      <template v-slot:selection="{ values }">
        <template v-for="(value, index) in values" :key="value.name">
          <CardLabel :card="value" :show-expansion="showExpansion"> </CardLabel>
          <span v-if="index + 1 < values.length">, </span>
        </template>
      </template>
    </multiselect>

    <button class="randomize-btn" @click="selectRandomMages">
      Select random mages
    </button>

    <SupplyCardRandomizer :selectedExpansions="selectedExpansions"></SupplyCardRandomizer>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { mapMutations } from "vuex";
import ExpansionSelector from "./ExpansionSelector.vue";
import PlayerCountSelector from "./PlayerCountSelector.vue";
import SupplyCardRandomizer from "./SupplyCardRandomizer.vue";
import type Expansion from "@/model/Expansion";
import type Mage from "@/model/Mage";
import type Nemesis from "@/model/Nemesis";
import { SELECT_MAGES, SELECT_NEMESIS } from "@/store";
import { selectRandomItem } from "@/helpers/array-helpers";
import { getMages, getNemeses } from "@/data";
import CardLabel from "@/components/setup/CardLabel.vue";

export default defineComponent({
  name: "Setup",
  components: {
    CardLabel,
    ExpansionSelector,
    PlayerCountSelector,
    SupplyCardRandomizer
  },
  data() {
    return {
      allMages: getMages(),
      allNemeses: getNemeses()
    };
  },
  computed: {
    selectedExpansions(): Expansion[] {
      return this.$store.getters.SELECTED_EXPANSIONS;
    },
    numberOfPlayers() {
      return this.$store.getters.SELECTED_NUMBER_OF_PLAYERS;
    },
    showExpansion(): boolean {
      return this.selectedExpansions.length > 1;
    },
    selectedMages: {
      get() {
        return this.$store.getters.SELECTED_MAGES;
      },
      set(value) {
        this.setMages(value);
      }
    },
    selectedNemesis: {
      get() {
        return this.$store.getters.SELECTED_NEMESIS;
      },
      set(value) {
        this.setNemesis(value);
      }
    },
    mages(): Mage[] {
      return this.allMages
        .filter((mage: Mage) => this.selectedExpansions.some(expansion => expansion.name === mage.expansion.name))
        .sort((a, b) => a.name.localeCompare(b.name));
    },
    nemeses(): Nemesis[] {
      return this.allNemeses
        .filter((nemesis: Nemesis) => this.selectedExpansions.some(expansion => expansion.name === nemesis.expansion.name))
        .sort((a, b) => a.name.localeCompare(b.name));
    }
  },
  methods: {
    ...mapMutations({
      setNemesis: SELECT_NEMESIS,
      setMages: SELECT_MAGES
    }),
    selectRandomMages() {
      this.setMages(selectRandomItem(this.mages, this.numberOfPlayers));
    },
    selectRandomNemesis() {
      this.setNemesis(selectRandomItem(this.nemeses)[0]);
    }
  }
});
</script>

<style src="vue-multiselect/dist/vue-multiselect.css"></style>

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

  .randomize-btn {
    margin-top: 1em;
    border-radius: 5%;
    height: 3em;
    width: 70%;
    border: none;
    background-color: #0f7173;
    color: lightgrey;
  }

  h3 + .randomize-btn {
    margin-top: 0;
  }

  // Override vue-multiselect styles
  .multiselect__tag,
  .multiselect__option--highlight,
  .multiselect__option--highlight::after,
  .multiselect__tag-icon:hover {
    background: rgba(117, 2, 56, 0.8);
    color: lightgrey;
  }

  .multiselect__tag {
    font-size: 1.15em;
  }

  .multiselect__tag-icon::after {
    color: lightgrey;
  }

  .number-of-players-selection {
    font-weight: bold;
    font-size: 1.2em;

    button {
      background-color: #0f7173;
      color: lightgrey;
      border: none;
      height: 2em;
      padding: 0 0.9em 0;
    }

    span {
      margin: 0 0.8em 0;
    }
  }
}
</style>
