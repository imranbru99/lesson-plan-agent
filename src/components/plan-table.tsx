import Link from "next/link";
import { formatDay } from "@/lib/dates";
import { completeLabel, minuteLabel } from "@/lib/format";
import { planIsComplete } from "@/lib/plans";
import type { PlanCard } from "@/lib/types";

export function PlanTable({
  plans,
  hrefBase,
  showTeacher = false,
}: {
  plans: PlanCard[];
  hrefBase: string;
  showTeacher?: boolean;
}) {
  return (
    <div className="table-wrap sheet">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Lesson</th>
            <th>Minutes</th>
            <th>Objective</th>
            <th>State</th>
            {showTeacher ? <th>Teacher</th> : null}
          </tr>
        </thead>
        <tbody>
          {plans.length === 0 ? (
            <tr>
              <td colSpan={showTeacher ? 6 : 5}>No cards match this view.</td>
            </tr>
          ) : (
            plans.map((plan) => {
              const complete = planIsComplete(plan);
              return (
                <tr key={plan.id}>
                  <td>{formatDay(plan.taughtOn)}</td>
                  <td>
                    <Link href={`${hrefBase}/${plan.id}`}>{plan.title}</Link>
                    <div className="small muted">{plan.subject} · {plan.grade}</div>
                  </td>
                  <td>{minuteLabel(plan.minutes)}</td>
                  <td>{plan.objective.trim() ? plan.objective : <span className="muted">Empty objective</span>}</td>
                  <td><span className="pill">{completeLabel(complete)}</span></td>
                  {showTeacher ? <td>{plan.user?.name}<div className="small muted">{plan.user?.email}</div></td> : null}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
