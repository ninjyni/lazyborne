<template>
  <div id="turn-order">
    <div id="used-turns">
      <span v-for="(item, index) in usedTurns" :key="item + index">
        {{ item }}
      </span>
    </div>
    <button @click="nextTurn">Next turn</button>
  </div>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "TurnOrder",
  data() {
    return {
      // Hard-coded for two players
      players: ["1", "1", "2", "2", "N", "N"],
      remainingTurns: [] as Array<String>,
      usedTurns: [] as Array<String>
    };
  },
  methods: {
    nextTurn(): void {
      if (this.remainingTurns.length === 0) {
        this.startNewRound();
      }
      this.usedTurns.push(this.remainingTurns.shift()!);
    },
    startNewRound(): void {
      this.usedTurns = [];
      this.remainingTurns = this.shuffle(this.players);
    },
    shuffle(items: String[]) {
      const array = [...items];
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    }
  }
});
</script>

<style lang="scss">
#turn-order {
  #used-turns {
    span:last-of-type {
      display: block;
      font-size: 5em;
    }
  }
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
