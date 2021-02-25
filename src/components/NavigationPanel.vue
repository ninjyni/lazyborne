<template>
  <div class="main-nav">
    <RouterLink class="top-panel-link" to="/setup">Setup</RouterLink>
    <RouterLink class="top-panel-link" to="/turn-order">Turn order deck</RouterLink>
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

  .top-panel-link {
    background-color: rgba(119, 136, 153, 0.5);
    flex: 1;
    color: lightgrey;
    text-decoration: none;
    font-size: 1.15em;

    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }

  .router-link-active {
    background-color: lightslategrey;
  }
}
</style>
