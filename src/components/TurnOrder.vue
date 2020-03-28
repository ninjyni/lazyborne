<template>
  <div id="turns-container">
    <div id="used-turns">
      <span v-for="(item, index) in usedTurns" :key="item + index">
        {{ item }}
      </span>
    </div>
    <div class="turn-container">
      <div v-if="showNextTurn" class="next-turn">
        {{ nextPlayer }}
      </div>
      <div v-else class="current-turn">
        {{ currentTurn }}
      </div>
    </div>
    <button
      class="peek-btn"
      :disabled="peekDisabled"
      @mousedown="peekNextTurn"
      @touchstart.prevent="peekNextTurn"
      @mouseup="hideNextTurn"
      @touchend.prevent="hideNextTurn"
    >
      Peek
    </button>
    <button class="next-turn-btn" @click="nextTurn">Next turn</button>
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
      remainingTurns: [] as Array<string>,
      usedTurns: [] as Array<string>,
      currentTurn: "?",
      nextPlayer: "",
      showNextTurn: false
    };
  },
  computed: {
    peekDisabled(): boolean {
      return this.remainingTurns.length === 0 && this.usedTurns.length === 0;
    }
  },
  methods: {
    nextTurn(): void {
      if (this.remainingTurns.length === 0) {
        this.startNewRound();
      }
      this.currentTurn = this.remainingTurns.shift()!;
      this.usedTurns.push(this.currentTurn);
    },
    peekNextTurn(): void {
      this.showNextTurn = true;

      if (this.remainingTurns.length === 0) {
        this.startNewRound();
      }

      this.nextPlayer = this.remainingTurns[0];
    },
    hideNextTurn(): void {
      this.showNextTurn = false;
    },
    startNewRound(): void {
      this.usedTurns = [];
      this.remainingTurns = this.shuffle(this.players);
    },
    shuffle(items: string[]) {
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
#turns-container {
  height: 80%;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;

  #used-turns {
    span:last-of-type {
      display: none;
    }
  }

  .turn-container {
    height: 50%;
    width: 50%;
    font-size: 7em;
    vertical-align: middle;

    .current-turn {
      height: 100%;
      background: #ebebeb;
    }

    .next-turn {
      height: 100%;
      background: #e0e0e0;
    }
  }

  .next-turn-btn {
    border-radius: 50%;
    height: 10em;
    width: 10em;
    border: none;
    background-color: #750238;
    color: lightgrey;
  }

  .peek-btn {
    border-radius: 5%;
    height: 3em;
    width: 7em;
    border: none;
    background-color: #0f7173;
    color: lightgrey;

    &:disabled {
      background-color: lightslategrey;
    }
  }
}
</style>
