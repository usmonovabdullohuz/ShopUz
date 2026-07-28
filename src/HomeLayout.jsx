import React from "react";
import Nav from "./components/Navigation/Nav";
import { Outlet } from "react-router-dom";
import Background from "./components/Background/Background";
import Footer from "./components/Footer/Footer";

function HomeLayout() {
  return (
    <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden", maxWidth: "100vw" }}>
      <Background />
      <div style={{ position: "relative", zIndex: 1 }}>
        <Nav />
        <Outlet />
        <Footer/>
      </div>
    </div>
  );
}

export default HomeLayout;