import { useState, useEffect, useCallback } from 'react';
import { getNews } from '../api/news';
import { saveToStorage, getFromStorage } from '../utils/storage';

const CACHE_TIME = 15 * 60 * 1000; // 15 minutes

export const useNews = (category = '') => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategoryNews = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    
    const cacheKey = `news_${category || 'general'}`;
    const cachedData = getFromStorage(cacheKey);
    
    if (!forceRefresh && cachedData && (Date.now() - cachedData.timestamp < CACHE_TIME)) {
      setNews(cachedData.data);
      setLoading(false);
      return;
    }

    try {
      const data = await getNews(category);
      setNews(data);
      saveToStorage(cacheKey, { data, timestamp: Date.now() });
    } catch (err) {
      setError(err.message || 'Failed to fetch news');
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchCategoryNews();
  }, [fetchCategoryNews]);

  return {
    news,
    loading,
    error,
    refresh: () => fetchCategoryNews(true)
  };
};
