import Image from "next/image";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function MediaPage() {
  await requirePermission("content.write");
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <PageHead eyebrow="Media" title="Marks already on the install" lede="These files live in the public brand folder. There is no upload form." />
      <div className="grid-2">
        {assets.map((asset) => (
          <article key={asset.id} className="card">
            <Image src={asset.path} alt={asset.name} width={160} height={120} />
            <h2>{asset.name}</h2>
            <p className="small muted">{asset.path} · {asset.mime}</p>
            <p>{asset.note}</p>
          </article>
        ))}
      </div>
    </>
  );
}
