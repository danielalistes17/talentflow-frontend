import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Theme, Content } from "@carbon/react";
import AppHeader from "./components/shell/AppHeader";
import RouteGuard from "./components/common/RouteGuard";
import LoginPage from "./pages/LoginPage";
import BrowsePage from "./pages/BrowsePage";
import SearchPage from "./pages/SearchPage";
import SeatDetailPage from "./pages/SeatDetailPage";
import ApplicationsPage from "./pages/ApplicationsPage";
import CandidatesPage from "./pages/CandidatesPage";
import ProfilePage from "./pages/ProfilePage";
import { useThemeStore } from "./store/themeStore";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

function AuthenticatedLayout() {
  return (
    <>
      <AppHeader />
      <Content>
        <RouteGuard />
      </Content>
    </>
  );
}

export default function App() {
  const theme = useThemeStore((s) => s.theme);

  return (
    <QueryClientProvider client={queryClient}>
      <Theme theme={theme}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<AuthenticatedLayout />}>
              <Route path="/" element={<BrowsePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/seats/:seatId" element={<SeatDetailPage />} />
              <Route path="/applications" element={<ApplicationsPage />} />
              <Route path="/publisher/seats/:seatId/candidates" element={<CandidatesPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Theme>
    </QueryClientProvider>
  );
}
