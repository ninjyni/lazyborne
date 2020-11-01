<template>
  <div class="">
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
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import { mapGetters, mapMutations } from "vuex";
import { Nemesis } from "../setup-values";
import { NEMESIS_NAME, SELECT_NEMESIS } from "../store/index";

export default Vue.extend({
  name: "Setup",
  data() {
    return {
      nemeses: Object.values(Nemesis)
    };
  },
  computed: {
    ...mapGetters({ nemesisName: NEMESIS_NAME })
  },
  methods: {
    ...mapMutations({
      setNemesis: SELECT_NEMESIS
    }),
    // @ts-ignore
    nemesisSelected(event) {
      this.setNemesis(event.target.value);
    }
  }
});
</script>

<style lang="scss">
.select-label {
  margin-right: 5px;
}
</style>
