import { useState } from "react";
import { Grid, Column, Search, Tag, SkeletonText } from "@carbon/react";
import { useSeatSearch, useApplyToSeat } from "../api/hooks/useSeats";
import SeatResultTile from "../components/seats/SeatResultTile";

const SUGGESTIONS = [
  "cloud migration",
  "Java backend developer",
  "data engineering banking",
  "React frontend Carbon",
  "SAP S/4HANA consultant",
  "DevOps Kubernetes",
  "security architect",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const { data, isLoading } = useSeatSearch(searchTerm);
  const applyMutation = useApplyToSeat();

  const handleSearch = () => {
    if (query.trim()) setSearchTerm(query.trim());
  };

  const handleSuggestion = (suggestion: string) => {
    setQuery(suggestion);
    setSearchTerm(suggestion);
  };

  return (
    <div className="page-content">
      <Grid>
        <Column lg={16} md={8} sm={4}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>
            Semantic search
          </h1>

          <Search
            id="seat-search"
            labelText="Search open seats"
            placeholder="Describe what you're looking for..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            onClear={() => { setQuery(""); setSearchTerm(""); }}
            size="lg"
          />

          {!searchTerm && (
            <div style={{ marginTop: "1rem" }}>
              <p style={{ fontSize: "0.75rem", color: "#525252", marginBottom: "0.5rem" }}>
                Try searching for:
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                {SUGGESTIONS.map((s) => (
                  <Tag
                    key={s}
                    type="outline"
                    size="sm"
                    onClick={() => handleSuggestion(s)}
                    style={{ cursor: "pointer" }}
                  >
                    {s}
                  </Tag>
                ))}
              </div>
            </div>
          )}
        </Column>

        <Column lg={16} md={8} sm={4} style={{ marginTop: "1.5rem" }}>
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

          {data && data.length === 0 && (
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 400 }}>
                No results for "{searchTerm}"
              </h3>
              <p style={{ fontSize: "0.875rem", color: "#525252", marginTop: "0.5rem" }}>
                Try different keywords or a broader search term.
              </p>
            </div>
          )}

          {data?.map((seat) => (
            <SeatResultTile
              key={seat.seat_id}
              seat={seat}
              onApply={(id) => applyMutation.mutate(id)}
            />
          ))}
        </Column>
      </Grid>
    </div>
  );
}
