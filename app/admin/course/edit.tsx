import { Edit, required, SimpleForm, TextInput } from 'react-admin';

export const CourseEdit = () => {
  return (
    <Edit title="Edit course" redirect="list">
      <SimpleForm>
        <TextInput source="id" label="ID" disabled />
        <TextInput source="title" validate={[required()]} label="Course title" />
        <TextInput source="imageSrc" validate={[required()]} label="Cover image URL" />
      </SimpleForm>
    </Edit>
  );
};
