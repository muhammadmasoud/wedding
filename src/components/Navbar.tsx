import { NavLink } from "@/components/NavLink";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = "text-sm tracking-[0.2em] uppercase font-sans font-light transition-colors hover:text-primary";
  const activeClass = "text-primary font-normal";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        {/* Desktop nav links - left */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass} activeClassName={activeClass}>Home</NavLink>
          <NavLink to="/details" className={linkClass} activeClassName={activeClass}>Details</NavLink>
        </div>

        {/* Center date */}
        <div className="text-center">
          <p className="font-display text-lg md:text-xl tracking-[0.15em] text-foreground">
            March 21, 2026
          </p>
        </div>

        {/* Desktop nav links - right */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/rsvp" className={linkClass} activeClassName={activeClass}>RSVP</NavLink>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border px-6 py-4 flex flex-col gap-4">
          <NavLink to="/" className={linkClass} activeClassName={activeClass} onClick={() => setMobileOpen(false)}>Home</NavLink>
          <NavLink to="/details" className={linkClass} activeClassName={activeClass} onClick={() => setMobileOpen(false)}>Details</NavLink>
          <NavLink to="/rsvp" className={linkClass} activeClassName={activeClass} onClick={() => setMobileOpen(false)}>RSVP</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
