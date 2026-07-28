import { Edit, NumberInput, ReferenceInput, required, SimpleForm, TextInput } from 'react-admin';

export const LessonEdit = () => {
  return (
    <Edit title="Edit lesson" redirect="list">
      <SimpleForm>
        <TextInput source="title" validate={[required()]} label="Lesson title" />
        <ReferenceInput source="unitId" reference="units" label="Unit" />
        <NumberInput source="order" validate={[required()]} label="Order" />
      </SimpleForm>
    </Edit>
  );
};
