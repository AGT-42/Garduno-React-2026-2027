import { mediaUrl } from "../utils";

export default function Avatar({ user }) {
  if (user.avatar) return <img src={mediaUrl(user.avatar)} alt="" className="size-14 shrink-0 rounded-full object-cover" />;

  return (
    <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-neutral-200 font-semibold">
      {user.first_name?.[0]}
    </span>
  );
}
