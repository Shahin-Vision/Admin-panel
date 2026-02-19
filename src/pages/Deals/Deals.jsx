import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import DealDrawer from "../../components/DealDrawer";
import "../../styles/deals.css";

const INITIAL_DEALS = [
  { id: 1,  name: "Website Revamp – Atlas Corp",     stage: "Presentation Scheduled",  closeDate: "2025-04-08", owner: "Jane Cooper",        amount: "$12,500", priority: "High",     createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 2,  name: "Mobile App for FitBuddy",         stage: "Qualified to Buy",         closeDate: "2025-04-08", owner: "Wade Warren",        amount: "$25,000", priority: "Medium",   createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 3,  name: "HR Software License – ZenoHR",    stage: "Contract Sent",            closeDate: "2025-04-08", owner: "Brooklyn Simmons",   amount: "$18,750", priority: "High",     createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 4,  name: "CRM Onboarding – NexTech",        stage: "Closed Won",               closeDate: "2025-04-08", owner: "Leslie Alexander",   amount: "$32,000", priority: "Low",      createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 5,  name: "Marketing Suite – QuickAdz",      stage: "Appointment Scheduled",    closeDate: "2025-04-08", owner: "Jenny Wilson",       amount: "$14,800", priority: "Medium",   createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 6,  name: "Inventory Tool – GreenMart",      stage: "Decision Maker Bought In", closeDate: "2025-04-08", owner: "Guy Hawkins",        amount: "$9,300",  priority: "Low",      createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 7,  name: "ERP Integration – BlueChip",      stage: "Qualified to Buy",         closeDate: "2025-04-08", owner: "Robert Fox",         amount: "$41,000", priority: "Critical", createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 8,  name: "Loyalty Program – FoodieFox",     stage: "Closed Lost",              closeDate: "2025-04-08", owner: "Cameron Williamson", amount: "$11,000", priority: "Medium",   createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 9,  name: "Cloud Migration – SkyBridge",     stage: "Contract Sent",            closeDate: "2025-04-08", owner: "Maria Johnson",      amount: "$53,000", priority: "High",     createdAt: "Apr 8, 2025, 2:31 PM" },
  { id: 10, name: "Analytics Dashboard – DataFlow",  stage: "Presentation Scheduled",   closeDate: "2025-04-08", owner: "Jane Cooper",        amount: "$22,400", priority: "Medium",   createdAt: "Apr 8, 2025, 2:31 PM" },
];

const getItemsPerPage = () => {
  if (window.innerWidth <= 480) return 5;
  if (window.innerWidth <= 768) return 6;
  return 7;
};

export default function Deals() {
  const navigate = useNavigate();
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [ownerFilter, setOwnerFilter] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [closeDateFilter, setCloseDateFilter] = useState("");
  const [createdDateFilter, setCreatedDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDeals, setSelectedDeals] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
      setCurrentPage(1);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSave = (data) => {
    if (editingDeal) {
      setDeals((prev) => prev.map((d) => d.id === editingDeal.id ? { ...d, ...data } : d));
    } else {
      const now = new Date().toLocaleString("en-US", {
        month: "short", day: "numeric", year: "numeric",
        hour: "numeric", minute: "2-digit",
      });
      setDeals((prev) => [...prev, { id: Date.now(), ...data, createdAt: now }]);
    }
    setOpenDrawer(false);
    setEditingDeal(null);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    setDeals((prev) => prev.filter((d) => d.id !== id));
    setSelectedDeals((prev) => prev.filter((s) => s !== id));
  };

  const handleEdit = (deal, e) => {
    e.stopPropagation();
    setEditingDeal(deal);
    setOpenDrawer(true);
  };

  const toggleSelect = (id, e) => {
    e.stopPropagation();
    setSelectedDeals((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedDeals.length === currentDeals.length) setSelectedDeals([]);
    else setSelectedDeals(currentDeals.map((d) => d.id));
  };

  const filtered = deals
    .filter((d) => d.name?.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((d) => ownerFilter       ? d.owner === ownerFilter             : true)
    .filter((d) => stageFilter       ? d.stage === stageFilter             : true)
    .filter((d) => closeDateFilter   ? d.closeDate === closeDateFilter     : true)
    .filter((d) => createdDateFilter ? d.createdAt?.includes(createdDateFilter) : true);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const currentDeals = filtered.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);
  const uniqueOwners = [...new Set(deals.map((d) => d.owner).filter(Boolean))];

  const getPageNums = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (safePage <= 3) return [1, 2, 3, "...", totalPages - 1, totalPages];
    if (safePage >= totalPages - 2) return [1, 2, "...", totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", safePage - 1, safePage, safePage + 1, "...", totalPages];
  };

  const formatDate = (str) => {
    if (!str) return "-";
    try { return new Date(str).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }
    catch { return str; }
  };

  return (
    <div className="deals-page">
      <Sidebar />
      <Topbar />

      <div className="deals-main">
        <div className="deals-card">

          <div className="deals-top">
            <h3 className="deals-title">Deals</h3>
            <div className="deals-buttons">
              <button className="deals-btn1">Import</button>
              <button
                className="deals-btn2"
                onClick={() => { setEditingDeal(null); setOpenDrawer(true); }}
              >
                Create
              </button>
            </div>
          </div>

          <div className="deals-searchnpage">
            <div className="deals-search-row">
              <i className="bi bi-search deals-search-icon"></i>
              <input
                className="deals-search-input"
                placeholder="Search phone, name, city"
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              />
            </div>
            <div className="deals-pagination">
              <button className="deals-page-btn" disabled={safePage === 1} onClick={() => setCurrentPage(safePage - 1)}>
                <i className="bi bi-chevron-left"></i> Previous
              </button>
              <div className="deals-page-numbers">
                {getPageNums().map((p, i) =>
                  p === "..." ? (
                    <span key={`e${i}`} className="deals-page-ellipsis">...</span>
                  ) : (
                    <button key={p} className={`deals-page-num ${safePage === p ? "active" : ""}`} onClick={() => setCurrentPage(p)}>
                      {p}
                    </button>
                  )
                )}
              </div>
              <button className="deals-page-btn" disabled={safePage === totalPages} onClick={() => setCurrentPage(safePage + 1)}>
                Next <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>

          <div className="deals-filters">
            <select value={ownerFilter} onChange={(e) => { setOwnerFilter(e.target.value); setCurrentPage(1); }}>
              <option value="">Deal Owner</option>
              {uniqueOwners.map((o) => <option key={o}>{o}</option>)}
            </select>
            <select value={stageFilter} onChange={(e) => { setStageFilter(e.target.value); setCurrentPage(1); }}>
              <option value="">Deal Stage</option>
              <option>Appointment Scheduled</option>
              <option>Qualified to Buy</option>
              <option>Presentation Scheduled</option>
              <option>Decision Maker Bought In</option>
              <option>Contract Sent</option>
              <option>Closed Won</option>
              <option>Closed Lost</option>
            </select>
            <input type="date" value={closeDateFilter} onChange={(e) => { setCloseDateFilter(e.target.value); setCurrentPage(1); }} title="Close Date" />
            <input type="date" value={createdDateFilter} onChange={(e) => { setCreatedDateFilter(e.target.value); setCurrentPage(1); }} title="Created Date" />
          </div>

          <div className="deals-table-wrapper">
            <table className="deals-table">
              <thead>
                <tr>
                  <th style={{ width: "48px" }} className="col-checkbox">
                    <input type="checkbox" className="deals-checkbox"
                      checked={currentDeals.length > 0 && selectedDeals.length === currentDeals.length}
                      onChange={toggleSelectAll} />
                  </th>
                  <th>Deal Name</th>
                  <th className="col-stage">Deal Stage</th>
                  <th>Close Date</th>
                  <th>Deal Owner</th>
                  <th>Amount</th>
                  <th style={{ width: "100px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentDeals.map((deal) => (
                  <tr
                    key={deal.id}
                    className={selectedDeals.includes(deal.id) ? "deals-row-selected" : ""}
                    onClick={() => navigate(`/deals/${deal.id}`, { state: { deal } })}
                  >
                    <td className="col-checkbox" onClick={(e) => e.stopPropagation()}>
                      <input type="checkbox" className="deals-checkbox"
                        checked={selectedDeals.includes(deal.id)}
                        onChange={(e) => toggleSelect(deal.id, e)} />
                    </td>
                    <td className="deals-td-name">{deal.name}</td>
                    <td className="col-stage">{deal.stage}</td>
                    <td>{formatDate(deal.closeDate)}</td>
                    <td>{deal.owner}</td>
                    <td className="deals-td-amount">{deal.amount}</td>
                    <td>
                      <div className="deals-actions-cell">
                        <button className="deals-action-edit" onClick={(e) => handleEdit(deal, e)} title="Edit">
                          <i className="bi bi-pencil-fill"></i>
                        </button>
                        <button className="deals-action-delete" onClick={(e) => handleDelete(deal.id, e)} title="Delete">
                          <i className="bi bi-trash-fill"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {currentDeals.length === 0 && (
                  <tr><td colSpan={7}>
                    <div className="deals-empty-state">
                      <i className="bi bi-briefcase"></i>
                      <p>No deals found. Try adjusting your filters.</p>
                    </div>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>

      {openDrawer && (
        <DealDrawer
          editingDeal={editingDeal}
          onClose={() => { setOpenDrawer(false); setEditingDeal(null); }}
          onSave={handleSave}
        />
      )}
    </div>
  );
}