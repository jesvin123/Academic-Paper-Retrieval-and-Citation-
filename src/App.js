import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('recommendations');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [citationStyle, setCitationStyle] = useState('bibtex');
  const [citationResult, setCitationResult] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/recommendations', {
        title: query,
        abstract: '',
        num_recommendations: 5
      });
      setRecommendations(response.data);
    } catch (err) {
      setError('Failed to get recommendations. Please try again.');
      console.error('Error fetching recommendations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`http://localhost:5000/search_papers?query=${encodeURIComponent(searchQuery)}&limit=10`);
      setSearchResults(response.data);
    } catch (err) {
      setError('Failed to search papers. Please try again.');
      console.error('Error searching papers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCitation = async (paper) => {
    try {
      const response = await axios.post('http://localhost:5000/citation_styles', {
        paper: paper,
        style: citationStyle
      });
      setCitationResult(response.data.citation);
    } catch (err) {
      setError('Failed to generate citation. Please try again.');
      console.error('Error generating citation:', err);
    }
  };

  const handleCollectData = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError('');
    try {
      const response = await axios.post('http://localhost:5000/collect_data', {
        query: searchQuery,
        limit: 100,
        filename: 'collected_papers.json'
      });
      alert(response.data.message);
    } catch (err) {
      setError('Failed to collect data. Please try again.');
      console.error('Error collecting data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Citation Recommender</h1>
        
        <div className="tabs">
          <button 
            className={activeTab === 'recommendations' ? 'active' : ''} 
            onClick={() => setActiveTab('recommendations')}
          >
            Get Recommendations
          </button>
          <button 
            className={activeTab === 'search' ? 'active' : ''} 
            onClick={() => setActiveTab('search')}
          >
            Search Papers
          </button>
          <button 
            className={activeTab === 'citations' ? 'active' : ''} 
            onClick={() => setActiveTab('citations')}
          >
            Citation Styles
          </button>
        </div>

        {activeTab === 'recommendations' && (
          <div className="tab-content">
            <form onSubmit={handleSubmit}>
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter your research text here..."
                rows="4"
                cols="50"
              />
              <br />
              <button type="submit" disabled={loading}>
                {loading ? 'Getting Recommendations...' : 'Get Recommendations'}
              </button>
            </form>
            {error && <p className="error">{error}</p>}
            {recommendations.length > 0 && (
              <div className="recommendations">
                <h2>Recommended Papers:</h2>
                <ul>
                  {recommendations.map((rec, index) => (
                    <li key={index}>
                      <h3>{rec.title}</h3>
                      <p>Authors: {rec.authors.join(', ')}</p>
                      <p>Score: {rec.score.toFixed(3)}</p>
                      <p>Published: {rec.published}</p>
                      <p>Categories: {rec.categories.join(', ')}</p>
                      <a href={`https://arxiv.org/abs/${rec.arxiv_id}`} target="_blank" rel="noopener noreferrer">
                        View on arXiv
                      </a>
                      <br />
                      <button onClick={() => handleCitation(rec)}>Generate Citation</button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'search' && (
          <div className="tab-content">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for papers..."
                style={{ width: '400px', padding: '10px', fontSize: '16px' }}
              />
              <br />
              <button type="submit" disabled={loading}>
                {loading ? 'Searching...' : 'Search'}
              </button>
              <button type="button" onClick={handleCollectData} disabled={loading}>
                Collect Data
              </button>
            </form>
            {error && <p className="error">{error}</p>}
            {searchResults.length > 0 && (
              <div className="search-results">
                <h2>Search Results:</h2>
                <ul>
                  {searchResults.map((paper, index) => (
                    <li key={index}>
                      <h3>{paper.title}</h3>
                      <p>Authors: {paper.authors.join(', ')}</p>
                      <p>Relevance: {paper.relevance.toFixed(3)}</p>
                      <p>Published: {paper.published}</p>
                      <a href={`https://arxiv.org/abs/${paper.arxiv_id}`} target="_blank" rel="noopener noreferrer">
                        View on arXiv
                      </a>
                      <br />
                      <button onClick={() => handleCitation(paper)}>Generate Citation</button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'citations' && (
          <div className="tab-content">
            <h2>Generate Citations</h2>
            <select value={citationStyle} onChange={(e) => setCitationStyle(e.target.value)}>
              <option value="bibtex">BibTeX</option>
              <option value="apa">APA</option>
              <option value="mla">MLA</option>
              <option value="chicago">Chicago</option>
            </select>
            {citationResult && (
              <div className="citation-result">
                <h3>Citation:</h3>
                <pre>{citationResult}</pre>
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;
