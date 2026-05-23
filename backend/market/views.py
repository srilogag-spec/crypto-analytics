from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import MarketData
from .serializers import MarketDataSerializer
from .services import fetch_and_store_market_data


@api_view(['GET'])
def ingest_market_data(request):
    result = fetch_and_store_market_data()

    return Response(result)


@api_view(['GET'])
def get_markets(request):

    latest_data = MarketData.objects.order_by('-timestamp')[:10]

    serializer = MarketDataSerializer(latest_data, many=True)

    return Response(serializer.data)


@api_view(['GET'])
def get_price_by_symbol(request):

    symbol = request.GET.get('symbol')

    market = MarketData.objects.filter(
        symbol=symbol.upper()
    ).order_by('-timestamp').first()

    if not market:
        return Response({
            "error": "Symbol not found"
        }, status=404)

    serializer = MarketDataSerializer(market)

    return Response(serializer.data)


@api_view(['GET'])
def get_history(request):

    symbol = request.GET.get('symbol')

    limit = request.GET.get('limit', 100)

    history = MarketData.objects.filter(
        symbol=symbol.upper()
    ).order_by('-timestamp')[:int(limit)]

    serializer = MarketDataSerializer(history, many=True)

    return Response(serializer.data)