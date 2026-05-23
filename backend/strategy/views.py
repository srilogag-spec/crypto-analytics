from rest_framework.decorators import api_view
from rest_framework.response import Response

from .services import run_strategy


@api_view(['POST'])
def execute_strategy(request):

    results = run_strategy()

    return Response(results)


@api_view(['GET'])
def strategy_results(request):

    results = run_strategy()

    return Response(results)