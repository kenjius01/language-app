import { BooleanField, Datagrid, List, NumberField, ReferenceField, TextField } from 'react-admin';

export const ChallengeOptionList = () => {
  return (
    <List title="Answer options" sort={{ field: 'order', order: 'ASC' }} perPage={25}>
      <Datagrid rowClick="edit" bulkActionButtons={false}>
        <NumberField source="id" label="ID" />
        <TextField source="text" label="Answer text" />
        <BooleanField source="correct" label="Correct" />
        <ReferenceField source="challengeId" reference="challenges" label="Exercise" />
        <NumberField source="order" label="Order" />
        <TextField source="imageSrc" label="Image" />
        <TextField source="audioSrc" label="Audio" />
      </Datagrid>
    </List>
  );
};
