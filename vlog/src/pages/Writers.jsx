import { Link } from "react-router";
import { PATHS } from "../api";
import Avatar from "../components/Avatar";
import Status from "../components/Status";
import useApi from "../useApi";
import { fullName } from "../utils";

export default function Writers() {
  const { data: users, error } = useApi(PATHS.users);

  if (!users) return <Status error={error} />;

  return (
    <>
      <h1>Writers</h1>
      <ul className="divide-y divide-neutral-200">
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/MyProfile/${user.id}`} className="group flex items-center gap-4 py-4">
              <Avatar user={user} />
              <span className="min-w-0 break-words">
                <span className="block font-semibold group-hover:text-accent">{fullName(user)}</span>
                <span className="line-clamp-2 text-sm text-neutral-500">{user.bio}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
