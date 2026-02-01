import { paymentHistory } from "../data/mockData.jsx";

export default function PaymentTable() {
  return (
    <div className="table-box">
      <h4>Payment History</h4>

      <table>
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {paymentHistory.map(item => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.date}</td>
              <td>{item.amount}</td>
              <td className="paid">{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
