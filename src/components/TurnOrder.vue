<template>
  <div id="turn-order">
    <div>TODO discard pile</div>
    <div>TODO current turn</div>
    <button>Next turn</button>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "TurnOrder"
});
</script>

<style lang="scss">
#turn-order {
  button {
    border-radius: 50%;
    height: 10em;
    width: 10em;
    border: none;
    background-color: #750238;
    color: #cc0260;
  }
}
</style>
