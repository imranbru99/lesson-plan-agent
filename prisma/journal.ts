export const posts = [
  {
    slug: "a-card-is-complete-when-the-sentence-is",
    title: "A card is complete when the sentence is",
    excerpt: "Plan Card stores a lesson title, one objective sentence, and whole minutes. The card is complete only when the sentence is present and the minutes are above zero.",
    authorName: "Plan Card desk",
    publishedAt: new Date("2026-09-08T15:00:00.000Z"),
    content: `A lesson card on this desk has three fields that decide the week. The title names the lesson. The objective is one sentence about what students will be able to do. The minutes are a whole number, the length of the lesson as you intend to teach it.

Photosynthesis in a Leaf Disk is complete when the objective says what the leaf disk lesson is for and the minutes are 45, not 45.5. Equivalent Fractions on a Number Line is complete at 40 minutes with a sentence about the shared point on the line. Writing a Claim with a Quoted Detail is complete at 50 minutes with a sentence about the claim and the quote.

## What stays open

The Water Cycle in a Closed Jar can sit on the desk with a title and 35 minutes and still be open. An empty objective means the card is not complete. Zero minutes would also leave it open, even with a sentence. WEEK_PLANS counts only the complete cards.

The form accepts an empty objective on purpose. Teachers often pin a title on Monday and write the sentence later. Until that sentence exists, the week count does not move.`,
  },
  {
    slug: "what-week-plans-files",
    title: "What WEEK_PLANS files",
    excerpt: "WEEK_PLANS counts complete lesson cards whose dates fall from Monday through Sunday, then writes that count as the filed number for the week.",
    authorName: "Plan Card desk",
    publishedAt: new Date("2026-09-22T15:00:00.000Z"),
    content: `The current week starts on Monday and ends on Sunday. WEEK_PLANS reads one teacher's cards in that span, keeps the ones with a non-empty objective and minutes greater than zero, and files how many of those cards there are.

On a fresh install the teacher has four cards this week. Three have sentences and minutes above zero. One has an empty objective. The filed count is 3. The fourth card is still on the board. It is simply not part of the count.

## The flag

planEnabled sits in settings. While it is on, the queue can file. While it is off, the job finishes with a skip sentence and leaves every filed count as it was. Cards you already saved stay readable either way.

npm run jobs and the admin button Run due jobs call the same processor. There is no second queue, and there is no Redis behind it.`,
  },
  {
    slug: "whole-minutes-on-the-card",
    title: "Whole minutes on the card",
    excerpt: "Minutes are integers from 0 to 240. A fraction never enters the card, because a lesson length on this desk is a whole number of minutes.",
    authorName: "Plan Card desk",
    publishedAt: new Date("2026-10-13T15:00:00.000Z"),
    content: `Forty-five minutes is stored as 45. The form rejects decimals, blank minute boxes, and words typed into the minute field. Zero is allowed, and it keeps the card open. A lesson of one minute is complete if the objective sentence is present.

The minutes field is the planned length, not a timer. Plan Card does not start a clock when you open a card. You write the number you mean to teach, then the week job counts cards, not a sum of minutes. The minutes page on the desk shows the sum separately so you can see length without confusing it with the filed count.

## Why the count is not the sum

A 50-minute writing lesson and a 40-minute fractions lesson are two complete cards. WEEK_PLANS files 2, not 90. The 90 lives on the minutes page. Mixing those numbers would hide whether a teacher finished the week's cards or merely stacked a long lesson.`,
  },
  {
    slug: "who-can-close-a-teacher-account",
    title: "Who can close a teacher account",
    excerpt: "Admin, staff, and teacher share one install. Editing roles and deleting users stay with the admin, including when a form is posted by hand.",
    authorName: "Plan Card desk",
    publishedAt: new Date("2026-11-03T15:00:00.000Z"),
    content: `Plan Card has three roles. A public registration becomes USER and can save cards, read the week, and download a personal CSV. Staff can review every desk, correct a card, edit the journal, and run WEEK_PLANS.

Staff cannot edit roles. Staff cannot delete users. The buttons for those actions are hidden, and the server actions refuse them as well. The role editor will not place users.delete or roles.write on any role except ADMIN.

## A filed count is not a seat

Changing a role does not change the cards already written. Deleting a user removes that person's cards, filings, and notices. The last active admin cannot be removed, and you cannot delete the account you are signed in with.

The account is the teacher. Closing it does not close a student record, because a student record was never opened.`,
  },
];
