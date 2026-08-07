import { Routes, Route, Link } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { VariablesPage } from "./pages/VariablesPage";
import { VariableDetail } from "./pages/VariableDetail";

export default function App() {
  return (
    <div className="app-layout">
      <header className="site-header">
        <div className="header-container">
          <h1 className="logo">VIN Decoder</h1>
          <nav className="nav-links">
            <Link to="/">Головна</Link>
            <Link to="/variables">Змінні API</Link>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/variables" element={<VariablesPage />} />
          <Route path="/variables/:variableId" element={<VariableDetail />} />
        </Routes>
      </main>
    </div>
  );
}
