import React, { memo } from "react";
import MainNavbar from "./MainNavbar";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full font-sans">
      <MainNavbar />
    </header>
  );
}

export default memo(Navbar);