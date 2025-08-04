import requests
import os
import json

class GetCurrentlyWeather:

    def __init__(self):
        self.base_url = ''

    def get_currently_weather(self, city_name):
        url = f"{self.base_url}?q={city_name}"
        response = requests.get(url)