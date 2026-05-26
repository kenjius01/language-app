import 'dotenv/config';

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

import * as schema from '@/db/schema';

const sql = neon(process.env.DATABASE_URL!);

const db = drizzle(sql, { schema });

const main = async () => {
  try {
    console.log('seeding database');
    await db.delete(schema.courses);
    await db.delete(schema.userProgress);
    await db.delete(schema.units);
    await db.delete(schema.lessons);
    await db.delete(schema.challenges);
    await db.delete(schema.challengeOptions);
    await db.delete(schema.challengeProgress);

    await db.insert(schema.courses).values([
      {
        id: 1,
        title: 'Spanish for Beginners',
        imageSrc: '/es.svg',
      },
      {
        id: 2,
        title: 'Japanese',
        imageSrc: '/jp.svg',
      },
      {
        id: 3,
        title: 'French for Beginners',
        imageSrc: '/fr.svg',
      },
      {
        id: 4,
        title: 'Italian for Beginners',
        imageSrc: '/it.svg',
      },
      // {
      //   id: 5,
      //   title: 'Croatian for Beginners',
      //   imageSrc: '/hr.svg',
      // },
    ]);

    await db.insert(schema.units).values([
      {
        id: 1,
        title: 'Unit 1: Basics',
        description:
          'Learn the basics of Spanish, including greetings, common phrases, and essential vocabulary.',
        courseId: 1,
        order: 1,
      },
    ]);
    await db.insert(schema.lessons).values([
      {
        id: 1,
        title: 'Lesson 1: Nouns',
        unitId: 1,
        order: 1,
      },
      {
        id: 2,
        title: 'Lesson 2: Verbs',
        unitId: 1,
        order: 2,
      },
      {
        id: 3,
        title: 'Lesson 3: Adjectives',
        unitId: 1,
        order: 3,
      },
      {
        id: 4,
        title: 'Lesson 4: Adverbs',
        unitId: 1,
        order: 4,
      },
      {
        id: 5,
        title: 'Lesson 5: Phrases',
        unitId: 1,
        order: 5,
      },
    ]);
    await db.insert(schema.challenges).values([
      {
        id: 1,
        lessonId: 1,
        order: 1,
        type: 'SELECT',
        question: 'Which one of these is the "the man"?',
      },
    ]);
    await db.insert(schema.challengeOptions).values([
      {
        id: 1,
        challengeId: 1,
        imageSrc: '/man.svg',
        correct: true,
        order: 1,
        text: 'El hombre',
        audioSrc: '/es_man.mp3',
      },
      {
        id: 2,
        challengeId: 1,
        imageSrc: '/woman.svg',
        correct: false,
        order: 2,
        text: 'La mujer',
        audioSrc: '/es_woman.mp3',
      },
      {
        id: 3,
        challengeId: 1,
        imageSrc: '/robot.svg',
        correct: false,
        order: 3,
        text: 'El robot',
        audioSrc: '/es_robot.mp3',
      },
    ]);

    console.log('seeding finished!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw new Error('Failed to seed database');
  }
};
main();
