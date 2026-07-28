import {
  BooleanInput,
  Create,
  NumberInput,
  ReferenceInput,
  required,
  SelectInput,
  SimpleForm,
  TextInput,
} from 'react-admin';

import { exerciseTypeChoices } from './choices';

export const ChallengeCreate = () => {
  return (
    <Create title="Create exercise" redirect="list">
      <SimpleForm>
        <TextInput source="question" validate={[required()]} label="Question or prompt" multiline />
        <SelectInput
          source="type"
          choices={exerciseTypeChoices}
          validate={[required()]}
          label="Exercise type"
        />
        <ReferenceInput source="lessonId" reference="lessons" label="Lesson" />
        <NumberInput source="order" validate={[required()]} label="Order" />
        <TextInput source="instruction" label="Instruction" />
        <TextInput source="explanation" label="Answer explanation" multiline />
        <TextInput source="hint" label="Hint" />
        <TextInput source="audioSrc" label="Audio URL" />
        <NumberInput source="difficulty" min={1} max={5} defaultValue={1} />
        <BooleanInput source="allowSkip" label="Allow learner to skip" />
      </SimpleForm>
    </Create>
  );
};
