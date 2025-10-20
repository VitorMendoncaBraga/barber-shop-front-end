import { Navbar } from "@/components/navbar";

import React from "react";
import { Outlet } from "react-router-dom";

function AppLayout() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <footer></footer>
    </div>
  );
}

export default AppLayout;
