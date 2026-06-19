import { useParams, useNavigate } from "react-router-dom";
import {
  Grid,
  Column,
  Button,
  Tag,
  StructuredListWrapper,
  StructuredListHead,
  StructuredListBody,
  StructuredListRow,
  StructuredListCell,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  ProgressBar,
  SkeletonText,
} from "@carbon/react";
import { ArrowLeft } from "@carbon/icons-react";
import { useSeatDetail } from "../api/hooks/useSeats";

export default function SeatDetailPage() {
  const { seatId } = useParams<{ seatId: string }>();
  const navigate = useNavigate();
  const { data: seat, isLoading } = useSeatDetail(seatId || "");

  if (isLoading) {
    return (
      <div className="page-content">
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <SkeletonText heading width="50%" />
            <SkeletonText paragraph lineCount={5} />
          </Column>
        </Grid>
      </div>
    );
  }

  if (!seat) {
    return (
      <div className="page-content">
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <h2>Seat not found</h2>
            <Button kind="ghost" renderIcon={ArrowLeft} onClick={() => navigate("/")}>Back to browse</Button>
          </Column>
        </Grid>
      </div>
    );
  }

  const metadata = [
    ["Status", seat.status],
    ["Industry", seat.industry],
    ["Sector", seat.sector],
    ["Service line", seat.service_line],
    ["Service area", seat.service_area],
    ["Contract type", seat.contract_type],
    ["Contract owner", seat.contract_owner],
    ["Positions", `${seat.positions_filled} / ${seat.positions_required} filled`],
    ["Location", `${seat.work_location_city || "N/A"}, ${seat.work_location_country || ""}`],
    ["Remote", seat.remote_working ? "Yes" : "No"],
    ["On-site required", seat.needed_on_site ? "Yes" : "No"],
    ["Hours/week", seat.hours_per_week ? String(seat.hours_per_week) : "N/A"],
    ["Band range", `${seat.requested_band_low || "?"} – ${seat.requested_band_high || "?"}`],
    ["Languages", seat.requested_languages?.join(", ") || "N/A"],
    ["Security clearance", seat.security_clearance || "N/A"],
    ["Start date", seat.start_date ? new Date(seat.start_date).toLocaleDateString() : "TBD"],
    ["End date", seat.end_date ? new Date(seat.end_date).toLocaleDateString() : "TBD"],
  ].filter(([, v]) => v);

  return (
    <div className="page-content">
      <Grid>
        <Column lg={16} md={8} sm={4}>
          <Button kind="ghost" size="sm" renderIcon={ArrowLeft} onClick={() => navigate(-1)} style={{ marginBottom: "1rem" }}>
            Back
          </Button>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.5rem" }}>{seat.title}</h1>
          <div style={{ display: "flex", gap: "0.25rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            {seat.client_name && <Tag type="blue" size="sm">{seat.client_confidential ? "Confidential" : seat.client_name}</Tag>}
            {seat.project_name && <Tag type="outline" size="sm">{seat.project_name}</Tag>}
            <Tag type="outline" size="sm">{seat.status}</Tag>
          </div>
        </Column>

        <Column lg={10} md={5} sm={4}>
          <Tabs>
            <TabList aria-label="Seat details">
              <Tab>Overview</Tab>
              <Tab>Requirements</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                {seat.project_description && (
                  <div style={{ marginBottom: "1.5rem" }}>
                    <h4 style={{ marginBottom: "0.5rem" }}>Project description</h4>
                    <p style={{ fontSize: "0.875rem", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                      {seat.project_description}
                    </p>
                  </div>
                )}
                <StructuredListWrapper>
                  <StructuredListHead>
                    <StructuredListRow head>
                      <StructuredListCell head>Field</StructuredListCell>
                      <StructuredListCell head>Value</StructuredListCell>
                    </StructuredListRow>
                  </StructuredListHead>
                  <StructuredListBody>
                    {metadata.map(([k, v]) => (
                      <StructuredListRow key={k}>
                        <StructuredListCell>{k}</StructuredListCell>
                        <StructuredListCell>{v}</StructuredListCell>
                      </StructuredListRow>
                    ))}
                  </StructuredListBody>
                </StructuredListWrapper>
              </TabPanel>
              <TabPanel>
                <div style={{ marginBottom: "1.5rem" }}>
                  <h4 style={{ marginBottom: "0.5rem" }}>Required skills</h4>
                  <p style={{ fontSize: "0.875rem", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                    {seat.required_skills || "Not specified"}
                  </p>
                </div>
                {seat.nice_to_have_skills && (
                  <div style={{ marginBottom: "1.5rem" }}>
                    <h4 style={{ marginBottom: "0.5rem" }}>Nice to have</h4>
                    <p style={{ fontSize: "0.875rem", whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                      {seat.nice_to_have_skills}
                    </p>
                  </div>
                )}
                {seat.additional_comments && (
                  <div>
                    <h4 style={{ marginBottom: "0.5rem" }}>Additional comments</h4>
                    <p style={{ fontSize: "0.875rem", whiteSpace: "pre-wrap", lineHeight: 1.6, color: "#525252" }}>
                      {seat.additional_comments}
                    </p>
                  </div>
                )}
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Column>

        <Column lg={6} md={3} sm={4}>
          <div style={{ padding: "1.25rem", background: "#fff", border: "1px solid #e0e0e0" }}>
            <Button kind="primary" style={{ width: "100%", marginBottom: "1.5rem" }}>
              Apply to this seat
            </Button>
            <h4 style={{ marginBottom: "0.75rem" }}>Seat metrics</h4>
            <ProgressBar
              label={`Fulfillment: ${seat.positions_filled}/${seat.positions_required}`}
              value={seat.positions_required > 0 ? (seat.positions_filled / seat.positions_required) * 100 : 0}
              max={100}
              style={{ marginBottom: "1rem" }}
            />
            <div style={{ fontSize: "0.75rem", color: "#525252" }}>
              <p>Professionals in play: {seat.professionals_in_play}</p>
              <p>Tracking: {seat.candidate_tracking_status}</p>
              {seat.fulfillment_risk && <p>Fulfillment risk: {seat.fulfillment_risk}</p>}
            </div>
          </div>
        </Column>
      </Grid>
    </div>
  );
}
