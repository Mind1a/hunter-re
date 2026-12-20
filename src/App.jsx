import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import { readResults, saveResults } from "./gameResults.js";
import GamePage from "./pages/GamePage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ResultsPage from "./pages/ResultsPage.jsx";
import RulesPage from "./pages/RulesPage.jsx";

export default function App() {
  const [savedResults] = useState(readResults);
  const [completedResults, setCompletedResults] = useState(null);

  useEffect(() => {
    if (completedResults) {
      saveResults(completedResults);
    }
  }, [completedResults]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route
            path="/hehe"
            element={
              <GamePage
                savedBest={savedResults?.personalBest ?? 0}
                setCompletedResults={setCompletedResults}
              />
            }
          />
          <Route path="/bug" element={<RulesPage />} />
          <Route
            path="/hmm"
            element={<ResultsPage results={completedResults ?? savedResults} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
