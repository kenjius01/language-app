import { Datagrid, List, TextField } from 'react-admin';

export const CourseList = () => {
  return (
    <List title="Courses" sort={{ field: 'id', order: 'ASC' }} perPage={25}>
      <Datagrid rowClick="edit" bulkActionButtons={false}>
        <TextField source="id" label="ID" />
        <TextField source="title" label="Course title" />
        <TextField source="imageSrc" label="Cover image" />
      </Datagrid>
    </List>
  );
};
