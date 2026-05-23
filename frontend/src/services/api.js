const BASE_URL = "http://127.0.0.1:8000/api";


export async function fetchMarkets() {
    const response = await fetch(`${BASE_URL}/markets/`);

    return response.json();
}


export async function fetchAnalytics() {
    const response = await fetch(`${BASE_URL}/analytics/`);

    return response.json();
}


export async function fetchStrategyResults() {
    const response = await fetch(`${BASE_URL}/strategy/results/`);

    return response.json();
}

export async function runStrategy() {

    const response = await fetch(
        `${BASE_URL}/strategy/run/`,
        {
            method: "POST"
        }
    );

    return response.json();
}