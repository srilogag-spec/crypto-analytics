from market.models import MarketData


def calculate_analytics():

    symbols = (
        MarketData.objects
        .values_list('symbol', flat=True)
        .distinct()[:10]
    )

    analytics_data = []

    for symbol in symbols:

        records = (
            MarketData.objects
            .filter(symbol=symbol)
            .order_by('-timestamp')[:2]
        )

        if len(records) < 2:
            continue

        latest = records[0]
        previous = records[1]

        price_change = (
            (latest.price - previous.price)
            / previous.price
        ) * 100

        volume_change = (
            (latest.volume - previous.volume)
            / previous.volume
        ) * 100

        momentum = (
            "UPTREND"
            if price_change >= 0
            else "DOWNTREND"
        )

        analytics_data.append({
            "symbol": symbol,
            "latest_price": latest.price,
            "price_change_percentage": round(price_change, 2),
            "volume_change_percentage": round(volume_change, 2),
            "momentum": momentum
        })

    analytics_data.sort(
        key=lambda x: x["price_change_percentage"],
        reverse=True
    )

    for index, item in enumerate(analytics_data):
        item["rank"] = index + 1

    return analytics_data