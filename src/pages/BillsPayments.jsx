// import { billingInfo } from "../data/mockData.jsx";
// import PaymentCard from "../components/PaymentCard.jsx";
// import PaymentTable from "../components/PaymentTable.jsx";

// export default function BillsPayments() {
//   return (
//     <div className="page">
//       <h2>Bills & Payments</h2>

//       <div className="payment-grid">
//         <PaymentCard title="Current Due Amount" value={billingInfo.currentDue} button />
//         <PaymentCard title="Last Payment" value={billingInfo.lastPayment} />
//         <PaymentCard title="Avg Monthly Bill" value={billingInfo.avgMonthly} />
//       </div>

//       <PaymentTable />
//     </div>
//   );
// }

import { billingInfo, paymentHistory } from "../data/mockData";

export default function BillsPayments() {
  return (
    <div className="page">
      <h2>Bills & Payments</h2>

      <div className="stats-grid">
        <div className="bill-card">
          <p>Current Due Amount</p>
          <h3>{billingInfo.currentDue}</h3>
          <button className="pay-btn">Pay Now</button>
        </div>

        <div className="bill-card">
          <p>Last Payment</p>
          <h3>{billingInfo.lastPayment}</h3>
        </div>

        <div className="bill-card">
          <p>Avg Monthly Bill</p>
          <h3>{billingInfo.avgMonthly}</h3>
        </div>
      </div>

      <div className="table-card">
        <h3>Payment History</h3>

        <table className="payment-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {paymentHistory.map(txn => (
              <tr key={txn.id}>
                <td>{txn.id}</td>
                <td>{txn.date}</td>
                <td>{txn.amount}</td>
                <td className="status-paid">{txn.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
