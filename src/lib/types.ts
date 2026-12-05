export type AppRole = "ADMIN" | "STAFF" | "USER";

export type SessionUser = {
  id: string;
  email: string;
  name: string;
  phone: string;
  roomNote: string;
  notifyOnFile: boolean;
  role: AppRole;
  permissions: string[];
};

export type PlanCard = {
  id: string;
  title: string;
  objective: string;
  minutes: number;
  subject: string;
  grade: string;
  taughtOn: string;
  user?: { name: string; email: string };
};
