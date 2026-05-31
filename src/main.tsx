import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.tsx";
import Landing from "./pages/Landing.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import CreatePlot from "./pages/CreatePlot.tsx";
import PlotMonitor from "./pages/PlotMonitor.tsx";
import MonitoringHubRedirect from "./pages/MonitoringHubRedirect.tsx";
import Album from "./pages/Album.tsx";
import Community from "./pages/Community.tsx";
import Calendar from "./pages/Calendar.tsx";
import Layout from "./components/Layout.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="create-plot" element={<CreatePlot />} />
          <Route path="plot/:id" element={<PlotMonitor />} />
          <Route path="monitoring-hub" element={<MonitoringHubRedirect />} />
          <Route path="album" element={<Album />} />
          <Route path="community" element={<Community />} />
          <Route path="calendar" element={<Calendar />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
