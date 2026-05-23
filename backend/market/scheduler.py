from apscheduler.schedulers.background import BackgroundScheduler

from .services import fetch_and_store_market_data


def start():

    scheduler = BackgroundScheduler()

    scheduler.add_job(
        fetch_and_store_market_data,
        'interval',
        minutes=5
    )

    scheduler.start()