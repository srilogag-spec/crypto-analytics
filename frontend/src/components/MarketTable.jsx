function MarketTable({ markets }) {

    return (
        <div>

            <h2>Market Data</h2>

            <table border="1" cellPadding="10">

                <thead>
                    <tr>
                        <th>Symbol</th>
                        <th>Price</th>
                        <th>Volume</th>
                    </tr>
                </thead>

                <tbody>

                    {
                        markets.map((coin, index) => (
                            <tr key={index}>
                                <td>{coin.symbol}</td>
                                <td>${coin.price}</td>
                                <td>{coin.volume}</td>
                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default MarketTable;