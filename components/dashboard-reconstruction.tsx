const exampleOrders = [
  { status: "Delayed", order: "Sample order A", completion: 65 },
  { status: "Rush", order: "Sample order B", completion: 40 },
  { status: "Due today", order: "Sample order C", completion: 80 },
  { status: "Upcoming", order: "Sample order D", completion: 15 },
];

export function DashboardReconstruction() {
  return (
    <figure className="dashboard-reconstruction" aria-labelledby="dashboard-title">
      <div className="dashboard-frame">
        <header>
          <h2 id="dashboard-title">Production dashboard reconstruction</h2>
          <p>Fictional orders and completion values</p>
        </header>
        <ul className="dashboard-orders" aria-label="Sample job statuses">
          {exampleOrders.map(({ status, order, completion }) => (
            <li key={order}>
              <strong className="dashboard-status" data-status={status}>{status}</strong>
              <span className="dashboard-order">{order}</span>
              <div className="dashboard-completion">
                <progress aria-label={`${order} completion`} value={completion} max={100} />
                <span>{completion}%</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption>The floor team can see which orders need attention without opening the ERP.</figcaption>
    </figure>
  );
}
