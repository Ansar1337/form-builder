<script setup>
import FieldNode from "./FieldNode.vue";
import {nextTick, onMounted, ref, useTemplateRef, watch} from "vue";
import copy from 'copy-to-clipboard';
import xmlFormat from 'xml-formatter';
import {download} from "../helpers/fileManager.js";

const props = defineProps(["obj"]);

const html = useTemplateRef("html");
const innerHtml = ref('');
const flag = ref(true);

watch(props.obj, async () => {
  await nextTick();
  innerHtml.value = xmlFormat(html.value?.innerHTML);
}, {
  immediate: true
});

function exportHTML() {
  download("form.html", innerHtml.value, "text/html");
}

/*async function changeFormat(obj) {
  await nextTick();

}*/
//
function updateClipboard(newClip) {
  copy(newClip);
}

</script>

<template>
  <!--  {{ html?.innerHTML }}-->
  <!--  {{innerHtml}}-->
  <div class="render-attr" ref="html">
    <FieldNode v-if="flag" :field="obj"/>
    <section v-else>
      <pre>
       {{ innerHtml }}
      </pre>
    </section>
  </div>

  <div class="controls">
    <button @click="exportHTML">Экспорт HTML</button>
    <button @click="flag = !flag">Change Format</button>
    <button @click="updateClipboard(innerHtml)">Копировать</button>
  </div>


  <!--1. Рендер
      2. HTML-->

</template>

<style scoped>
.render-attr {
  flex-grow: 1;
  border: 1px solid greenyellow;
  max-width: 450px;
  max-height: 450px;
  overflow-y: auto;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

button {
  width: 150px
}

</style>