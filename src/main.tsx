import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import AboutPage from "../app/about/page";
import CatalogPage from "../app/catalog/page";
import Home from "../app/page";
import "../app/globals.css";

const pathname = window.location.pathname.replace(/\/+$/, "") || "/";

const Page = pathname === "/catalog"
  ? CatalogPage
  : pathname === "/about"
    ? AboutPage
    : Home;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
