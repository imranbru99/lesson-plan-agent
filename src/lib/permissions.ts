export const PERMISSIONS = [
  {
    key: "plans.read.own",
    name: "Read own cards",
    description: "View the signed-in teacher's lesson cards, objectives, and minutes.",
  },
  {
    key: "plans.write.own",
    name: "Edit own cards",
    description: "Add, update, and remove the signed-in teacher's lesson cards.",
  },
  {
    key: "plans.read.all",
    name: "Read every card",
    description: "View lesson cards for every teacher on this install.",
  },
  {
    key: "plans.write.all",
    name: "Edit every card",
    description: "Add, update, and remove lesson cards for any teacher.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and room notes. Staff cannot edit roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its cards. Admins only. Staff server actions refuse this.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff server actions refuse this.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the WEEK_PLANS queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due WEEK_PLANS jobs and queue a week.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the planEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, desk quotes, and the media register.",
  },
  {
    key: "notices.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.plans",
    name: "Export every card",
    description: "Download a CSV of every teacher's lesson cards.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["plans.read.own", "plans.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
