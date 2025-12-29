import HeaderSection from "../landingPage/HeaderSection";
import FooterSec from "../landingPage/FooterSection";
import newlogo from '../../assets/newlogo.png';
import { Outlet } from "react-router-dom";

export default function Layout() {
  const links = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <HeaderSection logo={newlogo} brand="Prodify" links={links} />

      {/* Main content grows to fill screen */}
      <main className="flex-grow">
        <Outlet />
      </main>

      <FooterSec />
    </div>
  );
}
