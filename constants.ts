import { PortfolioItem } from './types';

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: '1',
    title: '서울 XX초등학교 수목 소독',
    category: 'School',
    description: '아이들의 안전을 위한 친환경 약제 사용 및 운동장 주변 전지 작업 완료.',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1000',
    date: '2023-10-15'
  },
  {
    id: '2',
    title: '성북구 단독주택 소나무 방제',
    category: 'Private',
    description: '고가의 소나무 병충해 예방을 위한 맞춤형 영양제 주입 및 엽면 시비.',
    imageUrl: 'https://images.unsplash.com/photo-1598902168918-19b015143a5e?auto=format&fit=crop&q=80&w=1000',
    date: '2023-11-02'
  },
  {
    id: '3',
    title: '강남구 정원 정기 관리',
    category: 'Private',
    description: '겨울철 대비 수목 피복 작업 및 잠복소 설치.',
    imageUrl: 'https://images.unsplash.com/photo-1558293842-c0fd3db86157?auto=format&fit=crop&q=80&w=1000',
    date: '2023-11-20'
  }
];

export const ADMIN_PASSWORD = '1111';