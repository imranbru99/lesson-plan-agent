import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";
import { notFound } from "next/navigation";

export default async function RoleEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string; notice?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  await requirePermission("roles.write");
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <>
      <PageHead eyebrow="Role" title={role.name} lede="users.delete and roles.write can stay only on ADMIN." />
      <Flash error={query.error} notice={query.notice} />
      <form action={saveRole} className="sheet">
        <input type="hidden" name="id" value={role.id} />
        <label className="field"><span>Description</span><textarea name="description" defaultValue={role.description} /></label>
        {permissions.map((permission) => (
          <label key={permission.id} className="choice">
            <input type="checkbox" name="permission" value={permission.id} defaultChecked={held.has(permission.id)} />
            <span>{permission.name}<span className="small muted"> — {permission.description}</span></span>
          </label>
        ))}
        <button className="btn" type="submit">Save role</button>
      </form>
    </>
  );
}
