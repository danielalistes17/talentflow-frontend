import { ProgressBar, Tag } from "@carbon/react";

interface Props {
  score: number;
  skillsMatched: string[];
  skillsMissing: string[];
  explanation: string;
}

export default function MatchScoreBreakdown({ score, skillsMatched, skillsMissing, explanation }: Props) {
  return (
    <div>
      <ProgressBar
        label={`Match Score: ${score}/100`}
        value={score}
        max={100}
        size="big"
        status={score >= 70 ? "active" : undefined}
      />
      <div style={{ marginTop: "1rem" }}>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.5rem" }}>Skills matched</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginBottom: "0.75rem" }}>
          {skillsMatched.map((s) => (
            <Tag key={s} type="green" size="sm">{s}</Tag>
          ))}
          {skillsMatched.length === 0 && <span style={{ fontSize: "0.75rem", color: "#525252" }}>None</span>}
        </div>
        <p style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.5rem" }}>Skills gap</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginBottom: "0.75rem" }}>
          {skillsMissing.map((s) => (
            <Tag key={s} type="gray" size="sm" className="tag--skill-missing">{s}</Tag>
          ))}
          {skillsMissing.length === 0 && <span style={{ fontSize: "0.75rem", color: "#525252" }}>None</span>}
        </div>
      </div>
      <p style={{ fontSize: "0.875rem", color: "#525252", marginTop: "0.5rem" }}>{explanation}</p>
    </div>
  );
}
