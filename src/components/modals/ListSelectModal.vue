<template>
  <AppModal class="select-modal">
    <template #header>
      Select player
    </template>
    <template #body>
      <label
        v-for="item in items"
        :key="item.name"
        class="select-item"
      >
        <input type="radio" v-model="selected" :value="item" />
        <span class="custom-radio-control"></span>
        {{ item.name }}
      </label>
    </template>
    <template #footer>
      <button @click="close" class="btn-ok">OK</button>
    </template>
  </AppModal>
</template>

<script lang="ts">
import type { Nameable } from "@/model/interfaces";
import type { PropType } from "vue";
import { defineComponent } from "vue";
import AppModal from "./AppModal.vue";

export default defineComponent({
  name: "ListSelectModal",
  components: {
    AppModal
  },
  props: {
    items: {
      type:  Array as PropType<Array<Nameable>>,
      required: true
    }
  },
  data() {
    return {
      selected: this.items[0]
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
    margin: 0.2em 0;

    input {
      opacity: 0;
      width: 0;
      height: 0;

      &:checked + .custom-radio-control {
        background: radial-gradient(currentcolor 50%, rgba(255, 0, 0, 0) 51%);
      }
    }

    .custom-radio-control {
      display: block;
      margin-right: 0.3em;
      width: 0.7em;
      height: 0.7em;
      border-radius: 50%;
      border: 0.1em solid currentColor;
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
