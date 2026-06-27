import { NavLink } from "react-router-dom";
import CompanyName from "../common/CompanyName";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `transition ${
      isActive ? "text-yellow-400 font-semibold" : "hover:text-yellow-400"
    }`;

  return (
    <nav className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <div>
          <CompanyName size="text-3xl" />
          <p className="text-xs text-gray-300">
            Your Global Financial Partner
          </p>
        </div>

        {/* Menu */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium">

          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>

          <NavLink to="/services" className={linkClass}>
            Services
          </NavLink>

          <NavLink to="/products" className={linkClass}>
            Products
          </NavLink>

          <NavLink to="/branches" className={linkClass}>
            Branches
          </NavLink>

          <NavLink to="/knowledge" className={linkClass}>
            Knowledge
          </NavLink>

          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>

        </div>

        {/* CTA */}
        <button className="bg-yellow-400 text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition">
          Call Us
        </button>

      </div>
    </nav>
  );
}