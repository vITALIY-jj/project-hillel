import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchUsers } from "../redux/asyncActions/fetchUsers";
import { selectUsers, selectUsersError, selectUsersStatus, type User } from "../redux/slices/appSlice";

export default function UserDirectory() {
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectUsers);
  const status = useAppSelector(selectUsersStatus);
  const error = useAppSelector(selectUsersError);

  return (
    <section className="directory" aria-labelledby="directory-title" aria-live="polite">
      <div className="section-heading">
        <div>
          <p className="eyebrow">TEAM</p>
          <h2 id="directory-title">Team members</h2>
        </div>
        {status === "succeeded" && <span className="count-badge">{users.length} members</span>}
      </div>

      {status === "loading" && <p className="request-message">Loading team members...</p>}
      {status === "failed" && (
        <div className="request-error" role="alert">
          <p>Could not load team members. {error}</p>
          <button className="retry-button" onClick={() => void dispatch(fetchUsers())} type="button">Try again</button>
        </div>
      )}
      {status === "succeeded" && (
        <div className="user-list">
          {users.map((user) => <UserCard key={user.id} user={user} />)}
        </div>
      )}
    </section>
  );
}

function UserCard({ user }: { user: User }) {
  const initials = user.name.split(" ").map((part) => part[0]).slice(0, 2).join("");

  return (
    <article className="user-card">
      <div className="avatar" aria-hidden="true">{initials}</div>
      <div className="user-info">
        <h3>{user.name}</h3>
        <p>{user.role}</p>
      </div>
      <UserStatus online={user.online} />
    </article>
  );
}

function UserStatus({ online }: { online: boolean }) {
  return (
    <span className={`status ${online ? "is-online" : "is-offline"}`}>
      <span className="status-dot" />{online ? "Online" : "Offline"}
    </span>
  );
}
