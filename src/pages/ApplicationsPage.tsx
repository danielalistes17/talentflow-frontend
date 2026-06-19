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
  TableExpandRow,
  TableExpandedRow,
  TableExpandHeader,
  TableContainer,
  TableToolbar,
  TableToolbarContent,
  TableToolbarSearch,
  Tag,
  SkeletonText,
} from "@carbon/react";
import { useMyApplications } from "../api/hooks/useApplications";
import MatchScoreBreakdown from "../components/seats/MatchScoreBreakdown";

const STATUS_TAG: Record<string, "gray" | "teal" | "green" | "red"> = {
  applied: "gray",
  shortlisted: "teal",
  selected: "green",
  rejected: "red",
};

const headers = [
  { key: "title", header: "Seat" },
  { key: "client", header: "Client" },
  { key: "applied_at", header: "Applied" },
  { key: "status", header: "Status" },
  { key: "score", header: "Score" },
];

export default function ApplicationsPage() {
  const { data: applications, isLoading } = useMyApplications();

  if (isLoading) {
    return (
      <div className="page-content">
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>My Applications</h1>
            <SkeletonText paragraph lineCount={8} />
          </Column>
        </Grid>
      </div>
    );
  }

  const rows = (applications || []).map((app) => ({
    id: String(app.id),
    title: app.project.title,
    client: app.project.client_confidential ? "Confidential" : (app.project.client_name || "N/A"),
    applied_at: new Date(app.applied_at).toLocaleDateString(),
    status: app.status,
    score: app.match_score ?? 0,
    _raw: app,
  }));

  return (
    <div className="page-content">
      <Grid>
        <Column lg={16} md={8} sm={4}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "1.5rem" }}>My Applications</h1>

          {rows.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 2rem" }}>
              <h3 style={{ fontSize: "1.25rem", fontWeight: 400 }}>No applications yet</h3>
              <p style={{ fontSize: "0.875rem", color: "#525252", marginTop: "0.5rem" }}>
                Browse open seats and apply to get started.
              </p>
            </div>
          ) : (
            <DataTable rows={rows} headers={headers}>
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
                      <TableToolbarSearch onChange={onInputChange} placeholder="Filter applications..." />
                    </TableToolbarContent>
                  </TableToolbar>
                  <Table {...getTableProps()}>
                    <TableHead>
                      <TableRow>
                        <TableExpandHeader />
                        {tableHeaders.map((header) => (
                          <TableHeader {...getHeaderProps({ header })} key={header.key}>
                            {header.header}
                          </TableHeader>
                        ))}
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {tableRows.map((row) => {
                        const rawApp = (applications || []).find((a) => String(a.id) === row.id);
                        return (
                          <>
                            <TableExpandRow {...getRowProps({ row })} key={row.id}>
                              {row.cells.map((cell) => (
                                <TableCell key={cell.id}>
                                  {cell.info.header === "status" ? (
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
                            </TableExpandRow>
                            <TableExpandedRow colSpan={headers.length + 1}>
                              {rawApp && (
                                <div style={{ padding: "1rem" }}>
                                  <MatchScoreBreakdown
                                    score={rawApp.match_score ?? 0}
                                    skillsMatched={rawApp.skills_matched}
                                    skillsMissing={rawApp.skills_missing}
                                    explanation={rawApp.match_explanation || ""}
                                  />
                                </div>
                              )}
                            </TableExpandedRow>
                          </>
                        );
                      })}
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
