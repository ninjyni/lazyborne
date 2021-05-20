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
import { PropType } from "vue";
import Card from "@/model/Card";
import { selectRandomItem } from "../../helpers/array-helpers";
import { getGems, getRelics, getSpells } from "../../data";

export default defineComponent({
  name: "SupplyCardRandomizer",
  props: {
    selectedExpansions: {
      type: Array as PropType<Array<string>>,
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
      const filteredGems = this.selectableGems.filter((gem: Card) =>
        this.selectedExpansions.includes(gem.expansion));
      this.gems = selectRandomItem(filteredGems, 3);

      const filteredRelics = this.selectableRelics.filter((relic: Card) =>
        this.selectedExpansions.includes(relic.expansion)
      );
      this.relics = selectRandomItem(filteredRelics, 3);

      const filteredSpells = this.selectableSpells.filter((spell: Card) =>
        this.selectedExpansions.includes(spell.expansion)
      );
      this.spells = selectRandomItem(filteredSpells, 4);
    }
  }
});
</script>

<style lang="scss"></style>
