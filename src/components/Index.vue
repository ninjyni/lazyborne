<template>
  <div class="app-content">
    <NavigationPanel />
    <TurnOrder />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import TurnOrder from "./TurnOrder.vue";
import NavigationPanel from "./NavigationPanel.vue";

export default Vue.extend({
  name: "Index",
  components: {
    NavigationPanel,
    TurnOrder
  }
});
</script>

<style lang="scss">
.app-content {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
</style>
