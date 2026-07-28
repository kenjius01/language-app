'use client';

import QuizRounded from '@mui/icons-material/QuizRounded';
import SchoolRounded from '@mui/icons-material/SchoolRounded';
import SegmentRounded from '@mui/icons-material/SegmentRounded';
import TopicRounded from '@mui/icons-material/TopicRounded';
import TranslateRounded from '@mui/icons-material/TranslateRounded';
import simpleRestProvider from 'ra-data-simple-rest';
import { Admin, type DataProvider, Resource } from 'react-admin';

import { ChallengeCreate } from './challenge/create';
import { ChallengeEdit } from './challenge/edit';
import { ChallengeList } from './challenge/list';
import { ChallengeOptionCreate } from './challengeOption/create';
import { ChallengeOptionEdit } from './challengeOption/edit';
import { ChallengeOptionList } from './challengeOption/list';
import { CourseCreate } from './course/create';
import { CourseEdit } from './course/edit';
import { CourseList } from './course/list';
import { AdminDashboard } from './dashboard';
import { AdminLayout } from './layout-shell';
import { LessonCreate } from './lesson/create';
import { LessonEdit } from './lesson/edit';
import { LessonList } from './lesson/list';
import { adminDarkTheme, adminLightTheme } from './theme';
import { UnitCreate } from './unit/create';
import { UnitEdit } from './unit/edit';
import { UnitList } from './unit/list';

const restDataProvider = simpleRestProvider('/api');
const dataProvider: DataProvider = {
  ...restDataProvider,
  getList: async (resource, params) => {
    const result = await restDataProvider.getList(resource, params);
    const total = Number.isFinite(result.total) ? result.total : result.data.length;

    return { ...result, total };
  },
};

const App = () => {
  return (
    <Admin
      dataProvider={dataProvider}
      dashboard={AdminDashboard}
      layout={AdminLayout}
      title="Lingo Admin"
      requireAuth={false}
      theme={adminLightTheme}
      darkTheme={adminDarkTheme}
      defaultTheme="light"
      disableTelemetry
    >
      <Resource
        name="courses"
        list={CourseList}
        create={CourseCreate}
        edit={CourseEdit}
        recordRepresentation="title"
        icon={TranslateRounded}
        options={{ label: 'Courses' }}
      />
      <Resource
        name="units"
        list={UnitList}
        create={UnitCreate}
        edit={UnitEdit}
        recordRepresentation="title"
        icon={TopicRounded}
        options={{ label: 'Units' }}
      />
      <Resource
        name="lessons"
        list={LessonList}
        create={LessonCreate}
        edit={LessonEdit}
        recordRepresentation="title"
        icon={SchoolRounded}
        options={{ label: 'Lessons' }}
      />
      <Resource
        name="challenges"
        list={ChallengeList}
        create={ChallengeCreate}
        edit={ChallengeEdit}
        recordRepresentation="question"
        icon={QuizRounded}
        options={{ label: 'Exercises' }}
      />
      <Resource
        name="challengeOptions"
        list={ChallengeOptionList}
        create={ChallengeOptionCreate}
        edit={ChallengeOptionEdit}
        recordRepresentation="text"
        icon={SegmentRounded}
        options={{ label: 'Answer options' }}
      />
    </Admin>
  );
};

export default App;
