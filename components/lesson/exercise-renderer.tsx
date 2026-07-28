import { EmptyState } from '@/components/element/page-state';
import { ChallengeWithOptions, ExerciseResponse } from '@/lib/types';

import { Conversation } from './exercises/conversation';
import { FillBlank } from './exercises/fill-blank';
import { Flashcard } from './exercises/flashcard';
import { FreeWriting } from './exercises/free-writing';
import { ImageChoice } from './exercises/image-choice';
import { ListenSelect } from './exercises/listen-select';
import { ListenWrite } from './exercises/listen-write';
import { Matching } from './exercises/matching';
import { MultiSelect } from './exercises/multi-select';
import { MultipleChoice } from './exercises/multiple-choice';
import { SentenceOrder } from './exercises/sentence-order';
import { Speaking } from './exercises/speaking';
import { Translation } from './exercises/translation';

type Props = {
  exercise: ChallengeWithOptions;
  response: ExerciseResponse;
  onChange: (value: ExerciseResponse) => void;
  disabled: boolean;
};
export function ExerciseRenderer(props: Props) {
  const optionTypes: ChallengeWithOptions['type'][] = [
    'SELECT',
    'ASSIST',
    'MULTI_SELECT',
    'LISTEN_SELECT',
    'IMAGE_CHOICE',
    'CONVERSATION',
  ];
  if (optionTypes.includes(props.exercise.type) && props.exercise.challengeOptions.length === 0) {
    return (
      <EmptyState
        compact
        title="Answer options are missing"
        description="This exercise is not configured correctly yet. Your progress has not been changed."
      />
    );
  }
  switch (props.exercise.type) {
    case 'MULTI_SELECT':
      return <MultiSelect {...props} />;
    case 'MATCHING':
      return <Matching {...props} />;
    case 'SENTENCE_ORDER':
      return <SentenceOrder {...props} />;
    case 'FILL_BLANK':
      return <FillBlank {...props} />;
    case 'TRANSLATION':
      return <Translation {...props} />;
    case 'LISTEN_SELECT':
      return <ListenSelect {...props} />;
    case 'LISTEN_WRITE':
      return <ListenWrite {...props} />;
    case 'IMAGE_CHOICE':
      return <ImageChoice {...props} />;
    case 'SPEAKING':
      return <Speaking {...props} />;
    case 'FLASHCARD':
      return <Flashcard {...props} />;
    case 'CONVERSATION':
      return <Conversation {...props} />;
    case 'FREE_WRITING':
      return <FreeWriting {...props} />;
    default:
      return <MultipleChoice {...props} />;
  }
}
