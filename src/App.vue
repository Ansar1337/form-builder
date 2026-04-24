<script setup>

import EditView from "./components/EditView.vue";
import {MetaField} from "./classes/MetaField.js";
import RenderView from "./components/RenderView.vue";
import {onMounted, ref, watch} from "vue";
import {exportJSON, importJSON} from "./helpers/fileManager.js";
import Task from "./components/task.vue";

/*const obj = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
obj.addAttribute("id", "form_id");
obj.addAttribute("class", "");
obj.addAttribute("action", "");
obj.addAttribute("method", "get");
obj.addAttribute("type", "form");
obj.addAttribute("name", "unnamed");*/

const reactiveObj = ref({});

function initDefaultObj() {
  const newObj = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);

  newObj.addAttribute("id", "form_id");
  newObj.addAttribute("class", "");
  newObj.addAttribute("action", "");
  newObj.addAttribute("method", "get");
  newObj.addAttribute("type", "form");
  newObj.addAttribute("name", "unnamed");

  return newObj;
}

//Fiedlset1
/*const fieldSet1 = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
fieldSet1.addAttribute("id", "id_000");
fieldSet1.addAttribute("type", "fieldset");
fieldSet1.addAttribute("name", "fs1");
obj.addDynamicField(fieldSet1);

//Fiedlset2
const fieldSet2 = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
fieldSet2.addAttribute("id", "id_000");
fieldSet2.addAttribute("type", "fieldset");
fieldSet2.addAttribute("name", "fs2");
fieldSet1.addDynamicField(fieldSet2);

// Field1 (text)
const field1 = new MetaField();
field1.addAttribute("id", "id_000");
field1.addAttribute("type", "text");
field1.addAttribute("name", "text-field");
field1.addAttribute("value", "");
field1.addAttribute("placeholder", "placeholder");
fieldSet2.addDynamicField(field1);

// Field2 (number)
const field2 = new MetaField();
field2.addAttribute("id", "id_001");
field2.addAttribute("type", "number");
field2.addAttribute("name", "number-field");
field2.addAttribute("value", "");
field2.addAttribute("placeholder", "placeholder");
fieldSet2.addDynamicField(field2);

// Field3 (textarea)
const field3 = new MetaField();
field3.addAttribute("id", "id_002");
field3.addAttribute("type", "textarea");
field3.addAttribute("name", "textarea-field");
field3.addAttribute("value", "");
field3.addAttribute("placeholder", "placeholder");
fieldSet2.addDynamicField(field3);

// Field4 (radio)
const field4 = new MetaField();
field4.addAttribute("id", "id_003");
field4.addAttribute("type", "radio");
field4.addAttribute("name", "radio-field");
field4.addAttribute("value", "");
field4.addAttribute("placeholder", "placeholder");
fieldSet2.addDynamicField(field4);

// Field5 (checkbox)
const field5 = new MetaField();
field5.addAttribute("id", "id_004");
field5.addAttribute("type", "checkbox");
field5.addAttribute("name", "checkbox-field");
field5.addAttribute("value", "");
field5.addAttribute("placeholder", "placeholder");
fieldSet2.addDynamicField(field5);

// Field6 (select)
const field6 = new MetaField(["option"]);
field6.addAttribute("id", "id_005");
field6.addAttribute("type", "select");
field6.addAttribute("name", "select-field");
fieldSet2.addDynamicField(field6);

// Options
const option1 = new MetaField();
option1.addAttribute("id", "id_0");
option1.addAttribute("type", "option");
option1.addAttribute("name", "option-1");
option1.addAttribute("value", "111");

const option2 = new MetaField();
option2.addAttribute("id", "id_1");
option2.addAttribute("type", "option");
option2.addAttribute("name", "option-2");
option2.addAttribute("selected", "true");
option2.addAttribute("value", "222");

field6.addDynamicField(option1);
field6.addDynamicField(option2);*/

function importJSONEdit(obj) {
  importJSON(obj).then(data => {
    reactiveObj.value = MetaField.fromJSON(data);
  });
}

function reset() {
  reactiveObj.value = initDefaultObj();
}

watch(reactiveObj, () => {
      localStorage.setItem("form", JSON.stringify(reactiveObj.value));
    },
    {deep: true}
);

onMounted(() => {
  const data = JSON.parse(localStorage.getItem("form"));
  if (data) {
    reactiveObj.value = MetaField.fromJSON(data);
  } else {
    reset();
  }
});

</script>

<template>
  <!--1. Кнопка для удаления полей в редакторе
      2. Методы для экспорта/импорта файла в формате JSON-->
  <div class="container">
    <div>
      <router-view v-model="reactiveObj"/>
      <div class="controls">
        <button @click="exportJSON(reactiveObj)">Экспорт JSON</button>

        <label class="import-btn">
          Импорт JSON
          <input type="file" accept=".json" @change="importJSONEdit"/>
        </label>

        <button @click="reset">Сброс</button>
      </div>
    </div>

    <RenderView :obj="reactiveObj"/>
  </div>

  <!--  <EditView v-model="obj"/>-->
</template>

<style scoped>
.container {
  display: flex;
  gap: 20px;
  min-width: 70vw;
}
</style>
