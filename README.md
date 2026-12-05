# Plan Card

Plan Card is a teacher desk for lesson plans. Each card stores a lesson title, an objective sentence, and whole minutes. A plan is complete only when the objective is non-empty and the minutes are greater than zero. `WEEK_PLANS` files how many complete plans fall in the current Monday-to-Sunday week. The `planEnabled` flag turns that filing on or off.

The palette is chalk white with a green board edge. A header control switches between the light chalk surface and the dark green board.

Website: https://imrandev.bd

## Features

- **Lesson cards.** Title, objective sentence, whole minutes, subject, grade, and the date you plan to teach.
- **Complete rule.** A card counts only when the objective is non-empty and the minutes are greater than zero.
- **WEEK_PLANS.** Files how many complete plans fall in the current week for one teacher.
- **planEnabled.** A settings flag that skips filing and leaves the stored count alone.
- **CSV.** Download your cards, or every card if your role can export the school.
- **Journal.** Essays on the card, the week, whole minutes, and who can close an account.
- **Roles.** Admin, staff, and teacher. Staff cannot edit roles or delete users, including from a posted form.
- **Chalk and board.** A light chalk surface and a dark green board, with the green edge on both.

## Stack

Next.js 15 App Router, TypeScript, Tailwind CSS, ESLint, Prisma with SQLite at `prisma/dev.db`, bcryptjs password hashes, and jose HS256 session cookies that are httpOnly. Middleware checks the cookie before desk, admin, and CSV routes. Roles are `ADMIN`, `STAFF`, and `USER`. Staff server actions refuse role edits and user deletion.

There is no Redis, email delivery, checkout, file upload, or live model. The job queue is a table in SQLite.

## Run

```bash
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev
```

Process the queue from the admin Jobs page with **Run due jobs**, or from the shell:

```bash
npm run jobs
```

## Seed

The teacher desk has four cards dated in the current week:

- Photosynthesis in a Leaf Disk, complete
- Equivalent Fractions on a Number Line, complete
- Writing a Claim with a Quoted Detail, complete
- The Water Cycle in a Closed Jar, empty objective, open

`WEEK_PLANS` files a count of 3.

## Accounts

- admin@plancard.test / Admin12345!
- staff@plancard.test / Staff12345!
- user@plancard.test / User12345!

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
