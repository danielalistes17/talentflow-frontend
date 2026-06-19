import {
  Grid,
  Column,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  StructuredListWrapper,
  StructuredListHead,
  StructuredListBody,
  StructuredListRow,
  StructuredListCell,
  Tag,
  Tile,
  SkeletonText,
} from "@carbon/react";
import { useMyProfile } from "../api/hooks/useProfile";

export default function ProfilePage() {
  const { data, isLoading } = useMyProfile();

  if (isLoading) {
    return (
      <div className="page-content">
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <SkeletonText heading width="40%" />
            <SkeletonText paragraph lineCount={10} />
          </Column>
        </Grid>
      </div>
    );
  }

  const profile = data?.profile;
  const cv = data?.cv;

  if (!profile) {
    return (
      <div className="page-content">
        <Grid>
          <Column lg={16} md={8} sm={4}>
            <h2>Profile not found</h2>
          </Column>
        </Grid>
      </div>
    );
  }

  return (
    <div className="page-content">
      <Grid>
        <Column lg={16} md={8} sm={4}>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.25rem" }}>{profile.name}</h1>
          <p style={{ fontSize: "0.875rem", color: "#525252", marginBottom: "1.5rem" }}>
            {profile.practice} &middot; {profile.business_unit} &middot; {profile.department_name}
          </p>

          <Tabs>
            <TabList aria-label="Profile sections">
              <Tab>Overview</Tab>
              <Tab>Contact</Tab>
              <Tab>Credentials</Tab>
              <Tab>Expertise</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                {cv?.overview && (
                  <Tile style={{ marginBottom: "1rem", padding: "1.25rem" }}>
                    <h4 style={{ marginBottom: "0.5rem" }}>Professional summary</h4>
                    <p style={{ fontSize: "0.875rem", lineHeight: 1.6 }}>{cv.overview}</p>
                  </Tile>
                )}

                {cv?.key_skills && (
                  <Tile style={{ marginBottom: "1rem", padding: "1.25rem" }}>
                    <h4 style={{ marginBottom: "0.75rem" }}>Key skills</h4>
                    {Object.entries(cv.key_skills).map(([cat, skills]) =>
                      skills.length > 0 ? (
                        <div key={cat} style={{ marginBottom: "0.5rem" }}>
                          <p style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "capitalize", marginBottom: "0.25rem" }}>{cat}</p>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.25rem" }}>
                            {skills.map((s) => <Tag key={s} type="blue" size="sm">{s}</Tag>)}
                          </div>
                        </div>
                      ) : null
                    )}
                  </Tile>
                )}

                {cv?.ibm_assignments && cv.ibm_assignments.length > 0 && (
                  <Tile style={{ padding: "1.25rem" }}>
                    <h4 style={{ marginBottom: "0.75rem" }}>IBM Assignments</h4>
                    {cv.ibm_assignments.map((a, i) => (
                      <div key={i} style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: i < cv.ibm_assignments.length - 1 ? "1px solid #e0e0e0" : "none" }}>
                        <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{a.role_title}</p>
                        <p style={{ fontSize: "0.75rem", color: "#525252" }}>
                          {a.client_name} &middot; {a.location} &middot; {a.date_from?.slice(0, 7)} – {a.date_to?.slice(0, 7) || "Present"}
                        </p>
                        <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>{a.description}</p>
                      </div>
                    ))}
                  </Tile>
                )}
              </TabPanel>

              <TabPanel>
                <StructuredListWrapper>
                  <StructuredListHead>
                    <StructuredListRow head>
                      <StructuredListCell head>Field</StructuredListCell>
                      <StructuredListCell head>Value</StructuredListCell>
                    </StructuredListRow>
                  </StructuredListHead>
                  <StructuredListBody>
                    {[
                      ["Email", profile.email],
                      ["Slack", profile.slack_handle],
                      ["Mobile", profile.phone_mobile],
                      ["Office", profile.phone_office],
                      ["Preferred contact", profile.preferred_contact],
                      ["Location", `${profile.address_city || ""}, ${profile.address_country || ""}`],
                      ["Building", `${profile.address_building || ""}, Floor ${profile.address_floor || ""}`],
                    ].map(([k, v]) => (
                      <StructuredListRow key={k}>
                        <StructuredListCell>{k}</StructuredListCell>
                        <StructuredListCell>{v || "N/A"}</StructuredListCell>
                      </StructuredListRow>
                    ))}
                  </StructuredListBody>
                </StructuredListWrapper>
              </TabPanel>

              <TabPanel>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {profile.credentials.map((c, i) => (
                    <Tile key={i} style={{ padding: "1rem" }}>
                      <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{c.name}</p>
                      <div style={{ display: "flex", gap: "0.25rem", marginTop: "0.25rem" }}>
                        {c.issuer && <Tag type="blue" size="sm">{c.issuer}</Tag>}
                        {c.level && <Tag type="outline" size="sm">{c.level}</Tag>}
                        {c.type && <Tag type="gray" size="sm">{c.type.replace("_", " ")}</Tag>}
                      </div>
                    </Tile>
                  ))}
                  {profile.credentials.length === 0 && (
                    <p style={{ color: "#525252" }}>No credentials on file</p>
                  )}
                </div>
              </TabPanel>

              <TabPanel>
                {profile.expertise_roles.map((r, i) => (
                  <Tile key={i} style={{ marginBottom: "0.5rem", padding: "1rem" }}>
                    <p style={{ fontWeight: 600, fontSize: "0.875rem" }}>{r.role_title}</p>
                    {r.role_description && (
                      <p style={{ fontSize: "0.875rem", color: "#525252", marginTop: "0.25rem" }}>{r.role_description}</p>
                    )}
                    {r.specialties.length > 0 && (
                      <div style={{ display: "flex", gap: "0.25rem", marginTop: "0.5rem" }}>
                        {r.specialties.map((s) => <Tag key={s} type="teal" size="sm">{s}</Tag>)}
                      </div>
                    )}
                  </Tile>
                ))}

                {cv?.languages && cv.languages.length > 0 && (
                  <div style={{ marginTop: "1.5rem" }}>
                    <h4 style={{ marginBottom: "0.5rem" }}>Languages</h4>
                    <StructuredListWrapper>
                      <StructuredListHead>
                        <StructuredListRow head>
                          <StructuredListCell head>Language</StructuredListCell>
                          <StructuredListCell head>Spoken</StructuredListCell>
                          <StructuredListCell head>Written</StructuredListCell>
                        </StructuredListRow>
                      </StructuredListHead>
                      <StructuredListBody>
                        {cv.languages.map((l) => (
                          <StructuredListRow key={l.language}>
                            <StructuredListCell>{l.language}</StructuredListCell>
                            <StructuredListCell>{l.spoken_proficiency}</StructuredListCell>
                            <StructuredListCell>{l.written_proficiency}</StructuredListCell>
                          </StructuredListRow>
                        ))}
                      </StructuredListBody>
                    </StructuredListWrapper>
                  </div>
                )}
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Column>
      </Grid>
    </div>
  );
}
