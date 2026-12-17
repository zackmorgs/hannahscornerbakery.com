import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Nav from "./Nav.jsx";
import Footer from "./Footer.jsx";
import { pages } from "../seo.mjs";

export default function Layout() {
  const { pathname } = useLocation();

  // Keeps the tab title in sync on client-side navigation.
  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const page = pages.find((p) => p.path === path);
    if (page) document.title = page.title;
  }, [pathname]);

  return (
    <>
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
