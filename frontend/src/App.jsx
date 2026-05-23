import { useEffect, useState } from "react";

import {
  fetchMarkets,
  fetchAnalytics,
  fetchStrategyResults,
  runStrategy
} from "./services/api";

import MarketTable from "./components/MarketTable";
import AnalyticsCard from "./components/AnalyticsCard";
import StrategyPanel from "./components/StrategyPanel";
import PriceChart from "./components/PriceChart";


function App() {

  const [markets, setMarkets] = useState([]);
  const [analytics, setAnalytics] = useState([]);
  const [strategy, setStrategy] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {

  loadData();

}, []);


  async function loadData(showLoader = true) {

    try {

      if (showLoader) {
        setLoading(true);
      }

      setError("");

      const marketData = await fetchMarkets();

      const analyticsData = await fetchAnalytics();

      const strategyData = await fetchStrategyResults();

      setMarkets(marketData);

      setAnalytics(analyticsData);

      setStrategy(strategyData);

    } catch (err) {

      setError("Failed to load data");

    } finally {

      if (showLoader) {
        setLoading(false);
      }
    }
  }


  async function handleRunStrategy() {

    try {

      setLoading(true);

      await runStrategy();

      await loadData(false);

    } catch (err) {

      setError("Failed to run strategy");

    } finally {

      setLoading(false);
    }
  }


  return (

    <div className="container">

      <div className="header">

        <h1 className="title">
          Crypto Analytics Dashboard
        </h1>

        <div className="header-buttons">

          <button
            className="refresh-btn"
            onClick={() => loadData(true)}
          >
            Refresh Data
          </button>

          <button
            className="strategy-btn"
            onClick={handleRunStrategy}
          >
            Run Strategy
          </button>

        </div>

      </div>

      {
        loading && (

          <div className="loading-overlay">

            <div className="spinner"></div>

          </div>
        )
      }

      {
        error && <p>{error}</p>
      }

      <div className="card">

        <MarketTable markets={markets} />

      </div>

      <br />

      <div className="card">

        <PriceChart markets={markets} />

      </div>

      <br />

      <div className="card">

        <AnalyticsCard analytics={analytics} />

      </div>

      <br />

      <div className="card">

        <StrategyPanel strategy={strategy} />

      </div>

    </div>
  );
}

export default App;