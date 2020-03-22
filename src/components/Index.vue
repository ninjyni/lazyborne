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
    <TurnOrder />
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

<style lang="scss">
.index {
  height: 100%;
  .main-nav {
    height: 20%;
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
}
</style>
