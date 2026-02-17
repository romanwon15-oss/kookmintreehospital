import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Phone, Search, FileText, SprayCan, ClipboardList, ArrowRight } from 'lucide-react';

export const ProcessPage: React.FC = () => {
  const steps = [
    { 
      id: '01', 
      title: '문의 접수', 
      desc: '홈페이지 온라인 폼 또는 전화를 통해 상담을 접수합니다. 나무의 증상이나 사진을 함께 보내주시면 더욱 정확한 1차 상담이 가능합니다.',
      icon: <Phone size={32} />
    },
    { 
      id: '02', 
      title: '현장 진단', 
      desc: '전문가가 직접 현장을 방문하여 수목의 상태, 병해충의 종류, 주변 환경 등을 정밀하게 진단합니다.',
      icon: <Search size={32} />
    },
    { 
      id: '03', 
      title: '맞춤 처방 & 견적', 
      desc: '진단 결과를 바탕으로 가장 효과적인 약제와 방제 방법을 결정하고, 투명한 견적서를 제공합니다.',
      icon: <FileText size={32} />
    },
    { 
      id: '04', 
      title: '정밀 소독 실시', 
      desc: '약속된 일정에 방문하여 전문 장비를 이용해 꼼꼼하게 방역 작업을 진행합니다. 안전 수칙을 철저히 준수합니다.',
      icon: <SprayCan size={32} />
    },
    { 
      id: '05', 
      title: '사후 관리 & 리포트', 
      desc: '작업 완료 후 작업 내용과 향후 관리법이 담긴 리포트를 제공하며, 필요 시 주기적인 모니터링을 진행합니다.',
      icon: <ClipboardList size={32} />
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-stone-900 py-16 text-white text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">작업 절차</h1>
        <p className="text-stone-400 max-w-2xl mx-auto">
          문의부터 사후관리까지, 국민나무병원은 체계적이고 투명한 프로세스를 약속합니다.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-emerald-100 -translate-x-1/2"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white shadow-sm z-10 mt-6 md:mt-0"></div>

                {/* Content Box */}
                <div className="ml-20 md:ml-0 md:w-1/2 p-6 bg-stone-50 rounded-2xl border border-stone-100 hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
                      {step.icon}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-emerald-600 block">STEP {step.id}</span>
                      <h3 className="text-xl font-bold text-stone-900">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                
                {/* Empty Space for alignment */}
                <div className="hidden md:block md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-stone-900 mb-6">지금 바로 진단 받아보세요</h3>
          <Link to="/contact">
            <Button size="lg" className="shadow-lg shadow-emerald-600/20">
              무료 견적 상담 신청하기 <ArrowRight size={20} className="ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};