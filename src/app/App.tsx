import { useState, useEffect, useRef } from "react";
import {
  MapPin, Phone, Mail, ChevronRight, ArrowRight,
  Calendar, Clock, Facebook, Instagram, Youtube,
  ArrowUpRight, Menu, X, Globe
} from "lucide-react";

// ─── Custom Aviation SVG Icons ────────────────────────────────────────────────

const BalloonIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <ellipse cx="24" cy="20" rx="13" ry="16" />
    <line x1="24" y1="4" x2="24" y2="36" />
    <path d="M11 20 Q24 26 37 20" />
    <path d="M11 16 Q24 10 37 16" />
    <path d="M20 36 L21 42 L27 42 L28 36" />
    <line x1="21" y1="42" x2="27" y2="42" />
  </svg>
);

const HelicopterIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="8" y1="18" x2="40" y2="18" />
    <circle cx="24" cy="18" r="2" />
    <path d="M16 20 L12 30 Q12 33 16 33 L32 33 Q36 33 36 30 L32 20Z" />
    <line x1="32" y1="27" x2="42" y2="22" />
    <line x1="36" y1="33" x2="40" y2="38" />
    <line x1="40" y1="38" x2="42" y2="38" />
  </svg>
);

const RunwayIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
    <line x1="8" y1="40" x2="40" y2="40" />
    <line x1="14" y1="8" x2="34" y2="8" />
    <line x1="8" y1="40" x2="14" y2="8" />
    <line x1="40" y1="40" x2="34" y2="8" />
    <line x1="24" y1="10" x2="24" y2="16" strokeDasharray="2 3" />
    <line x1="24" y1="20" x2="24" y2="26" strokeDasharray="2 3" />
    <line x1="24" y1="30" x2="24" y2="36" strokeDasharray="2 3" />
    <path d="M20 4 L24 8 L28 4" />
  </svg>
);

const RadarIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className={className}>
    <circle cx="24" cy="24" r="18" />
    <circle cx="24" cy="24" r="12" />
    <circle cx="24" cy="24" r="6" />
    <line x1="24" y1="24" x2="24" y2="6" />
    <line x1="24" y1="24" x2="38" y2="16" />
    <circle cx="30" cy="15" r="2" fill="currentColor" stroke="none" />
  </svg>
);

const PlaneIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 32 L20 20 L16 8 L20 9 L26 18 L36 14 Q42 12 42 17 Q42 22 36 22 L26 22 L18 36 Z" />
    <line x1="14" y1="36" x2="22" y2="34" />
    <line x1="10" y1="38" x2="26" y2="36" />
  </svg>
);

// ─── D-Day Counter ────────────────────────────────────────────────────────────

function useDday(targetDate: string) {
  const [dday, setDday] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) { setDday({ days: 0, hours: 0, minutes: 0, seconds: 0 }); return; }
      setDday({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return dday;
}

// ─── Background decorations ───────────────────────────────────────────────────

const RadarBackground = () => (
  <svg className="absolute inset-0 w-full h-full opacity-[0.08]" viewBox="0 0 800 700" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <circle cx="700" cy="350" r="80" fill="none" stroke="#2BA8F5" strokeWidth="1" />
    <circle cx="700" cy="350" r="160" fill="none" stroke="#2BA8F5" strokeWidth="1" />
    <circle cx="700" cy="350" r="240" fill="none" stroke="#2BA8F5" strokeWidth="1" />
    <circle cx="700" cy="350" r="320" fill="none" stroke="#2BA8F5" strokeWidth="1" />
    <circle cx="700" cy="350" r="400" fill="none" stroke="#2BA8F5" strokeWidth="1" />
    <line x1="700" y1="0" x2="700" y2="700" stroke="#2BA8F5" strokeWidth="0.5" />
    <line x1="400" y1="350" x2="1000" y2="350" stroke="#2BA8F5" strokeWidth="0.5" />
    <line x1="700" y1="350" x2="420" y2="107" stroke="#2BA8F5" strokeWidth="0.5" />
    <line x1="700" y1="350" x2="980" y2="107" stroke="#2BA8F5" strokeWidth="0.5" />
    <circle cx="580" cy="200" r="5" fill="#2BA8F5" />
    <circle cx="760" cy="180" r="3" fill="#2BA8F5" />
  </svg>
);

const GridBackground = ({ className = "" }: { className?: string }) => (
  <div
    className={`absolute inset-0 pointer-events-none ${className}`}
    style={{
      backgroundImage: "linear-gradient(rgba(43,168,245,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(43,168,245,0.05) 1px, transparent 1px)",
      backgroundSize: "60px 60px",
    }}
    aria-hidden="true"
  />
);

const RunwayDivider = () => (
  <div className="flex items-center gap-3 my-0">
    <div className="flex-1 border-t border-dashed border-[rgba(43,168,245,0.3)]" />
    <div className="w-2 h-2 rotate-45 border border-[rgba(43,168,245,0.4)] flex-shrink-0" />
    <div className="flex-1 border-t border-dashed border-[rgba(43,168,245,0.3)]" />
  </div>
);

// ─── Shared UI Primitives ─────────────────────────────────────────────────────

const PrimaryBtn = ({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
  <button onClick={onClick} className={`inline-flex items-center gap-2 bg-[#2BA8F5] text-white font-medium px-6 py-3 text-sm tracking-wide rounded-full transition-all duration-200 hover:bg-[#1A98E8] hover:shadow-[0_6px_24px_rgba(43,168,245,0.35)] active:scale-[0.98] ${className}`} style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
    {children}
  </button>
);

const OutlineBtn = ({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) => (
  <button onClick={onClick} className={`inline-flex items-center gap-2 bg-white text-[#0D1B2A] border border-[rgba(13,27,42,0.25)] font-medium px-6 py-3 text-sm tracking-wide rounded-full transition-all duration-200 hover:bg-[#F4F7FA] hover:border-[rgba(13,27,42,0.4)] active:scale-[0.98] ${className}`} style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
    {children}
  </button>
);

const SectionLabel = ({ children }: { children: string }) => (
  <span className="text-[10px] font-semibold tracking-[0.3em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{children}</span>
);

const Badge = ({ type }: { type: "공지" | "뉴스" | "이벤트" }) => {
  const map = { 공지: "bg-[#2BA8F5] text-white", 뉴스: "bg-[#EAF4FD] text-[#2BA8F5] border border-[#2BA8F5]", 이벤트: "bg-[#0D1B2A] text-white" };
  return <span className={`inline-block text-xs font-medium px-3 py-1 rounded-full tracking-widest ${map[type]}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>{type}</span>;
};

// ─── Program Card ─────────────────────────────────────────────────────────────

const ProgramCard = ({ icon, title, subtitle, desc, tag, index }: { icon: React.ReactNode; title: string; subtitle: string; desc: string; tag: string; index: number }) => (
  <div className="group relative bg-white border border-[rgba(13,27,42,0.09)] rounded-2xl p-7 flex flex-col gap-4 cursor-pointer transition-all duration-300 hover:shadow-[0_12px_40px_rgba(43,168,245,0.18)] hover:-translate-y-1.5" style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
    <span className="absolute top-5 right-6 text-5xl font-black leading-none text-[rgba(43,168,245,0.08)] select-none transition-all duration-300 group-hover:text-[rgba(43,168,245,0.14)]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{String(index + 1).padStart(2, "0")}</span>
    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-[#2BA8F5] bg-[#EAF4FD] transition-all duration-300 group-hover:bg-[#2BA8F5] group-hover:text-white">{icon}</div>
    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{tag}</span>
    <div>
      <h3 className="text-xl font-bold text-[#0D1B2A] leading-tight">{title}</h3>
      <p className="text-sm text-[#6B7A8D] mt-0.5">{subtitle}</p>
    </div>
    <p className="text-sm text-[#6B7A8D] leading-relaxed flex-1">{desc}</p>
    <div className="flex items-center gap-2 text-[#2BA8F5] text-sm font-medium mt-auto pt-3 border-t border-[rgba(43,168,245,0.15)] opacity-0 group-hover:opacity-100 transition-all duration-300">
      <span>자세히 보기</span><ArrowRight className="w-3.5 h-3.5" />
    </div>
  </div>
);

// ─── News Card ────────────────────────────────────────────────────────────────

const NewsCard = ({ badge, title, date, summary }: { badge: "공지" | "뉴스"; title: string; date: string; summary: string }) => (
  <article className="group bg-white border border-[rgba(13,27,42,0.09)] rounded-2xl p-6 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:border-[rgba(43,168,245,0.4)] hover:shadow-[0_4px_20px_rgba(43,168,245,0.1)]" style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
    <div className="flex items-center justify-between">
      <Badge type={badge} />
      <span className="text-xs text-[#6B7A8D]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{date}</span>
    </div>
    <h3 className="text-base font-semibold text-[#0D1B2A] leading-snug group-hover:text-[#2BA8F5] transition-colors duration-200">{title}</h3>
    <p className="text-sm text-[#6B7A8D] leading-relaxed line-clamp-2">{summary}</p>
    <div className="flex items-center gap-1.5 text-[#2BA8F5] text-xs font-medium mt-auto pt-2">
      <span>더보기</span><ChevronRight className="w-3.5 h-3.5" />
    </div>
  </article>
);

// ─── Sponsor Logo ─────────────────────────────────────────────────────────────

const SponsorLogo = ({ name, abbr }: { name: string; abbr: string }) => (
  <div className="flex flex-col items-center justify-center gap-2 px-8 py-5 border border-[rgba(13,27,42,0.08)] rounded-2xl grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:border-[rgba(43,168,245,0.3)] transition-all duration-300 cursor-pointer">
    <div className="text-2xl font-black tracking-wider text-[#0D1B2A]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{abbr}</div>
    <div className="text-[10px] tracking-widest text-[#6B7A8D] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{name}</div>
  </div>
);

// ─── Map Visual ───────────────────────────────────────────────────────────────

const MapVisual = () => (
  <div className="relative w-full h-72 bg-[#E8EDF3] overflow-hidden rounded-2xl border border-[rgba(13,27,42,0.09)]">
    <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=700&h=400&fit=crop&auto=format" alt="충청북도 청주시 오송 일원 지도" className="w-full h-full object-cover opacity-80" />
    <div className="absolute inset-0 bg-gradient-to-br from-[rgba(43,168,245,0.08)] to-transparent pointer-events-none" />
    <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(43,168,245,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(43,168,245,0.1) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full">
      <div className="w-4 h-4 bg-[#2BA8F5] rounded-full shadow-[0_0_14px_rgba(43,168,245,0.7)] ring-4 ring-[rgba(43,168,245,0.2)]" />
    </div>
    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-[#0D1B2A] border border-[rgba(43,168,245,0.3)]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      36.9984° N · 127.1089° E
    </div>
  </div>
);

// ─── HUD Image Frame ──────────────────────────────────────────────────────────

const HudFrame = () => (
  <>
    <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#2BA8F5] opacity-70 pointer-events-none" />
    <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[#2BA8F5] opacity-70 pointer-events-none" />
    <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-[#2BA8F5] opacity-70 pointer-events-none" />
    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-[#2BA8F5] opacity-70 pointer-events-none" />
  </>
);

// ─── Footer ───────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer className="bg-[#0D1B2A] text-white">
    <div className="border-t-2 border-[#2BA8F5] opacity-70" />
    <div className="max-w-[1440px] mx-auto px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <PlaneIcon className="w-6 h-6 text-[#2BA8F5]" />
            <div>
              <div className="text-lg font-black tracking-[0.1em]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>RUNWAY FESTIVAL</div>
              <div className="text-[9px] tracking-[0.2em] text-[#6B7A8D] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>2026 · 3rd Edition</div>
            </div>
          </div>
          <p className="text-sm text-[#6B7A8D] leading-relaxed">활주로축제는 항공레저스포츠 저변 확대와 지역 관광 활성화를 위해 매년 개최되는 대한민국 대표 항공 축제입니다.</p>
          <div className="flex items-center gap-3 pt-1">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 border border-[rgba(43,168,245,0.3)] rounded-full flex items-center justify-center text-[#2BA8F5] hover:bg-[#2BA8F5] hover:text-white hover:border-[#2BA8F5] transition-all duration-200">
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>바로가기</h3>
          <ul className="flex flex-col gap-2.5">
            {["축제 소개", "프로그램 안내", "참가 신청", "오시는 길", "FAQ", "자원봉사 신청"].map(link => (
              <li key={link}><a href="#" className="text-sm text-[#6B7A8D] hover:text-white flex items-center gap-1.5 transition-colors duration-150"><span className="w-1 h-1 bg-[#2BA8F5] rounded-full flex-shrink-0" />{link}</a></li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>조직위원회</h3>
          <ul className="flex flex-col gap-2">
            <li className="text-sm text-[#6B7A8D]">주최: 국토교통부 · 충청북도</li>
            <li className="text-sm text-[#6B7A8D]">주관: 활주로축제 조직위원회</li>
            <li className="text-sm text-[#6B7A8D]">후원: 한국공항공사 · 대한항공</li>
          </ul>
          <div className="flex flex-col gap-2 mt-1">
            <a href="mailto:info@runway-festival.kr" className="flex items-center gap-2 text-sm text-[#6B7A8D] hover:text-[#2BA8F5] transition-colors duration-150"><Mail className="w-3.5 h-3.5 text-[#2BA8F5]" />info@runway-festival.kr</a>
            <a href="tel:043-000-0000" className="flex items-center gap-2 text-sm text-[#6B7A8D] hover:text-[#2BA8F5] transition-colors duration-150"><Phone className="w-3.5 h-3.5 text-[#2BA8F5]" />043-000-0000</a>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>소식 받기</h3>
          <p className="text-sm text-[#6B7A8D] leading-relaxed">축제 최신 소식과 사전예약 오픈 알림을 이메일로 받아보세요.</p>
          <div className="flex flex-col gap-2">
            <input type="email" placeholder="이메일 주소 입력" className="w-full bg-[#1A2D42] border border-[rgba(43,168,245,0.2)] rounded-xl text-white text-sm px-4 py-3 placeholder:text-[#6B7A8D] focus:outline-none focus:border-[#2BA8F5] transition-colors duration-150" style={{ fontFamily: "'Noto Sans KR', sans-serif" }} />
            <PrimaryBtn className="justify-center py-3 text-xs tracking-wider">구독하기 <ArrowRight className="w-3.5 h-3.5" /></PrimaryBtn>
          </div>
        </div>
      </div>
    </div>
    <div className="border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-[1440px] mx-auto px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[#6B7A8D]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>© 2026 Runway Festival Organizing Committee. All rights reserved.</p>
        <div className="flex items-center gap-5">
          {["개인정보처리방침", "이용약관"].map(t => <a key={t} href="#" className="text-xs text-[#6B7A8D] hover:text-white transition-colors duration-150">{t}</a>)}
        </div>
      </div>
    </div>
  </footer>
);

// ─── Navigation ───────────────────────────────────────────────────────────────

type Page = "home" | "festival" | "program" | "access" | "contact";

const NAV: { label: string; page: Page }[] = [
  { label: "홈", page: "home" },
  { label: "축제 소개", page: "festival" },
  { label: "프로그램", page: "program" },
  { label: "오시는 길", page: "access" },
  { label: "참가·문의", page: "contact" },
];

const GNB = ({ active, onNav, lang, setLang }: { active: Page; onNav: (p: Page) => void; lang: "KR" | "EN"; setLang: (l: "KR" | "EN") => void }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[rgba(13,27,42,0.09)]">
      <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between gap-8">
        <button onClick={() => onNav("home")} className="flex items-center gap-3 flex-shrink-0">
          <PlaneIcon className="w-7 h-7 text-[#2BA8F5]" />
          <div className="flex flex-col leading-none">
            <span className="text-lg font-black tracking-[0.1em] text-[#0D1B2A]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>RUNWAY</span>
            <span className="text-[9px] font-medium tracking-[0.25em] text-[#6B7A8D] -mt-0.5 uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Festival 2026</span>
          </div>
        </button>
        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map(({ label, page }) => (
            <button key={page} onClick={() => onNav(page)} className={`text-sm font-medium transition-colors duration-150 hover:text-[#2BA8F5] ${active === page ? "text-[#2BA8F5]" : "text-[#0D1B2A]"}`}>
              {label}
            </button>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-4">
          <button onClick={() => setLang(lang === "KR" ? "EN" : "KR")} className="flex items-center gap-1.5 text-xs text-[#6B7A8D] hover:text-[#2BA8F5] transition-colors duration-150 px-3 py-1.5 rounded-full border border-[rgba(13,27,42,0.12)] hover:border-[rgba(43,168,245,0.4)]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
            <Globe className="w-3.5 h-3.5" />{lang}
          </button>
          <PrimaryBtn className="px-5 py-2.5 text-xs tracking-wider">빠른 예약신청 <ArrowRight className="w-3.5 h-3.5" /></PrimaryBtn>
        </div>
        <button className="lg:hidden p-2 text-[#0D1B2A]" onClick={() => setMobileOpen(o => !o)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[rgba(13,27,42,0.09)] px-8 py-4 flex flex-col gap-3">
          {NAV.map(({ label, page }) => (
            <button key={page} onClick={() => { onNav(page); setMobileOpen(false); }} className={`text-sm font-medium py-1 text-left hover:text-[#2BA8F5] ${active === page ? "text-[#2BA8F5]" : "text-[#0D1B2A]"}`}>{label}</button>
          ))}
          <PrimaryBtn className="mt-2 justify-center">빠른 예약신청 <ArrowRight className="w-3.5 h-3.5" /></PrimaryBtn>
        </div>
      )}
    </header>
  );
};

// ─── HOME PAGE ────────────────────────────────────────────────────────────────

const HomePage = ({ onNav }: { onNav: (p: Page) => void }) => {
  const dday = useDday("2026-10-09T09:00:00+09:00");

  const programs = [
    { icon: <BalloonIcon className="w-7 h-7" />, title: "열기구 탑승", subtitle: "Hot Air Balloon Ride", desc: "하늘에서 내려다보는 청주의 대지. 전문 파일럿과 함께하는 계류 열기구 탑승 체험으로 특별한 시선을 경험하세요.", tag: "체험 프로그램", index: 0 },
    { icon: <HelicopterIcon className="w-7 h-7" />, title: "헬기 체험", subtitle: "Helicopter Experience", desc: "현직 조종사와 동승하는 헬리콥터 비행 체험. 활주로에서 이륙해 하늘을 가르는 짜릿한 감동을 직접 느껴보세요.", tag: "체험 프로그램", index: 1 },
    { icon: <RunwayIcon className="w-7 h-7" />, title: "항공레저 일자리박람회", subtitle: "Aviation Career Fair", desc: "항공·드론·레저 스포츠 분야 주요 기업 및 기관이 한자리에 모이는 채용 박람회. 미래의 항공인을 위한 기회.", tag: "박람회", index: 2 },
    { icon: <RadarIcon className="w-7 h-7" />, title: "항공레저 체험존", subtitle: "Leisure Aviation Zone", desc: "드론 레이싱, 패러글라이딩 시뮬레이터, RC 항공기 시연 등 항공레저 스포츠의 세계를 온몸으로 체험합니다.", tag: "체험 존", index: 3 },
  ];

  const news = [
    { badge: "공지" as const, title: "2026 제3회 활주로축제 사전예약 신청 안내", date: "2026.07.01", summary: "오는 10월 9일~11일 개최되는 활주로축제 사전예약이 시작되었습니다. 열기구 및 헬기 체험은 사전예약 후 선착순 입장 가능합니다." },
    { badge: "뉴스" as const, title: "항공레저스포츠 최대 규모 — 전국 400여 팀 참가 신청 돌파", date: "2026.06.28", summary: "올해 박람회에는 역대 최다인 400여 팀이 참가 신청을 완료하였으며, 관람객 5만 명 이상을 목표로 준비 중입니다." },
    { badge: "공지" as const, title: "축제 기간 셔틀버스 운행 안내 및 주차 제한 공지", date: "2026.06.20", summary: "행사 기간 중 청주역, 오송역에서 행사장까지 무료 셔틀버스가 운행됩니다. 승용차 주차 공간이 제한되오니 대중교통 이용을 권장합니다." },
    { badge: "뉴스" as const, title: "국토교통부·충청북도 공동 주최 MOU 체결 완료", date: "2026.06.15", summary: "제3회 활주로축제는 국토교통부와 충청북도가 공동 주최로 MOU를 체결하여 더욱 확대된 규모로 준비되고 있습니다." },
  ];

  const sponsors = [
    { name: "Ministry of Land", abbr: "국토부" }, { name: "Chungcheongbuk-do", abbr: "충청북도" },
    { name: "Cheongju City", abbr: "청주시" }, { name: "Korea Airports Corp.", abbr: "한국공항" }, { name: "Korean Air", abbr: "대한항공" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden" style={{ background: "linear-gradient(160deg, #C8E9FF 0%, #E4F4FF 30%, #F5FAFF 60%, #ffffff 100%)" }}>
        <GridBackground className="opacity-60" />
        <RadarBackground />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center py-20">
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <SectionLabel>2026 · 제3회 항공레저스포츠</SectionLabel>
              <div className="flex-1 max-w-[60px] border-t border-dashed border-[rgba(43,168,245,0.4)]" />
            </div>
            <div>
              <h1 className="text-[72px] leading-[0.95] font-black text-[#0D1B2A] tracking-[-0.01em]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                활주로<br /><span className="text-[#2BA8F5]">축제</span>
              </h1>
              <p className="mt-4 text-2xl font-semibold text-[#0D1B2A] tracking-tight">모두의 하늘로 날다</p>
              <p className="mt-1 text-sm tracking-[0.15em] text-[#6B7A8D]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>FLY HIGH · EVERYONE&apos;S SKY</p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 text-sm text-[#0D1B2A]"><Calendar className="w-4 h-4 text-[#2BA8F5] flex-shrink-0" /><span className="font-medium">2026년 10월 9일(금) — 11일(일), 3일간</span></div>
              <div className="flex items-center gap-2.5 text-sm text-[#0D1B2A]"><MapPin className="w-4 h-4 text-[#2BA8F5] flex-shrink-0" /><span>충청북도 청주시 오송 항공스포츠파크 일원</span></div>
            </div>
            <div className="flex flex-col gap-2">
              <SectionLabel>D-DAY COUNT</SectionLabel>
              <div className="flex items-stretch gap-1">
                {[{ label: "DAYS", value: dday.days }, { label: "HRS", value: dday.hours }, { label: "MIN", value: dday.minutes }, { label: "SEC", value: dday.seconds }].map(({ label, value }) => (
                  <div key={label} className="flex flex-col bg-[#0D1B2A] px-4 py-3 rounded-xl">
                    <span className="text-4xl font-bold text-white leading-none tabular-nums" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{String(value).padStart(2, "0")}</span>
                    <span className="text-[9px] font-medium text-[#2BA8F5] tracking-[0.2em] mt-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <PrimaryBtn className="px-7 py-4 text-sm tracking-wider">사전예약 하기 <ArrowRight className="w-4 h-4" /></PrimaryBtn>
              <OutlineBtn className="px-7 py-4 text-sm tracking-wider" onClick={() => onNav("program")}>프로그램 보기 <ChevronRight className="w-4 h-4" /></OutlineBtn>
            </div>
          </div>
          <div className="relative h-[520px] lg:h-auto">
            <div className="relative h-[460px] overflow-hidden rounded-3xl">
              <img src="https://images.unsplash.com/photo-1515155083445-24b263fed64e?w=860&h=700&fit=crop&auto=format" alt="열기구들이 하늘 높이 날아오르는 축제 풍경" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: "linear-gradient(rgba(43,168,245,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(43,168,245,0.15) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
              <HudFrame />
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#2BA8F5] rounded-full animate-pulse" />
                <span className="text-[10px] text-white font-semibold tracking-[0.25em]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>LIVE · 2026.10.09</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white border border-[rgba(43,168,245,0.3)] rounded-2xl px-5 py-3 shadow-[0_8px_32px_rgba(43,168,245,0.12)]">
              <p className="text-[10px] text-[#6B7A8D] tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>Expected Visitors</p>
              <p className="text-3xl font-black text-[#2BA8F5] mt-0.5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>50,000+</p>
              <p className="text-xs text-[#0D1B2A]">방문객 목표</p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px"><RunwayDivider /></div>
      </section>

      {/* Programs */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex items-end justify-between mb-12">
            <div className="flex flex-col gap-2">
              <SectionLabel>CORE PROGRAMS</SectionLabel>
              <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>핵심 프로그램</h2>
              <p className="text-sm text-[#6B7A8D] mt-1">하늘을 향한 4가지 특별한 경험</p>
            </div>
            <OutlineBtn className="px-5 py-2.5 text-xs hidden md:flex" onClick={() => onNav("program")}>전체 프로그램 보기 <ArrowRight className="w-3.5 h-3.5" /></OutlineBtn>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {programs.map(p => <ProgramCard key={p.title} {...p} />)}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* News */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex items-end justify-between mb-12">
            <div className="flex flex-col gap-2">
              <SectionLabel>LATEST UPDATES</SectionLabel>
              <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>최신 소식 · 공지</h2>
            </div>
            <OutlineBtn className="px-5 py-2.5 text-xs hidden md:flex">전체 소식 보기 <ArrowRight className="w-3.5 h-3.5" /></OutlineBtn>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {news.map(item => <NewsCard key={item.title} {...item} />)}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* Map */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1"><MapVisual /></div>
            <div className="order-1 lg:order-2 flex flex-col gap-6">
              <div>
                <SectionLabel>VENUE & ACCESS</SectionLabel>
                <h2 className="text-5xl font-black text-[#0D1B2A] leading-none mt-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>오시는 길</h2>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex gap-4 items-start p-4 bg-[#F4F7FA] rounded-xl border-l-2 border-[#2BA8F5]"><MapPin className="w-4 h-4 text-[#2BA8F5] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-semibold text-[#0D1B2A]">행사장 주소</p><p className="text-sm text-[#6B7A8D] mt-0.5">충청북도 청주시 흥덕구 오송읍<br />오송항공스포츠파크</p></div></div>
                <div className="flex gap-4 items-start p-4 bg-[#F4F7FA] rounded-xl border-l-2 border-[rgba(13,27,42,0.15)]"><Clock className="w-4 h-4 text-[#2BA8F5] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-semibold text-[#0D1B2A]">운영 시간</p><p className="text-sm text-[#6B7A8D] mt-0.5">09:00 — 18:00 (3일간, 입장 마감 17:00)</p></div></div>
                <div className="flex gap-4 items-start p-4 bg-[#F4F7FA] rounded-xl border-l-2 border-[rgba(13,27,42,0.15)]"><PlaneIcon className="w-4 h-4 text-[#2BA8F5] flex-shrink-0 mt-0.5" /><div><p className="text-sm font-semibold text-[#0D1B2A]">대중교통</p><p className="text-sm text-[#6B7A8D] mt-0.5">KTX 오송역에서 셔틀버스 15분<br />청주국제공항에서 승용차 20분</p></div></div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <PrimaryBtn className="px-6 py-3 text-sm"><MapPin className="w-4 h-4" />길찾기</PrimaryBtn>
                <OutlineBtn className="px-6 py-3 text-sm">예약신청 <ArrowRight className="w-4 h-4" /></OutlineBtn>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* Sponsors */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="text-center mb-10">
            <SectionLabel>SUPPORTED BY</SectionLabel>
            <h2 className="text-2xl font-black text-[#0D1B2A] mt-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>후원 · 협력 기관</h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {sponsors.map(s => <SponsorLogo key={s.abbr} {...s} />)}
          </div>
        </div>
      </section>
    </>
  );
};

// ─── FESTIVAL INTRO PAGE ──────────────────────────────────────────────────────

const FestivalPage = () => {
  const stats = [
    { value: "3", unit: "회", label: "연속 개최", desc: "2024년 첫 개최 이후 매년 성장을 거듭하며 대한민국 대표 항공레저스포츠 축제로 자리잡고 있습니다." },
    { value: "50,000", unit: "+", label: "누적 방문객", desc: "지난 2회에 걸쳐 전국에서 찾아온 가족, 항공 애호가, 취업 준비생들이 활주로의 꿈을 함께 나눴습니다." },
    { value: "30", unit: "+", label: "참여 기관·기업", desc: "국토부, 지자체, 항공사, 드론 기업, 레저스포츠 단체 등 30개 이상의 기관이 함께합니다." },
  ];

  const history = [
    { year: "2024", edition: "제1회", title: "첫 번째 비상", visitors: "14,000명", programs: "12개 프로그램", highlight: "열기구·헬기 탑승 체험 첫 도입", isCurrent: false },
    { year: "2025", edition: "제2회", title: "날개를 펼치다", visitors: "32,000명", programs: "24개 프로그램", highlight: "항공레저 일자리박람회 신설", isCurrent: false },
    { year: "2026", edition: "제3회", title: "모두의 하늘로 날다", visitors: "50,000+ 목표", programs: "40개+ 프로그램", highlight: "야간 열기구쇼 · 드론라이트쇼 신설", isCurrent: true },
  ];

  const orgMembers = [
    { role: "조직위원장", name: "김항공", org: "전 국토교통부 항공정책실장" },
    { role: "집행위원장", name: "이하늘", org: "충청북도 관광문화체육국장" },
    { role: "사무총장", name: "박활주", org: "활주로축제 조직위원회" },
    { role: "운영위원", name: "최레저", org: "한국항공레저스포츠협회" },
    { role: "홍보위원", name: "정청주", org: "청주시 문화관광과" },
    { role: "안전위원", name: "오안전", org: "한국공항공사 안전본부" },
  ];

  return (
    <>
      {/* ── 01. Page Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, #C8E9FF 0%, #E4F4FF 25%, #F5FAFF 55%, #ffffff 100%)" }}>
        <GridBackground className="opacity-50" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Image */}
          <div className="relative h-[480px] rounded-3xl overflow-hidden order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1763992525980-a8362f7aced2?w=860&h=700&fit=crop&auto=format"
              alt="에어쇼에서 붉은 제트기가 관중 위를 비행하는 장면"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,27,42,0.4)] via-transparent to-transparent pointer-events-none" />
            <HudFrame />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>RUNWAY FESTIVAL · AIRSHOW</p>
              <p className="text-white text-sm font-medium">충청북도 청주시 오송 항공스포츠파크</p>
            </div>
          </div>

          {/* Right: Text */}
          <div className="flex flex-col gap-7 order-1 lg:order-2">
            <div className="flex items-center gap-3">
              <SectionLabel>FESTIVAL INTRODUCTION</SectionLabel>
              <div className="flex-1 max-w-[40px] border-t border-dashed border-[rgba(43,168,245,0.4)]" />
            </div>
            <div>
              <p className="text-[10px] text-[#6B7A8D] tracking-[0.2em] uppercase mb-3" style={{ fontFamily: "'JetBrains Mono', monospace" }}>" FESTIVAL TAGLINE "</p>
              <blockquote className="text-4xl lg:text-5xl font-black text-[#0D1B2A] leading-[1.1] tracking-tight" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                마음을 담아<br /><span className="text-[#2BA8F5]">하늘을 날다</span>
              </blockquote>
            </div>
            <div className="w-12 border-t-2 border-[#2BA8F5]" />
            <p className="text-base text-[#3A4A5C] leading-relaxed">
              활주로축제는 대한민국 항공레저스포츠의 대중화를 위해 탄생했습니다.<br />
              누구나 하늘을 꿈꾸고, 체험하고, 하늘 위의 직업을 탐색할 수 있는 — 모두를 위한 3일간의 하늘 축제입니다.
            </p>
            <div className="flex flex-col gap-3 text-sm text-[#0D1B2A]">
              <div className="flex items-center gap-2.5"><Calendar className="w-4 h-4 text-[#2BA8F5] flex-shrink-0" /><span className="font-medium">2026년 10월 9일(금) — 11일(일), 3일간</span></div>
              <div className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-[#2BA8F5] flex-shrink-0" /><span>충청북도 청주시 오송 항공스포츠파크 일원</span></div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <PrimaryBtn className="px-6 py-3 text-sm">조직위원회 바로가기 <ArrowUpRight className="w-4 h-4" /></PrimaryBtn>
              <OutlineBtn className="px-6 py-3 text-sm">사전예약 신청 <ArrowRight className="w-4 h-4" /></OutlineBtn>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02. Key Stats ──────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex flex-col gap-2 mb-14">
            <SectionLabel>KEY FIGURES</SectionLabel>
            <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>핵심 지표</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="relative group bg-white border border-[rgba(13,27,42,0.09)] rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:shadow-[0_12px_40px_rgba(43,168,245,0.15)] hover:-translate-y-1">
                <span className="absolute -top-2 -right-2 text-[120px] font-black leading-none text-[rgba(43,168,245,0.05)] select-none pointer-events-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{i + 1}</span>
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-baseline gap-1">
                    <span className="text-6xl font-black text-[#2BA8F5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{s.value}</span>
                    <span className="text-2xl font-bold text-[#2BA8F5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{s.unit}</span>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-[#0D1B2A]">{s.label}</p>
                    <p className="text-sm text-[#6B7A8D] mt-2 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2BA8F5] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-b-2xl" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* ── 03. History Timeline ────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex flex-col gap-2 mb-16">
            <SectionLabel>FESTIVAL HISTORY</SectionLabel>
            <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>축제 연혁</h2>
            <p className="text-sm text-[#6B7A8D] mt-1">2024년의 첫 비상에서 2026년의 세 번째 도약까지</p>
          </div>

          <div className="relative">
            {/* Connecting dashed line — desktop only */}
            <div className="hidden md:block absolute top-[52px] left-[calc(16.67%)] right-[calc(16.67%)] h-px border-t-2 border-dashed border-[rgba(43,168,245,0.3)]" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {history.map((h, i) => (
                <div key={i} className="flex flex-col gap-5">
                  {/* Year node */}
                  <div className="flex flex-col items-center gap-3">
                    <div className={`relative w-[104px] h-[104px] rounded-full flex flex-col items-center justify-center border-2 transition-all duration-300 ${h.isCurrent ? "bg-[#2BA8F5] border-[#2BA8F5] shadow-[0_0_32px_rgba(43,168,245,0.35)]" : "bg-white border-[rgba(43,168,245,0.35)]"}`}>
                      {h.isCurrent && <span className="absolute -top-3 -right-3 bg-[#0D1B2A] text-white text-[9px] font-bold px-2 py-0.5 rounded-full tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>현재</span>}
                      <span className={`text-3xl font-black leading-none ${h.isCurrent ? "text-white" : "text-[#2BA8F5]"}`} style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{h.year}</span>
                      <span className={`text-xs font-semibold tracking-wider mt-0.5 ${h.isCurrent ? "text-white/80" : "text-[#6B7A8D]"}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>{h.edition}</span>
                    </div>
                  </div>
                  {/* Content card */}
                  <div className={`rounded-2xl p-6 flex flex-col gap-3 border transition-all duration-300 ${h.isCurrent ? "bg-[#EAF4FD] border-[rgba(43,168,245,0.3)]" : "bg-[#F4F7FA] border-transparent"}`}>
                    <h3 className="text-xl font-bold text-[#0D1B2A]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>"{h.title}"</h3>
                    <div className="flex flex-col gap-1.5">
                      {[`방문객 ${h.visitors}`, h.programs, h.highlight].map((item, j) => (
                        <div key={j} className={`flex items-start gap-2 text-sm ${j === 2 ? "text-[#0D1B2A] font-medium mt-1" : "text-[#6B7A8D]"}`}>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2BA8F5] flex-shrink-0 mt-[5px]" />{item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* ── 04. People / Org Committee ─────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text + member grid */}
            <div className="flex flex-col gap-8">
              <div>
                <SectionLabel>ORGANIZING COMMITTEE</SectionLabel>
                <h2 className="text-5xl font-black text-[#0D1B2A] leading-[1.05] mt-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  축제를 만들어가는<br /><span className="text-[#2BA8F5]">사람들</span>
                </h2>
                <p className="text-base text-[#3A4A5C] leading-relaxed mt-5">
                  활주로축제는 항공, 관광, 레저스포츠, 지역문화 등 다양한 분야의 전문가들이 모여 운영합니다. 하늘을 향한 열정 하나로 뭉친 이들이 매년 더 높이, 더 멀리 날아오를 준비를 합니다.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {orgMembers.map((m, i) => (
                  <div key={i} className="flex flex-col gap-1 p-4 bg-[#F4F7FA] rounded-xl border border-transparent hover:border-[rgba(43,168,245,0.3)] hover:bg-[#EAF4FD] transition-all duration-200">
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{m.role}</span>
                    <p className="text-base font-bold text-[#0D1B2A]">{m.name}</p>
                    <p className="text-xs text-[#6B7A8D] leading-snug">{m.org}</p>
                  </div>
                ))}
              </div>
              <OutlineBtn className="self-start px-6 py-3 text-sm">
                조직위원회 소개 전문 보기 <ArrowUpRight className="w-4 h-4" />
              </OutlineBtn>
            </div>

            {/* Right: Image */}
            <div className="relative h-[560px] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=700&fit=crop&auto=format"
                alt="축제 조직위원회 회의 모습"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,27,42,0.35)] via-transparent to-transparent pointer-events-none" />
              <HudFrame />
              <div className="absolute bottom-6 left-6">
                <p className="text-white/60 text-[10px] tracking-[0.2em] uppercase mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>ORG COMMITTEE · 2026</p>
                <p className="text-white text-sm font-semibold">활주로축제 조직위원회 정기회의</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// ─── PROGRAM PAGE ─────────────────────────────────────────────────────────────

const PROGRAMS = [
  {
    img: "https://images.unsplash.com/photo-1569041032620-2d0ee0b7b673?w=600&h=400&fit=crop&auto=format",
    alt: "형형색색 열기구들이 하늘에 가득한 축제 풍경",
    category: "체험", categoryColor: "bg-[#2BA8F5] text-white",
    title: "열기구 탑승 체험",
    subtitle: "Hot Air Balloon Ride",
    desc: "전문 파일럿과 함께하는 계류 열기구 탑승. 지상 30m 하늘에서 내려다보는 특별한 시선.",
    quota: "회당 4인", duration: "약 15분",
  },
  {
    img: "https://images.unsplash.com/photo-1763992525980-a8362f7aced2?w=600&h=400&fit=crop&auto=format",
    alt: "에어쇼 비행기가 관중 위를 저공 비행하는 모습",
    category: "비행 시연", categoryColor: "bg-[#0D1B2A] text-white",
    title: "항공레저 에어쇼",
    subtitle: "Aviation Airshow",
    desc: "고성능 경량항공기와 무인기의 화려한 에어쇼. 매일 3회 정기 공연, 야간 드론라이트쇼 포함.",
    quota: "전체 관람 가능", duration: "회당 30분",
  },
  {
    img: "https://images.unsplash.com/photo-1763992525240-1f78b9030985?w=600&h=400&fit=crop&auto=format",
    alt: "헬리콥터가 군중 위로 낮게 비행하는 장면",
    category: "체험", categoryColor: "bg-[#2BA8F5] text-white",
    title: "헬기 탑승 체험",
    subtitle: "Helicopter Experience",
    desc: "현직 조종사와 동승하는 헬리콥터 비행. 활주로를 이륙해 오송 상공을 가르는 짜릿한 체험.",
    quota: "회당 3인", duration: "약 10분",
  },
  {
    img: "https://images.unsplash.com/photo-1781029711378-e17c0c6bd0d1?w=600&h=400&fit=crop&auto=format",
    alt: "항공 박람회 전시 부스에서 방문객들이 상담하는 모습",
    category: "박람회", categoryColor: "bg-[#EAF4FD] text-[#2BA8F5] border border-[#2BA8F5]",
    title: "항공레저 일자리박람회",
    subtitle: "Aviation Career Fair",
    desc: "항공사·드론 기업·레저스포츠 기관 30개사 참여. 채용 상담, 자격증 안내, 직무 체험까지.",
    quota: "자유 입장", duration: "3일 내내",
  },
  {
    img: "https://images.unsplash.com/photo-1777669165120-061c808b77cd?w=600&h=400&fit=crop&auto=format",
    alt: "두 명의 패러글라이더가 파란 하늘을 날고 있는 모습",
    category: "체험", categoryColor: "bg-[#2BA8F5] text-white",
    title: "항공레저 체험존",
    subtitle: "Leisure Aviation Zone",
    desc: "드론 레이싱, 패러글라이딩 시뮬레이터, RC 항공기 체험. 전 연령 참여 가능한 종합 체험 공간.",
    quota: "자유 입장", duration: "운영 시간 내",
  },
  {
    img: "https://images.unsplash.com/photo-1756930149466-88211c6c3841?w=600&h=400&fit=crop&auto=format",
    alt: "야외 행사장에 경량 비행기들이 전시된 모습",
    category: "마켓·문화", categoryColor: "bg-[#F4F7FA] text-[#6B7A8D] border border-[rgba(13,27,42,0.15)]",
    title: "항공문화 마켓 & 푸드존",
    subtitle: "Aviation Market & Food",
    desc: "항공 관련 굿즈, 모형 비행기, 키덜트 아이템과 지역 먹거리가 한자리에 모인 야외 마켓.",
    quota: "자유 입장", duration: "3일 내내",
  },
];

const ZONES = [
  {
    icon: <BalloonIcon className="w-6 h-6" />,
    zone: "A구역",
    title: "탑승 체험 존",
    items: ["열기구 계류 탑승", "헬기 탑승 체험", "경량항공기 지상 견학"],
    note: "사전예약 필수 · 신장 120cm 이상",
  },
  {
    icon: <RadarIcon className="w-6 h-6" />,
    zone: "B구역",
    title: "에어쇼 & 전시 존",
    items: ["항공레저 에어쇼 (일 3회)", "드론라이트쇼 (야간)", "항공기 정적 전시"],
    note: "지정 관람석 사전 배정",
  },
  {
    icon: <RunwayIcon className="w-6 h-6" />,
    zone: "C구역",
    title: "박람회 & 체험 존",
    items: ["항공레저 일자리박람회", "드론 레이싱 체험", "패러글라이딩 시뮬레이터"],
    note: "자유 입장 · 일부 프로그램 현장 접수",
  },
];

type ScheduleDay = "fri" | "sat" | "sun";

const SCHEDULE: Record<ScheduleDay, { time: string; program: string; zone: string; quota: string; status: "예약가능" | "마감임박" | "현장접수" | "상시운영" }[]> = {
  fri: [
    { time: "09:00", program: "개막식 & 에어쇼", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
    { time: "10:00", program: "열기구 탑승 체험 1회차", zone: "A구역 열기구 존", quota: "4인/회 × 4팀", status: "예약가능" },
    { time: "11:30", program: "헬기 탑승 체험 1회차", zone: "A구역 헬기 패드", quota: "3인/회 × 3팀", status: "예약가능" },
    { time: "13:00", program: "항공레저 일자리박람회 오픈", zone: "C구역 전시관", quota: "자유 입장", status: "상시운영" },
    { time: "14:30", program: "열기구 탑승 체험 2회차", zone: "A구역 열기구 존", quota: "4인/회 × 4팀", status: "마감임박" },
    { time: "16:00", program: "에어쇼 2회차", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
    { time: "19:30", program: "드론라이트쇼 (야간)", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
  ],
  sat: [
    { time: "09:30", program: "열기구 탑승 체험 1회차", zone: "A구역 열기구 존", quota: "4인/회 × 4팀", status: "예약가능" },
    { time: "10:30", program: "드론 레이싱 체험", zone: "C구역 드론 존", quota: "선착순 20명", status: "현장접수" },
    { time: "11:30", program: "헬기 탑승 체험 1회차", zone: "A구역 헬기 패드", quota: "3인/회 × 3팀", status: "마감임박" },
    { time: "13:00", program: "패러글라이딩 시뮬레이터", zone: "C구역 체험 존", quota: "자유 입장", status: "상시운영" },
    { time: "14:00", program: "에어쇼 메인 공연", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
    { time: "15:30", program: "열기구 탑승 체험 2회차", zone: "A구역 열기구 존", quota: "4인/회 × 4팀", status: "예약가능" },
    { time: "19:30", program: "드론라이트쇼 (야간)", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
  ],
  sun: [
    { time: "09:30", program: "열기구 탑승 체험 1회차", zone: "A구역 열기구 존", quota: "4인/회 × 4팀", status: "예약가능" },
    { time: "10:30", program: "항공레저 취업상담 세미나", zone: "C구역 세미나실", quota: "선착순 50명", status: "현장접수" },
    { time: "11:30", program: "헬기 탑승 체험 1회차", zone: "A구역 헬기 패드", quota: "3인/회 × 3팀", status: "예약가능" },
    { time: "13:30", program: "에어쇼 피날레 공연", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
    { time: "15:00", program: "열기구 탑승 체험 마지막 회차", zone: "A구역 열기구 존", quota: "4인/회 × 4팀", status: "마감임박" },
    { time: "16:30", program: "폐막식 & 시상식", zone: "B구역 메인무대", quota: "전체 관람", status: "상시운영" },
  ],
};

const STATUS_STYLE: Record<string, string> = {
  예약가능: "bg-[#EAF4FD] text-[#2BA8F5] border border-[#2BA8F5]",
  마감임박: "bg-[#FFF3E0] text-[#E67E22] border border-[#E67E22]",
  현장접수: "bg-[#F4F7FA] text-[#6B7A8D] border border-[rgba(13,27,42,0.2)]",
  상시운영: "bg-[#F0FAF0] text-[#27AE60] border border-[#27AE60]",
};

const ProgramPage = () => {
  const [activeDay, setActiveDay] = useState<ScheduleDay>("fri");
  const [activeFilter, setActiveFilter] = useState<"전체" | "체험" | "비행 시연" | "박람회" | "마켓·문화">("전체");

  const FILTERS = ["전체", "체험", "비행 시연", "박람회", "마켓·문화"] as const;
  const DAY_TABS: { key: ScheduleDay; label: string; sub: string }[] = [
    { key: "fri", label: "10.09", sub: "금요일" },
    { key: "sat", label: "10.10", sub: "토요일" },
    { key: "sun", label: "10.11", sub: "일요일" },
  ];

  const filtered = activeFilter === "전체"
    ? PROGRAMS
    : PROGRAMS.filter(p => p.category === activeFilter);

  return (
    <>
      {/* ── Page Hero Banner ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, #C8E9FF 0%, #E4F4FF 30%, #F5FAFF 60%, #ffffff 100%)" }}>
        <GridBackground className="opacity-50" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 py-16">
          <div className="flex flex-col gap-3">
            <SectionLabel>PROGRAMS · 2026</SectionLabel>
            <h1 className="text-[64px] font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              프로그램 안내
            </h1>
            <p className="text-base text-[#3A4A5C] max-w-xl leading-relaxed mt-1">
              열기구부터 드론라이트쇼까지 — 2026 활주로축제의 모든 프로그램을 한눈에 확인하고 미리 예약하세요.
            </p>
          </div>
          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mt-10">
            {[
              { val: "40+", label: "총 프로그램" },
              { val: "3", label: "운영 구역" },
              { val: "3일", label: "운영 기간" },
              { val: "50,000+", label: "방문객 목표" },
            ].map(s => (
              <div key={s.label} className="flex items-baseline gap-1.5">
                <span className="text-3xl font-black text-[#2BA8F5]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{s.val}</span>
                <span className="text-sm text-[#6B7A8D]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0"><RunwayDivider /></div>
      </section>

      {/* ── 01. Program Cards ──────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex flex-col gap-2">
              <SectionLabel>PROGRAM HIGHLIGHTS</SectionLabel>
              <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>핵심 프로그램</h2>
            </div>
            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2">
              {FILTERS.map(f => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-150 ${activeFilter === f ? "bg-[#2BA8F5] text-white border-[#2BA8F5]" : "bg-white text-[#6B7A8D] border-[rgba(13,27,42,0.2)] hover:border-[#2BA8F5] hover:text-[#2BA8F5]"}`}
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((p, i) => (
              <article
                key={i}
                className="group bg-white border border-[rgba(13,27,42,0.09)] rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:shadow-[0_12px_40px_rgba(43,168,245,0.15)] hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img src={p.img} alt={p.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,27,42,0.3)] to-transparent pointer-events-none" />
                  {/* HUD corner */}
                  <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-white opacity-50" />
                  <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-white opacity-50" />
                  {/* Category badge */}
                  <span className={`absolute bottom-3 left-3 text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-widest ${p.categoryColor}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {p.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-3 p-5 flex-1">
                  <div>
                    <h3 className="text-lg font-bold text-[#0D1B2A] leading-tight group-hover:text-[#2BA8F5] transition-colors duration-200">{p.title}</h3>
                    <p className="text-xs text-[#6B7A8D] mt-0.5 tracking-wider" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{p.subtitle}</p>
                  </div>
                  <p className="text-sm text-[#6B7A8D] leading-relaxed flex-1">{p.desc}</p>
                  <div className="flex items-center gap-4 pt-3 border-t border-[rgba(13,27,42,0.07)]">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-[#6B7A8D] tracking-wider uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>정원</span>
                      <span className="text-xs font-semibold text-[#0D1B2A]">{p.quota}</span>
                    </div>
                    <div className="w-px h-6 bg-[rgba(13,27,42,0.1)]" />
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-[#6B7A8D] tracking-wider uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>소요시간</span>
                      <span className="text-xs font-semibold text-[#0D1B2A]">{p.duration}</span>
                    </div>
                    <div className="ml-auto">
                      <PrimaryBtn className="px-4 py-2 text-xs">예약 <ArrowRight className="w-3 h-3" /></PrimaryBtn>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* ── 02. Zone Guide ─────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex flex-col gap-2 mb-12">
            <SectionLabel>ZONE GUIDE</SectionLabel>
            <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>참여 구역 안내</h2>
            <p className="text-sm text-[#6B7A8D] mt-1">행사장은 A·B·C 3개 구역으로 운영됩니다</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ZONES.map((z, i) => (
              <div key={i} className="group bg-white border border-[rgba(13,27,42,0.09)] rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(43,168,245,0.12)] hover:border-[rgba(43,168,245,0.3)]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#EAF4FD] flex items-center justify-center text-[#2BA8F5] transition-all duration-300 group-hover:bg-[#2BA8F5] group-hover:text-white">
                    {z.icon}
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-[#2BA8F5] tracking-[0.2em] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{z.zone}</p>
                    <h3 className="text-lg font-bold text-[#0D1B2A]">{z.title}</h3>
                  </div>
                </div>
                <ul className="flex flex-col gap-2">
                  {z.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-[#3A4A5C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2BA8F5] flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 border-t border-[rgba(13,27,42,0.07)]">
                  <p className="text-xs text-[#6B7A8D] flex items-start gap-1.5">
                    <span className="w-3.5 h-3.5 text-[#2BA8F5] flex-shrink-0 mt-0.5">ℹ</span>
                    {z.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* ── 03. Timetable ──────────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex flex-col gap-2 mb-10">
            <SectionLabel>SCHEDULE</SectionLabel>
            <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>일정 타임테이블</h2>
          </div>

          {/* Day tabs */}
          <div className="flex gap-2 mb-8">
            {DAY_TABS.map(d => (
              <button
                key={d.key}
                onClick={() => setActiveDay(d.key)}
                className={`flex flex-col items-center px-7 py-3.5 rounded-2xl border transition-all duration-200 ${activeDay === d.key ? "bg-[#0D1B2A] border-[#0D1B2A] text-white shadow-[0_4px_16px_rgba(13,27,42,0.2)]" : "bg-white border-[rgba(13,27,42,0.12)] text-[#6B7A8D] hover:border-[#2BA8F5] hover:text-[#2BA8F5]"}`}
              >
                <span className="text-lg font-black leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{d.label}</span>
                <span className="text-[10px] mt-0.5 tracking-widest" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{d.sub}</span>
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="rounded-2xl border border-[rgba(13,27,42,0.09)] overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-[100px_1fr_160px_120px_120px] bg-[#0D1B2A] text-white text-[10px] font-semibold tracking-[0.15em] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              <div className="px-5 py-4">시간</div>
              <div className="px-5 py-4">프로그램</div>
              <div className="px-5 py-4">장소</div>
              <div className="px-5 py-4">정원</div>
              <div className="px-5 py-4">접수 상태</div>
            </div>
            {/* Rows */}
            {SCHEDULE[activeDay].map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-[100px_1fr_160px_120px_120px] items-center border-b border-[rgba(13,27,42,0.06)] transition-colors duration-150 hover:bg-[#F8FBFF] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFBFC]"}`}
              >
                <div className="px-5 py-4">
                  <span className="text-sm font-bold text-[#0D1B2A] tabular-nums" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{row.time}</span>
                </div>
                <div className="px-5 py-4">
                  <p className="text-sm font-semibold text-[#0D1B2A]">{row.program}</p>
                </div>
                <div className="px-5 py-4">
                  <p className="text-xs text-[#6B7A8D]">{row.zone}</p>
                </div>
                <div className="px-5 py-4">
                  <p className="text-xs text-[#6B7A8D]">{row.quota}</p>
                </div>
                <div className="px-5 py-4">
                  <span className={`inline-block text-[10px] font-semibold px-2.5 py-1 rounded-full tracking-wider ${STATUS_STYLE[row.status]}`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {row.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#6B7A8D] mt-4 flex items-center gap-1.5">
            <span className="w-3 h-3 text-[#2BA8F5]">ℹ</span>
            일정은 현장 상황에 따라 변경될 수 있습니다. 최신 일정은 공식 SNS에서 확인하세요.
          </p>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* ── 04. Registration ───────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex flex-col gap-2 mb-12">
            <SectionLabel>REGISTRATION</SectionLabel>
            <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>참가·예약 신청</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 1: Online pre-booking */}
            <div className="relative bg-[#0D1B2A] rounded-2xl p-8 overflow-hidden flex flex-col gap-6">
              {/* bg decoration */}
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full border border-[rgba(43,168,245,0.15)]" />
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full border border-[rgba(43,168,245,0.1)]" />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#2BA8F5] flex items-center justify-center">
                  <BalloonIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.25em] text-[#2BA8F5] uppercase mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>ONLINE · PRIORITY</p>
                  <h3 className="text-2xl font-black text-white" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>사전 예약 신청</h3>
                  <p className="text-sm text-[rgba(255,255,255,0.6)] mt-2 leading-relaxed">
                    열기구·헬기 탑승 등 인기 체험 프로그램은 사전 예약 후 우선 입장됩니다. 현장 대기 없이 지정 시간에 입장 가능합니다.
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  {["선착순 마감 · 조기 마감 가능", "결제 후 QR코드 발급", "입장 30분 전 현장 확인 필수"].map((t, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[rgba(255,255,255,0.7)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2BA8F5] flex-shrink-0" />{t}
                    </li>
                  ))}
                </ul>
                <PrimaryBtn className="self-start px-7 py-3.5 text-sm mt-2">
                  사전예약 하기 <ArrowRight className="w-4 h-4" />
                </PrimaryBtn>
              </div>
            </div>

            {/* Card 2: On-site registration */}
            <div className="relative bg-[#F4F7FA] rounded-2xl p-8 overflow-hidden flex flex-col gap-6 border border-[rgba(13,27,42,0.09)]">
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full border border-[rgba(43,168,245,0.1)]" />
              <div className="relative z-10 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-[rgba(13,27,42,0.1)] flex items-center justify-center">
                  <RunwayIcon className="w-6 h-6 text-[#2BA8F5]" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.25em] text-[#6B7A8D] uppercase mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>ON-SITE · WALK-IN</p>
                  <h3 className="text-2xl font-black text-[#0D1B2A]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>현장 접수</h3>
                  <p className="text-sm text-[#6B7A8D] mt-2 leading-relaxed">
                    드론 체험존, 항공 마켓, 에어쇼 관람 등 자유 입장 프로그램은 별도 예약 없이 현장에서 바로 참여 가능합니다.
                  </p>
                </div>
                <ul className="flex flex-col gap-2">
                  {["자유 입장 프로그램 현장 참여", "안내 데스크 운영 09:00 — 17:00", "신분증 지참 시 일부 혜택 제공"].map((t, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-[#3A4A5C]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2BA8F5] flex-shrink-0" />{t}
                    </li>
                  ))}
                </ul>
                <OutlineBtn className="self-start px-7 py-3.5 text-sm mt-2">
                  오시는 길 확인 <MapPin className="w-4 h-4" />
                </OutlineBtn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// ─── CONTACT PAGE ────────────────────────────────────────────────────────────

const FAQ_ITEMS = [
  {
    q: "사전예약을 하지 않으면 입장이 불가능한가요?",
    a: "열기구·헬기 탑승 등 일부 체험 프로그램은 사전예약이 필수입니다. 그러나 에어쇼 관람, 항공문화 마켓, 체험존 등 대부분의 프로그램은 사전예약 없이 현장에서 자유롭게 참여하실 수 있습니다.",
  },
  {
    q: "주차는 가능한가요? 주차 요금이 있나요?",
    a: "행사장 인근에 무료 임시 주차장이 운영됩니다. 단, 행사 기간 중 주차 공간이 매우 혼잡하므로 대중교통(KTX 오송역 → 셔틀버스) 이용을 적극 권장합니다. 오송역에서 무료 셔틀버스가 15분 간격으로 운행됩니다.",
  },
  {
    q: "어린이도 탑승 체험에 참가할 수 있나요?",
    a: "열기구 탑승 체험은 신장 120cm 이상, 만 6세 이상이면 보호자 동반 시 참여 가능합니다. 헬기 탑승은 만 12세 이상(신장 140cm 이상)부터 가능합니다. 드론 체험존은 전 연령 참여 가능합니다.",
  },
  {
    q: "예약을 취소하거나 변경할 수 있나요?",
    a: "예약 취소는 체험 당일 기준 3일 전까지 전액 환불 가능합니다. 2일 전부터는 50% 환불, 당일 취소는 환불이 불가합니다. 일정 변경은 잔여 자리가 있을 경우 1회에 한해 가능합니다. 예약 변경 및 취소는 공식 홈페이지 마이페이지 또는 전화 문의로 가능합니다.",
  },
  {
    q: "장애인·고령자를 위한 편의시설이 있나요?",
    a: "행사장 내 휠체어 이동 통로, 장애인 화장실, 의무실이 운영됩니다. 교통약자를 위한 전동 카트 셔틀이 주차장에서 행사장까지 운행됩니다. 사전에 운영본부(043-000-0001)로 연락하시면 더욱 편리하게 안내받으실 수 있습니다.",
  },
  {
    q: "단체 관람 및 기업 참가 신청은 어떻게 하나요?",
    a: "20인 이상 단체 관람은 공식 홈페이지 단체 신청 폼 또는 이메일(group@runway-festival.kr)로 접수하시면 됩니다. 박람회 기업 부스 참가 신청은 별도 안내 페이지를 통해 접수 가능하며, 모집 기한은 2026년 9월 1일입니다.",
  },
];

const ContactPage = ({ onNav }: { onNav: (p: Page) => void }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const transports = [
    {
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-5 h-5"><path d="M3 17L3 7Q3 5 5 5L19 5Q21 5 21 7L21 17"/><rect x="1" y="17" width="22" height="3" rx="1"/><circle cx="7" cy="20" r="1.5" fill="currentColor"/><circle cx="17" cy="20" r="1.5" fill="currentColor"/><line x1="8" y1="10" x2="16" y2="10"/></svg>,
      label: "KTX / SRT",
      title: "오송역 하차 → 무료 셔틀버스",
      detail: "KTX·SRT 오송역 1번 출구 앞 셔틀버스 탑승 → 행사장까지 약 15분\n셔틀 운행: 09:00 — 18:00 / 15분 간격",
    },
    {
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="w-5 h-5"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></svg>,
      label: "승용차",
      title: "청주IC → 오송 방면 15분",
      detail: "경부고속도로 청주IC 또는 오송IC 진출\n행사장 내 무료 임시주차장 운영 (선착순, 혼잡 예상)",
    },
    {
      icon: <PlaneIcon className="w-5 h-5" />,
      label: "항공",
      title: "청주국제공항 → 승용차 20분",
      detail: "청주국제공항에서 택시 또는 렌터카 이용\n오송항공스포츠파크까지 약 20분 소요",
    },
  ];

  const contacts = [
    { label: "운영본부 대표번호", value: "043-000-0000", icon: <Phone className="w-4 h-4 text-[#2BA8F5]" /> },
    { label: "이메일 문의", value: "info@runway-festival.kr", icon: <Mail className="w-4 h-4 text-[#2BA8F5]" /> },
    { label: "단체·기업 참가", value: "group@runway-festival.kr", icon: <Mail className="w-4 h-4 text-[#2BA8F5]" /> },
    { label: "운영 시간", value: "평일 09:00 — 18:00 (주말 제외)", icon: <Clock className="w-4 h-4 text-[#2BA8F5]" /> },
  ];

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, #C8E9FF 0%, #E4F4FF 30%, #F5FAFF 60%, #ffffff 100%)" }}>
        <GridBackground className="opacity-50" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: text */}
          <div className="flex flex-col gap-6">
            <div>
              <SectionLabel>ACCESS & CONTACT</SectionLabel>
              <h1 className="text-[64px] font-black text-[#0D1B2A] leading-none mt-3" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                오시는 길 &<br /><span className="text-[#2BA8F5]">참가 문의</span>
              </h1>
            </div>
            <p className="text-base text-[#3A4A5C] leading-relaxed max-w-sm">
              KTX 오송역에서 무료 셔틀버스로 단 15분. 전국 어디서든 활주로축제 행사장까지 편리하게 오실 수 있습니다.
            </p>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-sm text-[#0D1B2A]">
                <MapPin className="w-4 h-4 text-[#2BA8F5] flex-shrink-0" />
                <span className="font-medium">충청북도 청주시 흥덕구 오송읍 오송항공스포츠파크</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#0D1B2A]">
                <Clock className="w-4 h-4 text-[#2BA8F5] flex-shrink-0" />
                <span>09:00 — 18:00 (3일간, 입장 마감 17:00)</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <PrimaryBtn className="px-6 py-3 text-sm">
                <MapPin className="w-4 h-4" /> 길찾기 열기
              </PrimaryBtn>
              <OutlineBtn className="px-6 py-3 text-sm" onClick={() => onNav("program")}>
                프로그램 예약 <ArrowRight className="w-4 h-4" />
              </OutlineBtn>
            </div>
          </div>

          {/* Right: Map visual */}
          <div className="relative h-[380px] rounded-3xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=860&h=600&fit=crop&auto=format"
              alt="충청북도 청주시 오송 일원 위성 지도"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(13,27,42,0.3)] via-transparent to-transparent pointer-events-none" />
            <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(43,168,245,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(43,168,245,0.12) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            {/* Pin */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full flex flex-col items-center gap-1">
              <div className="bg-[#2BA8F5] text-white text-[10px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap shadow-lg" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                오송항공스포츠파크
              </div>
              <div className="w-4 h-4 bg-[#2BA8F5] rounded-full shadow-[0_0_16px_rgba(43,168,245,0.8)] ring-4 ring-[rgba(43,168,245,0.25)]" />
            </div>
            {/* HUD corners */}
            <div className="absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-[#2BA8F5] opacity-70" />
            <div className="absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 border-[#2BA8F5] opacity-70" />
            <div className="absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 border-[#2BA8F5] opacity-70" />
            <div className="absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-[#2BA8F5] opacity-70" />
            {/* Coord label */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-[#0D1B2A] border border-[rgba(43,168,245,0.3)]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
              36.9984° N · 127.1089° E
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0"><RunwayDivider /></div>
      </section>

      {/* ── 02. Transport & Contact ────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Left: How to get there */}
          <div className="flex flex-col gap-7">
            <div>
              <SectionLabel>DIRECTIONS</SectionLabel>
              <h2 className="text-4xl font-black text-[#0D1B2A] leading-none mt-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>찾아오시는 방법</h2>
            </div>
            <div className="flex flex-col gap-4">
              {transports.map((t, i) => (
                <div key={i} className="group flex gap-5 p-5 bg-[#F4F7FA] rounded-2xl border border-transparent hover:border-[rgba(43,168,245,0.3)] hover:bg-[#EAF4FD] transition-all duration-200">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[rgba(13,27,42,0.08)] flex items-center justify-center text-[#2BA8F5] flex-shrink-0 shadow-sm">
                    {t.icon}
                  </div>
                  <div className="flex flex-col gap-1 flex-1">
                    <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{t.label}</p>
                    <p className="text-sm font-bold text-[#0D1B2A]">{t.title}</p>
                    <p className="text-xs text-[#6B7A8D] leading-relaxed whitespace-pre-line mt-0.5">{t.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recommended route chip */}
            <div className="flex items-center gap-3 p-4 bg-[#0D1B2A] rounded-2xl">
              <div className="w-2 h-2 rounded-full bg-[#2BA8F5] animate-pulse flex-shrink-0" />
              <p className="text-sm text-white">
                <span className="text-[#2BA8F5] font-semibold">추천 경로:</span> KTX 오송역 → 1번 출구 → 무료 셔틀버스 → 행사장 (15분)
              </p>
            </div>
          </div>

          {/* Right: Contact info */}
          <div className="flex flex-col gap-7">
            <div>
              <SectionLabel>CONTACT</SectionLabel>
              <h2 className="text-4xl font-black text-[#0D1B2A] leading-none mt-2" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>문의 안내</h2>
            </div>

            <div className="flex flex-col gap-3">
              {contacts.map((c, i) => (
                <div key={i} className="flex items-center gap-4 p-5 bg-[#F4F7FA] rounded-2xl border border-transparent hover:border-[rgba(43,168,245,0.3)] transition-all duration-200">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[rgba(13,27,42,0.08)] flex items-center justify-center flex-shrink-0">
                    {c.icon}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[10px] text-[#6B7A8D] tracking-wider uppercase font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{c.label}</p>
                    <p className="text-sm font-semibold text-[#0D1B2A]">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* SNS quick links */}
            <div className="p-6 bg-[#EAF4FD] rounded-2xl border border-[rgba(43,168,245,0.2)] flex flex-col gap-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>SNS & 공식 채널</p>
                <p className="text-sm text-[#3A4A5C] mt-1 leading-relaxed">최신 소식과 실시간 업데이트는 공식 SNS 채널을 통해 확인하세요.</p>
              </div>
              <div className="flex gap-2 flex-wrap">
                {[
                  { label: "인스타그램", color: "bg-gradient-to-br from-[#f09433] to-[#bc1888]" },
                  { label: "유튜브", color: "bg-[#FF0000]" },
                  { label: "페이스북", color: "bg-[#1877F2]" },
                  { label: "블로그", color: "bg-[#03C75A]" },
                ].map(s => (
                  <a key={s.label} href="#" className={`${s.color} text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-150 hover:opacity-80 hover:shadow-md`} style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-8"><RunwayDivider /></div>

      {/* ── 03. FAQ Accordion ──────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="max-w-[860px] mx-auto">
            <div className="flex flex-col gap-2 mb-12">
              <SectionLabel>FAQ</SectionLabel>
              <h2 className="text-5xl font-black text-[#0D1B2A] leading-none" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>자주 묻는 질문</h2>
              <p className="text-sm text-[#6B7A8D] mt-1">궁금하신 점을 먼저 확인해보세요. 추가 문의는 운영본부로 연락해 주세요.</p>
            </div>

            <div className="flex flex-col gap-3">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={i}
                    className={`rounded-2xl border overflow-hidden transition-all duration-200 ${isOpen ? "border-[rgba(43,168,245,0.4)] shadow-[0_4px_20px_rgba(43,168,245,0.08)]" : "border-[rgba(13,27,42,0.09)] hover:border-[rgba(43,168,245,0.3)]"}`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-[#FAFBFC] transition-colors duration-150"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-sm font-black w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 ${isOpen ? "bg-[#2BA8F5] text-white" : "bg-[#EAF4FD] text-[#2BA8F5]"}`}
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          Q
                        </span>
                        <span className="text-sm font-semibold text-[#0D1B2A] leading-snug">{item.q}</span>
                      </div>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? "bg-[#2BA8F5] border-[#2BA8F5] rotate-180" : "border-[rgba(13,27,42,0.2)]"}`}>
                        <svg viewBox="0 0 16 16" fill="none" stroke={isOpen ? "white" : "#6B7A8D"} strokeWidth="1.5" className="w-3 h-3">
                          <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 bg-[#F8FBFF] border-t border-[rgba(43,168,245,0.1)]">
                        <div className="flex gap-4 pt-4">
                          <span className="text-sm font-black w-7 h-7 rounded-full bg-[#0D1B2A] text-white flex items-center justify-center flex-shrink-0 mt-0.5" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>A</span>
                          <p className="text-sm text-[#3A4A5C] leading-relaxed">{item.a}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Still have questions */}
            <div className="mt-10 p-7 bg-[#0D1B2A] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#2BA8F5] uppercase mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>STILL HAVE QUESTIONS?</p>
                <p className="text-white font-bold text-lg" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>원하는 답변을 찾지 못하셨나요?</p>
                <p className="text-sm text-[rgba(255,255,255,0.5)] mt-0.5">운영본부에 직접 문의해 주시면 빠르게 안내해 드립니다.</p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <PrimaryBtn className="px-5 py-3 text-xs whitespace-nowrap">
                  <Phone className="w-3.5 h-3.5" /> 전화 문의
                </PrimaryBtn>
                <OutlineBtn className="px-5 py-3 text-xs whitespace-nowrap bg-transparent text-white border-[rgba(255,255,255,0.2)] hover:bg-[rgba(255,255,255,0.08)]">
                  <Mail className="w-3.5 h-3.5" /> 이메일 문의
                </OutlineBtn>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

// ─── Placeholder Page ─────────────────────────────────────────────────────────

const PlaceholderPage = ({ title }: { title: string }) => (
  <section className="min-h-[60vh] flex items-center justify-center">
    <div className="text-center flex flex-col items-center gap-4">
      <SectionLabel>COMING SOON</SectionLabel>
      <h2 className="text-6xl font-black text-[#0D1B2A]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{title}</h2>
      <p className="text-sm text-[#6B7A8D]">해당 페이지는 준비 중입니다.</p>
    </div>
  </section>
);

// ─── AI CHATBOT ───────────────────────────────────────────────────────────────

type ChatMsg = { role: "bot" | "user"; text: string; time: string };

const BOT_AVATAR = (
  <div className="w-8 h-8 rounded-full bg-[#2BA8F5] flex items-center justify-center flex-shrink-0 shadow-sm">
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <circle cx="12" cy="8" r="3" />
      <path d="M6 20v-1a6 6 0 0 1 12 0v1" />
      <line x1="12" y1="11" x2="12" y2="14" />
      <path d="M8 18h8" />
    </svg>
  </div>
);

const QUICK_REPLIES = ["사전예약 방법", "오시는 길", "프로그램 일정", "열기구 탑승 조건", "단체 관람 신청"];

const BOT_RESPONSES: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["예약", "사전예약", "신청"],
    answer: "사전예약은 공식 홈페이지 [프로그램 > 예약신청] 메뉴에서 가능합니다.\n열기구·헬기 탑승 등 인기 체험은 선착순 마감되므로 서두르시는 걸 추천해요! 결제 완료 후 QR코드가 발급됩니다.",
  },
  {
    keywords: ["오시는", "교통", "셔틀", "ktx", "기차", "버스", "주차", "길"],
    answer: "행사장(오송항공스포츠파크)까지 오시는 방법입니다 ✈️\n\n• KTX/SRT 오송역 1번 출구 → 무료 셔틀버스 15분\n• 승용차: 청주IC 또는 오송IC 진출 후 15분\n• 청주공항 → 택시 약 20분\n\n주차 혼잡이 예상되므로 대중교통 이용을 추천드립니다!",
  },
  {
    keywords: ["프로그램", "체험", "일정"],
    answer: "2026 활주로축제 주요 프로그램을 안내해 드릴게요 🎈\n\n• 열기구 탑승 체험 (사전예약 필수)\n• 헬기 탑승 체험 (사전예약 필수)\n• 항공레저 에어쇼 (일 3회 무료 관람)\n• 드론 레이싱 체험 (현장 접수)\n• 야간 드론라이트쇼 (매일 19:30)\n\n더 자세한 일정은 [프로그램] 탭에서 확인하세요!",
  },
  {
    keywords: ["열기구", "탑승", "조건", "나이", "키", "신장"],
    answer: "열기구 탑승 조건을 안내해 드립니다 🎈\n\n• 신장 120cm 이상\n• 만 6세 이상 (보호자 동반 필수)\n• 임산부, 심장질환자 탑승 불가\n• 소요 시간: 약 15분\n• 정원: 회당 4인\n\n사전예약 마감 시 현장 대기도 가능하지만, 미리 예약하시길 권장드려요!",
  },
  {
    keywords: ["단체", "기업", "그룹"],
    answer: "20인 이상 단체 관람은 이메일(group@runway-festival.kr)로 신청하시면 됩니다.\n\n기업 부스 참가 신청 마감은 2026년 9월 1일이에요. 자세한 내용은 운영본부(043-000-0000)로 문의해 주세요!",
  },
  {
    keywords: ["헬기", "헬리콥터"],
    answer: "헬기 탑승 체험 안내입니다 🚁\n\n• 신장 140cm 이상, 만 12세 이상\n• 현직 조종사와 동승, 오송 상공 비행\n• 소요 시간: 약 10분\n• 정원: 회당 3인\n• 사전예약 필수 (조기 마감 가능)\n\n인기가 매우 높으니 서둘러 예약하세요!",
  },
  {
    keywords: ["드론", "라이트쇼", "야간"],
    answer: "드론라이트쇼는 매일 밤 19:30 B구역 메인무대에서 진행됩니다 🌟\n약 20분간 300대의 드론이 밤하늘을 수놓는 장관을 보실 수 있어요. 별도 예약 없이 자유 관람 가능합니다!",
  },
  {
    keywords: ["취소", "환불", "변경"],
    answer: "예약 취소·환불 정책입니다:\n\n• 체험일 3일 전까지: 100% 환불\n• 체험일 2일 전: 50% 환불\n• 체험 당일 취소: 환불 불가\n\n변경은 잔여 자리 있을 경우 1회 가능합니다. 공식 홈페이지 마이페이지 또는 운영본부(043-000-0000)로 문의해 주세요.",
  },
  {
    keywords: ["입장료", "비용", "가격", "무료", "유료"],
    answer: "기본 입장(에어쇼 관람·마켓·전시)은 무료입니다!\n\n유료 체험 프로그램:\n• 열기구 탑승: 1인 15,000원\n• 헬기 탑승: 1인 30,000원\n• 드론 레이싱 체험: 1인 5,000원\n\n가격은 변동될 수 있으니 예약 시 최종 확인해 주세요.",
  },
];

function getBotReply(input: string): string {
  const lower = input.toLowerCase();
  for (const r of BOT_RESPONSES) {
    if (r.keywords.some(k => lower.includes(k))) return r.answer;
  }
  return "죄송해요, 제가 정확히 이해하지 못했어요 😅\n아래 빠른 질문 버튼을 이용하시거나, 운영본부(043-000-0000)로 직접 문의해 주시면 더 정확하게 안내해 드릴 수 있습니다!";
}

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    { role: "bot", text: "안녕하세요! 활주로축제 AI 도우미입니다 ✈️\n예약, 교통, 프로그램 등 궁금한 점을 질문해 보세요!", time: nowTime() },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMsg = { role: "user", text: text.trim(), time: nowTime() };
    setMsgs(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs(prev => [...prev, { role: "bot", text: getBotReply(text), time: nowTime() }]);
      setTyping(false);
    }, 900);
  };

  return (
    <>
      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] flex flex-col rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(13,27,42,0.2)] border border-[rgba(43,168,245,0.2)]" style={{ height: "520px" }}>

          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 bg-[#0D1B2A] flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-[#2BA8F5] flex items-center justify-center shadow-[0_0_12px_rgba(43,168,245,0.5)]">
              <PlaneIcon className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white leading-none">활주로 AI 도우미</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#27AE60] animate-pulse" />
                <span className="text-[10px] text-[rgba(255,255,255,0.5)]" style={{ fontFamily: "'JetBrains Mono', monospace" }}>ONLINE</span>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="w-7 h-7 rounded-full flex items-center justify-center text-[rgba(255,255,255,0.4)] hover:text-white hover:bg-[rgba(255,255,255,0.08)] transition-all duration-150">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto bg-[#F8FBFF] px-4 py-4 flex flex-col gap-3">
            {msgs.map((m, i) => (
              <div key={i} className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                {m.role === "bot" && BOT_AVATAR}
                <div className={`flex flex-col gap-1 max-w-[78%] ${m.role === "user" ? "items-end" : "items-start"}`}>
                  <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user" ? "bg-[#2BA8F5] text-white rounded-tr-sm" : "bg-white text-[#0D1B2A] rounded-tl-sm border border-[rgba(13,27,42,0.08)] shadow-sm"}`}>
                    {m.text}
                  </div>
                  <span className="text-[10px] text-[#B0B8C4] px-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{m.time}</span>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {typing && (
              <div className="flex gap-2.5 items-end">
                {BOT_AVATAR}
                <div className="bg-white border border-[rgba(13,27,42,0.08)] rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex gap-1 items-center">
                  {[0, 1, 2].map(j => (
                    <span key={j} className="w-1.5 h-1.5 rounded-full bg-[#2BA8F5] animate-bounce" style={{ animationDelay: `${j * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}

            {/* Quick replies — show only at start */}
            {msgs.length === 1 && (
              <div className="flex flex-col gap-2 mt-1">
                <p className="text-[10px] text-[#6B7A8D] font-medium tracking-wider px-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>빠른 질문</p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_REPLIES.map(q => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="text-xs text-[#2BA8F5] bg-[#EAF4FD] border border-[rgba(43,168,245,0.3)] px-3 py-1.5 rounded-full hover:bg-[#2BA8F5] hover:text-white transition-all duration-150"
                      style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 px-4 py-3 bg-white border-t border-[rgba(13,27,42,0.08)] flex-shrink-0">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !e.shiftKey && send(input)}
              placeholder="궁금한 점을 질문하세요..."
              className="flex-1 bg-[#F4F7FA] rounded-full px-4 py-2.5 text-sm text-[#0D1B2A] placeholder:text-[#B0B8C4] focus:outline-none focus:ring-2 focus:ring-[rgba(43,168,245,0.3)] transition-all duration-150"
              style={{ fontFamily: "'Noto Sans KR', sans-serif" }}
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim() || typing}
              className="w-9 h-9 rounded-full bg-[#2BA8F5] flex items-center justify-center text-white flex-shrink-0 transition-all duration-150 hover:bg-[#1A98E8] hover:shadow-[0_4px_12px_rgba(43,168,245,0.4)] disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(43,168,245,0.4)] transition-all duration-300 active:scale-95 ${open ? "bg-[#0D1B2A] rotate-0" : "bg-[#2BA8F5] hover:bg-[#1A98E8] hover:shadow-[0_12px_40px_rgba(43,168,245,0.55)] hover:scale-105"}`}
        aria-label="AI 도우미 열기"
      >
        {open ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 10h.01M12 10h.01M16 10h.01" strokeWidth="2" />
          </svg>
        )}
        {/* Pulse ring when closed */}
        {!open && <span className="absolute inset-0 rounded-full bg-[#2BA8F5] animate-ping opacity-20" />}
      </button>
    </>
  );
};

// ─── Root ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [activePage, setActivePage] = useState<Page>("home");
  const [lang, setLang] = useState<"KR" | "EN">("KR");

  const handleNav = (page: Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#0D1B2A] overflow-x-hidden" style={{ fontFamily: "'Noto Sans KR', sans-serif" }}>
      <GNB active={activePage} onNav={handleNav} lang={lang} setLang={setLang} />
      {activePage === "home"     && <HomePage onNav={handleNav} />}
      {activePage === "festival" && <FestivalPage />}
      {activePage === "program"  && <ProgramPage />}
      {activePage === "access"   && <ContactPage onNav={handleNav} />}
      {activePage === "contact"  && <ContactPage onNav={handleNav} />}
      <Footer />
      <ChatBot />
    </div>
  );
}
