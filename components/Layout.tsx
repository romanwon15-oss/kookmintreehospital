import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TreePine, Lock, Menu, X } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '주요 서비스', path: '/services' },
    { name: '작업 절차', path: '/process' },
    { name: '시공 사례', path: '/portfolio' },
    { name: '상담 문의', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="fixed w-full z-40 bg-white/90 backdrop-blur-md border-b border-stone-100 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group" onClick={() => setIsMobileMenuOpen(false)}>
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white group-hover:bg-emerald-700 transition-colors">
                <TreePine size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-stone-800 leading-none">국민나무병원</span>
                <span className="text-xs text-emerald-600 font-medium">소독/방제 전문</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex gap-8">
              {!isAdmin ? (
                <>
                  {navLinks.map((link) => (
                    <Link 
                      key={link.path}
                      to={link.path} 
                      className={`font-medium transition-colors ${
                        location.pathname === link.path 
                          ? 'text-emerald-600' 
                          : 'text-stone-600 hover:text-emerald-600'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </>
              ) : (
                 <Link to="/" className="text-stone-600 hover:text-emerald-600 font-medium transition-colors">홈으로 돌아가기</Link>
              )}
            </nav>

            <div className="flex items-center gap-4">
               {/* Admin Link (Subtle) */}
               <div className="hidden md:flex items-center">
                  {!isAdmin && (
                      <Link to="/admin" className="p-2 text-stone-300 hover:text-stone-500 transition-colors" title="관리자 페이지">
                        <Lock size={16} />
                      </Link>
                  )}
                  {isAdmin && (
                    <span className="px-3 py-1 bg-stone-100 text-stone-600 rounded text-sm font-bold">관리자 모드</span>
                  )}
               </div>

               {/* Mobile Menu Button */}
               <button 
                className="md:hidden p-2 text-stone-600"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               >
                 {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
               </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-stone-100 absolute w-full left-0 top-20 shadow-lg">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link 
                  key={link.path}
                  to={link.path} 
                  className="block text-lg font-medium text-stone-700 hover:text-emerald-600"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-stone-100">
                <Link to="/admin" className="text-sm text-stone-400 flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <Lock size={14} /> 관리자 로그인
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white text-lg font-bold mb-4 flex items-center gap-2">
                <TreePine className="text-emerald-500" /> 국민나무병원
              </h3>
              <p className="text-sm leading-relaxed mb-4">
                국민대학교 산림환경시스템학과를 졸업한<br/>
                전문가들이 만드는 건강한 초록 세상.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-medium mb-4">Contact Info</h4>
              <ul className="space-y-2 text-sm">
                <li>대표: 전승민</li>
                <li>문의: 010-9964-3778</li>
                <li>주소: 서울특별시 성북구 정릉로 77</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/services" className="hover:text-emerald-500">학교/관공서 수목 소독</Link></li>
                <li><Link to="/services" className="hover:text-emerald-500">개인 주택 정원 관리</Link></li>
                <li><Link to="/services" className="hover:text-emerald-500">수목 진료 및 처방</Link></li>
                <li><Link to="/services" className="hover:text-emerald-500">병충해 예방 컨설팅</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Business Info</h4>
              <p className="text-sm">
                사업자등록번호: 123-45-67890<br/>
                통신판매업신고: 2024-서울성북-0000
              </p>
              <div className="mt-4 flex gap-3">
                 {/* Social Icons Placeholder */}
                 <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">K</div>
                 <div className="w-8 h-8 bg-stone-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors cursor-pointer">B</div>
              </div>
            </div>
          </div>
          <div className="border-t border-stone-800 pt-8 text-center text-xs text-stone-600">
            &copy; {new Date().getFullYear()} 국민나무병원. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};