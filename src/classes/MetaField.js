export class MetaField {
    id;
    attributes = {};
    name = "";
    type = "";
    fieldTypes = [];
    dynamicFields = [];

    // сделать fieldSet для группировки полей и их создания

    // Methods for attributes
    constructor(fieldTypes = []) {
        this.fieldTypes = fieldTypes;
    }

    addAttribute(name = "", value = "") {
        switch (name) {
            case "name": {
                this.name = value;
                break;
            }
            case "type": {
                this.type = value;
                break;
            }
        }

         this.attributes[name] = value;
    }

    getAttributes() {
        return this.attributes;
    }

    getAttributeByName(name) {
        return this.attributes.find(el => el === name);
    }

    // Methods for dynamicFields
    addDynamicField(field = new MetaField()) {
        this.dynamicFields.push(field);
        return field;
    }

    removeDynamicField(index) {
        this.dynamicFields.splice(index, 1);
    }

    getDynamicField(index) {
        return this.dynamicFields[index];
    }

    swapDynamicFields(fieldOldIndex, fieldNewIndex) {
        if (this.dynamicFields[fieldOldIndex] && this.dynamicFields[fieldNewIndex]) {
            const oldValue = this.dynamicFields.splice(fieldOldIndex, 1)[0];

            this.dynamicFields.splice(fieldNewIndex, 0, oldValue);
        }
    }


    getDynamicFields() {
        return this.dynamicFields;
    }

    getFieldTypes() {
        return this.fieldTypes;
    }

    getFieldById(id) {
        return this.dynamicFields[id];
    }

    setFieldTypes(fieldTypes) {
        this.fieldTypes = fieldTypes;
    }
}