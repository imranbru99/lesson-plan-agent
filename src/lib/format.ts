export function minuteLabel(minutes: number) {
  return minutes === 1 ? "1 minute" : `${minutes} minutes`;
}

export function completeLabel(complete: boolean) {
  return complete ? "Complete" : "Open";
}
