from django.apps import AppConfig
from django.conf import settings


class MarketConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'market'

    def ready(self):

        if settings.RUNNING_DEV_SERVER:

            from .scheduler import start

            start()