import { useState } from "react";
import { useMediaQuery } from "@mui/material";

import "../styles/dashboard.css";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import StatCard from "../components/StatCard";
import ConversionCard from "../components/ConversionCard";
import TeamTable from "../components/TeamTable";
import SalesChart from "../components/SalesChart";

import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import { Briefcase, Profile2User } from "iconsax-react";

export default function Dashboard() {
  const isMobile = useMediaQuery("(max-width:900px)");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("Monthly");

  return (
    <>
      <div className="dashboard">

        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="main-content">

          <Topbar onMenuClick={() => setSidebarOpen(true)} />

          <div className="container-fluid px-4">

            <div className="row g-4 mt-2">
              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <StatCard
                  title="Total Leads"
                  value="1,250"
                  icon={
                    <Profile2User
                      size="28"
                      variant="Bold"
                      color="#5948DB"
                    />
                  }
                  gradient="linear-gradient(180deg, rgba(89, 72, 219, 0.5) 0%, rgba(255, 255, 255, 0) 100%)"
                />
              </div>

              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <StatCard
                  title="Active Deals"
                  value="136"
                  icon={
                    <Briefcase
                      size="28"
                      variant="Bold"
                      color="#2DC8A8"
                    />
                  }
                  gradient="linear-gradient(180deg, rgba(45, 200, 168, 0.5) 0%, rgba(255, 255, 255, 0) 100%)"
                />
              </div>

              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <StatCard
                  title="Closed Deals"
                  value="136"
                  icon={
                    <Briefcase
                      size="28"
                      variant="Bold"
                      color="#FE8084"
                    />
                  }
                  gradient="linear-gradient(180deg, rgba(254, 128, 132, 0.5) 0%, rgba(255, 255, 255, 0) 100%)"
                />
              </div>

              <div className="col-xl-3 col-lg-6 col-md-6 col-sm-12">
                <StatCard
                  title="Monthly Revenue"
                  value="45,000"
                  icon={
                    <PaymentsOutlinedIcon
                      sx={{ color: "#E0A100", fontSize: 28 }}
                    />
                  }
                  gradient="linear-gradient(180deg, rgba(224, 161, 0, 0.5) 0%, rgba(255, 255, 255, 0) 100%)"
                />
              </div>
            </div>


            <div className="row g-4 mt-4">
              <div className="col-md-3">
                <ConversionCard />
              </div>

              <div className="col-md-9">
                <div className="card sales-card">
                  <div className="card-header sales-header">
                    <h6>Sales Reports</h6>
                    <div className="dropdown">
                      <button
                        className="btn btn-sm btn-light dropdown-toggle d-flex align-items-center gap-2"
                        type="button"
                        id="salesFilterDropdown"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        style={{ backgroundColor: '#f8f9fa', border: '1px solid #e2e8f0', color: '#64748b', fontWeight: 500, padding: '6px 12px', borderRadius: '6px' }}
                      >
                        {activeFilter}
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0 p-2" aria-labelledby="salesFilterDropdown">
                        <li>
                          <button
                            className="dropdown-item rounded-2 mb-1"
                            onClick={() => setActiveFilter("Monthly")}
                            style={activeFilter === "Monthly" ? { backgroundColor: "#eef2ff", color: "#6366f1", fontWeight: "600" } : {}}
                          >
                            Monthly
                          </button>
                        </li>
                        <li>
                          <button
                            className="dropdown-item rounded-2"
                            onClick={() => setActiveFilter("Yearly")}
                            style={activeFilter === "Yearly" ? { backgroundColor: "#eef2ff", color: "#6366f1", fontWeight: "600" } : {}}
                          >
                            Yearly
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="sales-chart">
                    <SalesChart filter={activeFilter} />
                  </div>
                </div>
              </div>
            </div>


            <div className="row mt-4">
              <div className="col-12">
                <TeamTable />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
