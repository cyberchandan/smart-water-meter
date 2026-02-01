export default function PaymentCard({ title, value, button }) {
    return (
      <div className="payment-card">
        <p>{title}</p>
        <h3>{value}</h3>
  
        {button && <button className="pay-btn">Pay Now</button>}
      </div>
    );
  }
  