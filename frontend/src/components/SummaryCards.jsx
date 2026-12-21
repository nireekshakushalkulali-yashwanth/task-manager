import './SummaryCards.css';

function SummaryCards({ totalCount, pendingCount, completedCount }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: totalCount,
      variant: 'card-total',
      hint: 'All tasks in system',
    },
    {
      label: 'Pending Tasks',
      value: pendingCount,
      variant: 'card-pending',
      hint: 'Waiting to be completed',
    },
    {
      label: 'Completed Tasks',
      value: completedCount,
      variant: 'card-completed',
      hint: 'Finished tasks',
    },
  ];

  return (
    <div className="row g-3 mb-4">
      {cards.map((card) => (
        <div className="col-12 col-md-4" key={card.label}>
          <div className={`card summary-card ${card.variant} h-100 border-0 shadow-sm`}>
            <div className="card-body">
              <div className="summary-label">{card.label}</div>
              <div className="summary-value">{card.value}</div>
              <div className="summary-hint">{card.hint}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
