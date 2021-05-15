<template>
  <AppModal class="card-position-modal">
    <template #header>
      Select where to place the card
    </template>
    <template #body>
      <!-- make this a component-->
      <div
        class="turn-indicator next-turn"
        :class="{ 'nemesis-turn': player.isNemesis() }"
      >
        {{ player.name }}
      </div>
      <div class="top-bottom-selection">
        <input
          id="bottom"
          type="radio"
          name="top-bottom"
          v-model="selected"
          :value="bottom"
        />
        <label for="bottom">{{ bottom }}</label>
        <input
          id="top"
          type="radio"
          name="top-bottom"
          v-model="selected"
          :value="top"
        />
        <label for="top">{{ top }}</label>
      </div>
    </template>
    <template #footer>
      <button @click="close" class="btn-ok">OK</button>
    </template>
  </AppModal>
</template>

<script lang="ts">
import { CardPosition } from "@/enums/enums";
import { defineComponent } from "vue";
import AppModal from "../modals/AppModal.vue";
import Player from "../model/Player";

export default defineComponent({
  name: "CardPositionModal",
  components: {
    AppModal
  },
  props: {
    player: {
      type: Player,
      required: true
    }
  },
  data() {
    return {
      selected: CardPosition.TOP,
      top: CardPosition.TOP,
      bottom: CardPosition.BOTTOM
    };
  },
  methods: {
    close() {
      this.$emit("close", this.selected);
    }
  }
});
</script>

<style lang="scss">
.card-position-modal {
  .turn-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 5em;
    height: 4em;
    font-size: 4em;
    border-radius: 4%;
    margin: 0.2em 0.2em 0.4em 0.2em;
  }

  .next-turn {
    background: #ebebeb;
  }

  .nemesis-turn {
    background: rgba(117, 2, 56, 0.1);
  }

  .top-bottom-selection {
    display: flex;
    overflow: hidden;
    margin: 0.6em 0.2em 0.4em 0.6em;

    input {
      position: absolute !important;
      clip: rect(0, 0, 0, 0);
      height: 1px;
      width: 1px;
      border: 0;
      overflow: hidden;
      display: none;

      &:checked + label {
        background-color: rgba(15, 113, 115, 0.3);
      }
    }

    label {
      flex: 1;

      background-color: #e4e4e4;
      color: rgba(0, 0, 0, 0.6);
      font-size: 1.5em;
      line-height: 1;
      text-align: center;
      padding: 8px 16px;
      margin-right: -1px;
      border: 1px solid rgba(0, 0, 0, 0.2);
      box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3),
        0 1px rgba(255, 255, 255, 0.1);
      transition: all 0.1s ease-in-out;

      &:hover {
        cursor: pointer;
      }

      &:first-of-type {
        border-radius: 4px 0 0 4px;
      }

      &:last-of-type {
        border-radius: 0 4px 4px 0;
      }
    }
  }
  // FIXME: extract button styles to common component or something
  .btn-ok {
    border-radius: 5%;
    height: 3em;
    width: 7em;
    border: none;
    background-color: #0f7173;
    color: lightgrey;
  }
}
</style>
