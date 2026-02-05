import "../styles/teamTable.css";

export default function TeamTable() {
  const rows = [
    { name: "Ethan Harper", active: 25, closed: 10, revenue: "$12,000", up: true },
    { name: "Olivia Bennett", active: 30, closed: 15, revenue: "$15,000", up: false },
    { name: "Liam Carter", active: 22, closed: 12, revenue: "$10,000", up: true },
    { name: "Sophia Evans", active: 28, closed: 14, revenue: "$14,000", up: false },
  ];

  const handleExportCSV = () => {
    // 1. Define CSV headers
    const headers = ["Employee,Active Deals,Closed Deals,Revenue,Status"];

    // 2. Map row data to CSV string format
    const csvRows = rows.map((row) => {
      // Clean revenue string (remove $ and , if needed for calculation, but usually fine as string for CSV)
      // For status, converting boolean to readable string
      const status = row.up ? "Up" : "Down";
      return `${row.name},${row.active},${row.closed},"${row.revenue}",${status}`;
    });

    // 3. Combine headers and rows
    const csvContent = [headers, ...csvRows].join("\n");

    // 4. Create blob and download link
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "team_performance.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="team-card">
      <div className="team-card-header">
        <h6>Team Performance Tracking</h6>
        <button className="export-btn" onClick={handleExportCSV}>
          Export CSV
        </button>
      </div>

      <div className="table-wrapper">
        <table className="team-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Active Deals</th>
              <th>Closed Deals</th>
              <th>Revenue</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td>{r.name}</td>
                <td>{r.active}</td>
                <td>{r.closed}</td>
                <td>
                  {r.revenue}{" "}
                  <span className={`badge ${r.up ? "up" : "down"}`}>
                    {r.up ? "+3.4%" : "-0.1%"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}