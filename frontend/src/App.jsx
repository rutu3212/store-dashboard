import { Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";

import Home from "./pages/Home";
import Account from "./pages/Account";
import Contact from "./pages/Contact";
import Stores from "./pages/store";

import AdminDashboard from "./pages/AdminDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import UserDashboard from "./pages/UserDashboard";

export default function App() {
  return (
    <Routes>

      {/* ✅ ALL PAGES WITH NAVBAR + SIDEBAR */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/account" element={<Account />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/stores" element={<Stores />} />

        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/owner" element={<OwnerDashboard />} />
        <Route path="/user" element={<UserDashboard />} />
      </Route>

    </Routes>
  );
}