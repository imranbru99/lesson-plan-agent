import { flashMessage } from "@/lib/flash";

export function Flash({
  error = "",
  notice = "",
  processed = "",
  completed = "",
  failed = "",
}: {
  error?: string;
  notice?: string;
  processed?: string;
  completed?: string;
  failed?: string;
}) {
  const message = flashMessage(error, notice, processed, completed, failed);
  if (!message) return null;
  return (
    <p className={message.tone === "ok" ? "banner banner-ok" : "banner banner-bad"} role="status">
      {message.text}
    </p>
  );
}
