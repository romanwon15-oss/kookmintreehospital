import React from 'react';
import { Link } from 'react-router-dom';
import { School, Home, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';

export const ServicesPage: React.FC = () => {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Header Banner */}
      <div className="bg-emerald-900 py-16 text-white text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">주요 서비스</h1>
        <p className="text-emerald-100 max-w-2xl mx-auto">
          국민나무병원은 고객님의 상황과 환경에 꼭 맞는 최적의 나무 관리 솔루션을 제공합니다.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12">
          {/* School Service */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col lg:flex-row group">
            <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1558064954-47f63124587c?auto=format&fit=crop&q=80&w=800" 
                alt="School Exterior" 
                className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-6 left-6 bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg z-10">
                <School size={16} /> 학교/공공기관
              </div>
            </div>
            <div className="p-8 lg:p-12 lg:w-1/2 flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-bold text-stone-900 mb-6">안전한 교육 환경을 위한<br/>수목 방제 서비스</h3>
              <p className="text-stone-600 mb-8 leading-relaxed">
                아이들이 뛰어노는 공간인 만큼 안전성은 절대 타협하지 않습니다. 
                국민나무병원은 학교보건법에 따른 엄격한 기준을 준수하며, 
                서류 작업부터 실제 방제까지 행정 편의를 최대한 지원합니다.
              </p>
              
              <h4 className="font-bold text-stone-900 mb-4">서비스 핵심 포인트</h4>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-1 rounded-full text-emerald-600 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <strong className="block text-stone-900">친환경 인증 약제 사용</strong>
                    <span className="text-sm text-stone-600">인체에 무해하고 수목에는 효과적인 엄선된 약제만을 사용합니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-1 rounded-full text-emerald-600 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <strong className="block text-stone-900">완벽한 행정 지원</strong>
                    <span className="text-sm text-stone-600">견적서, 산출내역서, 착수/완료계, 이행 확인서 등 관공서 필수 서류를 신속하게 처리해 드립니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-emerald-100 p-1 rounded-full text-emerald-600 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <strong className="block text-stone-900">대규모 단지 효율적 시스템</strong>
                    <span className="text-sm text-stone-600">넓은 면적도 빠르고 꼼꼼하게 작업할 수 있는 전문 장비와 인력을 보유하고 있습니다.</span>
                  </div>
                </li>
              </ul>
              
              <Link to="/contact">
                <Button size="lg" className="w-full md:w-auto">
                  학교/관공서 견적 문의 <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Private Service */}
          <div className="bg-white rounded-3xl overflow-hidden shadow-xl flex flex-col lg:flex-row group">
            <div className="lg:w-1/2 relative min-h-[300px] lg:min-h-[400px] lg:order-2">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-e32870110274?auto=format&fit=crop&q=80&w=800" 
                alt="Private House Garden" 
                className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-6 left-6 bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 shadow-lg z-10">
                <Home size={16} /> 개인 주택/정원
              </div>
            </div>
            <div className="p-8 lg:p-12 lg:w-1/2 flex flex-col justify-center lg:order-1">
              <h3 className="text-2xl md:text-3xl font-bold text-stone-900 mb-6">나만의 정원을 위한<br/>프리미엄 1:1 케어</h3>
              <p className="text-stone-600 mb-8 leading-relaxed">
                정성스럽게 가꾼 소중한 조경수, 병들기 전에 지켜야 합니다. 
                나무의 종류와 토양 상태, 주변 환경을 고려한 맞춤형 처방으로 
                사계절 내내 건강하고 아름다운 정원을 만들어 드립니다.
              </p>

              <h4 className="font-bold text-stone-900 mb-4">서비스 핵심 포인트</h4>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="bg-orange-100 p-1 rounded-full text-orange-600 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <strong className="block text-stone-900">고급 조경수 집중 관리</strong>
                    <span className="text-sm text-stone-600">소나무, 향나무 등 관리가 까다로운 고급 수목에 대한 영양 공급 및 전용 방제를 실시합니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-orange-100 p-1 rounded-full text-orange-600 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <strong className="block text-stone-900">프라이빗 맞춤 방문</strong>
                    <span className="text-sm text-stone-600">거주자의 생활 패턴을 고려하여 원하는 시간에 조용하고 신속하게 작업합니다.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-orange-100 p-1 rounded-full text-orange-600 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div>
                    <strong className="block text-stone-900">지속적인 모니터링</strong>
                    <span className="text-sm text-stone-600">단회성이 아닌, 연간 관리 계획을 통해 나무의 생육 주기에 맞춘 케어를 제공합니다.</span>
                  </div>
                </li>
              </ul>
              
              <Link to="/contact">
                <Button size="lg" variant="outline" className="w-full md:w-auto">
                  개인 정원 상담 신청 <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};