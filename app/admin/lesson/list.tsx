import { Datagrid, List, NumberField, ReferenceField, TextField } from 'react-admin';

export const LessonList = () => {
  return (
    <List title="Lessons" sort={{ field: 'order', order: 'ASC' }} perPage={25}>
      <Datagrid rowClick="edit" bulkActionButtons={false}>
        <TextField source="id" label="ID" />
        <TextField source="title" label="Lesson title" />
        <ReferenceField source="unitId" reference="units" label="Unit" />
        <NumberField source="order" label="Order" />
      </Datagrid>
    </List>
  );
};
