import React, { useState, useEffect } from 'react';
import { PortfolioItem } from '../types';
import { INITIAL_PORTFOLIO } from '../constants';

export const PortfolioPage: React.FC = () => {
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(INITIAL_PORTFOLIO);
  const [filter, setFilter] = useState<'All' | 'School' | 'Private'>('All');

  useEffect(() => {
    const saved = localStorage.getItem('portfolio_data');
    if (saved) {
      setPortfolio(JSON.parse(saved));
    }
  }, []);

  const filteredItems = filter === 'All' 
    ? portfolio 
    : portfolio.filter(item => item.category === filter);

  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="bg-white py-16 text-center px-4 border-b border-stone-100">
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-4">시공 사례</h1>
        <p className="text-stone-500 max-w-2xl mx-auto mb-8">
          국민나무병원이 만들어낸 건강한 현장을 확인하세요. <br/>
          실제 작업 현장의 생생한 모습을 보여드립니다.
        </p>
        
        {/* Filter Buttons */}
        <div className="flex justify-center gap-2">
          {['All', 'School', 'Private'].map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category as any)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === category 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {category === 'All' ? '전체 보기' : category === 'School' ? '학교/관공서' : '개인/정원'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-xs font-bold px-2 py-1 rounded ${item.category === 'School' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                    {item.category === 'School' ? '학교/관공서' : '개인/정원'}
                  </span>
                  <span className="text-xs text-stone-400">{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2 truncate" title={item.title}>{item.title}</h3>
                <p className="text-stone-600 text-sm line-clamp-2 h-10">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-stone-400">
            해당 카테고리의 시공 사례가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
};