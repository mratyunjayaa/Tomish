import React, { memo } from "react";
import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { NAV_LINKS } from "../../constants/navigation";

function NavLinks({ mobile = false, onItemClick }) {
  if (mobile) {
    return (
      <div className="flex flex-col space-y-1 py-1">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.label}
            to={link.path}
            end={link.path === "/"}
            onClick={onItemClick}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                isActive
                  ? "bg-surface-tint text-primary font-semibold"
                  : "text-slate-700 hover:bg-slate-100 hover:text-navy"
              }`
            }
          >
            <span>{link.label}</span>
            <ChevronRight className="h-4 w-4 opacity-50" aria-hidden="true" />
          </NavLink>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center md:gap-5 lg:gap-7">
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.label}
          to={link.path}
          end={link.path === "/"}
          onClick={onItemClick}
          className={({ isActive }) =>
            `relative py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-150 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xs ${
              isActive
                ? "border-primary text-primary font-semibold"
                : "border-transparent text-slate-600 hover:text-navy hover:border-slate-300 font-medium"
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