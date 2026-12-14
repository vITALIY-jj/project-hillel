import { useEffect } from "react";
import UserDirectory from "./components/UserDirectory";
import RegistrationForm from "./components/RegistrationForm";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { fetchUsers } from "./redux/asyncActions/fetchUsers";
import { selectTheme, selectUsersStatus, toggleTheme } from "./redux/slices/appSlice";
import "./App.css";

function App() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector(selectTheme);
  const usersStatus = useAppSelector(selectUsersStatus);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (usersStatus === "idle") {
      void dispatch(fetchUsers());
    }
  }, [dispatch, usersStatus]);

  return (
    <div className="app-shell">
      <div className="app-container">
        <header className="topbar">
          <div className="brand"><span className="brand-mark">*</span><span>Team Space</span></div>
          <button className="theme-button" onClick={() => dispatch(toggleTheme())} type="button">
            <span aria-hidden="true">{theme === "light" ? "Moon" : "Sun"}</span>
            {theme === "light" ? "Dark theme" : "Light theme"}
          </button>
        </header>
        <main>
          <section className="hero">
            <p className="eyebrow">REDUX TOOLKIT + ASYNC THUNK</p>
            <h1>Your team,<br />all in one place</h1>
            <p className="hero-copy">Team members load from an API. Redux Toolkit tracks the request, stores its result, and updates this view.</p>
            <span className="context-note"><strong>Redux store</strong><span>→</span> App → UserDirectory → UserCard → UserStatus</span>
          </section>
          <UserDirectory />
          <RegistrationForm />
        </main>
        <footer className="app-footer">Request state is managed by <code>createAsyncThunk</code></footer>
      </div>
    </div>
  );
}

export default App;
