import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export default async function RolesPage() {
  const actor = await requireStaff();
  const roles = await prisma.role.findMany({ include: { _count: { select: { users: true, permissions: true } } }, orderBy: { name: "asc" } });
  return (
    <>
      <PageHead eyebrow="Roles" title="ADMIN, STAFF, and USER" lede={actor.role === "STAFF" ? "You can read roles. Editing them is refused for staff." : "Open a role to change its description and permissions."} />
      <div className="table-wrap sheet">
        <table>
          <thead><tr><th>Role</th><th>People</th><th>Permissions</th></tr></thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>{actor.role === "ADMIN" ? <Link href={`/admin/roles/${role.id}`}>{role.name}</Link> : role.name}<div className="small muted">{role.description}</div></td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
