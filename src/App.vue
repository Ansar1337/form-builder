<script setup>

import EditView from "./components/EditView.vue";
import {MetaField} from "./classes/MetaField.js";

const obj = new MetaField(["text", "number", "textarea", "radio", "checkbox", "select", "fieldset"]);
obj.addAttribute("id", "123");
obj.addAttribute("class", "");
obj.addAttribute("action", "");
obj.addAttribute("method", "get");

// Test field
const field1 = new MetaField(["number", "radio", "text"]);
field1.addAttribute("id", "000");
field1.addAttribute("type", "text");
obj.addDynamicField(field1);
</script>

<template>
  <router-view v-model="obj"/>
  <!--  <EditView v-model="obj"/>-->
</template>

<style scoped>

</style>
