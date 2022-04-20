<template>
  <h3>Supply Cards</h3>

  <button class="randomize-btn" @click="selectRandomSupplyCards">
    Select random supply cards
  </button>

  <h4 v-if="gems.length">Gems</h4>
  <ul>
    <li v-for="gem in gems" :key="gem.name"><CardLabel :card="gem" :show-expansion="showExpansion"></CardLabel></li>
  </ul>

  <h4 v-if="relics.length">Relics</h4>
  <ul>
    <li v-for="relic in relics" :key="relic.name"><CardLabel :card="relic" :show-expansion="showExpansion"></CardLabel></li>
  </ul>

  <h4 v-if="spells.length">Spells</h4>
  <ul>
    <li v-for="spell in spells" :key="spell.name"><CardLabel :card="spell" :show-expansion="showExpansion"></CardLabel></li>
  </ul>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import type { PropType } from "vue";
import type Card from "@/model/Card";
import { selectRandomItem } from "../../helpers/array-helpers";
import { getGems, getRelics, getSpells } from "../../data";
import type Expansion from "@/model/Expansion";
import CardLabel from "@/components/setup/CardLabel.vue";

export default defineComponent({
  name: "SupplyCardRandomizer",
  components: { CardLabel },
  props: {
    selectedExpansions: {
      type: Array as PropType<Array<Expansion>>,
      required: true
    },
    selectableGems: {
      type: Array as PropType<Array<Card>>,
      default: getGems()
    },
    selectableRelics: {
      type: Array as PropType<Array<Card>>,
      default: getRelics()
    },
    selectableSpells: {
      type: Array as PropType<Array<Card>>,
      default: getSpells()
    },
    numberOfGems: {
      type: Number,
      default: 3
    },
    numberOfRelics: {
      type: Number,
      default: 2
    },
    numberOfSpells: {
      type: Number,
      default: 4
    }
  },
  data() {
    return {
      gems: [] as Array<Card>,
      relics: [] as Array<Card>,
      spells: [] as Array<Card>
    };
  },
  computed: {
    showExpansion(): boolean {
      return this.selectedExpansions.length > 1;
    }
  },
  methods: {
    selectRandomSupplyCards() {
      const filteredGems = this.selectableGems.filter((gem: Card) =>
        this.selectedExpansions.some(expansion => expansion.name === gem.expansion.name));
      this.gems = selectRandomItem(filteredGems, this.numberOfGems);

      const filteredRelics = this.selectableRelics.filter((relic: Card) =>
        this.selectedExpansions.some(expansion => expansion.name === relic.expansion.name)
      );
      this.relics = selectRandomItem(filteredRelics, this.numberOfRelics);

      const filteredSpells = this.selectableSpells.filter((spell: Card) =>
        this.selectedExpansions.some(expansion => expansion.name === spell.expansion.name)
      );
      this.spells = selectRandomItem(filteredSpells, this.numberOfSpells);
    }
  }
});
</script>

<style lang="scss"></style>
