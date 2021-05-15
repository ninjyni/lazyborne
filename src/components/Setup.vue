<template>
  <div class="setup-container">
    <h3>Number of players</h3>
    <div class="number-of-players-selection">
      <button @click="numberOfPlayers -= 1" :disabled="numberOfPlayers === 1">
        &minus;
      </button>
      <span>{{ numberOfPlayers }}</span>
      <button @click="numberOfPlayers += 1" :disabled="numberOfPlayers === 4">
        &plus;
      </button>
    </div>

    <h3>Expansions</h3>

    <multiselect
      v-model="selectedExpansions"
      :options="expansions"
      :multiple="true"
      :searchable="false"
      :close-on-select="false"
      :show-labels="false"
      placeholder="Select expansions to use"
    ></multiselect>

    <h3>Nemesis</h3>

    <multiselect
      v-model="nemesisName"
      :options="nemeses"
      :searchable="false"
      :show-labels="false"
      placeholder="Select nemesis"
    ></multiselect>

    <button class="randomize-btn" @click="selectRandomNemesis">
      Select random nemesis
    </button>

    <h3>Mages</h3>

    <multiselect
      v-model="selectedMages"
      :options="mages"
      :multiple="true"
      :searchable="false"
      :close-on-select="false"
      :show-labels="false"
      placeholder="Select mages"
    ></multiselect>

    <button class="randomize-btn" @click="selectRandomMages">
      Select random mages
    </button>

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
import { defineComponent } from "vue";
import { mapMutations } from "vuex";
import {
  ExpansionSet,
  Gem,
  Mage,
  gemOptions,
  mageOptions,
  nemesisOptions,
  relicOptions,
  spellOptions,
  Nemesis,
  Relic,
  Spell
} from "../enums/enums";
import {
  SELECT_MAGES,
  SELECT_NEMESIS,
  SELECT_NUMBER_OF_PLAYERS
} from "../store/index";
import { shuffle } from "../helpers/array-helpers";

export default defineComponent({
  name: "Setup",
  data() {
    return {
      gems: [] as Array<Gem>,
      relics: [] as Array<Relic>,
      spells: [] as Array<Spell>,
      expansions: Object.values(ExpansionSet),
      selectedExpansions: Object.values(ExpansionSet)
    };
  },
  computed: {
    selectedMages: {
      get() {
        return this.$store.getters.SELECTED_MAGES;
      },
      set(value) {
        this.setMages(value);
      }
    },
    nemesisName: {
      get() {
        return this.$store.getters.SELECTED_NEMESIS;
      },
      set(value) {
        this.setNemesis(value);
      }
    },
    numberOfPlayers: {
      get() {
        return this.$store.getters.SELECTED_NUMBER_OF_PLAYERS;
      },
      set(value) {
        this.setNumberOfPlayers(value);
      }
    },
    mages(): Mage[] {
      return this.selectedExpansions
        .reduce((selectableMages, expansion) => {
          return selectableMages.concat(mageOptions.get(expansion) || []);
        }, [] as Mage[])
        .sort();
    },
    nemeses(): Nemesis[] {
      return this.selectedExpansions
        .reduce((selectableNemeses, expansion) => {
          return selectableNemeses.concat(nemesisOptions.get(expansion) || []);
        }, [] as Nemesis[])
        .sort();
    }
  },
  methods: {
    ...mapMutations({
      setNemesis: SELECT_NEMESIS,
      setMages: SELECT_MAGES,
      setNumberOfPlayers: SELECT_NUMBER_OF_PLAYERS
    }),
    selectRandomMages() {
      const randomized = shuffle(this.mages);
      this.setMages(randomized.slice(0, this.numberOfPlayers));
    },
    selectRandomNemesis() {
      this.setNemesis(
        this.nemeses[Math.floor(Math.random() * this.nemeses.length)]
      );
    },
    // TODO save in store, if needed during play
    selectRandomSupplyCards() {
      const filteredGems = this.selectedExpansions.reduce(
        (selectableGems, expansion) => {
          return selectableGems.concat(gemOptions.get(expansion) || []);
        },
        [] as Gem[]
      );
      this.gems = shuffle(filteredGems)
        .slice(0, 3)
        .sort();

      const filteredRelics = this.selectedExpansions.reduce(
        (selectableRelics, expansion) => {
          return selectableRelics.concat(relicOptions.get(expansion) || []);
        },
        [] as Relic[]
      );
      this.relics = shuffle(filteredRelics)
        .slice(0, 2)
        .sort();

      const filteredSpells = this.selectedExpansions.reduce(
        (selectableSpells, expansion) => {
          return selectableSpells.concat(spellOptions.get(expansion) || []);
        },
        [] as Spell[]
      );
      this.spells = shuffle(filteredSpells)
        .slice(0, 4)
        .sort();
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
