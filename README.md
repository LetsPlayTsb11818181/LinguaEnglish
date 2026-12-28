# LINGUA

Discover English. Master Communication.

An interactive 10-minute English lesson on Present Simple and Present Continuous, built for a live classroom.
Made by Jakov Neskovic.

## Run it

```bash
npm install
npm run build
npm run start
```

Set `DATABASE_URL` in `.env` to a PostgreSQL database for the "Class results" panel. Its table is created automatically
when the server starts. If the database is unavailable, the lesson, practice and challenge still work.

## Use your original logo file

The site ships with a vector reconstruction of the LINGUA logo. To use the original image instead, save it as
`public/brand/lingua-logo.png` (1672 x 941) and rebuild. It replaces the reconstruction everywhere, and its edges are
masked so they blend into the navy background.

## Change the lesson

| What                                           | Where                  |
| ---------------------------------------------- | ---------------------- |
| Warm-up questions, grammar examples, recap     | `src/lib/lesson.ts`    |
| Practice and challenge questions, class window | `src/lib/exercises.ts` |
| Colours, light and motion                      | `src/app/globals.css`  |

## Class results

When a student finishes the challenge, the server checks the answers and stores the score. No names or other personal
data are saved. The results screen shows everyone who finished in the last two hours and refreshes every eight seconds.

Set `NEXT_PUBLIC_SITE_URL` to your public address so link previews show the LINGUA image.
