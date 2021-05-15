<template>
  <div class="main-nav">
    <RouterLink class="top-panel-link" to="/setup">Setup</RouterLink>
    <RouterLink class="top-panel-link" to="/turn-order"
      >Turn order deck</RouterLink
    >
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "NavigationPanel"
});
</script>

<style lang="scss">
.main-nav {
  min-height: 50px;
  display: flex;

  .top-panel-link {
    background-color: rgba(117, 2, 56, 0.8);
    flex: 1;
    color: lightgrey;
    text-decoration: none;
    font-size: 1.15em;

    display: flex;
    flex-direction: column;
    justify-content: space-around;
  }

  .router-link-active {
    background-color: rgba(117, 2, 56, 1);
  }
}
</style>
