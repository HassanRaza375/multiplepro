import HeaderOne from "../components/websites/headerOne";
import FooterOne from "../components/websites/footerOne";
export default function Layout({ children }) {
  return (
    <div>
      <HeaderOne />
      <main className="dashboard-main">{children}</main>
      <FooterOne />
    </div>
  );
}
