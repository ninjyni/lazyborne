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

    <!-- Needed to remove searchable=false, see https://github.com/SuadeLabs/vue3-multiselect/issues/4 -->
    <multiselect
      v-model="selectedExpansions"
      :options="expansions"
      :multiple="true"
      :close-on-select="false"
      :show-labels="false"
      placeholder="Select expansions to use"
    ></multiselect>

    <h3>Nemesis</h3>

    <multiselect
      v-model="selectedNemesis"
      :options="nemeses"
      track-by="name"
      label="name"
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
      track-by="name"
      label="name"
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
      <li v-for="gem in gems" :key="gem.name">{{ gem.name }}</li>
    </ul>

    <h4 v-if="relics.length">Relics</h4>
    <ul>
      <li v-for="relic in relics" :key="relic.name">{{ relic.name }}</li>
    </ul>

    <h4 v-if="spells.length">Spells</h4>
    <ul>
      <li v-for="spell in spells" :key="spell.name">{{ spell.name }}</li>
    </ul>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { mapMutations } from "vuex";
import Card from "@/model/Card";
import Mage from "@/model/Mage";
import Nemesis from "@/model/Nemesis";
import { SELECT_EXPANSIONS, SELECT_MAGES, SELECT_NEMESIS, SELECT_NUMBER_OF_PLAYERS } from "../../store/index";
import { selectRandomItem } from "../../helpers/array-helpers";
import { getGems, getMages, getNemeses, getRelics, getSpells } from "../../data";
import { ExpansionSet } from "@/enums/enums";

export default defineComponent({
  name: "Setup",
  data() {
    return {
      gems: [] as Array<Card>,
      relics: [] as Array<Card>,
      spells: [] as Array<Card>,
      expansions: Object.values(ExpansionSet)
    };
  },
  computed: {
    selectedExpansions: {
      get() {
        return this.$store.getters.SELECTED_EXPANSIONS;
      },
      set(value) {
        this.setExpansions(value);
      }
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
    numberOfPlayers: {
      get() {
        return this.$store.getters.SELECTED_NUMBER_OF_PLAYERS;
      },
      set(value) {
        this.setNumberOfPlayers(value);
      }
    },
    mages(): Mage[] {
      return getMages()
        .filter((mage: Mage) => this.selectedExpansions.includes(mage.expansion))
        .sort((a, b) => a.name?.localeCompare(b.name));
    },
    nemeses(): Nemesis[] {
      return getNemeses()
        .filter((nemesis: Nemesis) => this.selectedExpansions.includes(nemesis.expansion))
        .sort((a, b) => a.name?.localeCompare(b.name));
    }
  },
  methods: {
    ...mapMutations({
      setExpansions: SELECT_EXPANSIONS,
      setNemesis: SELECT_NEMESIS,
      setMages: SELECT_MAGES,
      setNumberOfPlayers: SELECT_NUMBER_OF_PLAYERS
    }),
    selectRandomMages() {
      this.setMages(selectRandomItem(this.mages, this.numberOfPlayers));
    },
    selectRandomNemesis() {
      this.setNemesis(selectRandomItem(this.nemeses)[0]);
    },
    selectRandomSupplyCards() {
      const filteredGems = getGems().filter((gem: Card) => this.selectedExpansions.includes(gem.expansion));
      this.gems = selectRandomItem(filteredGems, 3);

      const filteredRelics = getRelics().filter((relic: Card) => this.selectedExpansions.includes(relic.expansion));
      this.relics = selectRandomItem(filteredRelics, 3);

      const filteredSpells = getSpells().filter((spell: Card) => this.selectedExpansions.includes(spell.expansion));
      this.spells = selectRandomItem(filteredSpells, 4);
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
