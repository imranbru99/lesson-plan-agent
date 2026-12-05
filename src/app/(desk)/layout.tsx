import { DeskFrame } from "@/components/frames";
import { requireUser } from "@/server/session";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <DeskFrame user={user}>{children}</DeskFrame>;
}
