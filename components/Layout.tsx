import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import s from "../styles/site.module.css";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className={s.page}>
    <a href="#main" className={s.skipLink}>
      Skip to content
    </a>
    <Navbar />
    <main id="main">{children}</main>
    <Footer />
  </div>
);

export default Layout;
