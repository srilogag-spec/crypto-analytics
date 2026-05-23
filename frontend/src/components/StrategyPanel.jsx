import { useState } from "react";


function StrategyPanel({ strategy }) {

    const [selectedSignal, setSelectedSignal] =
        useState("ALL");

    function getSignalClass(signal) {

        if (signal === "BUY") {
            return "signal-buy";
        }

        if (signal === "SELL") {
            return "signal-sell";
        }

        return "signal-hold";
    }

    const filteredStrategy =
        selectedSignal === "ALL"
            ? strategy
            : strategy.filter(
                (item) =>
                    item.signal === selectedSignal
            );

    return (

        <div>

            <div className="analytics-header">

                <h2>Strategy Signals</h2>

                <select
                    className="dropdown-filter"
                    value={selectedSignal}
                    onChange={(e) =>
                        setSelectedSignal(
                            e.target.value
                        )
                    }
                >

                    <option value="ALL">
                        ALL
                    </option>

                    <option value="BUY">
                        BUY
                    </option>

                    <option value="SELL">
                        SELL
                    </option>

                    <option value="HOLD">
                        HOLD
                    </option>

                </select>

            </div>

            <div className="analytics-scroll">

                <div className="analytics-grid">

                    {
                        filteredStrategy.map(
                            (item, index) => (

                                <div
                                    key={index}
                                    className="analytics-item"
                                >

                                    <h3>{item.symbol}</h3>

                                    <p>
                                        Short Average:
                                        {item.short_term_average}
                                    </p>

                                    <p>
                                        Long Average:
                                        {item.long_term_average}
                                    </p>

                                    <p>
                                        Confidence:
                                        {item.confidence}
                                    </p>

                                    <p
                                        className={
                                            getSignalClass(
                                                item.signal
                                            )
                                        }
                                    >

                                        {item.signal}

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

export default StrategyPanel;