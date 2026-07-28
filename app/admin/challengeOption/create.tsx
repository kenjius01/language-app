import {
  BooleanInput,
  Create,
  NumberInput,
  ReferenceInput,
  required,
  SimpleForm,
  TextInput,
} from 'react-admin';

export const ChallengeOptionCreate = () => {
  return (
    <Create title="Create answer option" redirect="list">
      <SimpleForm>
        <TextInput source="text" validate={[required()]} label="Answer text" />
        <BooleanInput source="correct" label="Correct option" />
        <ReferenceInput source="challengeId" reference="challenges" label="Exercise" />
        <NumberInput source="order" validate={[required()]} min={1} label="Display order" />
        <TextInput source="imageSrc" label="Image URL" />
        <TextInput source="audioSrc" label="Audio URL" />
      </SimpleForm>
    </Create>
  );
};
