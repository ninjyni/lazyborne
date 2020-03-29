<template>
  <div class="main-nav">
    <RouterLink to="/setup">Setup</RouterLink>
    <RouterLink to="/turn-order">Turn order deck</RouterLink>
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
