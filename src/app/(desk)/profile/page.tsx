import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { updateProfile } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const query = await searchParams;
  const user = await requireUser();
  return (
    <>
      <PageHead eyebrow="Profile" title="Your name on the card" lede="The room note is a line for your own desk, such as a grade and a room number." />
      <Flash error={query.error} notice={query.notice} />
      <form action={updateProfile} className="sheet">
        <label className="field"><span>Name</span><input name="name" required defaultValue={user.name} /></label>
        <label className="field"><span>Phone</span><input name="phone" defaultValue={user.phone} maxLength={40} /></label>
        <label className="field"><span>Room note</span><input name="roomNote" defaultValue={user.roomNote} maxLength={240} /></label>
        <label className="choice">
          <input type="checkbox" name="notifyOnFile" value="yes" defaultChecked={user.notifyOnFile} />
          Notice me when the filed count changes
        </label>
        <button className="btn" type="submit">Save profile</button>
      </form>
    </>
  );
}
