<template>
  <AppModal class="reorder-modal">
    <template #header>
      Reorder turns
    </template>
    <template #body>
      <Draggable v-model="reorderedItems" class="reorder-items">
        <div
          v-for="(item, index) in reorderedItems"
          :key="item + index"
          class="reorder-item"
        >
          {{ item.name }}
        </div>
      </Draggable>
    </template>
    <template #footer>
      <button @click="close" class="btn-ok">OK</button>
    </template>
  </AppModal>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import Draggable from "vuedraggable";
import AppModal from "../modals/AppModal.vue";

export default defineComponent({
  name: "ReorderModal",
  components: {
    AppModal,
    Draggable
  },
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      reorderedItems: this.items
    };
  },
  methods: {
    close() {
      this.$emit("close", this.reorderedItems);
    }
  }
});
</script>

<style lang="scss">
.reorder-modal {
  .reorder-items {
    display: flex;
    flex-direction: column;
    height: 50vh;
    width: 70vw;

    .reorder-item {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3em;
      border: 2px solid #ebebeb;
      border-bottom: none;

      &:last-child {
        border-bottom: 2px solid #ebebeb;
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
