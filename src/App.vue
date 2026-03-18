<script setup>
import {MetaField} from "./classes/MetaField.js";
import {ref} from "vue";

const obj = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
obj.addAttribute("id", "");
obj.addAttribute("class", "");
obj.addAttribute("action", "");
obj.addAttribute("method", "get");


const fieldTypes = obj.getFieldTypes();
const selectedType = ref(fieldTypes[0]);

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

      field.setFieldTypes(fieldTypes);
      break;
    }
    default: {
      throw new Error("INCORRECT FIELD TYPE!");
    }
  }
  obj.addDynamicField(field);
}

/*
1. Вложенность внутри интерфейса. Настройка полей и fieldset происходит внутри
2. Настройка fieldset происходит в отдельном окне для редактирования. Навигация туда происходит через кнопку
* */

const field1 = new MetaField(fieldTypes);
field1.addAttribute("type", "text");
field1.addAttribute("name", "field1");
obj.addDynamicField(field1);
//
// const field2 = obj.createDynamicField();
// field2.addAttribute("name", "field2");
// field2.addAttribute("type", "number");
// field2.addAttribute("min", "0");
// field2.addAttribute("max", "100");
// field2.addAttribute("step", "0.5");

const defaultSchemas = {
  radiogroup: {},
  select: {},
  checkgroup: {}
}

//
// const outerSchema = {
//   attributes: [{
//     name: "",
//     value: ""
//   }],
//   dynamicFields: [{
//     fields:[
//       {
//         type:"",
//         schema: {},
//         name:"",
//         value:"",
//         required:"",
//       }
//     ],
//     fieldTypes:[
//         "text", "number",
//     ]
//   }],
//   controlButtons: false
// }

</script>

<template>
  <!--  {{ obj.getAttributes() }}-->
  <div class="field-wrapper">
    <fieldset v-for="item in obj.getAttributes()" class="field">
      <legend>{{ item.name }}</legend>
      <input :value="item.value"
             @input="e => item.value = e.target.value">
    </fieldset>

    <fieldset v-for="item in obj.getDynamicFields()">
      <button>{{ item.name || item.type }}</button>
    </fieldset>

    <!--кнопка плюс и кнопка минус-->


    <!--// Dropdown-->
    <fieldset v-if="fieldTypes.length > 0"
              class="field-types-wrapper">
      <!--      {{obj.getFieldTypes()}}-->
      <legend>Типы полей</legend>
      <select class="field-types-select" v-model="selectedType">
        <option v-for="type in fieldTypes"
                :key="type"
                :value="type">
          {{ type }}
        </option>
      </select>
      <div class="controls">
        <button
            v-if="fieldTypes" @click="addField(selectedType)">+
        </button>
      </div>
    </fieldset>

  </div>

  <div>

  </div>


  <!--  <div class="form-wrapper">

      <div class="form-cards">
        <input type="text" class="form-input" placeholder="FormAttr1">
        <input type="text" class="form-input" placeholder="FormAttr2">
      </div>

      <div class="form-fields">
        <input type="text" class="form-input" placeholder="Name:Login">

        <div class="form-field-types">
          <div class="types-title">Типы полей</div>
          <div>Text</div>
          <div>Number</div>
          <div>TextArea</div>
          <div>Radio</div>
        </div>
      </div>

      <button>+</button>
    </div>-->
</template>

<style scoped>

.field-wrapper {
  display: flex;
  flex-direction: column;
}


fieldset {
  border: 1px solid;
}

legend {
  color: #747bff;
}


input {
  text-align: center;
}
</style>
