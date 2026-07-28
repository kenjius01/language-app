import { Datagrid, List, NumberField, ReferenceField, SelectField, TextField } from 'react-admin';

import { exerciseTypeChoices } from './choices';

export const ChallengeList = () => {
  return (
    <List title="Exercises" sort={{ field: 'order', order: 'ASC' }} perPage={25}>
      <Datagrid rowClick="edit" bulkActionButtons={false}>
        <TextField source="id" label="ID" />
        <TextField source="question" label="Prompt" />
        <SelectField source="type" choices={exerciseTypeChoices} label="Exercise type" />
        <ReferenceField source="lessonId" reference="lessons" label="Lesson" />
        <NumberField source="order" label="Order" />
      </Datagrid>
    </List>
  );
};
