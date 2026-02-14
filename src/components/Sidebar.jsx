import { Box, Drawer, List, ListItem, Typography } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Category,
  Profile2User,
  Briefcase,
  Ticket,
} from "iconsax-react";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import { useTheme } from "../Context/ThemeContext";

const menu = [
  { label: "Dashboard", icon: Category, path: "/dashboard" },
  { label: "Leads", icon: Profile2User, path: "/leads" },
  { label: "Companies", icon: Briefcase, path: "/companies" },
  { label: "Deals", icon: AssignmentTurnedInOutlinedIcon, mui: true, path: "/deals" },
  { label: "Tickets", icon: Ticket, path: "/tickets" },
];

function SidebarContent({ onItemClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark } = useTheme();

  const getActiveIndex = () => {
    const currentPath = location.pathname;
    const index = menu.findIndex(item => currentPath.startsWith(item.path));
    return index !== -1 ? index : 0;
  };

  const active = getActiveIndex();

  return (
    <Box sx={{ pt: 10 }}>
      <List>
        {menu.map((item, i) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);

          return (
            <ListItem
              key={i}
              onClick={() => {
                navigate(item.path);
                onItemClick?.();
              }}
              sx={{
                flexDirection: "column",
                alignItems: "center",
                mb: 3,
                cursor: "pointer",
              }}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: isActive
                    ? "linear-gradient(135deg,#5b5ce2,#7a6ff0)"
                    : "transparent",
                  border: !isActive
                    ? `1px solid ${isDark ? "#2d3140" : "#e7ecf3"}`
                    : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {item.mui ? (
                  <item.icon
                    sx={{
                      fontSize: 20,
                      color: isActive ? "#fff" : (isDark ? "#64748b" : "#8f9bad"),
                    }}
                  />
                ) : (
                  <Icon
                    size="20"
                    variant={isActive ? "Bold" : "Linear"}
                    color={isActive ? "#fff" : (isDark ? "#64748b" : "#8f9bad")}
                  />
                )}
              </Box>

              <Typography
                sx={{
                  mt: 1,
                  fontSize: 11,
                  fontWeight: 600,
                  color: isDark ? "#f1f5f9" : "#0f172a",
                  transition: "color 0.3s ease",
                }}
              >
                {item.label}
              </Typography>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}

export default function Sidebar({ open, onClose }) {
  const { isDark } = useTheme();

  return (
    <>
      <Box
        sx={{
          width: 90,
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          background: isDark ? "#1a1d26" : "#fff",
          borderRight: `1px solid ${isDark ? "#252836" : "#eef2f7"}`,
          display: { xs: "none", md: "block" },
          zIndex: 1000,
          transition: "background 0.3s ease, border-color 0.3s ease",
        }}
      >
        <SidebarContent />
      </Box>

      <Drawer
        open={open}
        onClose={onClose}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: 260,
            background: isDark ? "#1a1d26" : "#fff",
            borderRight: `1px solid ${isDark ? "#252836" : "#eef2f7"}`,
          },
        }}
      >
        <SidebarContent onItemClick={onClose} />
      </Drawer>
    </>
  );
}

