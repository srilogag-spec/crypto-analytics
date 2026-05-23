from django.db import models


class MarketData(models.Model):

    symbol = models.CharField(max_length=20)

    name = models.CharField(max_length=50)

    price = models.FloatField()

    volume = models.FloatField()

    timestamp = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-timestamp']

    def __str__(self):

        return f"{self.symbol} - {self.price}"