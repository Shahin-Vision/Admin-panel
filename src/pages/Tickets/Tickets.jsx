import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import TicketDrawer from "../../components/TicketDrawer";
import TicketTable from "../../components/TicketTable";
import Topbar from "../../components/Topbar";
import "../../styles/tickets.css";

export default function Tickets() {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);

  const [tickets, setTickets] = useState([
    {
      id: 1,
      name: "Sample Ticket",
      status: "New",
      priority: "High",
      source: "Email",
      owner: "Bruce Lee",
      createdAt: new Date().toLocaleString()
    }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [OwnerFilter, setOwnerFilter] = useState("");
  const [SourceFilter, setSourceFilter] = useState("");
  const [DateFilter, setDateFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const addTicket = (newTicket) => {
    const now = new Date();

    const formattedDate = now.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

    setTickets((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        ...newTicket,
        createdAt: formattedDate
      }
    ]);
  };
  const filteredTickets = tickets
    .filter((ticket) =>
      ticket.name?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((ticket) =>
      statusFilter ? ticket.status === statusFilter : true
    )
    .filter((ticket) =>
      priorityFilter ? ticket.priority === priorityFilter : true
    )
    .filter((ticket) =>
      OwnerFilter ? ticket.owner === OwnerFilter : true
    )
    .filter((ticket) =>
      SourceFilter ? ticket.source === SourceFilter : true
    )
    .filter((ticket) =>
      DateFilter ? ticket.createdAt?.includes(DateFilter) : true
    )

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const currentTickets = filteredTickets.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
  };

  return (
    <div className="tickets-page">
      <Sidebar />
      <div className="tickets-card">
        <Topbar />

        {/* Top Row */}
        <div className="tickets-top">
          <h3 className="tickets-title">Tickets</h3>

          <div className="tickets-buttons">
            <button className="btn1">Import</button>
            <button className="btn2"
              onClick={() => setOpenDrawer(true)}>Create</button>
          </div>
        </div>
        <div className="searchnpage">
          {/* Search */}
          <div className="tickets-search-row">
            <i className="fa fa-search search-icon"></i>
            <input
              type="text"
              placeholder="Search phone, name, city"
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

          </div>
          {/* Pagination */}
          <div className="pagination">
            <span
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
            >
              ← Previous
            </span>

            <div className="pages">
              {[...Array(totalPages)].map((_, index) => (
                <span
                  key={index}
                  className={currentPage === index + 1 ? "active" : ""}
                  onClick={() => setCurrentPage(index + 1)}
                >
                  {index + 1}
                </span>
              ))}
            </div>

            <span
              onClick={() =>
                currentPage < totalPages && setCurrentPage(currentPage + 1)
              }
            >
              Next →
            </span>
          </div>

        </div>
        {/* Filters */}
        <div className="tickets-filters">
          <select onChange={(e) => setOwnerFilter(e.target.value)}>
            <option value="">Ticket Owner</option>
            <option>Bruce Lee</option>
            <option>Mike Tyson</option>
            <option>Randy Orton</option>
            <option>Goldberg</option>
          </select>
          <select onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">Ticket Status</option>
            <option >Waiting on us</option>
            <option>Waiting on contact</option>
            <option>New</option>
            <option>Closed</option></select>
          <select onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="">Source</option>
            <option >Mobile</option>
            <option>Chat</option>
            <option>Email</option>
            <option>Paper</option>
          </select>
          <select onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="">Priority</option>
            <option >Low</option>
            <option >Medium</option>
            <option >Critical</option>
            <option>High</option>
          </select>
          <input type="date"
            placeholder="Created Date"
            onChange={(e) => setDateFilter(e.target.value)} />
        </div>

        {/* Table Component */}
        <TicketTable
          tickets={currentTickets}
          onDelete={deleteTicket}
          onEdit={(ticket) => {
            setEditingTicket(ticket);
            setOpenDrawer(true);
          }}
        />


      </div>
      {openDrawer && (
        <TicketDrawer
          editingTicket={editingTicket}
          onClose={() => {
            setOpenDrawer(false);
            setEditingTicket(null);
          }}
          onSave={(ticketData) => {
            if (editingTicket) {
              // UPDATE
              setTickets((prev) =>
                prev.map((ticket) =>
                  ticket.id === editingTicket.id
                    ? { ...ticket, ...ticketData }
                    : ticket
                )
              );
            } else {
              // CREATE
              addTicket(ticketData);
            }

            setOpenDrawer(false);
            setEditingTicket(null);
          }}
        />
      )}



    </div>
  );
}
