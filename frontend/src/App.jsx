import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Bookings from "./pages/Bookings";
import Admin from "./pages/Admin";
import "./App.css";

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link className="brand" to="/">Car Booking</Link>
        <div className="nav-menu">
          <ul className="nav-links">
            <li><Link className={isActive("/")} to="/">Home</Link></li>
            <li><Link className={isActive("/bookings")} to="/bookings">Bookings</Link></li>
            <li><Link className={isActive("/admin")} to="/admin">Admin</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container" style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
