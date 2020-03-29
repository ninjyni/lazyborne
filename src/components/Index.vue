<template>
  <div class="app-content">
    <NavigationPanel />
    <RouterView />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import NavigationPanel from "./NavigationPanel.vue";

export default Vue.extend({
  name: "Index",
  components: {
    NavigationPanel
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
