import { Route, Routes } from "react-router-dom";
import { AuthLayout } from "./AuthLayout";
import { Login } from "../pages/Login";
import { Home } from "@/pages/Home";
import AppLayout from "./AppLayout";

export function RoutesLayout() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />}></Route>
      </Route>

      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={<Login />} />
      </Route>
    </Routes>
  );
}
