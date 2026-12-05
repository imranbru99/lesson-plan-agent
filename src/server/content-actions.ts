"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { checkedYes, parseBounded, slugify, textValue } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export async function savePost(formData: FormData) {
  const actor = await requirePermission("blog.write");
  const id = textValue(formData.get("id"));
  const base = id ? `/admin/blog/${id}` : "/admin/blog/new";
  const title = textValue(formData.get("title"));
  const excerpt = textValue(formData.get("excerpt"));
  const content = textValue(formData.get("content"));
  const authorName = textValue(formData.get("authorName")) || "Plan Card desk";
  const published = checkedYes(formData, "published");
  const slugInput = textValue(formData.get("slug"));
  if (!parseBounded(title, 4, 140)) fail(base, "title");
  if (!parseBounded(excerpt, 20, 240)) fail(base, "excerpt");
  if (!parseBounded(content, 40, 8000)) fail(base, "content");
  if (!parseBounded(authorName, 2, 80)) fail(base, "name");
  const slug = slugify(slugInput || title);
  if (!slug) fail(base, "fields");

  const existing = id ? await prisma.blogPost.findUnique({ where: { id } }) : null;
  if (id && !existing) fail("/admin/blog", "post-missing");
  const clash = await prisma.blogPost.findFirst({ where: { slug, NOT: id ? { id } : undefined } });
  if (clash) fail(base, "taken");

  if (existing) {
    await prisma.blogPost.update({
      where: { id: existing.id },
      data: {
        title,
        excerpt,
        content,
        authorName,
        slug,
        published,
        publishedAt: published && !existing.published ? new Date() : existing.publishedAt,
      },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", existing.id, `Updated ${slug}.`);
    redirect(`/admin/blog/${existing.id}?notice=post-saved`);
  }

  const created = await prisma.blogPost.create({
    data: { title, excerpt, content, authorName, slug, published, publishedAt: new Date() },
  });
  await writeAudit(actor.id, "blog.create", "BlogPost", created.id, `Created ${slug}.`);
  redirect(`/admin/blog/${created.id}?notice=post-saved`);
}

export async function deletePost(formData: FormData) {
  const actor = await requirePermission("blog.write");
  const id = textValue(formData.get("id"));
  if (formData.get("confirm") !== "yes") fail(`/admin/blog/${id}`, "confirm");
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) fail("/admin/blog", "post-missing");
  await prisma.blogPost.delete({ where: { id } });
  await writeAudit(actor.id, "blog.delete", "BlogPost", id, `Removed ${existing.slug}.`);
  redirect("/admin/blog?notice=post-removed");
}

export async function saveTier(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = textValue(formData.get("id"));
  const name = textValue(formData.get("name"));
  const price = textValue(formData.get("price"));
  const period = textValue(formData.get("period"));
  const description = textValue(formData.get("description"));
  const features = textValue(formData.get("features"));
  const highlighted = checkedYes(formData, "highlighted");
  if (!parseBounded(name, 2, 40) || !parseBounded(price, 1, 20) || !parseBounded(period, 2, 40)) {
    fail("/admin/pricing", "fields");
  }
  if (!parseBounded(description, 12, 280) || !parseBounded(features, 4, 800)) fail("/admin/pricing", "fields");
  const plan = await prisma.pricingPlan.findUnique({ where: { id } });
  if (!plan) fail("/admin/pricing", "fields");
  await prisma.pricingPlan.update({
    where: { id },
    data: { name, price, period, description, features, highlighted },
  });
  await writeAudit(actor.id, "pricing.update", "PricingPlan", id, `Updated tier ${name}.`);
  redirect("/admin/pricing?notice=tier-saved");
}

export async function saveQuote(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = textValue(formData.get("id"));
  const name = textValue(formData.get("name"));
  const role = textValue(formData.get("role"));
  const quote = textValue(formData.get("quote"));
  const published = checkedYes(formData, "published");
  if (!parseBounded(name, 2, 60) || !parseBounded(role, 2, 80)) fail("/admin/quotes", "fields");
  if (!parseBounded(quote, 20, 400)) fail("/admin/quotes", "quote");
  const existing = await prisma.testimonial.findUnique({ where: { id } });
  if (!existing) fail("/admin/quotes", "fields");
  await prisma.testimonial.update({ where: { id }, data: { name, role, quote, published } });
  await writeAudit(actor.id, "quotes.update", "Testimonial", id, `Updated quote ${name}.`);
  redirect("/admin/quotes?notice=quote-saved");
}
