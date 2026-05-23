from django.urls import path

from .views import (
    ingest_market_data,
    get_markets,
    get_price_by_symbol,
    get_history,
)

urlpatterns = [
    path('ingest/', ingest_market_data),

    path('markets/', get_markets),

    path('prices/', get_price_by_symbol),

    path('history/', get_history),
]