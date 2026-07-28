import { Datagrid, List, ReferenceField, TextField } from 'react-admin';

export const UnitList = () => {
  return (
    <List title="Units" sort={{ field: 'order', order: 'ASC' }} perPage={25}>
      <Datagrid rowClick="edit" bulkActionButtons={false}>
        <TextField source="id" label="ID" />
        <TextField source="title" label="Unit title" />
        <TextField source="description" label="Description" />
        <ReferenceField source="courseId" reference="courses" label="Course" />
        <TextField source="order" label="Order" />
      </Datagrid>
    </List>
  );
};
