from rest_framework.decorators import api_view
from rest_framework.response import Response

from .services import calculate_analytics


@api_view(['GET'])
def get_analytics(request):

    data = calculate_analytics()

    return Response(data)