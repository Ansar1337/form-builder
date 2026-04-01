<script setup>
const props = defineProps(["field"]);

const children = props.field.getDynamicFields();
</script>

<template>
<div>
<!-- логика для рендера (v-if, v-else)
    1. если "простое" поле то просто отрисовывем
    2. если fieldset то нужно добавить рекурсию для отрисовки его вложенности
    3. нужен маркер для fieldset, boolean, isFieldSet = child.type === "fieldset"-->
<!-- Простое поле -->
  <component v-if="['form', 'fieldset', 'select'].includes(field.type)" :is="field.type" v-bind="field.attributes">
      <legend v-if="field.type==='fieldset'">{{field.name}}</legend>
      <section v-for="(child, key) in children" :key="key">
        <FieldNode v-if="child.type==='fieldset'" :field="child"/>
        <label v-else-if="child.type === 'select'" >{{child.name}}<FieldNode :field="child"/></label>

        <label v-else-if="child.type === 'text'" >{{child.name}} <input v-bind="child.attributes"></label>
        <label v-else-if="child.type === 'number'" >{{child.name}} <input v-bind="child.attributes"></label>
        <label v-else-if="child.type === 'textarea'" >{{child.name}} <textarea v-bind="child.attributes"/></label>
        <label v-else-if="child.type === 'radio'" > <input v-bind="child.attributes">{{child.name}}</label>
        <label v-else-if="child.type === 'checkbox'" ><input v-bind="child.attributes">{{child.name}}</label>

      </section>
  </component>



</div>
</template>

<style scoped>

</style>