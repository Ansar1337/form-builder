<script setup>
import FieldNode from "./FieldNode.vue";
import {onMounted, ref, useTemplateRef, watch} from "vue";

defineProps(["obj"]);

const html = ref();

onMounted(()=>{
  watch(()=>html.value.children, ()=>{
    alert('!!!');
  });
});

</script>

<template>
  {{html?.innerHTML}}
  <div class="render-attr" ref="html">
    <FieldNode :field="obj"/>
  </div>
</template>

<style scoped>
.render-attr {
  flex-grow: 1;
  border: 1px solid greenyellow;
}
</style>