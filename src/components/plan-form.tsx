import { dayKey } from "@/lib/dates";
import type { PlanCard } from "@/lib/types";

type Person = { id: string; name: string; email: string };

export function PlanForm({
  action,
  plan,
  people,
  fromAdmin,
  cancelHref,
}: {
  action: (formData: FormData) => void | Promise<void>;
  plan?: PlanCard & { userId?: string };
  people?: Person[];
  fromAdmin?: boolean;
  cancelHref: string;
}) {
  return (
    <form action={action} className="sheet stack">
      {plan?.id ? <input type="hidden" name="id" value={plan.id} /> : null}
      {fromAdmin ? <input type="hidden" name="from" value="admin" /> : null}
      {people && people.length > 0 ? (
        <label className="field">
          <span>Teacher</span>
          <select name="userId" defaultValue={plan?.userId || people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>{person.name} · {person.email}</option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="field">
        <span>Lesson title</span>
        <input name="title" required minLength={2} maxLength={120} defaultValue={plan?.title || ""} placeholder="Photosynthesis in a Leaf Disk" />
      </label>
      <label className="field">
        <span>Objective sentence</span>
        <textarea name="objective" maxLength={400} defaultValue={plan?.objective || ""} placeholder="Students explain how a leaf uses light, water, and carbon dioxide to store sugar." />
      </label>
      <p className="small muted">Leave the objective empty to keep the card open. A written objective must be a sentence ending in a period, question mark, or exclamation mark.</p>
      <div className="grid-2">
        <label className="field">
          <span>Whole minutes</span>
          <input name="minutes" required inputMode="numeric" pattern="[0-9]+" defaultValue={plan ? String(plan.minutes) : "45"} />
        </label>
        <label className="field">
          <span>Taught on</span>
          <input name="taughtOn" type="date" required defaultValue={plan?.taughtOn || dayKey()} max={dayKey()} />
        </label>
      </div>
      <div className="grid-2">
        <label className="field">
          <span>Subject</span>
          <input name="subject" required minLength={2} maxLength={40} defaultValue={plan?.subject || "Science"} />
        </label>
        <label className="field">
          <span>Grade</span>
          <input name="grade" required minLength={2} maxLength={24} defaultValue={plan?.grade || "Grade 6"} />
        </label>
      </div>
      <div className="actions">
        <button className="btn" type="submit">{plan?.id ? "Save card" : "Add card"}</button>
        <a className="btn-ghost" href={cancelHref}>Cancel</a>
      </div>
    </form>
  );
}
