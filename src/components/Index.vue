<template>
  <div class="index">
    <div class="main-nav">
      <div>
        <a>Setup</a>
      </div>
      <div>
        <a>Turn order deck</a>
      </div>
    </div>
    <hr />
    <div class="turn-order">
      <TurnOrder />
    </div>
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import TurnOrder from "./TurnOrder.vue";

export default Vue.extend({
  name: "Index",
  components: {
    TurnOrder
  }
});
</script>
