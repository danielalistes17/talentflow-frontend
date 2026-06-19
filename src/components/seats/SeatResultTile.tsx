import { Tile, Tag, Button, InlineNotification } from "@carbon/react";
import { Location, ArrowRight } from "@carbon/icons-react";
import { useNavigate } from "react-router-dom";
import ProformaRiskTag from "./ProformaRiskTag";
import type { SeatMatch, SeatSearchResult } from "../../types";

type SeatData = SeatMatch | SeatSearchResult;

function getMatchScore(seat: SeatData): number {
  if (seat.match) return seat.match.score;
  return 0;
}

function scoreTagType(score: number): "green" | "teal" | "gray" {
  if (score >= 80) return "green";
  if (score >= 60) return "teal";
  return "gray";
}

interface Props {
  seat: SeatData;
  onApply?: (seatId: string) => void;
}

export default function SeatResultTile({ seat, onApply }: Props) {
  const navigate = useNavigate();
  const score = getMatchScore(seat);
  const match = seat.match;

  return (
    <Tile
      style={{ marginBottom: "1rem", cursor: "pointer", padding: "1.25rem" }}
      onClick={() => navigate(`/seats/${seat.seat_id}`)}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
        <h4 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, flex: 1 }}>{seat.title}</h4>
        {score > 0 && (
          <Tag type={scoreTagType(score)} size="sm">
            {score}% match
          </Tag>
        )}
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginBottom: "0.75rem" }}>
        {seat.client_name && <Tag type="outline" size="sm">{seat.client_name}</Tag>}
        {seat.work_location_city && (
          <Tag type="outline" size="sm" renderIcon={Location}>
            {seat.work_location_city}, {seat.work_location_country}
          </Tag>
        )}
        {seat.remote_working && <Tag type="outline" size="sm">Remote</Tag>}
        {seat.industry && <Tag type="outline" size="sm">{seat.industry}</Tag>}
        {seat.start_date && (
          <Tag type="outline" size="sm">
            Starts {new Date(seat.start_date).toLocaleDateString()}
          </Tag>
        )}
      </div>

      <ProformaRiskTag risk={seat.proforma_risk.risk} signals={seat.proforma_risk.signals} />

      {match?.timezone_warning && (
        <InlineNotification
          kind="warning"
          lowContrast
          title="Timezone"
          subtitle={match.timezone_warning}
          hideCloseButton
          style={{ marginTop: "0.5rem", marginBottom: "0.5rem" }}
        />
      )}

      {match && (
        <>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem", marginTop: "0.75rem" }}>
            {match.skills_matched.map((s) => (
              <Tag key={s} type="green" size="sm">{s}</Tag>
            ))}
            {/* Deliberate deviation: missing skills shown with reduced opacity for visual de-emphasis */}
            {match.skills_missing.map((s) => (
              <Tag key={s} type="gray" size="sm" className="tag--skill-missing">{s}</Tag>
            ))}
          </div>
          <p style={{ fontSize: "0.875rem", color: "#525252", marginTop: "0.75rem", lineHeight: 1.5 }}>
            {match.explanation}
          </p>
        </>
      )}

      {onApply && (
        <div style={{ marginTop: "0.75rem" }}>
          <Button
            size="sm"
            kind="primary"
            renderIcon={ArrowRight}
            onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              onApply(seat.seat_id);
            }}
          >
            Apply
          </Button>
        </div>
      )}
    </Tile>
  );
}
