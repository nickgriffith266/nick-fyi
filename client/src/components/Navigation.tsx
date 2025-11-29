import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";

const navItems = [
  { path: "/", label: "About" },
  { path: "/work", label: "Work" },
  { path: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50" data-testid="nav-container">
      <div className="bg-card/90 backdrop-blur-md border border-card-border rounded-full px-2 py-2 flex items-center gap-1">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <button
                className={`relative px-5 py-2 text-sm font-medium transition-colors rounded-full ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover-elevate"
                }`}
                data-testid={`nav-${item.label.toLowerCase()}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-background rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
