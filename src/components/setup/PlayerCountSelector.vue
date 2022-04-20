<template>
  <h3>Number of players</h3>
  <div class="number-of-players-selection">
    <button @click="numberOfPlayers -= 1" :disabled="numberOfPlayers === 1">
      &minus;
    </button>
    <span>{{ numberOfPlayers }}</span>
    <button @click="numberOfPlayers += 1" :disabled="numberOfPlayers === 4">
      &plus;
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { mapMutations } from "vuex";
import { SELECT_NUMBER_OF_PLAYERS } from "../../store/index";

export default defineComponent({
  name: "PlayerCountSelector",
  computed: {
    numberOfPlayers: {
      get(): number {
        return this.$store.getters.SELECTED_NUMBER_OF_PLAYERS;
      },
      set(value: number) {
        this.setNumberOfPlayers(value);
      }
    }
  },
  methods: {
    ...mapMutations({
      setNumberOfPlayers: SELECT_NUMBER_OF_PLAYERS
    })
  }
});
</script>

<style lang="scss">
.number-of-players-selection {
  font-weight: bold;
  font-size: 1.2em;

  button {
    background-color: #0f7173;
    color: lightgrey;
    border: none;
    height: 2em;
    padding: 0 0.9em 0;
  }

  span {
    margin: 0 0.8em 0;
  }
}
</style>
