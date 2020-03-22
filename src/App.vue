<template>
  <div id="app">
    <Index />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import Index from "./components/Index.vue";

export default Vue.extend({
  name: "App",
  components: {
    Index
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
      height: 100%;
      font-family: Avenir, Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-align: center;
      color: #2c3e50;
    }
  }
}
</style>
