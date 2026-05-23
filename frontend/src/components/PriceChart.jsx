import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";


function PriceChart({ markets }) {

    return (

        <div>

            <h2>Crypto Price Chart</h2>

            <ResponsiveContainer
                width="100%"
                height={400}
            >

                <LineChart data={markets}>

                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="symbol" />

                    <YAxis />

                    <Tooltip />

                    <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#111827"
                        strokeWidth={3}
                    />

                </LineChart>

            </ResponsiveContainer>

        </div>
    );
}

export default PriceChart;