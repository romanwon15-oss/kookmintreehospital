import React, { useState, useEffect } from 'react';
import { INITIAL_PORTFOLIO, ADMIN_PASSWORD } from '../constants';
import { PortfolioItem } from '../types';
import { Button } from '../components/Button';
import { Trash2, Plus, LogOut, Save } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [newItem, setNewItem] = useState<Partial<PortfolioItem>>({
    title: '',
    category: 'Private',
    description: '',
    imageUrl: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    // Load portfolio from local storage or initial data
    const saved = localStorage.getItem('portfolio_data');
    if (saved) {
      setPortfolio(JSON.parse(saved));
    } else {
      setPortfolio(INITIAL_PORTFOLIO);
    }

    // Check session
    const auth = sessionStorage.getItem('admin_auth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('admin_auth', 'true');
    } else {
      alert('비밀번호가 올바르지 않습니다.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('admin_auth');
  };

  const savePortfolio = (newPortfolio: PortfolioItem[]) => {
    setPortfolio(newPortfolio);
    localStorage.setItem('portfolio_data', JSON.stringify(newPortfolio));
  };

  const addItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title || !newItem.description || !newItem.imageUrl) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    const item: PortfolioItem = {
      id: Date.now().toString(),
      title: newItem.title!,
      category: newItem.category as any,
      description: newItem.description!,
      imageUrl: newItem.imageUrl!,
      date: newItem.date!
    };

    savePortfolio([item, ...portfolio]);
    setNewItem({
      title: '',
      category: 'Private',
      description: '',
      imageUrl: '',
      date: new Date().toISOString().split('T')[0]
    });
    alert('추가되었습니다.');
  };

  const deleteItem = (id: string) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      savePortfolio(portfolio.filter(p => p.id !== id));
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h2 className="text-2xl font-bold text-center mb-6 text-stone-800">관리자 로그인</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">비밀번호</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-stone-200 focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="비밀번호를 입력하세요"
              />
            </div>
            <Button type="submit" className="w-full">로그인</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-stone-900">포트폴리오 관리</h1>
        <Button variant="outline" onClick={handleLogout} className="flex gap-2">
          <LogOut size={18} /> 로그아웃
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 sticky top-24">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Plus className="text-emerald-600" /> 새 항목 추가
            </h2>
            <form onSubmit={addItem} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">제목</label>
                <input 
                  type="text" 
                  value={newItem.title}
                  onChange={(e) => setNewItem({...newItem, title: e.target.value})}
                  className="w-full px-3 py-2 rounded border border-stone-200 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="예: XX학교 소독 작업"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">카테고리</label>
                <select 
                  value={newItem.category}
                  onChange={(e) => setNewItem({...newItem, category: e.target.value as any})}
                  className="w-full px-3 py-2 rounded border border-stone-200 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
                >
                  <option value="School">학교/관공서</option>
                  <option value="Private">개인/정원</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">작업 날짜</label>
                <input 
                  type="date" 
                  value={newItem.date}
                  onChange={(e) => setNewItem({...newItem, date: e.target.value})}
                  className="w-full px-3 py-2 rounded border border-stone-200 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">이미지 URL</label>
                <input 
                  type="text" 
                  value={newItem.imageUrl}
                  onChange={(e) => setNewItem({...newItem, imageUrl: e.target.value})}
                  className="w-full px-3 py-2 rounded border border-stone-200 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
                  placeholder="https://..."
                />
                <p className="text-xs text-stone-400 mt-1">실제 구현시 파일 업로드로 대체됩니다. Unsplash 등의 이미지 주소를 넣어주세요.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">설명</label>
                <textarea 
                  value={newItem.description}
                  onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                  className="w-full px-3 py-2 rounded border border-stone-200 focus:ring-1 focus:ring-emerald-500 outline-none text-sm"
                  rows={3}
                  placeholder="작업 내용 상세 설명"
                />
              </div>

              <Button type="submit" className="w-full flex items-center justify-center gap-2">
                <Save size={16} /> 저장하기
              </Button>
            </form>
          </div>
        </div>

        {/* List Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-stone-50 border-b border-stone-200">
                <tr>
                  <th className="px-6 py-3 text-xs font-medium text-stone-500 uppercase tracking-wider">이미지</th>
                  <th className="px-6 py-3 text-xs font-medium text-stone-500 uppercase tracking-wider">내용</th>
                  <th className="px-6 py-3 text-xs font-medium text-stone-500 uppercase tracking-wider text-right">관리</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {portfolio.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img src={item.imageUrl} alt="" className="h-16 w-24 object-cover rounded shadow-sm" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-bold text-stone-900">{item.title}</div>
                      <div className="text-xs text-stone-500 mb-1">{item.date} | {item.category === 'School' ? '학교' : '개인'}</div>
                      <div className="text-sm text-stone-600 truncate max-w-xs">{item.description}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button 
                        onClick={() => deleteItem(item.id)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                        title="삭제"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
                {portfolio.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-stone-500">
                      등록된 포트폴리오가 없습니다.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};