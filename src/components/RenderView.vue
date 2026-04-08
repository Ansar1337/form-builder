<script setup>
import FieldNode from "./FieldNode.vue";

defineProps(["obj"]);
</script>

<template>
  <div class="render-attr">
     <FieldNode :field="obj" />
  </div>
</template>

<style scoped>
.render-attr {
  flex-grow: 1;
  border: 1px solid greenyellow;
}
</style>