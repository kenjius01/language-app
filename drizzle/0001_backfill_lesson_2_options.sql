INSERT INTO "challenge_options" ("challenge_id", "text", "order", "corrects", "image_src", "audio_src")
SELECT data.challenge_id, data.text, data.order_number, data.is_correct, data.image_src, data.audio_src
FROM (VALUES
  (4, 'el hombre', 1, true, '/man.svg', '/es_man.mp3'),
  (4, 'la mujer', 2, false, '/woman.svg', '/es_woman.mp3'),
  (4, 'el robot', 3, false, '/robot.svg', '/es_robot.mp3'),
  (5, 'el hombre', 1, true, NULL, '/es_man.mp3'),
  (5, 'la mujer', 2, false, NULL, '/es_woman.mp3'),
  (5, 'el robot', 3, false, NULL, '/es_robot.mp3'),
  (6, 'el hombre', 1, false, '/man.svg', '/es_man.mp3'),
  (6, 'la mujer', 2, false, '/woman.svg', '/es_woman.mp3'),
  (6, 'el robot', 3, true, '/robot.svg', '/es_robot.mp3')
) AS data(challenge_id, text, order_number, is_correct, image_src, audio_src)
WHERE EXISTS (SELECT 1 FROM "challenges" WHERE "challenges"."id" = data.challenge_id)
  AND NOT EXISTS (
    SELECT 1 FROM "challenge_options"
    WHERE "challenge_options"."challenge_id" = data.challenge_id
      AND "challenge_options"."order" = data.order_number
  );
