export class MetaField {
    id;
    attributes = {};
    fieldTypes = [];
    dynamicFields = [];

    // сделать fieldSet для группировки полей и их создания

    // Methods for attributes
    constructor(fieldTypes = []) {
        this.fieldTypes = fieldTypes;
    }

    addAttribute(name = "", value = "") {
        this.attributes[name] = value;
    }

    getAttributes() {
        return this.attributes;
    }

    get name() {
        return this.attributes.name ?? '';
    }

    get type() {
        return this.attributes.type ?? '';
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

    // JSON
    // toJSON() {
    //     return {
    //         name: this.name,
    //         type: this.type,
    //         attributes: this.attributes,
    //         fieldTypes: this.fieldTypes,
    //         fields: this.getDynamicFields().map(f => f.toJSON())
    //     };
    // }

    static fromJSON(data) {
        const field = new MetaField();
        field.attributes = data.attributes ?? {};
        field.fieldTypes = data.fieldTypes ?? [];
        field.dynamicFields = (data.dynamicFields ?? []).map(f => MetaField.fromJSON(f));
        return field;
    }
}