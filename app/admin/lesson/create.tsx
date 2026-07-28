import { Create, NumberInput, ReferenceInput, required, SimpleForm, TextInput } from 'react-admin';

export const LessonCreate = () => {
  return (
    <Create title="Create lesson" redirect="list">
      <SimpleForm>
        <TextInput source="title" validate={[required()]} label="Lesson title" />
        <ReferenceInput source="unitId" reference="units" label="Unit" />
        <NumberInput source="order" validate={[required()]} label="Order" />
      </SimpleForm>
    </Create>
  );
};
