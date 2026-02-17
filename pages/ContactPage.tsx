import React from 'react';
import { Button } from '../components/Button';
import { Camera, Send, Phone, Clock, MapPin } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-emerald-900 py-16 text-white text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">상담 문의</h1>
        <p className="text-emerald-100 max-w-2xl mx-auto">
          나무가 아플 때 고민하지 마세요. 전문가가 빠르고 정확하게 진단해 드립니다.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
              <h3 className="text-xl font-bold text-stone-900 mb-6">연락처 안내</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-sm text-stone-500 block mb-1">전화 문의</span>
                    <a href="tel:010-9964-3778" className="text-lg font-bold text-stone-900 hover:text-emerald-600">010-9964-3778</a>
                    <p className="text-xs text-stone-400 mt-1">상담 가능 시간: 09:00 ~ 18:00</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className="text-sm text-stone-500 block mb-1">상담 응답</span>
                    <p className="text-stone-900 font-medium">24시간 이내 답변</p>
                    <p className="text-xs text-stone-400 mt-1">주말/공휴일은 시간이 더 소요될 수 있습니다.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-sm text-stone-500 block mb-1">주소</span>
                    <p className="text-stone-900 font-medium">서울특별시 성북구 정릉로 77</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-800 text-white p-8 rounded-2xl shadow-lg relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600 rounded-full blur-3xl opacity-50 translate-x-10 -translate-y-10"></div>
               <h3 className="text-xl font-bold mb-4 flex items-center gap-2 relative z-10">
                  <Camera className="text-emerald-300"/> 사진 간편 진단
               </h3>
               <p className="text-emerald-100 text-sm mb-6 relative z-10">
                 아픈 나무 사진을 찍어 폼에 첨부해 주세요. 전문가가 사진을 보고 대략적인 상태를 1차 진단해 드립니다.
               </p>
               <div className="relative z-10 text-xs text-emerald-300 bg-emerald-900/50 p-3 rounded-lg">
                 * 근접 사진과 전체 사진을 함께 보내주시면 더욱 정확합니다.
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-stone-100">
              <h2 className="text-2xl font-bold text-stone-900 mb-8">무료 견적 상담 신청</h2>
              <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('상담이 접수되었습니다. 담당자가 곧 연락드리겠습니다.'); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">성함 (담당자명)</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" placeholder="홍길동" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">연락처</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all" placeholder="010-0000-0000" required />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">장소 구분</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all bg-white">
                    <option>학교/공공기관</option>
                    <option>개인 주택/정원</option>
                    <option>아파트 단지/빌라</option>
                    <option>기업/사옥</option>
                    <option>기타</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">문의 내용</label>
                  <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none" placeholder="문의하실 내용을 자세히 적어주세요. (예: 소나무 잎이 갈색으로 변하고 있습니다, 학교 운동장 전체 방역 견적이 궁금합니다.)"></textarea>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">현장 사진 첨부 (선택)</label>
                  <div className="border-2 border-dashed border-stone-300 rounded-xl p-8 text-center hover:bg-stone-50 hover:border-emerald-400 transition-all cursor-pointer relative group">
                    <input type="file" accept="image/*" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors text-stone-400">
                      <Camera size={24} />
                    </div>
                    <p className="text-sm font-medium text-stone-700">클릭하여 사진 업로드</p>
                    <p className="text-xs text-stone-400 mt-1">또는 파일을 여기로 드래그하세요</p>
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full flex items-center justify-center gap-2 py-4 text-lg">
                    <Send size={20} /> 상담 신청 완료
                  </Button>
                  <p className="text-xs text-center text-stone-400 mt-4">
                    보내주신 개인정보는 상담 목적으로만 사용되며 안전하게 보호됩니다.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};