# CodeVerse Data Schema

This document is the contract between the static JS data files (v1) and
whatever replaces them later (a FastAPI + PostgreSQL backend). Keep it in
sync any time a field is added or changed — the future API's JSON response
shape should match this exactly, so migration is a data-source swap, not a
rewrite.

## Course object (`data/courses.js`)

| Field | Type | Notes |
|---|---|---|
| `id` | string | slug, used in URLs (`course-python.html?...`) |
| `title` | string | display name |
| `tagline` | string | one-line hook shown on cards |
| `description` | string | 1–2 sentence course summary |
| `icon` | string | short label used as a visual mark (no icon library dependency yet) |
| `lessonCountLabel` | string | display text, e.g. "18 lessons" |
| `levelLabel` | string | e.g. "Beginner friendly" |
| `lessonsRef` | string \| null | name of the global lesson array for this course |
| `comingSoon` | boolean (optional) | disables links, shows "Coming soon" badge |

## Lesson object (`data/lessons/<course-id>.js`)

| Field | Type | Notes |
|---|---|---|
| `id` | string | slug, unique across all courses |
| `title` | string | |
| `courseId` | string | matches a Course.id |
| `order` | number | 1-indexed position in the sidebar / pager |
| `readingTime` | string | e.g. "6 min" |
| `difficulty` | string | "Beginner" \| "Intermediate" \| "Advanced" |
| `notes` | string | lesson body (placeholder until instructor writes real content) |
| `examples` | array of `{ code, caption }` | |
| `summary` | string | |
| `quiz` | array of `{ question, options[], correctIndex, explanation }` | multiple choice only |
| `practiceProblems` | `{ easy[], medium[], challenge[] }` | plain text prompts, no code runner |
| `isDemo` | boolean | true only for the one lesson used to demo the template |

## Progress object (`localStorage: codeverse_progress`)

```
{
  completedLessons: {
    "<lessonId>": {
      completedAt: ISOString,
      quizScore: { correct: number, total: number } | null
    }
  },
  lastVisited: "<lessonId>" | null,
  updatedAt: ISOString
}
```

### Future migration note
When a backend exists, `completedLessons` becomes rows in a `user_progress`
table (`user_id, lesson_id, completed_at, quiz_correct, quiz_total`), and
`lastVisited` becomes a column on the `users` table. The shape is
intentionally flat so this mapping is mechanical.
