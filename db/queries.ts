import { cache } from 'react';

import db from './drizzle';

export const getCourses = cache(async () => {
  const res = await db.query.courses.findMany();
  return res;
});
