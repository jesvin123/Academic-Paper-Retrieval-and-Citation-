import requests
import json

# Sample research text for testing
test_text = 'artificial intelligence'

# Test the API
try:
    response = requests.post('http://localhost:5000/recommendations',
                           json={'title': test_text, 'abstract': '', 'num_recommendations': 5})
    if response.status_code == 200:
        recommendations = response.json()
        print('API Test Successful!')
        print(f'Got {len(recommendations)} recommendations for test text.')
        for i, rec in enumerate(recommendations, 1):
            print(f'{i}. {rec["title"]} (Score: {rec["score"]:.3f})')
    else:
        print(f'API Error: {response.status_code} - {response.text}')
except Exception as e:
    print(f'API Test Failed: {e}')
