from market.models import MarketData

from .strategy_engine import moving_average_strategy


def run_strategy():

    symbols = (
        MarketData.objects
        .values_list('symbol', flat=True)
        .distinct()[:10]
    )

    results = []

    for symbol in symbols:

        result = moving_average_strategy(symbol)

        results.append(result)

    return results