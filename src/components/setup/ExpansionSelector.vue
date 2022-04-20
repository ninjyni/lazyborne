<template>
  <h3>Expansions</h3>

  <!-- Needed to remove searchable=false, see https://github.com/SuadeLabs/vue3-multiselect/issues/4 -->
  <multiselect
    v-model="selectedExpansions"
    :options="expansions"
    track-by="name"
    label="name"
    :multiple="true"
    :close-on-select="false"
    :show-labels="false"
    placeholder="Select expansions to use"
  ></multiselect>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { mapMutations } from "vuex";
import { SELECT_EXPANSIONS } from "@/store";
import { getExpansions } from "@/data";
import type Expansion from "@/model/Expansion";

export default defineComponent({
  name: "ExpansionSelector",
  data() {
    return {
      expansions: getExpansions()
    };
  },
  created() {
    this.selectedExpansions = getExpansions();
  },
  computed: {
    selectedExpansions: {
      get(): Expansion[] {
        return this.$store.getters.SELECTED_EXPANSIONS;
      },
      set(value: Expansion[]): void {
        this.setExpansions(value);
      }
    }
  },
  methods: {
    ...mapMutations({
      setExpansions: SELECT_EXPANSIONS
    })
  }
});
</script>

<style lang="scss"></style>
