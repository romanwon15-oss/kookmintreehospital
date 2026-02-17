import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { 
  ShieldCheck, 
  Sprout, 
  ClipboardCheck, 
  ArrowRight
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] bg-stone-50 overflow-hidden">
        {/* Background Spline */}
        <div className="absolute inset-0 z-0">
          <iframe 
            src='https://my.spline.design/culturetree-kupIF8uoxQjDiVxbM4jikFo9/' 
            frameBorder='0' 
            width='100%' 
            height='100%'
            className="w-full h-full opacity-90"
            title="3D Tree Animation"
          ></iframe>
          {/* Overlay gradient to make text readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-50/90 via-stone-50/60 to-transparent pointer-events-none md:via-stone-50/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-transparent pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-bold text-sm mb-6 animate-fade-in-up">
              치료보다 앞선 예방, 소독 전문가
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-stone-900 leading-tight mb-6 animate-fade-in-up delay-100">
              우리 학교, 우리 집 정원을 위한<br />
              <span className="text-emerald-600">전문 나무 방역 솔루션</span>
            </h1>
            <p className="text-lg text-stone-600 mb-8 max-w-lg animate-fade-in-up delay-200">
              국민대학교 산림환경시스템학과 전문가들이 직접 진단하고 처방합니다. 
              가장 확실하고 안전한 방법으로 나무를 지켜드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
              <Link to="/contact">
                <Button size="lg" className="shadow-lg shadow-emerald-600/20 w-full sm:w-auto">
                  무료 견적 상담하기
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  서비스 알아보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-900 mb-4">Why 국민나무병원?</h2>
            <p className="text-stone-500">믿을 수 있는 전문가에게 맡겨야 하는 3가지 이유</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-xl transition-shadow duration-300 text-center group">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">검증된 전문성</h3>
              <p className="text-stone-600 leading-relaxed">
                국민대학교 산림환경시스템학과 졸업 전문가들이 직접 진단하고 처방하는 체계적인 시스템을 갖추고 있습니다.
              </p>
            </div>

            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-xl transition-shadow duration-300 text-center group">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Sprout size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">맞춤형 소독</h3>
              <p className="text-stone-600 leading-relaxed">
                학교(안전 우선)와 개인 주택(프라이빗/디테일) 환경에 맞춘 최적의 약제 및 장비 운용 솔루션을 제공합니다.
              </p>
            </div>

            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100 hover:shadow-xl transition-shadow duration-300 text-center group">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <ClipboardCheck size={32} />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">철저한 사후관리</h3>
              <p className="text-stone-600 leading-relaxed">
                단순 1회성 방제에 그치지 않고, 소독 후 상태 모니터링 및 주기적 관리 리포트를 제공하여 안심할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Preview Section - Services */}
      <section className="py-24 bg-stone-50 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-stone-900 mb-6">고객 맞춤형 서비스</h2>
          <p className="text-stone-600 mb-10 text-lg">
            학교, 관공서부터 개인 정원까지. <br/>
            각 현장의 특성에 맞는 전문적인 관리를 제공합니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/services">
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all w-64 mx-auto">
                    <div className="font-bold text-lg mb-2 text-stone-800">학교/관공서</div>
                    <div className="text-emerald-600 text-sm font-medium">자세히 보기 &rarr;</div>
                </div>
             </Link>
             <Link to="/services">
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all w-64 mx-auto">
                    <div className="font-bold text-lg mb-2 text-stone-800">개인 주택/정원</div>
                    <div className="text-emerald-600 text-sm font-medium">자세히 보기 &rarr;</div>
                </div>
             </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-emerald-900 py-20 px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-6">나무가 보내는 신호를 놓치지 마세요</h2>
        <p className="text-emerald-100 mb-10 max-w-2xl mx-auto">
          조기 발견과 예방이 가장 중요합니다. <br/>
          지금 바로 전문가에게 사진 한 장으로 진단받아보세요.
        </p>
        <Link to="/contact">
          <Button size="lg" className="bg-white text-emerald-900 hover:bg-stone-100 focus:ring-stone-200">
            상담 신청하러 가기 <ArrowRight className="ml-2" />
          </Button>
        </Link>
      </section>

    </div>
  );
};