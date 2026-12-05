import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function NewUserPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  const actor = await requirePermission("users.write");
  const roles = actor.role === "ADMIN" ? await prisma.role.findMany({ orderBy: { name: "asc" } }) : [];
  return (
    <>
      <PageHead eyebrow="New account" title="Add a person" lede={actor.role === "STAFF" ? "Staff can create a teacher. The role stays USER." : "Choose the role. Only an admin can assign staff or admin."} />
      <Flash error={query.error} />
      <form action={saveUser} className="sheet">
        <label className="field"><span>Name</span><input name="name" required /></label>
        <label className="field"><span>Email</span><input name="email" type="email" required /></label>
        <label className="field"><span>Password</span><input name="password" type="password" required /></label>
        <label className="field"><span>Phone</span><input name="phone" /></label>
        <label className="field"><span>Room note</span><input name="roomNote" /></label>
        {actor.role === "ADMIN" ? (
          <label className="field">
            <span>Role</span>
            <select name="roleId" defaultValue={roles.find((role) => role.name === "USER")?.id}>
              {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
            </select>
          </label>
        ) : <p className="small muted">This account will be a teacher. Staff cannot assign another role.</p>}
        <label className="choice"><input type="checkbox" name="notifyOnFile" value="yes" defaultChecked /> Notice on filing</label>
        <label className="choice"><input type="checkbox" name="active" value="yes" defaultChecked /> Active</label>
        <button className="btn" type="submit">Create account</button>
      </form>
    </>
  );
}
