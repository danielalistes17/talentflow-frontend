import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Grid,
  Column,
  Form,
  TextInput,
  PasswordInput,
  Button,
  InlineNotification,
  Tile,
  Theme,
} from "@carbon/react";
import { useLogin } from "../api/hooks/useAuth";

export default function LoginPage() {
  const navigate = useNavigate();
  const login = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login.mutate(
      { email, password },
      { onSuccess: () => navigate("/") }
    );
  };

  return (
    <Theme theme="g10">
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", background: "#f4f4f4" }}>
        <Grid>
          <Column lg={{ span: 4, offset: 6 }} md={{ span: 4, offset: 2 }} sm={4}>
            <Tile style={{ padding: "2rem" }}>
              <h1 style={{ fontSize: "1.75rem", fontWeight: 300, marginBottom: "0.5rem" }}>
                <span style={{ fontWeight: 600 }}>IBM</span> TalentFlow
              </h1>
              <p style={{ fontSize: "0.875rem", color: "#525252", marginBottom: "2rem" }}>
                AI-powered talent marketplace
              </p>

              {login.isError && (
                <InlineNotification
                  kind="error"
                  title="Login failed"
                  subtitle="Invalid email or password"
                  hideCloseButton
                  lowContrast
                  style={{ marginBottom: "1rem" }}
                />
              )}

              <Form onSubmit={handleSubmit}>
                <div style={{ marginBottom: "1rem" }}>
                  <TextInput
                    id="email"
                    labelText="Email"
                    placeholder="firstname.lastname@ibm.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    invalid={login.isError}
                  />
                </div>
                <div style={{ marginBottom: "1.5rem" }}>
                  <PasswordInput
                    id="password"
                    labelText="Password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    invalid={login.isError}
                  />
                </div>
                <Button type="submit" kind="primary" disabled={login.isPending} style={{ width: "100%" }}>
                  {login.isPending ? "Signing in..." : "Sign in"}
                </Button>
              </Form>
            </Tile>

            <Tile style={{ marginTop: "1rem", padding: "1.25rem" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.75rem", color: "#525252" }}>
                Demo credentials
              </p>
              <div style={{ fontSize: "0.75rem", marginBottom: "0.5rem" }}>
                <strong>Bench employee:</strong><br />
                marko.horvat@ibm.com / bench123
              </div>
              <div style={{ fontSize: "0.75rem" }}>
                <strong>Seat publisher:</strong><br />
                tomislav.matic@ibm.com / publisher123
              </div>
            </Tile>
          </Column>
        </Grid>
      </div>
    </Theme>
  );
}
