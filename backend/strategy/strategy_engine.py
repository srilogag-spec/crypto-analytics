from market.models import MarketData


def moving_average_strategy(symbol):

    records = (
        MarketData.objects
        .filter(symbol=symbol)
        .order_by('-timestamp')[:20]
    )

    if len(records) < 20:

        return {
            "symbol": symbol,
            "signal": "NOT ENOUGH DATA"
        }

    prices = [record.price for record in records]

    short_term_average = sum(prices[:5]) / 5

    long_term_average = sum(prices[:20]) / 20

    signal = "HOLD"

    if short_term_average > long_term_average:
        signal = "BUY"

    elif short_term_average < long_term_average:
        signal = "SELL"

    confidence = abs(
        short_term_average - long_term_average
    )

    return {
        "symbol": symbol,
        "short_term_average": round(short_term_average, 2),
        "long_term_average": round(long_term_average, 2),
        "confidence": round(confidence, 2),
        "signal": signal
    }