import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import "../../styles/companies.css";

const INITIAL_COMPANIES = [
  { id: 1, name: "Atlas Corp", industry: "Technology", location: "New York, USA", employees: "150", revenue: "$5M", createdAt: "Apr 8, 2025" },
  { id: 2, name: "FitBuddy", industry: "Health & Wellness", location: "San Francisco, USA", employees: "45", revenue: "$1.2M", createdAt: "Apr 8, 2025" },
  { id: 3, name: "ZenoHR", industry: "Software", location: "London, UK", employees: "300", revenue: "$15M", createdAt: "Apr 8, 2025" },
  { id: 4, name: "NexTech", industry: "IT Services", location: "Austin, USA", employees: "85", revenue: "$3M", createdAt: "Apr 8, 2025" },
  { id: 5, name: "QuickAdz", industry: "Marketing", location: "Toronto, Canada", employees: "20", revenue: "$800K", createdAt: "Apr 8, 2025" },
];

export default function Companies() {
  const [companies] = useState(INITIAL_COMPANIES);
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = companies.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="companies-page">
      <Sidebar />
      <Topbar />

      <div className="companies-main">
        <div className="companies-card">
          <div className="companies-top">
            <h3 className="companies-title">Companies</h3>
            <div className="companies-buttons">
              <button className="companies-btn1">Import</button>
              <button className="companies-btn2">Create</button>
            </div>
          </div>

          <div className="companies-searchnpage">
            <div className="companies-search-row">
              <i className="bi bi-search companies-search-icon"></i>
              <input
                className="companies-search-input"
                placeholder="Search companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="companies-table-wrapper">
            <table className="companies-table">
              <thead>
                <tr>
                  <th>Company Name</th>
                  <th>Industry</th>
                  <th>Location</th>
                  <th>Employees</th>
                  <th>Revenue</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((company) => (
                  <tr key={company.id}>
                    <td className="companies-td-name">{company.name}</td>
                    <td>{company.industry}</td>
                    <td>{company.location}</td>
                    <td>{company.employees}</td>
                    <td className="companies-td-amount">{company.revenue}</td>
                    <td>
                      <div className="companies-actions-cell">
                        <button className="companies-action-edit" title="Edit">
                          <i className="bi bi-pencil-fill"></i>
                        </button>
                        <button className="companies-action-delete" title="Delete">
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6}>
                      <div className="companies-empty-state">
                        <i className="bi bi-building"></i>
                        <p>No companies found. Try adjusting your search.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
