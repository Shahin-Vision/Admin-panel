import { useNavigate } from "react-router-dom";
export default function TicketTable({ tickets, onDelete, onEdit }) {
  const navigate = useNavigate();
  return (
    <>
      <table className="ticket-table">
        <thead>
          <tr>
            <th><input type="checkbox" /></th>
            <th>Ticket Name</th>
            <th>Ticket Status</th>
            <th>Priority</th>
            <th>Source</th>
            <th>Ticket Owner</th>
            <th>Created Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}
              onClick={() =>
                navigate(`/tickets/${ticket.id}`, { state: { ticket } })
              }
              style={{ cursor: "pointer" }}>
              <td><input type="checkbox" /></td>
              <td>{ticket.name}</td>
              <td>{ticket.status}</td>
              <td>{ticket.priority}</td>
              <td>{ticket.source}</td>
              <td>{ticket.owner}</td>
              <td>{ticket.createdAt}</td>
              <td className="actions">
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(ticket);
                  }}
                >
                  ✏️
                </span>

                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(ticket.id);
                  }}
                >
                  🗑️
                </span>
              </td>

            </tr>
          ))}
        </tbody>
      </table>


    </>
  );
}
