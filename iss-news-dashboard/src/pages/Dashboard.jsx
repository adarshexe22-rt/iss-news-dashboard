import React, { useState } from 'react';
import { useISS } from '../hooks/useISS';
import { useNews } from '../hooks/useNews';
import { motion } from 'framer-motion';
import { Navigation, Users, Zap, Clock, RefreshCw, Search, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';

import ISSMap from '../charts/ISSMap';
import SpeedChart from '../charts/SpeedChart';
import NewsChart from '../charts/NewsChart';

const Dashboard = () => {
  const { position, history, speedHistory, astronauts, nearestLocation, loading: issLoading, refresh: refreshISS } = useISS();
  const [newsCategory, setNewsCategory] = useState('');
  const { news, loading: newsLoading, refresh: refreshNews } = useNews(newsCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('date');

  const handleRefreshISS = () => {
    refreshISS();
    toast.success('ISS Location updated');
  };

  const handleRefreshNews = () => {
    refreshNews();
    toast.success('News updated');
  };

  const filteredNews = news
    .filter(item => item.title?.toLowerCase().includes(searchTerm.toLowerCase()) || item.description?.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'date') return new Date(b.publishedAt) - new Date(a.publishedAt);
      if (sortOrder === 'source') return a.source.name.localeCompare(b.source.name);
      return 0;
    });

  return (
    <div className="space-y-6 pb-20">
      
      {/* HEADER STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={<Navigation className="w-5 h-5 text-blue-500" />} 
          title="Current Coordinates" 
          value={position ? `${position.latitude.toFixed(2)}, ${position.longitude.toFixed(2)}` : 'Loading...'}
          subtitle={nearestLocation}
          loading={issLoading && !position}
        />
        <StatCard 
          icon={<Zap className="w-5 h-5 text-amber-500" />} 
          title="Orbital Speed" 
          value={position?.speed ? `${position.speed.toFixed(2)} km/h` : '27,500 km/h'}
          subtitle="Real-time est."
          loading={issLoading && !position}
        />
        <StatCard 
          icon={<Users className="w-5 h-5 text-green-500" />} 
          title="People in Space" 
          value={astronauts ? astronauts.number : 'Loading...'}
          subtitle={astronauts ? astronauts.people.slice(0, 2).map(p => p.name).join(', ') + (astronauts.number > 2 ? '...' : '') : ''}
          loading={!astronauts}
        />
        <StatCard 
          icon={<Clock className="w-5 h-5 text-purple-500" />} 
          title="Last Updated" 
          value={position ? new Date(position.timestamp * 1000).toLocaleTimeString() : 'Loading...'}
          subtitle="Updates every 15s"
          loading={issLoading && !position}
        />
      </div>

      {/* MAIN VISUALIZATION AREA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
        <div className="lg:col-span-2 glass-card rounded-2xl p-4 flex flex-col relative group">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg flex items-center gap-2">
              <Navigation className="w-5 h-5 text-blue-500" />
              Live Trajectory
            </h2>
            <button onClick={handleRefreshISS} className="p-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors">
              <RefreshCw className="w-4 h-4 text-slate-500" />
            </button>
          </div>
          <div className="flex-1 rounded-xl overflow-hidden relative">
            <ISSMap position={position} history={history} />
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 flex flex-col">
           <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
              <Zap className="w-5 h-5 text-amber-500" />
              Speed History
            </h2>
            <div className="flex-1 w-full min-h-[150px]">
              <SpeedChart data={speedHistory} />
            </div>
        </div>
      </div>

      {/* NEWS DASHBOARD */}
      <div className="mt-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="font-bold text-2xl">Space & Tech News</h2>
          
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search news..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <select 
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="date">Latest</option>
              <option value="source">Source</option>
            </select>

            <button onClick={handleRefreshNews} className="p-2 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-full hover:bg-slate-50 dark:hover:bg-zinc-800">
              <RefreshCw className="w-4 h-4 text-slate-600 dark:text-slate-300" />
            </button>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
          {['', 'Space', 'Technology', 'Science', 'AI'].map(cat => (
            <button 
              key={cat || 'all'}
              onClick={() => setNewsCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${newsCategory === cat ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-zinc-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-zinc-700'}`}
            >
              {cat || 'All'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-4">
          {/* News Distribution Chart */}
          <div className="md:col-span-1 glass-card rounded-2xl p-4 flex flex-col min-h-[300px]">
            <h3 className="font-semibold text-md mb-4 text-center">News Distribution</h3>
            <div className="flex-1 w-full">
              <NewsChart data={news} onCategoryClick={(src) => setSearchTerm(src)} />
            </div>
          </div>

          {/* News Grid */}
          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {newsLoading ? (
              Array(6).fill(0).map((_, i) => <NewsSkeleton key={i} />)
            ) : filteredNews.length > 0 ? (
              filteredNews.slice(0, 12).map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={idx}
                  className="glass-card rounded-xl overflow-hidden flex flex-col group"
                >
                  <div className="h-40 w-full overflow-hidden bg-slate-200 dark:bg-zinc-800 relative">
                    {item.urlToImage ? (
                      <img src={item.urlToImage} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; }} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">No Image</div>
                    )}
                    <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-md">
                      {item.source.name}
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-blue-500 transition-colors">{item.title}</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 flex-1">{item.description}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-[10px] text-slate-400">{new Date(item.publishedAt).toLocaleDateString()}</span>
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 font-medium">
                        Read <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-slate-500">No news articles found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, subtitle, loading }) => (
  <div className="glass-card rounded-2xl p-4 flex items-center gap-4 hover:scale-[1.02] transition-transform">
    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
      {icon}
    </div>
    <div className="flex-1 overflow-hidden">
      <h3 className="text-sm text-slate-500 dark:text-slate-400">{title}</h3>
      {loading ? (
        <div className="h-6 w-24 bg-slate-200 dark:bg-zinc-800 rounded animate-pulse mt-1"></div>
      ) : (
        <p className="font-bold text-lg truncate">{value}</p>
      )}
      <p className="text-xs text-slate-400 truncate mt-0.5">{subtitle}</p>
    </div>
  </div>
);

const NewsSkeleton = () => (
  <div className="glass-card rounded-xl overflow-hidden flex flex-col animate-pulse">
    <div className="h-40 w-full bg-slate-200 dark:bg-zinc-800"></div>
    <div className="p-4 space-y-3">
      <div className="h-4 w-full bg-slate-200 dark:bg-zinc-800 rounded"></div>
      <div className="h-4 w-3/4 bg-slate-200 dark:bg-zinc-800 rounded"></div>
      <div className="h-10"></div>
      <div className="flex justify-between">
        <div className="h-3 w-16 bg-slate-200 dark:bg-zinc-800 rounded"></div>
        <div className="h-3 w-12 bg-slate-200 dark:bg-zinc-800 rounded"></div>
      </div>
    </div>
  </div>
);

export default Dashboard;
