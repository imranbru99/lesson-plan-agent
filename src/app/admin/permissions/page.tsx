import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export default async function PermissionsPage() {
  await requireStaff();
  const permissions = await prisma.permission.findMany({
    include: { roles: { include: { role: true } } },
    orderBy: { key: "asc" },
  });
  return (
    <>
      <PageHead eyebrow="Permissions" title="What each key allows" />
      <div className="table-wrap sheet">
        <table>
          <thead><tr><th>Key</th><th>Meaning</th><th>Roles</th></tr></thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>{permission.description}</td>
                <td>{permission.roles.map((row) => row.role.name).sort().join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
