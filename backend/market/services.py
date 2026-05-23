import requests

from .models import MarketData


COINGECKO_URL = "https://api.coingecko.com/api/v3/coins/markets"


def fetch_and_store_market_data():

    params = {
        "vs_currency": "usd",
        "order": "market_cap_desc",
        "per_page": 10,
        "page": 1,
        "sparkline": False
    }

    response = requests.get(
        COINGECKO_URL,
        params=params
    )

    if response.status_code != 200:

        return {
            "error": "Failed to fetch data"
        }

    data = response.json()

    for coin in data:

        latest_record = MarketData.objects.filter(
            symbol=coin["symbol"].upper()
        ).first()

        current_price = coin["current_price"]

        # Prevent duplicate price entries
        if latest_record and latest_record.price == current_price:
            continue

        MarketData.objects.create(
            symbol=coin["symbol"].upper(),
            name=coin["name"],
            price=current_price,
            volume=coin["total_volume"]
        )

    return {
        "message": "Market data stored successfully"
    }