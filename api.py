from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '..'))
from src.recommendation.citation_recommender import CitationRecommender

app = Flask(__name__)
CORS(app)

# Initialize recommender
recommender = CitationRecommender(
    index_path="data/faiss_index/paper_index.faiss",
    metadata_path="data/processed/metadata.json"
)

@app.route('/recommendations', methods=['POST'])
def get_recommendations():
    try:
        data = request.get_json()
        if not data or 'text' not in data:
            return jsonify({'error': 'No text provided'}), 400
        
        text = data['text']
        k = data.get('k', 5)  # Default to 5 recommendations
        
        recommendations = recommender.get_recommendations(text, k=k)
        return jsonify({'recommendations': recommendations})
    except Exception as e:
        print(f"Error processing request: {e}", file=sys.stderr)
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)