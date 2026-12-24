import { Link } from "react-router-dom";
import { NavA, LoginLink } from "./NavLinks";

export default function Header() {
  return (
    <header className="e-hd">
      <div className="w">
        <Link
          to="/"
          style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: "800", fontSize: "16.5px" }}
        >
          <span
            className="e-cut"
            style={{
              width: "34px",
              height: "34px",
              background: "#6FD6B5",
              display: "block",
              clipPath: "polygon(0 0,70% 0,100% 30%,100% 100%,0 100%)",
            }}
          ></span>
          Umang Care
        </Link>
        <nav>
          <NavA to="/">Home</NavA>
          <NavA to="/about">About Us</NavA>
          <NavA to="/campaigns">Campaigns</NavA>
          <NavA to="/gallery">Gallery</NavA>
          <NavA to="/documents">Documents</NavA>
          <NavA to="/contact">Contact</NavA>
        </nav>
        <LoginLink style={{ fontWeight: "700", padding: "12px 4px" }}>Login</LoginLink>
        <Link to="/campaigns" className="e-btn d" style={{ minHeight: "44px" }}>
          Donate Now
        </Link>
      </div>
    </header>
  );
}
