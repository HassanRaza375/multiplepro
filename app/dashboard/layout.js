export default function Layout({ children }) {
  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">Dashboard Header</header>
      <aside className="dashboard-sidebar">Sidebar</aside>
      <main className="dashboard-main">{children}</main>
    </div>
  );
}
