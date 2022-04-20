<template>
  <div id="turns-container">
    <div class="header-row">
      <a class="restart-icon" @click="restartGame">&#8634;</a>
      <h3 class="nemesis-name">{{ selectedNemesis?.name }}</h3>
    </div>
    <div id="used-turns">
      <span
        v-for="(player, index) in usedTurns"
        :key="player.name + index"
        :hidden="index === usedTurns.length - 1 && currentPlayer.name !== ''"
        :class="{ 'nemesis-turn': player.isNemesis() }"
      >
        {{ player.name.substring(0, 3)}}
      </span>
    </div>
    <div v-if="showNextTurn"
      class="turn-indicator next-turn"
      :class="{ 'nemesis-turn': nextPlayer.isNemesis() }"
    >
      {{ nextPlayer.name }}
    </div>
    <div v-else
      class="turn-indicator current-turn"
      :class="{ 'nemesis-turn': currentPlayer.isNemesis() }"
    >
      {{ currentPlayer.name }}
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
      <button class="btn" :disabled="hasGameStarted" @click="openReorderModal">
        Reorder
      </button>
      <button
        id="sunder"
        class="btn"
        :disabled="hasGameStarted || !currentPlayer.isNemesis()"
        @click="shuffleNemesisCardsToDeck"
      >
        Sunder
      </button>
      <button
        id="shuffle-mage-card"
        class="btn"
        :disabled="hasGameStarted"
        @click="isShuffleMageCardToDeckModalOpen = true"
      >
        Shuffle mage to deck
      </button>
      <button
        v-if="showQuartzShard"
        id="reveal-top-card-with-optional-move"
        class="btn"
        :disabled="hasGameStarted"
        @click="isCardPositionModalOpen = true"
      >
        Quartz Shard
      </button>
    </div>
    <button
      class="next-turn-btn"
      @click="nextTurn"
      :disabled="!hasTurnChangeDelayPassed"
    >
      Next turn
    </button>

    <ListSelectModal
      v-if="isShuffleMageCardToDeckModalOpen"
      :items="getUsedMageTurns()"
      @close="shuffleMageCardToDeck"
    />

    <ReorderModal
      v-if="isReorderModalOpen"
      :items="remainingTurns"
      @close="closeReorderModal"
    />

    <CardPositionModal
      v-if="isCardPositionModalOpen"
      :player="nextPlayer"
      @close="moveTopPlayerCardToPosition"
    />
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { mapGetters } from "vuex";
import { PLAYERS, SELECTED_MAGES, SELECTED_NEMESIS } from "@/store";
import CardPositionModal from "./modals/CardPositionModal.vue";
import ListSelectModal from "./modals/ListSelectModal.vue";
import ReorderModal from "./modals/ReorderModal.vue";
import Player from "../model/Player";
import type Mage from "../model/Mage";
import { shuffle } from "@/helpers/array-helpers";
import { CardPosition, Mage as MageOption } from "@/enums/enums";

export default defineComponent({
  name: "TurnOrder",
  components: {
    CardPositionModal,
    ListSelectModal,
    ReorderModal
  },
  data() {
    return {
      remainingTurns: [] as Array<Player>,
      usedTurns: [] as Array<Player>,
      currentPlayer: Player.empty(),
      showNextTurn: false,
      isReorderModalOpen: false,
      isShuffleMageCardToDeckModalOpen: false,
      isCardPositionModalOpen: false,
      hasTurnChangeDelayPassed: true
    };
  },
  computed: {
    ...mapGetters({
      selectedMages: SELECTED_MAGES,
      selectedNemesis: SELECTED_NEMESIS,
      players: PLAYERS
    }),
    hasGameStarted(): boolean {
      return this.remainingTurns.length === 0 && this.usedTurns.length === 0;
    },
    nextPlayer(): Player {
      if (!this.remainingTurns.length) {
        this.startNewRound();
      }
      return this.remainingTurns[0];
    },
    showQuartzShard(): boolean {
      return this.selectedMages.some((mage: Mage) => mage.name === MageOption.Lash.valueOf());
    }
  },
  methods: {
    nextTurn(): void {
      console.log("start used turns", this.usedTurns.length + ' ' + JSON.stringify(this.usedTurns));
      console.log("start remaining turns", this.remainingTurns.length + ' ' + JSON.stringify(this.remainingTurns));
      
      this.hasTurnChangeDelayPassed = false;
      setTimeout(() => (this.hasTurnChangeDelayPassed = true),0);
      if (this.remainingTurns.length === 0) {
        this.startNewRound();
      }
      this.currentPlayer = this.remainingTurns.shift()!;
      this.usedTurns.push(this.currentPlayer);

      console.log("end used turns", this.usedTurns.length + ' ' + JSON.stringify(this.usedTurns));
      console.log("end remaining turns", this.remainingTurns.length + ' ' + JSON.stringify(this.remainingTurns));
    },
    peekNextTurn(): void {
      this.showNextTurn = true;
    },
    hideNextTurn(): void {
      this.showNextTurn = false;
    },
    startNewRound(): void {
      this.usedTurns = [];
      this.remainingTurns = shuffle(this.players);
    },
    getUsedMageTurns(): Player[] {
      const usedMageTurns = this.usedTurns.filter(player => player.isMage());
      // Return unique values
      return usedMageTurns.filter((mage, index) => usedMageTurns.findIndex(obj => obj.name === mage.name) === index);
    },
    shuffleMageCardToDeck(selected: Player) {
      this.remainingTurns = shuffle(this.remainingTurns.concat(selected));
      this.isShuffleMageCardToDeckModalOpen = false;
    },
    shuffleNemesisCardsToDeck() {
      const usedNs = this.usedTurns.filter(i => i.isNemesis());
      if (usedNs.length === 0) {
        return;
      }
      if (confirm("Sekoitetaanko Nemesis-vuorot pakkaan?")) {
        this.usedTurns = this.usedTurns.filter(i => !i.isNemesis());
        this.remainingTurns = shuffle(this.remainingTurns.concat(usedNs));
        this.currentPlayer = Player.empty();
      }
    },
    openReorderModal(): void {
      this.isReorderModalOpen = true;
    },
    closeReorderModal(reorderedItems: Player[]): void {
      this.remainingTurns = reorderedItems;
      this.isReorderModalOpen = false;
    },
    moveTopPlayerCardToPosition(value: CardPosition) {
      if (value === CardPosition.BOTTOM) {
        this.remainingTurns.push(this.remainingTurns.shift()!);
      }
      this.isCardPositionModalOpen = false;
    },
    restartGame(): void {
      if (confirm("Aloita uusi peli?")) {
        this.currentPlayer = Player.empty();
        this.startNewRound();
      }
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

  .header-row {
    display: flex;
    align-items: center;
    width: 100%;

    .restart-icon {
      align-self: flex-start;
      font-size: 2em;
      margin: 15px;
      cursor: pointer;
    }

    .nemesis-name {
      flex: 1;
      margin-left: -2.7em;
    }
  }

  #used-turns {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
    height: 2.5em;

    span {
      font-size: 2em;
      padding: 0px 5px;
      margin: 1px;
    }

    .nemesis-turn {
      border-radius: 10%;
    }
  }

  .turn-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 90%;
    height: 35%;
    margin: 15px;
    font-size: 4em;
    border-radius: 5%;
  }

  .current-turn {
    background: #C3D5D5;
  }

  .next-turn {
    background: #DBE6E6;

    &.nemesis-turn {
      background: rgba(178, 135, 163, 0.3);
    }
  }

  .next-turn-btn {
    border-radius: 50%;
    height: 10em;
    width: 10em;
    margin: 2em;
    border: none;
    background-color: #750238;
    color: lightgrey;
    transition: background-color 100ms ease-in;

    &:disabled {
      background-color: lightslategrey;
    }
  }

  .nemesis-turn {
    background: rgba(178, 135, 163, 0.5);
  }

  .secondary-actions {
    .btn {
      border-radius: 5%;
      height: 3em;
      min-width: 7em;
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
