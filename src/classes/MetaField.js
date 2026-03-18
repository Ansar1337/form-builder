import {ref} from "vue";

export class MetaField {
    attributes = ref([]);
    name = ref("");
    type = ref("");
    #fieldTypes = ref([]);
    #dynamicFields = ref([]);

    // сделать fieldSet для группировки полей и их создания

    // Methods for attributes
    constructor(fieldTypes) {
        this.#fieldTypes.value = fieldTypes;
    }

    addAttribute(name = "", value = "") {
        switch (name) {
            case "name": {
                this.name.value = value;
                break;
            }
            case "type": {
                this.type.value = value;
                break;
            }
        }

        this.attributes.value.push({name, value});
    }

    getAttributes() {
        return this.attributes.value;
    }

    // Methods for dynamicFields
    addDynamicField(field = new MetaField()) {
        this.#dynamicFields.value.push(field);
        return field;
    }

    removeDynamicField(index) {
        this.#dynamicFields.value.splice(index, 1);
    }

    getDynamicField(index) {
        return this.#dynamicFields.value[index];
    }

    swapDynamicFields(fieldOldIndex, fieldNewIndex) {
        if (this.#dynamicFields.value[fieldOldIndex] && this.#dynamicFields.value[fieldNewIndex]) {
            const oldValue = this.#dynamicFields.value.splice(fieldOldIndex, 1)[0];

            this.#dynamicFields.value.splice(fieldNewIndex, 0, oldValue);
        }
    }

    getDynamicFields() {
        return this.#dynamicFields.value;
    }

    getFieldTypes() {
        return this.#fieldTypes.value;
    }

    setFieldTypes(fieldTypes) {
        this.#fieldTypes.value = fieldTypes;
    }
}