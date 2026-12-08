import { useState } from "react";
import { FolderOpen, Users, Loader2 } from "lucide-react";
import { api } from "../api/api";

function creatorName(project) {
  return project.creatorName || project.createdBy?.name || project.owner?.username || "Unknown";
}

export default function ProjectCard({ project, token, onOpen, onJoin }) {
  const [joining, setJoining] = useState(false);
  const joined = project.joined;
  const isOwner = project.owner;

  const name = project.title || project.name || "Untitled";
  const creator = creatorName(project);
  const memberCount = project.memberCount ?? 0;
  const skills = Array.isArray(project.skills) ? project.skills : [];

  async function handleJoin(e) {
    e.stopPropagation();
    e.preventDefault();
    if (joined || isOwner || joining) return;

    setJoining(true);
    try {
      const res = await api(`/projects/${project.id}/join`, { method: "POST" }, token);
      const message = res?.message || res;

      if (typeof message === "string" && message.toLowerCase().includes("success")) {
        onJoin?.({ type: "success", msg: `You joined ${name}!` });
      } else if (typeof message === "string" && message.toLowerCase().includes("already")) {
        onJoin?.({ type: "info", msg: message });
      } else {
        onJoin?.({ type: "info", msg: message || "Request completed" });
      }
    } catch (err) {
      onJoin?.({ type: "error", msg: err?.message || "Could not join project. Please try again." });
    } finally {
      setJoining(false);
    }
  }

  function onCardKeyDown(e) {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen?.();
    }
  }

  return (
    <article
      className="dc-project-card"
      onClick={onOpen}
      onKeyDown={onCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Open project ${name}`}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div
          style={{
            width: 38, height: 38, borderRadius: 9,
            background: "var(--accent-bg)", display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <FolderOpen size={17} color="var(--accent)" aria-hidden="true" />
        </div>
        <span
          style={{
            fontSize: 12, padding: "4px 10px", borderRadius: 20,
            background: joined ? "var(--accent-bg)" : "var(--green-bg)",
            color: joined ? "var(--accent)" : "var(--green)",
            fontWeight: 600,
          }}
        >
          {isOwner ? "Owner" : joined ? "Joined" : "Open"}
        </span>
      </div>

      <div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 16, fontWeight: 600, color: "var(--t1)",
            marginBottom: 6, lineHeight: 1.35,
          }}
        >
          {name}
        </h3>
        <p
          style={{
            fontSize: 13, color: "var(--t2)", lineHeight: 1.65,
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
          }}
        >
          {project.description || "No description provided."}
        </p>
      </div>

      {skills.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: -4 }}>
          {skills.slice(0, 3).map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              style={{
                fontSize: 11, fontWeight: 500, padding: "4px 10px",
                borderRadius: 20, background: "var(--surface-2)", color: "var(--t2)",
              }}
            >
              {skill}
            </span>
          ))}
          {skills.length > 3 && (
            <span style={{ fontSize: 11, color: "var(--t3)", alignSelf: "center" }}>
              +{skills.length - 3}
            </span>
          )}
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, minWidth: 0 }}>
            <div
              style={{
                width: 24, height: 24, borderRadius: "50%",
                background: "var(--accent-bg)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 10, fontWeight: 700, color: "var(--accent)",
              }}
            >
              {creator[0]?.toUpperCase()}
            </div>
            <span style={{ fontSize: 12, color: "var(--t2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{creator}</span>
          </div>
          {memberCount > 0 && (
            <span style={{ fontSize: 11, color: "var(--t3)", display: "flex", alignItems: "center", gap: 3 }} aria-label={`${memberCount} members`}>
              <Users size={11} aria-hidden="true" /> {memberCount}
            </span>
          )}
        </div>

        {isOwner ? (
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--t3)", padding: "5px 0" }}>
            Your project
          </span>
        ) : (
          <button
            type="button"
            onClick={handleJoin}
            disabled={joined || joining}
            aria-label={joined ? `Joined ${name}` : `Join ${name}`}
            aria-disabled={joined || joining}
            style={{
              padding: "8px 14px", fontSize: 12, fontWeight: 600, minHeight: 32,
              background: joined ? "var(--green-bg)" : joining ? "var(--surface-2)" : "var(--accent)",
              color: joined ? "var(--green)" : joining ? "var(--t3)" : "#fff",
              borderRadius: "var(--r-sm)",
              display: "flex", alignItems: "center", gap: 4,
            }}
          >
            {joining ? <Loader2 size={11} className="spin" aria-hidden="true" /> : <Users size={11} aria-hidden="true" />}
            {joined ? "Joined" : "Join"}
          </button>
        )}
      </div>
    </article>
  );
}
