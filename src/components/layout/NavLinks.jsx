import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { NAV_LINKS } from "../../constants/navigation";

const itemVariants = {
  closed: { opacity: 0, y: -6 },
  open: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};

function NavLinks({ mobile = false, onItemClick }) {
  if (mobile) {
    return (
      <div className="flex flex-col space-y-1.5 py-1">
        {NAV_LINKS.map((link, index) => (
          <motion.div key={link.label} variants={itemVariants}>
            <NavLink
              to={link.path || link.href}
              end={link.path === "/"}
              onClick={onItemClick}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-primary text-white shadow-sm font-semibold"
                    : "text-slate-700 hover:bg-slate-100 hover:text-primary active:bg-slate-200/60"
                }`
              }
            >
              <div className="flex items-center gap-3">
                <span className={`text-xs font-mono font-normal ${link.path === "/" ? "" : "opacity-60"}`}>
                  0{index + 1}
                </span>
                <span>{link.label}</span>
              </div>
              <ChevronRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-1" />
            </NavLink>
          </motion.div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 lg:gap-1.5">
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.label}
          to={link.path || link.href}
          end={link.path === "/"}
          onClick={onItemClick}
          className={({ isActive }) =>
            `relative rounded-lg px-3 py-1.5 text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
              isActive
                ? "bg-primary/10 text-primary font-semibold"
                : "text-slate-600 hover:bg-slate-100/80 hover:text-primary font-medium"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </div>
  );
}

export default memo(NavLinks);