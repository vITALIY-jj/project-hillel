import { useEffect, useMemo } from "react";
import { Box, Button, Chip, CssBaseline, ThemeProvider, Typography, createTheme } from "@mui/material";
import UserDirectory from "./components/UserDirectory";
import RegistrationForm from "./components/RegistrationForm";
import { useAppDispatch, useAppSelector } from "./redux/hooks";
import { fetchUsers } from "./redux/asyncActions/fetchUsers";
import { selectTheme, selectUsersStatus, toggleTheme } from "./redux/slices/appSlice";
import "./App.css";

function App() {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector(selectTheme);
  const usersStatus = useAppSelector(selectUsersStatus);
  const muiTheme = useMemo(() => createTheme({
    palette: {
      mode: themeMode,
      primary: { main: themeMode === "light" ? "#6d5ce8" : "#a89cff" },
      background: {
        default: themeMode === "light" ? "#f7f8fc" : "#141622",
        paper: themeMode === "light" ? "#ffffff" : "#1c1f2e",
      },
    },
    typography: { fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" },
    shape: { borderRadius: 12 },
  }), [themeMode]);

  useEffect(() => {
    document.documentElement.dataset.theme = themeMode;
  }, [themeMode]);

  useEffect(() => {
    if (usersStatus === "idle") {
      void dispatch(fetchUsers());
    }
  }, [dispatch, usersStatus]);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box className="app-shell">
        <Box className="app-container">
          <Box component="header" className="topbar">
            <Box className="brand"><span className="brand-mark">*</span><Typography component="span" sx={{ fontWeight: 750 }}>Team Space</Typography></Box>
            <Button variant="outlined" onClick={() => dispatch(toggleTheme())}>
              {themeMode === "light" ? "Dark theme" : "Light theme"}
            </Button>
          </Box>
          <Box component="main">
            <Box component="section" className="hero">
              <Typography className="eyebrow" component="p">REDUX TOOLKIT + ASYNC THUNK</Typography>
              <Typography variant="h1" component="h1">Your team,<br />all in one place</Typography>
              <Typography className="hero-copy" component="p">Team members load from an API. Redux Toolkit tracks the request, stores its result, and updates this view.</Typography>
              <Chip className="context-note" label="Redux store  →  App  →  UserDirectory  →  UserCard" variant="outlined" />
            </Box>
            <UserDirectory />
            <RegistrationForm />
          </Box>
          <Typography component="footer" className="app-footer">Request state is managed by <code>createAsyncThunk</code></Typography>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
