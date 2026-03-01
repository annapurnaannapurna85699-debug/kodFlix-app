import requests
import json

url = "https://tastedive.com/api/similar"
params = {
    "q": "movie:Inception",
    "type": "movie",
    "k": "1069611-Annapurn-7F8F23E4",
    "info": 1
}

try:
    response = requests.get(url, params=params)
    print(json.dumps(response.json(), indent=2))
except Exception as e:
    print(f"Error: {e}")
