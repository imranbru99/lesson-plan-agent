export function planIsComplete(plan: { objective: string; minutes: number }) {
  return plan.objective.trim().length > 0 && Number.isInteger(plan.minutes) && plan.minutes > 0;
}

export function minuteTotal(plans: { minutes: number; objective: string }[], completeOnly: boolean) {
  return plans.reduce((sum, plan) => {
    if (completeOnly && !planIsComplete(plan)) return sum;
    return sum + plan.minutes;
  }, 0);
}
