import { Routes, Route } from "react-router-dom";
import { useLocalStorage } from "./hooks/useLocalStorage";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import HabitsPage from "./pages/HabitsPage";
import Analytics from "./pages/Analytics";
import NotFound from "./pages/NotFound";

function App() {
  const [habits, setHabits] = useLocalStorage("habits", []);

  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              habits={habits}
            />
          }
        />

        <Route
          path="/habits"
          element={
            <HabitsPage
              habits={habits}
              setHabits={setHabits}
            />
          }
        />

        <Route
          path="/analytics"
          element={
            <Analytics habits={habits} />
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </>
  );
}

export default App;