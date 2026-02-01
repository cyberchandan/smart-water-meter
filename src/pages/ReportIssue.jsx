import { useState } from "react";
import { issueCategories, recentTickets } from "../data/mockData.jsx";

export default function ReportIssue() {
  const [category, setCategory] = useState(issueCategories[0]);
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Issue submitted successfully (mock)");
    setDescription("");
  }

  return (
    <div className="page">
      <h2>Report an Issue</h2>

      <div className="report-grid">
        {/* Left Form */}
        <form className="issue-form" onSubmit={handleSubmit}>
          <h4>New Grievance</h4>

          <label>Issue Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {issueCategories.map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <label>Description</label>
          <textarea
            placeholder="Describe your issue"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <label>Attachment (optional)</label>
          <input type="file" />

          <button className="submit-btn">Submit Ticket</button>
        </form>

        {/* Right Info */}
        <div>
          <div className="help-box">
            <h4>Need Help Immediately?</h4>
            <p>24/7 Helpline</p>
            <strong>1800-123-4567</strong>
          </div>

          <div className="table-box">
            <h4>Recent Tickets</h4>
            <ul className="ticket-list">
              {recentTickets.map(ticket => (
                <li key={ticket.id}>
                  <span>{ticket.id}</span>
                  <span>{ticket.issue}</span>
                  <span className="paid">{ticket.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
