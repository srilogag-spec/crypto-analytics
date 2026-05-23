import { useState } from "react";


function AnalyticsCard({ analytics }) {

    const [selectedSymbol, setSelectedSymbol] =
        useState("ALL");

    const uniqueSymbols = [
        "ALL",
        ...new Set(
            analytics.map((item) => item.symbol)
        )
    ];

    const filteredAnalytics =
        selectedSymbol === "ALL"
            ? analytics
            : analytics.filter(
                (item) =>
                    item.symbol === selectedSymbol
            );

    return (

        <div>

            <div className="analytics-header">

                <h2>Analytics</h2>

                <select
                    className="dropdown-filter"
                    value={selectedSymbol}
                    onChange={(e) =>
                        setSelectedSymbol(
                            e.target.value
                        )
                    }
                >

                    {
                        uniqueSymbols.map(
                            (symbol, index) => (
                                <option
                                    key={index}
                                    value={symbol}
                                >
                                    {symbol}
                                </option>
                            )
                        )
                    }

                </select>

            </div>

            <div className="analytics-scroll">

                <div className="analytics-grid">

                    {
                        filteredAnalytics.map(
                            (item, index) => (

                                <div
                                    key={index}
                                    className="analytics-item"
                                >

                                    <h3>{item.symbol}</h3>

                                    <p>
                                        Rank:
                                        {item.rank}
                                    </p>

                                    <p>
                                        Price Change:
                                        {item.price_change_percentage}%
                                    </p>

                                    <p>
                                        Volume Change:
                                        {item.volume_change_percentage}%
                                    </p>

                                    <p>
                                        Momentum:
                                        {item.momentum}
                                    </p>

                                </div>
                            )
                        )
                    }

                </div>

            </div>

        </div>
    );
}

export default AnalyticsCard;