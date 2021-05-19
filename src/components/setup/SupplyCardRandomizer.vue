<template>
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
</template>

<script lang="ts">
import { defineComponent } from "vue";
import Card from "@/model/Card";
import { selectRandomItem } from "../../helpers/array-helpers";
import { getGems, getRelics, getSpells } from "../../data";

export default defineComponent({
  name: "SupplyCardRandomizer",
  props: {
    selectedExpansions: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      gems: [] as Array<Card>,
      relics: [] as Array<Card>,
      spells: [] as Array<Card>
    };
  },
  computed: {},
  methods: {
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

<style lang="scss"></style>
