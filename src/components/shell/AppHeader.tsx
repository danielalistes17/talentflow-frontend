import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Header,
  HeaderName,
  HeaderNavigation,
  HeaderMenuItem,
  HeaderGlobalBar,
  HeaderGlobalAction,
  HeaderPanel,
  SideNav,
  SideNavItems,
  SideNavLink,
  Switcher,
  SwitcherItem,
  SwitcherDivider,
} from "@carbon/react";
import { Notification, UserAvatar, Switcher as SwitcherIcon, Light, Asleep } from "@carbon/icons-react";
import { useAuthStore } from "../../store/authStore";
import { useThemeStore } from "../../store/themeStore";

export default function AppHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const [userPanelOpen, setUserPanelOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <Header aria-label="TalentFlow">
      <HeaderGlobalAction aria-label="Menu" onClick={() => setNavOpen(!navOpen)} className="cds--header__menu-trigger">
        <SwitcherIcon size={20} />
      </HeaderGlobalAction>

      <HeaderName href="/" prefix="IBM" onClick={(e: React.MouseEvent) => { e.preventDefault(); navigate("/"); }}>
        TalentFlow
      </HeaderName>

      <HeaderNavigation aria-label="Main navigation">
        <HeaderMenuItem isActive={isActive("/")} onClick={() => navigate("/")}>
          Browse
        </HeaderMenuItem>
        <HeaderMenuItem isActive={isActive("/search")} onClick={() => navigate("/search")}>
          Search
        </HeaderMenuItem>
        <HeaderMenuItem isActive={isActive("/applications")} onClick={() => navigate("/applications")}>
          My Applications
        </HeaderMenuItem>
        {user?.role === "seat_publisher" && (
          <HeaderMenuItem onClick={() => navigate("/publisher/seats")}>
            Candidates
          </HeaderMenuItem>
        )}
      </HeaderNavigation>

      <HeaderGlobalBar>
        <HeaderGlobalAction
          aria-label={theme === "g10" ? "Switch to dark theme" : "Switch to light theme"}
          onClick={toggleTheme}
        >
          {theme === "g10" ? <Asleep size={20} /> : <Light size={20} />}
        </HeaderGlobalAction>
        <HeaderGlobalAction aria-label="Notifications" onClick={() => {}}>
          <Notification size={20} />
        </HeaderGlobalAction>
        <HeaderGlobalAction
          aria-label="User"
          isActive={userPanelOpen}
          onClick={() => setUserPanelOpen(!userPanelOpen)}
          tooltipAlignment="end"
        >
          <UserAvatar size={20} />
        </HeaderGlobalAction>
      </HeaderGlobalBar>

      <HeaderPanel aria-label="User panel" expanded={userPanelOpen}>
        <Switcher aria-label="User actions">
          <SwitcherItem aria-label="User info" onClick={() => {}}>
            {user?.name || "User"}
          </SwitcherItem>
          <SwitcherItem aria-label="Role">
            {user?.role === "bench_employee" ? "Bench Employee" : "Seat Publisher"}
          </SwitcherItem>
          <SwitcherDivider />
          <SwitcherItem aria-label="My Profile" onClick={() => { navigate("/profile"); setUserPanelOpen(false); }}>
            My Profile
          </SwitcherItem>
          <SwitcherItem aria-label="Log out" onClick={handleLogout}>
            Log out
          </SwitcherItem>
        </Switcher>
      </HeaderPanel>

      <SideNav aria-label="Side navigation" expanded={navOpen} isPersistent={false} onSideNavBlur={() => setNavOpen(false)}>
        <SideNavItems>
          <SideNavLink onClick={() => { navigate("/"); setNavOpen(false); }} isActive={isActive("/")}>
            Browse
          </SideNavLink>
          <SideNavLink onClick={() => { navigate("/search"); setNavOpen(false); }} isActive={isActive("/search")}>
            Search
          </SideNavLink>
          <SideNavLink onClick={() => { navigate("/applications"); setNavOpen(false); }} isActive={isActive("/applications")}>
            My Applications
          </SideNavLink>
          <SideNavLink onClick={() => { navigate("/profile"); setNavOpen(false); }} isActive={isActive("/profile")}>
            My Profile
          </SideNavLink>
        </SideNavItems>
      </SideNav>
    </Header>
  );
}
