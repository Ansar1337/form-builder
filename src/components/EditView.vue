<script setup>

import {computed, ref, watch} from "vue";
import {MetaField} from "../classes/MetaField.js";
import {useRoute} from "vue-router";
import router from "../router/router.js";
import {download, exportJSON, importJSON} from "../helpers/fileManager.js";

const obj = defineModel();

const fieldTypes = ref();
const selectedType = ref();
const fields = ref();
const attributes = ref();

const route = useRoute();
const objAddressSegments = ref();
const currentObj = ref();

let treeNode;
watch(
    [() => route.params.pathMatch, obj],
    ([newPath, newObj]) => {
      objAddressSegments.value = newPath ?? [];
      treeNode = newObj;
      for (let i = 0; i < objAddressSegments.value.length; i++) {
        treeNode = treeNode.getFieldById(objAddressSegments.value[i]);
      }
      fieldTypes.value = treeNode.getFieldTypes();
      selectedType.value = fieldTypes.value[0];
      fields.value = treeNode.getDynamicFields();
      attributes.value = treeNode.getAttributes();
      currentObj.value = treeNode;
    },
    {immediate: true}
);


function navigateToNextField(id) {
  router.push({
    name: 'Field View', params: {
      pathMatch: [...objAddressSegments.value, id]
    }
  });
}

/*
Можно отдельно сделать класс или функцию для создания филдсета,
в который будем помещать узлы с полями
 */

function addField(type) {
  const field = new MetaField();

  switch (type) {
    case "text": {
      field.addAttribute("type", "text");
      field.addAttribute("name", "text-field");
      field.addAttribute("placeholder", "");

      break;
    }
    case "number": {
      field.addAttribute("type", "number");
      field.addAttribute("name", "number-field");
      field.addAttribute("min", "0");
      field.addAttribute("max", "100");
      field.addAttribute("step", "0.5");
      break;
    }
    case "textarea": {
      field.addAttribute("type", "textarea");
      field.addAttribute("name", "textarea-field");
      break;
    }
    case "radio": {
      field.addAttribute("type", "radio");
      field.addAttribute("name", "radio-field");
      break;
    }
    case "checkbox": {
      field.addAttribute("type", "checkbox");
      field.addAttribute("name", "checkbox-field");
      break;
    }
    case "select": {
      field.addAttribute("type", "select");
      field.addAttribute("name", "select-field");

      field.setFieldTypes(["option"]);

      break;
    }
    case "fieldset": {
      field.addAttribute("type", "fieldset");
      field.addAttribute("name", "fieldset");

      field.setFieldTypes(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
      break;
    }
    default: {
      throw new Error("INCORRECT FIELD TYPE!");
    }
  }
  currentObj.value.addDynamicField(field);
}

</script>

<template>
<!--  {{ obj }}-->
<!--      {{currentObj}}-->
  <!--  1. Список атрибутов (attr list)-->
  <!--  2. Список динамических полей (dynamic field list)-->
  <!--  3. Кнопки в редакторе (control btns)-->
  <div class="field-wrapper">
    <!-- Список аттрибутов   -->

    <fieldset class="attr-list">
      <legend class="attr-list-legend">Список атрибутов</legend>
      <template v-for="(value, key) in attributes">
        <fieldset v-if="key!=='type'" class="field">
          <legend>{{ key }}</legend>
          <input
              :value="value"
              @input="e => attributes[key] = e.target.value"
          />
        </fieldset>
      </template>
    </fieldset>

    <!--Опциональный рендеринг, то есть v-if
    Условие: вложенность адресной строки. Например: /0 или /0/1/2 (ссылочность) и так далее
    Опциональная верстка включает в себя:
    1. Кнопки: Ok, Apply, Cancel. ВСЕГДА
    2. Редактируемые атрибуты у конктретного поля: name, type, и так далее-->


    <!--Список динамических полей-->

    <fieldset v-if="fieldTypes.length > 0" class="df-list">
      {{ fieldTypes }}
      <legend class="df-list-legend">Список Динамических полей</legend>
      <fieldset v-for="(item, key) in fields" :key="key" class="field field--dynamic">
        <button class="field-tag"
                @click="navigateToNextField(key)">
          {{ item.name || item.type }}
        </button>
        <button class="del-btn" @click="currentObj.removeDynamicField(key)"></button>
      </fieldset>

      <fieldset
          v-if="fieldTypes.length > 0"
          class="field field-types-wrapper"
      >
        <legend>Типы полей</legend>
        <div class="field-types-row">
          <select class="field-types-select" v-model="selectedType">
            <option v-for="type in fieldTypes" :key="type" :value="type">
              {{ type }}
            </option>
          </select>
          <div class="controls">
            <button class="btn-add" v-if="fieldTypes" @click="addField(selectedType)">+</button>
          </div>
        </div>
      </fieldset>
    </fieldset>

    <div v-if="objAddressSegments.length > 0" class="field-actions">
      <button @click="router.back()">Go Back</button>
    </div>

  </div>


</template>

<style scoped>

.field-wrapper {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  font-family: 'DM Mono', monospace;

}

.field {
  border: 1px solid #2a2d3a;
  border-radius: 6px;
  padding: 12px 10px;
  margin: 0;
  background: #13151f;
}

.attr-list {
  border: 1px solid cadetblue;
}

.attr-list-legend, .df-list-legend {
  color: darkslateblue;
}

.df-list {
  border: 1px solid cadetblue;
}

legend {
  font-size: 11px;
  font-weight: 500;
  color: #4f6ef7;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0 6px;
  margin-left: -4px;
}

.field input {
  width: 100%;
  background: transparent;
  border: 1px solid #3e3e3e;
  outline: none;
  color: #dce1f5;
  font-size: 13px;
  padding: 2px 3px;
  border-radius: 5px;
  box-sizing: border-box;
}

.field input::placeholder {
  color: #3d4258;
}

.field--dynamic {
  padding: 6px 10px;
  display: flex;
  justify-content: center;
  gap: 6px;
  /*padding: 6px 10px;*/
}

.field-tag {
  flex: 1;
  background: #1e2235;
  border: 1px solid #2e3350;
  border-radius: 4px;
  color: #8b97cc;
  font-size: 12px;
  padding: 3px 10px;
}

.field-tag:hover {
  background: #252b45;
  color: #dce1f5;
}

/* Field types section */
.field-types-wrapper {
  margin-top: 6px;
}

.field-types-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.field-types-select {
  flex: 1;
  background: #1a1d2e;
  border: 1px solid #2a2d3a;
  border-radius: 5px;
  color: #dce1f5;
  font-size: 12px;
  padding: 5px 8px;
  outline: none;
  cursor: pointer;
  padding-right: 28px;
}

.field-types-select option {
  background: #1a1d2e;
  color: #dce1f5;
}

/* ── Buttons ── */
.btn-add, .del-btn {
  width: 28px;
  height: 28px;
  border-radius: 5px;
  border: 1px solid #4f6ef7;
  background: transparent;
  color: #4f6ef7;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.del-btn {
  background-image: url(/trash-bin.svg);
  background-repeat: no-repeat;
  background-position: center;
}

.btn-add:hover {
  background: #4f6ef7;
  color: #fff;
}
</style>