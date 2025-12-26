const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-cyber-dark text-slate-200 font-mono selection:bg-cyber-accent selection:text-cyber-dark">
      {/* Navbar simulada */}
      <header className="border-b border-cyber-accent/30 bg-cyber-panel/50 backdrop-blur-sm p-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wider text-cyber-accent uppercase flex items-center gap-2">
            <span className="w-3 h-3 bg-cyber-accent rounded-full animate-pulse shadow-[0_0_10px_#06b6d4]"></span>
            NetSentinel <span className="text-xs opacity-70 border border-cyber-accent px-1 rounded">v1.0</span>
          </h1>
          <div className="text-xs text-slate-400">
            SYS_STATUS: <span className="text-cyber-success font-bold">ONLINE</span>
          </div>
        </div>
      </header>

      {/* Contenido dinámico */}
      <main className="max-w-7xl mx-auto p-6">
        {children}
      </main>
    </div>
  );
};

export default Layout;