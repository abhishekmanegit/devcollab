import { LayoutDashboard, User, LogOut, Code2, Search, Handshake } from "lucide-react";
import Avatar from "./Avatar";

export default function Sidebar({ page, setPage, user, onLogout, pendingCount = 0 }) {
  const navItems = [
    { id: "dashboard", label: "Projects", icon: LayoutDashboard, badge: 0 },
    { id: "people", label: "Find Developers", icon: Search, badge: 0 },
    { id: "requests", label: "Collaborations", icon: Handshake, badge: pendingCount },
    { id: "profile", label: "My Profile", icon: User, badge: 0 },
  ];

  return (
    <aside
      aria-label="Sidebar"
      style={{
        width: 236,
        height: "100vh",
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        flexShrink: 0,
      }}
    >
      <div style={{ padding: "18px 18px 14px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div
            style={{
              width: 30, height: 30, borderRadius: 8,
              background: "var(--accent)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Code2 size={15} color="#fff" aria-hidden="true" />
          </div>
          <span className="brand" style={{ fontSize: 16, fontWeight: 700, color: "var(--t1)" }}>
            DevCollab
          </span>
        </div>
      </div>

      <nav aria-label="Main navigation" style={{ flex: 1, padding: "10px 8px" }}>
        <p
          style={{
            fontSize: 11, fontWeight: 600, color: "var(--t3)",
            textTransform: "uppercase", letterSpacing: ".06em",
            padding: "4px 10px 8px",
          }}
        >
          Navigation
        </p>

        {navItems.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            type="button"
            onClick={() => setPage(id)}
            aria-current={page === id ? "page" : undefined}
            aria-label={badge > 0 ? `${label}, ${badge} pending` : label}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 9,
              padding: "10px 10px",
              minHeight: 40,
              borderRadius: "var(--r-sm)",
              marginBottom: 2,
              background: page === id ? "var(--accent-bg)" : "transparent",
              color: page === id ? "var(--accent)" : "var(--t2)",
              fontWeight: page === id ? 600 : 400,
              fontSize: 14,
              textAlign: "left",
            }}
          >
            <Icon size={15} aria-hidden="true" />
            <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>
            {badge > 0 && (
              <span
                aria-label={`${badge} pending`}
                style={{
                  marginLeft: "auto", padding: "2px 7px", fontSize: 11, fontWeight: 700,
                  background: "var(--accent)", color: "#fff", borderRadius: 20,
                }}
              >
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <div style={{ padding: "10px 8px", borderTop: "1px solid var(--border)" }}>
        {user && (
          <div
            style={{
              display: "flex", alignItems: "center", gap: 9,
              padding: "8px 10px", marginBottom: 2,
            }}
          >
            <Avatar
              user={user}
              size={28}
              style={{ border: "1.5px solid var(--border)", background: "var(--accent-bg)", color: "var(--accent)" }}
            />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: 13, fontWeight: 600, color: "var(--t1)",
                  overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                }}
              >
                {user.name || user.username}
              </div>
              <div style={{ fontSize: 11, color: "var(--t3)" }}>Developer</div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onLogout}
          className="dc-signout"
          style={{
            width: "100%", display: "flex", alignItems: "center", gap: 9,
            padding: "10px 10px", minHeight: 40, borderRadius: "var(--r-sm)",
            background: "transparent", color: "var(--t2)", fontSize: 14,
          }}
        >
          <LogOut size={14} aria-hidden="true" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
