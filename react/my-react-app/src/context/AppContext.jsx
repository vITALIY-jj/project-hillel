import { createContext, useEffect, useMemo, useState } from "react";

const defaultUsers = [
  { id: 1, name: "Анна Коваленко", role: "Дизайнер", online: true },
  { id: 2, name: "Максим Шевченко", role: "Розробник", online: false },
  { id: 3, name: "Олена Бондар", role: "Менеджерка", online: true },
];

export const AppContext = createContext({
  users: defaultUsers,
  theme: "light",
  toggleTheme: () => {},
});

export function AppProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");
  const value = useMemo(() => ({ users: defaultUsers, theme, toggleTheme }), [theme]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
