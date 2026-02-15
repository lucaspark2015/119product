
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI, Type } from "@google/genai";

// --- 1. 타입 정의 ---
enum Category {
  EXTINGUISHER = '소화기',
  DETECTOR = '감지기/경보기',
  SUPPRESSION = '자동소화장치',
  EQUIPMENT = '소방보조기구',
  ESCAPE = '피난기구'
}

interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  imageUrl: string;
  affiliateUrl: string;
  features: string[];
}

interface SafetyTip {
  title: string;
  content: string;
}

// --- 2. 제품 데이터 (여기서 링크를 수정하세요) ---
const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '가정용 K급 분말 소화기 3.3kg',
    category: Category.EXTINGUISHER,
    description: '강력한 소화력과 세련된 디자인으로 주방 및 거실 어디에나 어울리는 필수 안전 용품입니다.',
    price: 24500,
    imageUrl: 'https://images.unsplash.com/photo-1599708139534-31952e896489?auto=format&fit=crop&w=400&h=400&q=80',
    affiliateUrl: '#', // 여기에 쿠팡 파트너스 등 링크 삽입
    features: ['강력한 분말 소화', 'KC 인증 획득', '이지 캡 설계']
  },
  {
    id: '2',
    name: '스마트 단독경보형 연기감지기',
    category: Category.DETECTOR,
    description: '고감도 센서로 화재를 조기에 감지하여 85dB의 강력한 경보음을 울립니다.',
    price: 15900,
    imageUrl: 'https://images.unsplash.com/photo-1583907608186-0814644d5c17?auto=format&fit=crop&w=400&h=400&q=80',
    affiliateUrl: '#',
    features: ['10년 배터리 수명', '원터치 점검', '오작동 방지 기술']
  },
  {
    id: '3',
    name: '강화액 주방 전용 소화기 (K급)',
    category: Category.EXTINGUISHER,
    description: '식용유 화재에 특화된 K급 소화기로 주방 화재 시 재발화를 완벽히 차단합니다.',
    price: 38000,
    imageUrl: 'https://images.unsplash.com/photo-1516533075015-a3838414c3ca?auto=format&fit=crop&w=400&h=400&q=80',
    affiliateUrl: '#',
    features: ['식용유 화재 특화', '비전도성 소화약제', '간편한 보관']
  },
  {
    id: '4',
    name: '다목적 화재대피용 방독면',
    category: Category.ESCAPE,
    description: '유독가스로부터 생명을 지켜주는 15분 이상의 보호 성능을 제공하는 방독면입니다.',
    price: 42000,
    imageUrl: 'https://images.unsplash.com/photo-1531123414780-f74242c2b052?auto=format&fit=crop&w=400&h=400&q=80',
    affiliateUrl: '#',
    features: ['내열 실리콘 소재', '안티포그 렌즈', '컴팩트 패키지']
  },
  {
    id: '5',
    name: '간이소화장치 자동소화공간',
    category: Category.SUPPRESSION,
    description: '분전반이나 전산실 등 밀폐된 공간의 화재를 자동으로 감지하여 소화합니다.',
    price: 125000,
    imageUrl: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&h=400&q=80',
    affiliateUrl: '#',
    features: ['24시간 무인 감시', '무전원 작동', '간편 설치']
  },
  {
    id: '6',
    name: '고휘도 축광 유도표지판',
    category: Category.ESCAPE,
    description: '정전 시에도 밝게 빛나 안전한 대피 경로를 안내하는 고휘도 축광 표지판입니다.',
    price: 8900,
    imageUrl: 'https://images.unsplash.com/photo-1518112166137-859066487625?auto=format&fit=crop&w=400&h=400&q=80',
    affiliateUrl: '#',
    features: ['반영구적 사용', '고휘도 야광', '내구성 소재']
  }
];

// --- 3. UI 컴포넌트 ---

const Header = () => (
  <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
      <div className="flex items-center gap-2">
        <div className="bg-red-600 p-2 rounded-lg shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.4503-.448l-9 6a1 1 0 001.0701 1.68l.4302-.2868a8.995 8.995 0 001.323 11.238 1 1 0 101.447-1.381 7 7 0 11-1.353-8.156l1.373-.915a1 1 0 00.32-1.38z" clipRule="evenodd" />
          </svg>
        </div>
        <span className="text-xl font-black text-slate-900 tracking-tighter italic">SafeGuard <span className="text-red-600">HUB</span></span>
      </div>
      <nav className="hidden md:flex space-x-8 font-bold text-sm text-slate-600">
        <a href="#products" className="hover:text-red-600 transition-colors">기기추천</a>
        <a href="#safety-tips" className="hover:text-red-600 transition-colors">AI가이드</a>
        <a href="#newsletter" className="hover:text-red-600 transition-colors">소식받기</a>
      </nav>
      <button className="bg-red-600 text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-200">
        상담신청
      </button>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative bg-slate-900 text-white py-24 lg:py-32 overflow-hidden">
    <div className="absolute inset-0 opacity-30 grayscale">
      <img src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1920&q=80" alt="Hero" className="w-full h-full object-cover" />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
    <div className="relative max-w-7xl mx-auto px-4 text-center lg:text-left grid lg:grid-cols-2 items-center">
      <div>
        <div className="inline-block bg-red-600/20 text-red-500 border border-red-600/30 px-3 py-1 rounded-full text-xs font-bold mb-6">대한민국 1등 소방 파트너</div>
        <h1 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">가장 안전한 집을<br/><span className="text-red-600">선물하세요.</span></h1>
        <p className="text-lg text-slate-300 mb-10 max-w-lg leading-relaxed font-medium">소방 전문가들이 직접 고르고 검증한 기기들만 모았습니다. AI 기반 스마트 가이드로 365일 빈틈없는 안전을 누리세요.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
          <a href="#products" className="bg-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-red-900/40">지금 추천기기 보기</a>
          <a href="#safety-tips" className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all border border-white/20">AI 안전 수칙</a>
        </div>
      </div>
      <div className="hidden lg:flex justify-end">
        <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-white/10 shadow-2xl">
          <div className="grid grid-cols-2 gap-8 text-center">
            <div><div className="text-3xl font-black text-red-500 mb-1">98%</div><div className="text-xs text-slate-400">만족도</div></div>
            <div><div className="text-3xl font-black text-red-500 mb-1">12K+</div><div className="text-xs text-slate-400">누적구매</div></div>
            <div><div className="text-3xl font-black text-red-500 mb-1">24H</div><div className="text-xs text-slate-400">AI상담</div></div>
            <div><div className="text-3xl font-black text-red-500 mb-1">150+</div><div className="text-xs text-slate-400">제품군</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProductCard = ({ product }: { product: Product }) => (
  <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
    <div className="relative h-64 bg-slate-200 overflow-hidden">
      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">{product.category}</div>
    </div>
    <div className="p-8">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-black text-slate-900 leading-tight">{product.name}</h3>
        <span className="text-red-600 font-black text-lg">￦{product.price.toLocaleString()}</span>
      </div>
      <p className="text-slate-500 text-sm mb-6 leading-relaxed">{product.description}</p>
      <div className="space-y-2 mb-8">
        {product.features.map((f, i) => (
          <div key={i} className="flex items-center gap-2 text-xs font-bold text-slate-600">
            <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
            {f}
          </div>
        ))}
      </div>
      <a href={product.affiliateUrl} target="_blank" rel="noopener" className="block w-full text-center bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-red-600 transition-colors shadow-lg shadow-slate-200">최저가 확인하기</a>
    </div>
  </div>
);

const AIGuide = () => {
  const [tips, setTips] = useState<SafetyTip[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>(Category.EXTINGUISHER);

  useEffect(() => {
    const fetchTips = async () => {
      setLoading(true);
      const apiKey = process.env.API_KEY || "";
      if (!apiKey) {
        setTips([{ title: "API 키 없음", content: "Vercel 설정에서 API_KEY를 추가해주세요." }]);
        setLoading(false);
        return;
      }
      const ai = new GoogleGenAI({ apiKey });
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `${activeCategory} 소방기기와 관련된 가정 내 화재 예방 수칙 3가지를 친절한 한국어로 알려줘.`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  content: { type: Type.STRING }
                },
                required: ["title", "content"]
              }
            }
          }
        });
        setTips(JSON.parse(response.text || "[]"));
      } catch (err) {
        setTips([{ title: "오류 발생", content: "AI 응답을 가져오지 못했습니다." }]);
      }
      setLoading(false);
    };
    fetchTips();
  }, [activeCategory]);

  return (
    <section id="safety-tips" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-4">AI 스마트 안전 가이드</h2>
          <p className="text-slate-500 font-medium">당신의 공간을 이해하는 Gemini AI의 실시간 조언</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {Object.values(Category).map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-3 rounded-2xl text-xs font-black transition-all ${activeCategory === cat ? 'bg-red-600 text-white shadow-xl shadow-red-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{cat}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? [1,2,3].map(i => <div key={i} className="animate-pulse bg-slate-100 h-64 rounded-3xl"></div>) : 
            tips.map((tip, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-3xl border border-slate-100">
                <div className="text-red-600 font-black text-4xl mb-6 opacity-20 italic">0{idx+1}</div>
                <h3 className="text-xl font-black text-slate-900 mb-4">{tip.title}</h3>
                <p className="text-slate-600 text-sm leading-loose font-medium">{tip.content}</p>
              </div>
            ))
          }
        </div>
      </div>
    </section>
  );
};

// --- 4. 메인 앱 ---
const App = () => {
  const [selectedCat, setSelectedCat] = useState<Category | 'ALL'>('ALL');
  const filtered = selectedCat === 'ALL' ? PRODUCTS : PRODUCTS.filter(p => p.category === selectedCat);

  return (
    <div className="min-h-screen selection:bg-red-100 selection:text-red-600">
      <Header />
      <main>
        <Hero />
        <section id="products" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
              <div>
                <h2 className="text-4xl font-black text-slate-900 mb-4">전문가 추천 리스트</h2>
                <p className="text-slate-500 font-medium">성능과 안전성이 검증된 베스트셀러만 모았습니다.</p>
              </div>
              <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
                <button onClick={() => setSelectedCat('ALL')} className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${selectedCat === 'ALL' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500'}`}>전체보기</button>
                {Object.values(Category).map(cat => (
                  <button key={cat} onClick={() => setSelectedCat(cat)} className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${selectedCat === cat ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-500'}`}>{cat}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
        <AIGuide />
        <section id="newsletter" className="py-24 bg-slate-900 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="max-w-2xl mx-auto px-4 relative z-10">
            <h2 className="text-4xl font-black text-white mb-6 leading-tight">안전 소식을 가장 먼저<br/>받아보시겠습니까?</h2>
            <p className="text-slate-400 mb-10 font-medium">매주 업데이트되는 최신 소방 법규 정보와 할인 혜택을 놓치지 마세요.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <input type="email" placeholder="이메일을 입력하세요" className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-red-600 font-medium" />
              <button className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-red-700 transition-all shadow-xl shadow-red-900/40">뉴스레터 구독</button>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-white border-t border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 border-b border-slate-100 pb-12">
            <span className="text-2xl font-black text-slate-900 italic">SafeGuard <span className="text-red-600">HUB</span></span>
            <div className="flex gap-8 text-sm font-bold text-slate-500">
              <a href="#" className="hover:text-red-600">회사소개</a>
              <a href="#" className="hover:text-red-600">이용약관</a>
              <a href="#" className="hover:text-red-600 text-red-600">개인정보처리방침</a>
            </div>
          </div>
          <div className="text-center md:text-left text-xs text-slate-400 font-medium leading-relaxed">
            <p className="mb-2">© 2024 SafeGuard Hub. All rights reserved.</p>
            <p>본 사이트는 제휴 마케팅의 일환으로 제품 구매 시 작성자에게 소정의 수수료가 지급될 수 있으나, 구매자에게 추가 비용은 발생하지 않습니다.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- 5. 렌더링 ---
const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);
