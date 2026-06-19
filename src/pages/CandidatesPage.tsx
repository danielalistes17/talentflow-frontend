import { useParams } from "react-router-dom";
import {
  Grid,
  Column,
  DataTable,
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
  TableContainer,
  TableToolbar,
  TableToolbarContent,
  TableToolbarSearch,
  Tag,
  SkeletonText,
  Dropdown,
} from "@carbon/react";
import { useSeatCandidates } from "../api/hooks/useApplications";

const STATUS_TAG: Record<string, "gray" | "teal" | "green" | "red"> = {
  applied: "gray",
  shortlisted: "teal",
  selected: "green",
  rejected: "red",
};

const headers = [
  { key: "name", header: "Candidate" },
  { key: "email", header: "Email" },
  { key: "location", header: "Location" },
  { key: "practice", header: "Practice" },
  { key: "score", header: "Match Score" },
  { key: "status", header: "Status" },
  { key: "applied_at", header: "Applied" },
];

export default function CandidatesPage() {
  const { seatId } = useParams<{ seatId: string }>();
  const { data: candidates, isLoading } = useSeatCandidates(seatId || "");

  if (isLoading) {
    return (
      <div className="page-content">
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>Candidates</h1>
            <SkeletonText paragraph lineCount={8} />
          </Column>
        </Grid>
      </div>
    );
  }

  const rows = (candidates || []).map((c) => ({
    id: String(c.id),
    name: c.employee.name,
    email: c.employee.email,
    location: `${c.employee.address_city || ""}, ${c.employee.address_country || ""}`,
    practice: c.employee.practice || "N/A",
    score: c.match_score ?? 0,
    status: c.status,
    applied_at: new Date(c.applied_at).toLocaleDateString(),
  }));

  return (
    <div className="page-content">
      <Grid>
        <Column lg={16} md={8} sm={4}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>
            Candidates for seat {seatId}
          </h1>

          {rows.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 400 }}>No candidates yet</h3>
              <p style={{ fontSize: "0.875rem", color: "#525252" }}>
                No employees have applied to this seat.
              </p>
            </div>
          ) : (
            <DataTable rows={rows} headers={headers} isSortable>
              {({
                rows: tableRows,
                headers: tableHeaders,
                getHeaderProps,
                getRowProps,
                getTableProps,
                getTableContainerProps,
                getToolbarProps,
                onInputChange,
              }) => (
                <TableContainer {...getTableContainerProps()}>
                  <TableToolbar {...getToolbarProps()}>
                    <TableToolbarContent>
                      <TableToolbarSearch onChange={onInputChange} placeholder="Search candidates..." />
                    </TableToolbarContent>
                  </TableToolbar>
                  <Table {...getTableProps()}>
                    <TableHead>
                      <TableRow>
                        {tableHeaders.map((header) => (
                          <TableHeader {...getHeaderProps({ header })} key={header.key}>
                            {header.header}
                          </TableHeader>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {tableRows.map((row) => (
                        <TableRow {...getRowProps({ row })} key={row.id}>
                          {row.cells.map((cell) => (
                            <TableCell key={cell.id}>
                              {cell.info.header === "status" ? (
                                // TODO: backend endpoint pending — Dropdown for status change
                                <Tag type={STATUS_TAG[cell.value as string] || "gray"} size="sm">
                                  {cell.value}
                                </Tag>
                              ) : cell.info.header === "score" ? (
                                <Tag type={Number(cell.value) >= 60 ? "green" : "gray"} size="sm">
                                  {cell.value}%
                                </Tag>
                              ) : (
                                cell.value
                              )}
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </DataTable>
          )}
        </Column>
      </Grid>
    </div>
  );
}
