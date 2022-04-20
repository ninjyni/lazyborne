<template>
  <span>{{ card.name }}</span>
  <span v-if="showExpansion" class="expansion-info">&nbsp;({{ card.expansion.abbreviation }})</span>
</template>

<script lang="ts">
import { defineComponent } from "vue";

import Card from "@/model/Card";

export default defineComponent({
  name: "CardLabel",
  props: {
    card: {
      type: Card,
      required: true
    },
    showExpansion: {
      type: Boolean,
      required: true
    }
  }
});
</script>

<style lang="scss">
.expansion-info {
  font-size: 0.85em;
}
</style>
