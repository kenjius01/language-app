import { Edit, NumberInput, ReferenceInput, required, SimpleForm, TextInput } from 'react-admin';

export const UnitEdit = () => {
  return (
    <Edit title="Edit unit" redirect="list">
      <SimpleForm>
        <NumberInput source="id" label="ID" disabled />
        <TextInput source="title" validate={[required()]} label="Unit title" />
        <TextInput source="description" validate={[required()]} label="Description" />
        <ReferenceInput source="courseId" reference="courses" label="Course" />
        <NumberInput source="order" validate={[required()]} label="Order" />
      </SimpleForm>
    </Edit>
  );
};
