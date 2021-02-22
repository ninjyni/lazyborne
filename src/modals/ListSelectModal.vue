<template>
  <AppModal class="select-modal">
    <template #header>
      Select player
    </template>
    <template #body>
      <div
        v-for="(item, index) in items"
        :key="item + index"
        class="select-item"
      >
        <input type="radio" v-model="selected" :value="item" /> {{ item.name }}
      </div>
    </template>
    <template #footer>
      <button @click="close" class="btn-ok">OK</button>
    </template>
  </AppModal>
</template>

<script lang="ts">
import Vue from "vue";
import AppModal from "../modals/AppModal.vue";

export default Vue.extend({
  name: "ListSelectModal",
  components: {
    AppModal
  },
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      selected: undefined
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
.select-modal {
  .select-item {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    font-size: 2em;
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
