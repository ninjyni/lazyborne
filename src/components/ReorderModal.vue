<template>
  <AppModal>
    <template #header>
      Reorder turns
    </template>
    <template #body>
      <span v-for="(item, index) in items" :key="item + index">
        {{ item }}
      </span>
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
  name: "ReorderModal",
  components: {
    AppModal
  },
  props: {
    items: Array
  },
  methods: {
    close() {
      this.$emit("close");
    }
  }
});
</script>

<style lang="scss">
// FIXME: extract button styles to common component or something
.btn-ok {
  border-radius: 5%;
  height: 3em;
  width: 7em;
  margin-top: 2em;
  border: none;
  background-color: #0f7173;
  color: lightgrey;
}
</style>
