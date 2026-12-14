import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

type User = { id: number; name: string; role: string; online: boolean };

export default function UserDirectory() {
  const { users }: { users: User[] } = useContext(AppContext);

  return (
    <section className="directory" aria-labelledby="directory-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">КОМАНДА</p>
          <h2 id="directory-title">Учасники простору</h2>
        </div>
        <span className="count-badge">{users.length} учасники</span>
      </div>
      <div className="user-list">
        {users.map((user) => <UserCard key={user.id} user={user} />)}
      </div>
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
      <span className="status-dot" />{online ? "Онлайн" : "Не в мережі"}
    </span>
  );
}
