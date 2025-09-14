import { FaPiggyBank } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="home-container">
      {/* Top-left icon */}
      <div className="home-icon">
        <FaPiggyBank size={48} color="#3a7afe" />
      </div>

      {/* Centered heading and description */}
      <div className="home-content">
        <h1 className="home-title">💸 Expense Tracker</h1>
        <p className="home-subtitle">
          Track your daily expenses <br />
          and visualize your spending in style.
        </p>
        <Link to="/dashboard">
          <button className="home-btn">Go to Dashboard</button>
        </Link>
      </div>
    </section>
  );
}
