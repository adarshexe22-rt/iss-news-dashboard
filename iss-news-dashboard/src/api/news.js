import axios from 'axios';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
// Fallback free CORS-friendly API for Space News if key is missing
const FALLBACK_URL = 'https://api.spaceflightnewsapi.net/v4/articles/?limit=20';

export const getNews = async (category = '') => {
  try {
    if (!NEWS_API_KEY) {
      // Fallback
      const res = await axios.get(FALLBACK_URL);
      return res.data.results.map(item => ({
        id: item.id,
        title: item.title,
        description: item.summary,
        url: item.url,
        urlToImage: item.image_url,
        publishedAt: item.published_at,
        source: { name: item.news_site },
        author: 'Spaceflight News',
        category: 'Space'
      }));
    }

    const query = category ? category : 'space OR technology OR science OR AI';
    const res = await axios.get(`https://newsapi.org/v2/everything`, {
      params: {
        q: query,
        apiKey: NEWS_API_KEY,
        pageSize: 20,
        language: 'en',
        sortBy: 'publishedAt'
      }
    });
    
    return res.data.articles.map((item, idx) => ({
      id: idx,
      title: item.title,
      description: item.description,
      url: item.url,
      urlToImage: item.urlToImage,
      publishedAt: item.publishedAt,
      source: { name: item.source.name },
      author: item.author || 'Unknown',
      category: category || 'General'
    })).filter(item => item.title !== '[Removed]');
  } catch (err) {
    console.error("News API Error", err);
    throw err;
  }
};
