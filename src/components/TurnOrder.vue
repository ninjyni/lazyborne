<template>
  <div id="turns-container">
    <div id="used-turns">
      <span v-for="(item, index) in usedTurns" :key="item + index" :hidden="index === usedTurns.length-1 && currentTurn !== ''">
        {{ item }}
      </span>
    </div>
    <div v-if="showNextTurn" class="turn-indicator next-turn">
      {{ nextPlayer }}
    </div>
    <div v-else class="turn-indicator current-turn">
      {{ currentTurn }}
    </div>
    <div class="secondary-actions">
      <button
        class="btn"
        :disabled="hasGameStarted"
        @mousedown="peekNextTurn"
        @touchstart.prevent="peekNextTurn"
        @mouseup="hideNextTurn"
        @touchend.prevent="hideNextTurn"
      >
        Peek
      </button>
      <button
        class="btn"
        :disabled="hasGameStarted"
        @click="openReorderModal"
      >
        Reorder
      </button>
      <button v-if="showSunder"
        id="sunder"
        class="btn"
        :disabled="hasGameStarted"
        @click="shuffleNemesisCardsToDeck"
      >
        Sunder
    </button>
    </div>
    <button class="next-turn-btn" @click="nextTurn">Next turn</button>

    <ReorderModal
      v-if="isReorderModalOpen"
      :items="remainingTurns"
      @close="closeReorderModal"
      />
  </div>
</template>

<script lang="ts">
import Vue from "vue";
import ReorderModal from "../modals/ReorderModal.vue";

export default Vue.extend({
  name: "TurnOrder",
  components: {
    ReorderModal
  },
  data() {
    return {
      // Hard-coded for two players
      players: ["1", "1", "2", "2", "N", "N"],
      remainingTurns: [] as Array<string>,
      usedTurns: [] as Array<string>,
      currentTurn: "?",
      nextPlayer: "",
      showNextTurn: false,
      showSunder: true,
      isReorderModalOpen: false
    };
  },
  computed: {
    hasGameStarted(): boolean {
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
    },
    shuffleNemesisCardsToDeck() {
      const usedNs = this.usedTurns.filter(i => i === "N").length;
      if (usedNs === 0 || this.currentTurn !== "N") {
        return;
      }
      if (confirm("Sekoitetaanko Nemesis-vuorot pakkaan?")) {
        this.usedTurns = this.usedTurns.filter(i => i !== "N");
        this.remainingTurns.push("N");
        if (usedNs === 2) {
          this.remainingTurns.push("N");
        }
        this.remainingTurns = this.shuffle(this.remainingTurns);
        this.currentTurn = "";
        this.showSunder = false;
      }
    },
    openReorderModal(): void {
      this.isReorderModalOpen = true;
    },
    closeReorderModal(reorderedItems: string[]): void {
      this.remainingTurns = reorderedItems;
      this.isReorderModalOpen = false;
    }
  }
});
</script>

<style lang="scss" scoped>
#turns-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;

  #used-turns {
    display: flex;
    align-items: center;
    margin-bottom: 10px;

    span {
      font-size: 2em;
      margin: 0px 5px;
    }
  }

  .turn-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50%;
    height: 40%;
    margin: 15px;
    font-size: 7em;
    border-radius: 5%;
  }

  .current-turn {
    background: #ebebeb;
  }

  .next-turn {
    background: #e0e0e0;
  }

  .next-turn-btn {
    border-radius: 50%;
    height: 10em;
    width: 10em;
    margin: 2em;
    border: none;
    background-color: #750238;
    color: lightgrey;
  }

  .secondary-actions {
    .btn {
      border-radius: 5%;
      height: 3em;
      width: 7em;
      margin: 2em 1em 0;
      border: none;
      background-color: #0f7173;
      color: lightgrey;

      &:disabled {
        background-color: lightslategrey;
      }
    }
  }
}
</style>
