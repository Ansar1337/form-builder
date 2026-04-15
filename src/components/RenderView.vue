<script setup>
import FieldNode from "./FieldNode.vue";
import {onMounted, ref, useTemplateRef, watch} from "vue";

const props = defineProps(["obj"]);

/*const html = ref();*/

const html = useTemplateRef("html");

/*onMounted(()=>{
  watch(()=>html.value.children, ()=>{
    alert('!!!');
  });
});*/


function download(filename, content, type) {
  // превращаем строку в data: URL
  // encodeURIComponent для спецсимволов которые могут сломать ссылку
  const url = `data:${type};charset=utf-8,` + encodeURIComponent(content);
  // создаем ссылку
  const a = document.createElement("a");
  a.href = url; // путь ссылки
  a.download = filename; // название файла при скачивании
  a.click(); // скачивание при клике
}

function exportHTML() {
  download("form.html", html.value.innerHTML, "text/html");
}

function exportJSON() {
  download("form.json", JSON.stringify(props.obj.toJSON(), null, 2), "application/json");
}

// TODO
function importJSON(event) {
  const file = event.target.files[0];

  const reader = new FileReader();
  reader.onload = (e) => {
    const data = JSON.parse(e.target.result);
    // как использовать newObj?
    const newObj = props.obj.fromJSON(data);
  };
  reader.readAsText(file);
}
</script>

<template>
  <!--  {{ html?.innerHTML }}-->
  <div class="render-attr" ref="html">
    <FieldNode :field="obj"/>
  </div>

  <div class="controls">
    <button @click="exportHTML">Экспорт HTML</button>
    <button @click="exportJSON">Экспорт JSON</button>

    <label class="import-btn">
      Импорт JSON
      <input type="file" accept=".json" @change="importJSON" />
    </label>
  </div>
</template>

<style scoped>
.render-attr {
  flex-grow: 1;
  border: 1px solid greenyellow;
}
</style>