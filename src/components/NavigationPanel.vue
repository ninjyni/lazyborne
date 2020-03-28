<template>
  <div class="main-nav">
    <a>Setup</a>
    <a>Turn order deck</a>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "NavigationPanel"
});
</script>

<style lang="scss">
.main-nav {
  height: 50px;
  display: flex;
  justify-content: space-around;
  align-items: center;
}
</style>
