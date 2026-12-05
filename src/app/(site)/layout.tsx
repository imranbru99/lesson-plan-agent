import { SiteFrame } from "@/components/frames";
import { getSessionUser } from "@/server/session";
import { publicBrand } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let user = null;
  let companyName = "Plan Card";
  try {
    user = await getSessionUser();
    companyName = (await publicBrand()).companyName;
  } catch {
    user = null;
  }
  return (
    <SiteFrame user={user} companyName={companyName}>
      {children}
    </SiteFrame>
  );
}
