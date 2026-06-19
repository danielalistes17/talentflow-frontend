import { useState } from "react";
import {
  Grid,
  Column,
  Accordion,
  AccordionItem,
  Checkbox,
  Button,
  SkeletonText,
  Modal,
  Tag,
} from "@carbon/react";
import { useSeatMatches, useApplyToSeat } from "../api/hooks/useSeats";
import SeatResultTile from "../components/seats/SeatResultTile";
import MatchScoreBreakdown from "../components/seats/MatchScoreBreakdown";
import type { SeatMatch } from "../types";

export default function BrowsePage() {
  const { data, isLoading } = useSeatMatches();
  const applyMutation = useApplyToSeat();
  const [applyingSeat, setApplyingSeat] = useState<SeatMatch | null>(null);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);

  const matches = data?.matches || [];

  const industries = [...new Set(matches.map((m) => m.industry).filter(Boolean))] as string[];

  const filtered = matches.filter((m) => {
    if (remoteOnly && !m.remote_working) return false;
    if (selectedIndustries.length > 0 && !selectedIndustries.includes(m.industry || "")) return false;
    return true;
  });

  const handleApply = (seatId: string) => {
    const seat = matches.find((m) => m.seat_id === seatId);
    if (seat) setApplyingSeat(seat);
  };

  const confirmApply = () => {
    if (!applyingSeat) return;
    applyMutation.mutate(applyingSeat.seat_id, {
      onSuccess: () => setApplyingSeat(null),
    });
  };

  const toggleIndustry = (ind: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(ind) ? prev.filter((i) => i !== ind) : [...prev, ind]
    );
  };

  return (
    <div className="page-content">
      <Grid>
        <Column lg={4} md={2} sm={4}>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem" }}>Filters</h2>
          <Accordion>
            <AccordionItem title="Location">
              <Checkbox
                id="remote-only"
                labelText="Remote only"
                checked={remoteOnly}
                onChange={(_, { checked }) => setRemoteOnly(checked)}
              />
            </AccordionItem>
            <AccordionItem title="Industry">
              {industries.map((ind) => (
                <Checkbox
                  key={ind}
                  id={`ind-${ind}`}
                  labelText={ind}
                  checked={selectedIndustries.includes(ind)}
                  onChange={() => toggleIndustry(ind)}
                />
              ))}
            </AccordionItem>
          </Accordion>
          {(remoteOnly || selectedIndustries.length > 0) && (
            <Button
              kind="ghost"
              size="sm"
              onClick={() => { setRemoteOnly(false); setSelectedIndustries([]); }}
              style={{ marginTop: "0.5rem" }}
            >
              Clear filters
            </Button>
          )}
        </Column>

        <Column lg={12} md={6} sm={4}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 400, margin: 0 }}>
              Your matches
            </h1>
            {!isLoading && (
              <Tag type="gray">{filtered.length} seats</Tag>
            )}
          </div>

          {isLoading && (
            <>
              {[1, 2, 3].map((i) => (
                <div key={i} style={{ marginBottom: "1rem", padding: "1.25rem", background: "#fff" }}>
                  <SkeletonText heading width="60%" />
                  <SkeletonText paragraph lineCount={3} />
                </div>
              ))}
            </>
          )}

          {!isLoading && filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 400, marginBottom: "0.5rem" }}>
                No seats match your current profile and filters
              </h3>
              <p style={{ fontSize: "0.875rem", color: "#525252", marginBottom: "1.5rem" }}>
                Try widening your location filter or check back after your CV is updated.
              </p>
              <Button kind="tertiary" onClick={() => { setRemoteOnly(false); setSelectedIndustries([]); }}>
                Clear all filters
              </Button>
            </div>
          )}

          {filtered.map((seat) => (
            <SeatResultTile key={seat.seat_id} seat={seat} onApply={handleApply} />
          ))}

          {data?.filtered_out && data.filtered_out.length > 0 && (
            <Accordion style={{ marginTop: "2rem" }}>
              <AccordionItem title={`${data.filtered_out.length} seats filtered out`}>
                {data.filtered_out.map((s) => (
                  <div key={s.seat_id} style={{ padding: "0.5rem 0", fontSize: "0.875rem", borderBottom: "1px solid #e0e0e0" }}>
                    <strong>{s.title}</strong>
                    <span style={{ color: "#525252", marginLeft: "0.5rem" }}>{s.reason}</span>
                  </div>
                ))}
              </AccordionItem>
            </Accordion>
          )}
        </Column>
      </Grid>

      <Modal
        open={!!applyingSeat}
        onRequestClose={() => setApplyingSeat(null)}
        onRequestSubmit={confirmApply}
        modalHeading="Confirm application"
        primaryButtonText={applyMutation.isPending ? "Applying..." : "Confirm application"}
        secondaryButtonText="Cancel"
        primaryButtonDisabled={applyMutation.isPending}
      >
        {applyingSeat && (
          <div>
            <h4 style={{ marginBottom: "1rem" }}>{applyingSeat.title}</h4>
            <MatchScoreBreakdown
              score={applyingSeat.match.score}
              skillsMatched={applyingSeat.match.skills_matched}
              skillsMissing={applyingSeat.match.skills_missing}
              explanation={applyingSeat.match.explanation}
            />
          </div>
        )}
      </Modal>
    </div>
  );
}
