from django.urls import path

from .views import (
    execute_strategy,
    strategy_results
)

urlpatterns = [
    path('run/', execute_strategy),

    path('results/', strategy_results),
]