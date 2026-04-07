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
      <legend v-if="field.type==='fieldset'">{{ field.name }}</legend>
      <section v-for="(child, key) in children" :key="key">
        <FieldNode v-if="child.type==='fieldset'" :field="child"/>
        <label v-else-if="child.type === 'select'">{{ child.name }}
          <FieldNode :field="child"/>
        </label>

        <label v-else-if="child.type === 'text'">{{ child.name }} <input v-bind="child.attributes"></label>
        <label v-else-if="child.type === 'number'">{{ child.name }} <input v-bind="child.attributes"></label>
        <label v-else-if="child.type === 'textarea'">{{ child.name }} <textarea v-bind="child.attributes"/></label>
        <label v-else-if="child.type === 'radio'"> <input v-bind="child.attributes">{{ child.name }}</label>
        <label v-else-if="child.type === 'checkbox'"><input v-bind="child.attributes">{{ child.name }}</label>
        <label v-else-if="child.type === 'option'">{{ child.name }} <input v-bind="child.attributes"></label>

      </section>
    </component>


  </div>
</template>

<style scoped>
form, fieldset {
  background: #1a1d2e;
  border: 1px solid #2e3150;
  border-radius: 8px;
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

fieldset {
  border-color: #3a3f6e;
  padding: 16px 20px;
}

legend {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #4f6ef7;
  padding: 0 6px;
}

section {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px 0;
  border-bottom: 1px solid #adb2da;
}

label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: #8b93b0;
  cursor: pointer;
}
</style>