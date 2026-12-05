import { AdminFrame } from "@/components/frames";
import { planEnabled, publicBrand } from "@/lib/settings";
import { requireStaff } from "@/server/session";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireStaff();
  const [brand, flag] = await Promise.all([publicBrand(), planEnabled()]);
  return (
    <AdminFrame user={user} planOn={flag} companyName={brand.companyName}>
      {children}
    </AdminFrame>
  );
}
