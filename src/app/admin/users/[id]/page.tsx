import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { deleteUser, saveUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const actor = await requirePermission("users.write");
  const user = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!user) notFound();
  const roles = actor.role === "ADMIN" ? await prisma.role.findMany({ orderBy: { name: "asc" } }) : [];
  return (
    <>
      <PageHead eyebrow={user.role.name} title={user.name} lede={user.email} />
      <Flash error={query.error} notice={query.notice} />
      <form action={saveUser} className="sheet">
        <input type="hidden" name="id" value={user.id} />
        <label className="field"><span>Name</span><input name="name" required defaultValue={user.name} /></label>
        <label className="field"><span>Email</span><input name="email" type="email" required defaultValue={user.email} /></label>
        <label className="field"><span>New password</span><input name="password" type="password" placeholder="Leave blank to keep the current password" /></label>
        <label className="field"><span>Phone</span><input name="phone" defaultValue={user.phone} /></label>
        <label className="field"><span>Room note</span><input name="roomNote" defaultValue={user.roomNote} /></label>
        {actor.role === "ADMIN" ? (
          <label className="field">
            <span>Role</span>
            <select name="roleId" defaultValue={user.roleId}>
              {roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}
            </select>
          </label>
        ) : <p className="small muted">Staff cannot change this role. It stays {user.role.name}.</p>}
        <label className="choice"><input type="checkbox" name="notifyOnFile" value="yes" defaultChecked={user.notifyOnFile} /> Notice on filing</label>
        <label className="choice"><input type="checkbox" name="active" value="yes" defaultChecked={user.active} /> Active</label>
        <button className="btn" type="submit">Save account</button>
      </form>
      {actor.role === "ADMIN" && actor.id !== user.id ? (
        <form action={deleteUser} className="sheet">
          <input type="hidden" name="id" value={user.id} />
          <p>Deleting removes the cards, filings, and notices on this account.</p>
          <label className="choice"><input type="checkbox" name="confirm" value="yes" /> I understand this removal</label>
          <button className="btn-danger" type="submit">Delete account</button>
        </form>
      ) : null}
    </>
  );
}
