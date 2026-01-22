import { Outlet, NavLink, Link, useNavigation } from "react-router-dom";
import './App.css';

function App() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <div className="App">
      {isLoading && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, height: "4px",
          background: "linear-gradient(90deg, #007bff, #00ff88)", zIndex: 9999
        }} />
      )}
      
      <header className="app-header">
        <div className="container">
          <Link to="/" className="logo">Менеджер контактів</Link>
          <nav className="app-nav">
            <NavLink to="/" className="nav-link">Головна</NavLink>
            <NavLink to="/contacts" className="nav-link">Контакти</NavLink>
            <NavLink to="/admin" className="nav-link">Адмін панель</NavLink>
          </nav>
        </div>
      </header>

      

      <main className={`app-main ${isLoading ? "loading-opacity" : ""}`}>
        <div className="container" style={{ display: 'block' }}>
          <Outlet />
        </div>
      </main>

      <footer className="app-footer">
        <div className="container" style={{ justifyContent: 'center' }}>
          <span>Shmatko Anna</span>
        </div>
      </footer>
    </div>
  );
}

export default App;