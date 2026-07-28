import 'dotenv/config';

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';

import * as schema from '../db/schema';

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const main = async () => {
  try {
    console.log('Seeding database');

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
        title: 'Spanish',
        imageSrc: '/es.svg',
      },
      {
        id: 2,
        title: 'Italian',
        imageSrc: '/it.svg',
      },
      {
        id: 3,
        title: 'French',
        imageSrc: '/fr.svg',
      },
      {
        id: 4,
        title: 'Croatian',
        imageSrc: '/hr.svg',
      },
    ]);

    await db.insert(schema.units).values([
      {
        id: 1,
        courseId: 1, // Spanish
        title: 'Unit 1',
        description: 'Learn the basics of Spanish',
        order: 1,
      },
    ]);

    await db.insert(schema.lessons).values([
      {
        id: 1,
        unitId: 1, // Unit 1 (Learn the basics...)
        order: 1,
        title: 'Nouns',
      },
      {
        id: 2,
        unitId: 1, // Unit 1 (Learn the basics...)
        order: 2,
        title: 'Verbs',
      },
      {
        id: 3,
        unitId: 1, // Unit 1 (Learn the basics...)
        order: 3,
        title: 'Verbs',
      },
      {
        id: 4,
        unitId: 1, // Unit 1 (Learn the basics...)
        order: 4,
        title: 'Verbs',
      },
      {
        id: 5,
        unitId: 1, // Unit 1 (Learn the basics...)
        order: 5,
        title: 'Verbs',
      },
    ]);

    await db.insert(schema.challenges).values([
      {
        id: 1,
        lessonId: 1, // Nouns
        type: 'SELECT',
        order: 1,
        question: 'Which one of these is the "the man"?',
      },
      {
        id: 2,
        lessonId: 1, // Nouns
        type: 'ASSIST',
        order: 2,
        question: '"the man"',
      },
      {
        id: 3,
        lessonId: 1, // Nouns
        type: 'SELECT',
        order: 3,
        question: 'Which one of these is the "the robot"?',
      },
    ]);

    await db.insert(schema.challenges).values([
      {
        id: 7,
        lessonId: 1,
        type: 'MULTI_SELECT',
        order: 4,
        question: 'Select both greetings',
        instruction: 'Choose every correct answer',
        explanation: 'Hola and buenos días are greetings.',
      },
      {
        id: 8,
        lessonId: 1,
        type: 'SENTENCE_ORDER',
        order: 5,
        question: 'Build: I am a student',
        correctAnswer: ['Yo', 'soy', 'estudiante'],
        explanation: 'Spanish commonly keeps this subject–verb–noun order.',
      },
      {
        id: 9,
        lessonId: 1,
        type: 'FILL_BLANK',
        order: 6,
        question: '___ means hello',
        correctAnswer: ['hola'],
        hint: 'A common Spanish greeting',
      },
      {
        id: 10,
        lessonId: 1,
        type: 'TRANSLATION',
        order: 7,
        question: 'Yo soy estudiante',
        instruction: 'Translate into English',
        correctAnswer: ['I am a student'],
        allowSkip: true,
      },
      {
        id: 11,
        lessonId: 1,
        type: 'LISTEN_WRITE',
        order: 8,
        question: 'Write what you hear',
        audioSrc: '/es_man.mp3',
        correctAnswer: ['el hombre'],
      },
      { id: 12, lessonId: 1, type: 'IMAGE_CHOICE', order: 9, question: 'Choose the robot' },
      {
        id: 13,
        lessonId: 1,
        type: 'SPEAKING',
        order: 10,
        question: 'Say “el hombre”',
        correctAnswer: ['el hombre'],
        allowSkip: true,
      },
      {
        id: 14,
        lessonId: 1,
        type: 'FLASHCARD',
        order: 11,
        question: 'la mujer',
        correctAnswer: 'the woman',
      },
      { id: 15, lessonId: 1, type: 'CONVERSATION', order: 12, question: 'Hola, ¿cómo estás?' },
      {
        id: 16,
        lessonId: 1,
        type: 'FREE_WRITING',
        order: 13,
        question: 'Introduce yourself in Spanish',
        correctAnswer: ['hola soy estudiante'],
        difficulty: 2,
      },
      {
        id: 17,
        lessonId: 1,
        type: 'MATCHING',
        order: 14,
        question: 'Match each word',
        correctAnswer: { hombre: 'man', mujer: 'woman' },
      },
      {
        id: 18,
        lessonId: 1,
        type: 'LISTEN_SELECT',
        order: 15,
        question: 'Choose what you hear',
        audioSrc: '/es_robot.mp3',
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      { challengeId: 7, text: 'hola', correct: true, order: 1 },
      { challengeId: 7, text: 'buenos días', correct: true, order: 2 },
      { challengeId: 7, text: 'adiós', correct: false, order: 3 },
      { challengeId: 8, text: 'Yo', correct: false, order: 1 },
      { challengeId: 8, text: 'soy', correct: false, order: 2 },
      { challengeId: 8, text: 'estudiante', correct: false, order: 3 },
      { challengeId: 12, text: 'el hombre', imageSrc: '/man.svg', correct: false, order: 1 },
      { challengeId: 12, text: 'el robot', imageSrc: '/robot.svg', correct: true, order: 2 },
      { challengeId: 15, text: 'Estoy bien, gracias.', correct: true, order: 1 },
      { challengeId: 15, text: 'Me llamo mesa.', correct: false, order: 2 },
      { challengeId: 18, text: 'el robot', correct: true, order: 1 },
      { challengeId: 18, text: 'la mujer', correct: false, order: 2 },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 4,
        imageSrc: '/man.svg',
        correct: true,
        text: 'el hombre',
        audioSrc: '/es_man.mp3',
        order: 1,
      },
      {
        challengeId: 4,
        imageSrc: '/woman.svg',
        correct: false,
        text: 'la mujer',
        audioSrc: '/es_woman.mp3',
        order: 2,
      },
      {
        challengeId: 4,
        imageSrc: '/robot.svg',
        correct: false,
        text: 'el robot',
        audioSrc: '/es_robot.mp3',
        order: 3,
      },
      { challengeId: 5, correct: true, text: 'el hombre', audioSrc: '/es_man.mp3', order: 1 },
      { challengeId: 5, correct: false, text: 'la mujer', audioSrc: '/es_woman.mp3', order: 2 },
      { challengeId: 5, correct: false, text: 'el robot', audioSrc: '/es_robot.mp3', order: 3 },
      {
        challengeId: 6,
        imageSrc: '/man.svg',
        correct: false,
        text: 'el hombre',
        audioSrc: '/es_man.mp3',
        order: 1,
      },
      {
        challengeId: 6,
        imageSrc: '/woman.svg',
        correct: false,
        text: 'la mujer',
        audioSrc: '/es_woman.mp3',
        order: 2,
      },
      {
        challengeId: 6,
        imageSrc: '/robot.svg',
        correct: true,
        text: 'el robot',
        audioSrc: '/es_robot.mp3',
        order: 3,
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 1, // Which one of these is "the man"?
        imageSrc: '/man.svg',
        correct: true,
        text: 'el hombre',
        audioSrc: '/es_man.mp3',
        order: 1,
      },
      {
        challengeId: 1,
        imageSrc: '/woman.svg',
        correct: false,
        text: 'la mujer',
        audioSrc: '/es_woman.mp3',
        order: 2,
      },
      {
        challengeId: 1,
        imageSrc: '/robot.svg',
        correct: false,
        text: 'el robot',
        audioSrc: '/es_robot.mp3',
        order: 3,
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 2, // "the man"?
        correct: true,
        text: 'el hombre',
        audioSrc: '/es_man.mp3',
        order: 1,
      },
      {
        challengeId: 2,
        correct: false,
        text: 'la mujer',
        audioSrc: '/es_woman.mp3',
        order: 2,
      },
      {
        challengeId: 2,
        correct: false,
        text: 'el robot',
        audioSrc: '/es_robot.mp3',
        order: 3,
      },
    ]);

    await db.insert(schema.challengeOptions).values([
      {
        challengeId: 3, // Which one of these is the "the robot"?
        imageSrc: '/man.svg',
        correct: false,
        text: 'el hombre',
        audioSrc: '/es_man.mp3',
        order: 1,
      },
      {
        challengeId: 3,
        imageSrc: '/woman.svg',
        correct: false,
        text: 'la mujer',
        audioSrc: '/es_woman.mp3',
        order: 2,
      },
      {
        challengeId: 3,
        imageSrc: '/robot.svg',
        correct: true,
        text: 'el robot',
        audioSrc: '/es_robot.mp3',
        order: 3,
      },
    ]);

    await db.insert(schema.challenges).values([
      {
        id: 4,
        lessonId: 2, // Verbs
        type: 'SELECT',
        order: 1,
        question: 'Which one of these is the "the man"?',
      },
      {
        id: 5,
        lessonId: 2, // Verbs
        type: 'ASSIST',
        order: 2,
        question: '"the man"',
      },
      {
        id: 6,
        lessonId: 2, // Verbs
        type: 'SELECT',
        order: 3,
        question: 'Which one of these is the "the robot"?',
      },
    ]);
    console.log('Seeding finished');
  } catch (error) {
    console.error(error);
    throw new Error('Failed to seed the database');
  }
};

main();
