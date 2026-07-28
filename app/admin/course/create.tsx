import { Create, required, SimpleForm, TextInput } from 'react-admin';

export const CourseCreate = () => {
  return (
    <Create title="Create course" redirect="list">
      <SimpleForm>
        <TextInput source="title" validate={[required()]} label="Course title" />
        <TextInput source="imageSrc" validate={[required()]} label="Cover image URL" />
      </SimpleForm>
    </Create>
  );
};
