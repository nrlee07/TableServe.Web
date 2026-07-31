// @ts-ignore
import "bootstrap/dist/css/bootstrap.min.css";
// @ts-ignore
import "./assets/bootstrap-icons.svg";
import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";
import Header from "./Header";

function Layout() {
  return (
    <>
      <Header />
      <main className="d-flex">
        <AppNav />
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
