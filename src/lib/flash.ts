const errors: Record<string, string> = {
  credentials: "That email and password did not match an active account.",
  inactive: "This account is paused. An admin can turn it back on.",
  name: "Enter a name between 2 and 80 characters.",
  email: "Enter a valid email address.",
  password: "Use 8 to 80 characters with a letter and a number.",
  "password-match": "The two passwords did not match.",
  "current-password": "The current password did not match.",
  taken: "That email or slug is already in use.",
  fields: "Check the fields and try again.",
  subject: "Enter a subject between 3 and 120 characters.",
  message: "Enter a message between 10 and 4000 characters.",
  title: "Enter a lesson title between 2 and 120 characters.",
  objective: "Write the objective as a full sentence ending in a period, or leave it empty.",
  minutes: "Enter whole minutes as an integer from 0 to 240.",
  "plan-subject": "Enter a subject between 2 and 40 characters.",
  grade: "Enter a grade label between 2 and 24 characters, such as Grade 6.",
  day: "Choose a real date that is not in the future.",
  "plan-missing": "That lesson card is no longer on this desk.",
  "user-missing": "That account is no longer on this install.",
  "user-self": "You cannot delete the account you are signed in with.",
  "user-last-admin": "Keep at least one active admin on this install.",
  "role-missing": "Choose a role that exists on this install.",
  confirm: "Confirm the removal before it is saved.",
  "staff-guard": "Staff cannot hold delete-users or edit-roles. Those stay on the admin role.",
  setting: "Enter an install name between 2 and 60 characters.",
  "flag-off": "planEnabled is off. The filed count was left unchanged.",
  note: "Enter a description between 8 and 400 characters.",
  excerpt: "Enter an excerpt between 20 and 240 characters.",
  content: "Enter journal text between 40 and 8000 characters.",
  "post-missing": "That journal post is no longer here.",
  quote: "Enter a quote between 20 and 400 characters.",
};

const notices: Record<string, string> = {
  registered: "Your teacher desk is open. A card needs a title, an objective sentence, and whole minutes.",
  "contact-sent": "The desk saved your message. Plan Card does not send email from this form.",
  "plan-saved": "The card is saved. WEEK_PLANS is queued so the week count can follow it.",
  "plan-saved-off": "The card is saved. planEnabled is off, so the filed count was left unchanged.",
  "plan-removed": "The card was removed. WEEK_PLANS is queued for that week.",
  "plan-removed-off": "The card was removed. planEnabled is off, so the filed count was left unchanged.",
  "user-saved": "The account was saved.",
  deleted: "The account was deleted.",
  "role-saved": "The role description and permissions were saved.",
  "settings-saved": "Settings were saved, including planEnabled.",
  "job-queued": "WEEK_PLANS was added to the queue.",
  "job-exists": "That week is already waiting in the queue.",
  "profile-saved": "Your desk profile was saved.",
  "password-saved": "Your password was changed.",
  "post-saved": "The journal post was saved.",
  "post-removed": "The journal post was removed.",
  "tier-saved": "The pricing text was saved. This install still has no checkout.",
  "quote-saved": "The desk quote was saved.",
  "notice-read": "The notice is marked read.",
};

export function flashMessage(error: string, notice: string, processed = "", completed = "", failed = "") {
  if (error && errors[error]) return { tone: "bad" as const, text: errors[error] };
  if (notice === "jobs-ran") {
    return {
      tone: "ok" as const,
      text: `Processed ${processed || "0"}. Completed ${completed || "0"}. Failed ${failed || "0"}.`,
    };
  }
  if (notice && notices[notice]) return { tone: "ok" as const, text: notices[notice] };
  return null;
}
