import { useEffect } from "react";
import UserDirectory from "./components/UserDirectory";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { selectTheme, toggleTheme } from "./redux/slices/appSlice";
import "./App.css";

function App() {
  const theme = useAppSelector(selectTheme);
  const dispatch = useAppDispatch();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="topbar">
          <div className="brand"><span className="brand-mark">✦</span><span>Свій простір</span></div>
          <button className="theme-button" onClick={() => dispatch(toggleTheme())} type="button" aria-label="Змінити тему">
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
            {theme === "light" ? "Темна тема" : "Світла тема"}
          </button>
        </header>
        <main>
          <section className="hero">
            <p className="eyebrow">ПРИКЛАД REDUX TOOLKIT</p>
            <h1>Уся команда<br />в одному місці</h1>
            <p className="hero-copy">Список учасників і налаштування теми зберігаються у Redux store та доступні компонентам через селектори й actions.</p>
            <span className="context-note"><strong>Redux store</strong><span>→</span> App → UserDirectory → UserCard → UserStatus</span>
          </section>
          <UserDirectory />
        </main>
        <footer className="app-footer">Дані отримано з <code>useAppSelector</code></footer>
      </div>
    </div>
  );
}

export default App;
