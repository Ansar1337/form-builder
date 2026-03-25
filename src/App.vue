<script setup>

import EditView from "./components/EditView.vue";
import {MetaField} from "./classes/MetaField.js";

const obj = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
obj.addAttribute("id", "id_123");
obj.addAttribute("class", "");
obj.addAttribute("action", "");
obj.addAttribute("method", "get");

// Test field
const field1 = new MetaField();
field1.addAttribute("id", "id_000");
field1.addAttribute("type", "text");
field1.addAttribute("name", "defaultName");
field1.addAttribute("value", "");
field1.addAttribute("placeholder", "placeholder");
obj.addDynamicField(field1);
</script>

<template>
  <router-view v-model="obj"/>
  <!--  <EditView v-model="obj"/>-->
</template>

<style scoped>

</style>
