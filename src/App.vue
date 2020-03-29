<template>
  <div id="app">
    <NavigationPanel />
    <RouterView />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import NavigationPanel from "./components/NavigationPanel.vue";

export default Vue.extend({
  name: "App",
  components: {
    NavigationPanel
  }
});
</script>

<style lang="scss">
html {
  height: 100%;

  body {
    margin: 0px;
    padding: 0px;
    height: inherit;
    background-color: lightgrey;

    #app {
      display: flex;
      flex-direction: column;
      height: 100vh;
      font-family: Avenir, Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-align: center;
      color: #2c3e50;
    }
  }
}
</style>
