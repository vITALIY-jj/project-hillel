import { useContext } from "react";
import { AppContext } from "./context/AppContext.jsx";
import UserDirectory from "./components/UserDirectory";
import "./App.css";

function App() {
  const { theme, toggleTheme } = useContext(AppContext);
  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="topbar">
          <div className="brand"><span className="brand-mark">✦</span><span>Свій простір</span></div>
          <button className="theme-button" onClick={toggleTheme} type="button" aria-label="Змінити тему">
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
            {theme === "light" ? "Темна тема" : "Світла тема"}
          </button>
        </header>
        <main>
          <section className="hero">
            <p className="eyebrow">ПРИКЛАД REACT CONTEXT</p>
            <h1>Уся команда<br />в одному місці</h1>
            <p className="hero-copy">Список учасників і налаштування теми доступні компонентам через контекст — без передавання пропсів через кожен рівень.</p>
            <span className="context-note"><strong>AppContext</strong><span>→</span> App → UserDirectory → UserCard → UserStatus</span>
          </section>
          <UserDirectory />
        </main>
        <footer className="app-footer">Дані отримано з <code>useContext(AppContext)</code></footer>
      </div>
    </div>
  );
}

export default App;
