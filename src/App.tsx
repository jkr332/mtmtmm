import React, { useState, useEffect, useRef } from 'react';
import { CHARACTERS, SCHEDULES, LOCATIONS, Character } from './data';

const IntroScreen = ({ onStart }: { onStart: () => void }) => (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center overflow-hidden">
        <div className="w-full max-w-md px-8 text-center flex flex-col items-center relative z-10">
            <div className="w-full mb-8">
                <img 
                    src="https://mku1.uk/00/Bn1.webp" 
                    alt="Love in the Wild" 
                    className="w-full h-auto object-contain"
                />
            </div>
            
            <div className="mb-14 space-y-3">
                <h1 className="text-xl text-white font-medium tracking-tight">
                    크랙 대학교 공연예술학과
                </h1>
                <h2 className="text-lg text-hot-pink font-medium tracking-wider">
                    2026 신입생 MT
                </h2>
            </div>
            
            <button 
                onClick={onStart}
                className="w-40 py-3 rounded-full border border-white/20 bg-[#111] text-white text-sm font-medium hover:bg-white/10 hover:border-hot-pink/50 transition-all duration-300"
            >
                입장하기
            </button>
        </div>

        <div className="absolute bottom-12 w-full text-center">
            <p className="text-[10px] text-[#444]">
                ※ 본 시뮬레이션은 과도한 도파민을 유발할 수 있습니다.
            </p>
        </div>
    </div>
);

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    if (!isVisible) return null;

    return (
        <button 
            onClick={scrollToTop}
            className="fixed bottom-20 right-4 z-50 p-3 rounded-full bg-gold/90 text-black shadow-[0_0_15px_rgba(255,215,0,0.5)] border border-white/20 hover:scale-110 transition-all duration-300 fade-in"
            aria-label="Scroll to top"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
        </button>
    );
};

const TabBar = ({ activeTab, setTab, isBgmPlaying, toggleBgm }: any) => {
    const tabs = [
        { id: 'intro', label: '소개', icon: '✨' },
        { id: 'schedule', label: '일정', icon: '📅' },
        { id: 'char', label: '등장인물', icon: '🦁' },
        { id: 'place', label: '장소', icon: '📍' },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#1a050a]/90 backdrop-blur-md border-t-2 border-hot-pink flex items-center z-40 pb-safe px-2">
            <div className="flex-1 flex justify-around items-center h-full">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setTab(tab.id)}
                        className={`flex flex-col items-center justify-center w-full h-full transition-all duration-300 ${activeTab === tab.id ? 'text-gold scale-110 drop-shadow-[0_0_5px_rgba(255,215,0,0.5)]' : 'text-gray-400 hover:text-pink-300'}`}
                    >
                        <span className="text-xl mb-1">{tab.icon}</span>
                        <span className={`text-[10px] font-bold ${activeTab === tab.id ? 'font-black' : 'font-medium'}`}>{tab.label}</span>
                    </button>
                ))}
            </div>
            
            <div className="w-px h-8 bg-white/10 mx-1"></div>
            <button
                onClick={toggleBgm}
                className={`flex flex-col items-center justify-center w-14 h-full transition-all duration-300 ${isBgmPlaying ? 'text-hot-pink' : 'text-gray-500'}`}
            >
                <span className={`text-xl mb-1 ${isBgmPlaying ? 'animate-pulse-fast' : ''}`}>
                    {isBgmPlaying ? '🎵' : '🔇'}
                </span>
                <span className="text-[10px] font-bold">BGM</span>
            </button>
        </div>
    );
};

const Introduction = () => (
    <div className="p-6 pb-24 fade-in space-y-8">
        <div className="relative overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-b from-[#1a1a1a] to-black shadow-[0_0_20px_rgba(255,215,0,0.15)] p-8 text-center mt-4">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-70"></div>
            
            <h2 className="text-4xl font-black mb-3 tracking-widest drop-shadow-2xl text-white">
                크랙 대학교
            </h2>
            
            <div className="inline-block px-4 py-1.5 bg-white/10 rounded-full border border-white/10 mb-6 backdrop-blur-sm">
                <p className="text-xs text-gold font-bold tracking-wide">서울 강남의 중심, 파격의 상징</p>
            </div>

            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent mb-6"></div>

            <p className="text-sm leading-7 text-gray-200 font-medium break-keep">
                <span className="text-gold font-bold">"Break the Rules"</span>라는 슬로건 아래,<br/>
                기존의 틀을 깨는 창의적인 인재를 양성하는<br/>
                명문 사립 대학입니다.
            </p>
        </div>

        <div className="space-y-3">
            <h3 className="text-xl font-black text-white flex items-center font-jua">
                <span className="text-2xl mr-2">🏫</span>
                캠퍼스 문화
            </h3>
            <div className="glass-card p-5 rounded-xl border-hot-pink/30">
                <h4 className="text-sm font-bold text-gold mb-2">자유와 경쟁의 공존</h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                    익명 커뮤니티 <strong className="text-white">'에타'</strong>에서는 실시간으로 가십과 여론 조작이 일어나는 정보의 전쟁터입니다.
                </p>
            </div>
        </div>

        <div className="space-y-3">
            <h3 className="text-xl font-black text-white flex items-center font-jua">
                <span className="text-2xl mr-2">🎭</span>
                공연예술학과
            </h3>
            <div className="grid gap-3">
                <div className="glass-card p-5 rounded-xl border-hot-pink/30">
                    <h4 className="text-sm font-bold text-hot-pink mb-2">엄격한 위계질서</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">
                        "선배님" 호칭은 필수. 지시에 절대복종하는 불문율이 지배하는 세계.
                    </p>
                </div>
                <div className="glass-card p-5 rounded-xl border-hot-pink/30">
                    <h4 className="text-sm font-bold text-hot-pink mb-2">실력 지상주의</h4>
                    <p className="text-xs text-gray-300 leading-relaxed">
                        재능은 선망의 대상이자, 동시에 질투와 견제의 먹잇감이 됩니다.
                    </p>
                </div>
            </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="text-center mb-2">
                <span className="text-3xl font-black text-white text-outline font-jua">MAIN EVENT</span>
            </div>
            
            <div className="bg-gradient-to-br from-hot-pink/20 to-purple-900/40 p-6 rounded-3xl border-2 border-hot-pink/50 relative overflow-hidden shadow-[0_0_20px_rgba(255,20,147,0.2)]">
                <div className="absolute -top-2 -right-2 text-6xl opacity-20 rotate-12">👑</div>
                <h4 className="text-xl font-black text-white mb-4 flex items-center justify-center font-jua">
                    MT: 동물의 왕국 <span className="text-2xl ml-2">🦁</span>
                </h4>
                
                <div className="space-y-4">
                    <div className="bg-black/30 p-3 rounded-lg">
                        <span className="text-xs font-bold text-gold block mb-1">👀 탐색과 권력</span>
                        <p className="text-xs text-gray-300 leading-relaxed">
                            선배들은 '쓸만한 후배'와 '매력적인 이성'을 물색합니다. 단순한 친목이 아닌 정치의 장.
                        </p>
                    </div>
                    <div className="bg-black/30 p-3 rounded-lg">
                        <span className="text-xs font-bold text-hot-pink block mb-1">💋 욕망의 해방구</span>
                        <p className="text-xs text-gray-300 leading-relaxed">
                            술과 밤이 깊어지면 이성은 마비됩니다. 노골적인 스킨십과 유혹이 난무하는 '동물의 왕국' 개장.
                        </p>
                    </div>
                </div>
                
                <div className="mt-6 text-center">
                    <p className="font-jua text-sm text-white drop-shadow-md">
                        "당신은 이 정글에서<br/>어떤 포지션을 차지하시겠습니까?"
                    </p>
                </div>
            </div>
        </div>

        <div className="space-y-3 pt-2">
            <div className="glass-card p-5 rounded-xl bg-red-900/20 border border-red-500/40">
                <h4 className="text-sm font-bold text-red-400 mb-2 flex items-center">
                    🔥 익명 커뮤니티 '에타'
                </h4>
                <div className="mb-3">
                    <p className="text-xs text-gray-300 leading-relaxed mb-1">
                        학교의 모든 소문이 시작되고 끝나는 곳.
                    </p>
                    <p className="text-xs text-gray-400 leading-relaxed">
                        익명이라는 가면 뒤에 숨어 고수위 발언과 적나라한 욕망을 배출하는 대나무숲이자 가십의 중심지입니다.
                    </p>
                </div>
                <div className="bg-black/40 p-3 rounded border border-white/5 relative">
                    <span className="absolute -top-2 -left-1 text-lg">💬</span>
                    <p className="text-xs text-gray-300 italic pl-4">"오늘 MT 수영장에서 걔네 둘이 사라지던데... 내가 본 거 맞지? ㅋㅋㅋ"</p>
                </div>
            </div>
        </div>
    </div>
);

const Schedule = () => (
    <div className="p-6 pb-24 fade-in">
        <h2 className="text-3xl font-black font-jua mb-8 flex items-center text-white">
            <span className="text-3xl mr-2">📅</span>
            MT 일정표
        </h2>
        <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-hot-pink before:to-purple-900">
            {SCHEDULES.map((item, idx) => (
                <div key={idx} className="relative pl-12">
                    <div className="absolute left-[10px] top-1 w-5 h-5 rounded-full bg-black border-4 border-gold z-10"></div>
                    <div className="glass-panel p-5 rounded-xl border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-2 opacity-10 text-4xl group-hover:scale-110 transition-transform">🐾</div>
                        <span className="inline-block px-2 py-1 bg-hot-pink/20 text-hot-pink text-xs font-bold rounded mb-2">{item.day}</span>
                        <h3 className="text-lg font-bold text-white mb-3 font-jua">{item.title}</h3>
                        <ul className="space-y-2">
                            {item.events.map((event, eIdx) => (
                                <li key={eIdx} className="text-sm text-gray-300 flex items-start">
                                    <span className="mr-2 text-gold">✔</span>
                                    {event}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const CharacterModal = ({ char, onClose }: { char: Character | null, onClose: () => void }) => {
    const [viewIndex, setViewIndex] = useState<number | null>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (viewIndex === null) return;
            if (e.key === 'Escape') setViewIndex(null);
            if (e.key === 'ArrowLeft') showPrev(e);
            if (e.key === 'ArrowRight') showNext(e);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [viewIndex, char]);

    const showPrev = (e?: React.MouseEvent | KeyboardEvent) => {
        e?.stopPropagation();
        if (char && char.gallery) {
            setViewIndex((prev) => prev !== null ? (prev - 1 + char.gallery!.length) % char.gallery!.length : 0);
        }
    };

    const showNext = (e?: React.MouseEvent | KeyboardEvent) => {
        e?.stopPropagation();
        if (char && char.gallery) {
            setViewIndex((prev) => prev !== null ? (prev + 1) % char.gallery!.length : 0);
        }
    };

    if (!char) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md sm:p-4 animate-in fade-in duration-200" onClick={onClose}>
            <div className="bg-[#121212] w-full max-w-sm sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden border-t-2 sm:border-2 border-hot-pink shadow-[0_0_30px_rgba(255,20,147,0.3)] relative h-[92vh] sm:h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white border border-white/20">✕</button>
                
                <div className="relative h-[45%] flex-shrink-0">
                    <img src={char.img} alt={char.name} className="w-full h-full object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                        <h2 className="text-4xl font-black text-white font-jua drop-shadow-lg">{char.name} <span className="text-2xl text-hot-pink">{char.age}</span></h2>
                        <p className="text-gold font-medium text-lg drop-shadow-md">{char.major}</p>
                    </div>
                </div>
                
                <div className="p-6 space-y-6 overflow-y-auto hide-scrollbar bg-[#1a050a] flex-1 pb-safe">
                    <div className="space-y-3 mb-5">
                        <div className="flex flex-wrap gap-2">
                            {char.tags.map(tag => (
                                <span key={tag} className="px-2 py-1 bg-hot-pink/10 border border-hot-pink/30 rounded text-xs text-pink-200 font-bold">{tag}</span>
                            ))}
                        </div>
                        <p className="text-gray-200 text-sm leading-relaxed font-light border-l-2 border-hot-pink pl-3">
                            "{char.desc}"
                        </p>
                    </div>
                    
                    {char.info ? (
                        <div className="space-y-5">
                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <h4 className="text-gold text-sm font-bold mb-3 flex items-center">✨ Appearance & Style</h4>
                                <div className="space-y-3">
                                    <div>
                                        <span className="text-[10px] text-gray-500 block mb-1">외형</span>
                                        <p className="text-xs text-gray-200 leading-relaxed">{char.info.appearance}</p>
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-gray-500 block mb-1">패션</span>
                                        <p className="text-xs text-gray-200 leading-relaxed">{char.info.outfit}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <h4 className="text-gold text-sm font-bold mb-3 flex items-center">🧠 Personality</h4>
                                <div className="space-y-3">
                                    <p className="text-xs text-gray-200 leading-relaxed">{char.info.personality}</p>
                                    <div>
                                        <span className="text-[10px] text-gray-500 block mb-1">Voice</span>
                                        <p className="text-xs text-gray-300 italic">"{char.info.voice}"</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <h4 className="text-gold text-sm font-bold mb-3 flex items-center">💘 Preferences</h4>
                                <div className="grid grid-cols-2 gap-3 mb-3">
                                    <div>
                                        <span className="text-[10px] text-green-400 block mb-1">Likes</span>
                                        <div className="flex flex-wrap gap-1">
                                            {char.info.likes.map(l => <span key={l} className="text-[10px] bg-green-900/30 text-green-300 px-1.5 py-0.5 rounded">{l}</span>)}
                                        </div>
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-red-400 block mb-1">Dislikes</span>
                                        <div className="flex flex-wrap gap-1">
                                            {char.info.dislikes.map(l => <span key={l} className="text-[10px] bg-red-900/30 text-red-300 px-1.5 py-0.5 rounded">{l}</span>)}
                                        </div>
                                    </div>
                                </div>
                                 <div>
                                    <span className="text-[10px] text-hot-pink block mb-1">Ideal Type</span>
                                    <p className="text-xs text-gray-200">{char.info.idealType}</p>
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                 <h4 className="text-gold text-sm font-bold mb-3 flex items-center">🔒 Secret & Private</h4>
                                 <div className="space-y-3">
                                    <div>
                                        <span className="text-[10px] text-purple-400 block mb-1">Hidden Trait</span>
                                        <p className="text-xs text-gray-200 leading-relaxed">{char.info.secret}</p>
                                    </div>
                                     <div>
                                        <span className="text-[10px] text-gray-500 block mb-1">Background</span>
                                        <p className="text-xs text-gray-200 leading-relaxed">{char.info.background}</p>
                                    </div>
                                 </div>
                            </div>

                             <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                                <h4 className="text-hot-pink text-sm font-bold mb-2 flex items-center">💋 Romance & Values</h4>
                                <p className="text-xs text-gray-200 leading-relaxed">{char.info.romance}</p>
                             </div>

                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                                <p className="text-[10px] text-gray-500 mb-1">외형</p>
                                <p className="text-xs text-white">{char.detail.type}</p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                                <p className="text-[10px] text-gray-500 mb-1">성격</p>
                                <p className="text-xs text-white">{char.detail.mbti}</p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-xl border border-white/5 col-span-2">
                                <p className="text-[10px] text-gray-500 mb-1">이상형</p>
                                <p className="text-xs text-hot-pink font-bold">{char.detail.like}</p>
                            </div>
                            <div className="bg-white/5 p-3 rounded-xl border border-white/5 col-span-2 flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] text-gray-500 mb-1">연애 경험</p>
                                    <p className="text-xs text-white">{char.detail.history}</p>
                                </div>
                                <span className="text-xl">💘</span>
                            </div>
                        </div>
                    )}

                    <div>
                        <h3 className="text-lg font-bold text-white font-jua mb-3 flex items-center mt-6">
                            📸 시크릿 갤러리
                        </h3>
                        <div className="grid grid-cols-4 gap-2">
                            {char.gallery && char.gallery.map((imgUrl, idx) => (
                                <div 
                                    key={idx} 
                                    className="aspect-square rounded-lg overflow-hidden border border-white/10 cursor-pointer hover:border-hot-pink transition-all"
                                    onClick={() => setViewIndex(idx)}
                                >
                                    <img src={imgUrl} className="w-full h-full object-cover" alt="gallery" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {viewIndex !== null && char.gallery && (
                <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setViewIndex(null)}>
                    <button className="absolute top-4 right-4 text-white text-3xl z-[72]">&times;</button>
                    
                    <button 
                        onClick={showPrev}
                        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-[72] p-4 text-white hover:text-hot-pink transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </button>

                    <img 
                        src={char.gallery[viewIndex]} 
                        className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl shadow-pink-500/20 z-[71]" 
                        onClick={e => e.stopPropagation()} 
                        alt="Gallery View"
                    />

                    <button 
                        onClick={showNext}
                        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-[72] p-4 text-white hover:text-hot-pink transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </button>

                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-black/50 px-3 py-1 rounded-full border border-white/20 text-white text-xs z-[72]">
                        {viewIndex + 1} / {char.gallery.length}
                    </div>
                </div>
            )}
        </div>
    );
};

const Characters = () => {
    const [selectedChar, setSelectedChar] = useState<Character | null>(null);

    return (
        <div className="p-4 pb-24 fade-in">
            <div className="flex justify-between items-end mb-6 px-2">
                <h2 className="text-3xl font-black text-white font-jua">참가자 프로필 <span className="text-hot-pink">♥</span></h2>
                <span className="text-xs text-gray-500 font-bold border border-gray-700 px-2 py-1 rounded-full">총 {CHARACTERS.length}명</span>
            </div>
            
            <div className="grid grid-cols-1 gap-5">
                {CHARACTERS.map((char) => (
                    <div 
                        key={char.id} 
                        onClick={() => setSelectedChar(char)}
                        className="group cursor-pointer"
                    >
                        <div className="relative aspect-[7/5] rounded-xl overflow-hidden border-2 border-transparent group-hover:border-hot-pink transition-all shadow-lg mb-3">
                            <img 
                                src={char.img} 
                                alt={char.name} 
                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                            <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm group-hover:bg-hot-pink/80 transition-all duration-300 border border-white/10">
                                 <span className="text-lg">🔍</span>
                                 <span className="text-[10px] font-black text-white tracking-widest">VIEW</span>
                            </div>
                        </div>
                        
                        <div className="glass-card p-4 rounded-xl border-l-4 border-hot-pink flex justify-between items-center">
                            <div>
                                <div className="flex items-baseline gap-2 mb-1">
                                    <h3 className="text-xl font-bold text-white font-jua">{char.name}</h3>
                                    <span className="text-xs text-hot-pink font-bold">{char.age}</span>
                                </div>
                                <p className="text-xs text-gray-400 mb-2">{char.major}</p>
                                <div className="flex gap-1 flex-wrap">
                                    {char.tags.slice(0, 3).map(tag => (
                                        <span key={tag} className="text-[10px] text-gray-300 bg-white/10 px-1.5 py-0.5 rounded">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <CharacterModal char={selectedChar} onClose={() => setSelectedChar(null)} />
        </div>
    );
};

const Location = () => (
    <div className="p-5 pb-24 fade-in space-y-8">
         <div className="mb-6 px-1 border-b border-white/10 pb-4">
            <h2 className="text-3xl font-black text-white font-jua">주요 장소 📍</h2>
            <p className="text-xs text-gray-400 mt-2">본능이 깨어나는 공간들</p>
        </div>

        {LOCATIONS.map((loc, idx) => (
            <div key={idx} className="space-y-4">
                <div className="flex items-start">
                    <span className="text-2xl mr-2 mt-0.5 shadow-gold drop-shadow-md">{loc.icon}</span>
                    <div>
                        <h3 className="text-xl font-bold text-white font-jua text-glow">{loc.title}</h3>
                        {loc.address && <p className="text-xs text-gray-400 mt-1 leading-relaxed pl-1 border-l-2 border-gray-700 ml-1">{loc.address}</p>}
                    </div>
                </div>

                <div className="grid gap-3 pl-2">
                    {loc.sections && loc.sections.map((section, sIdx) => (
                        <div key={sIdx} className="glass-panel rounded-xl overflow-hidden border-hot-pink/20">
                            {section.subtitle && (
                                <div className="px-4 py-2 bg-gradient-to-r from-hot-pink/10 to-transparent border-b border-white/5">
                                    <span className="text-xs font-black text-hot-pink">{section.subtitle}</span>
                                </div>
                            )}
                            <div className="divide-y divide-white/5">
                                {section.items.map((item, iIdx) => (
                                    <div key={iIdx} className="p-4 hover:bg-white/5 transition-colors">
                                        {item.name && <h4 className="text-sm font-bold text-gray-100 mb-1 flex items-center">
                                            <span className="w-1 h-1 bg-gold rounded-full mr-2"></span>
                                            {item.name}
                                        </h4>}
                                        <p className="text-xs text-gray-400 leading-relaxed pl-3">{item.desc}</p>
                                        {item.sub && (
                                             <div className="mt-2 ml-3 p-2 bg-black/40 rounded border border-gold/30">
                                                <span className="text-[10px] text-gold block font-bold">💡 Secret Tip</span>
                                                <p className="text-[10px] text-gray-300">{item.sub.split(': ')[1] || item.sub}</p>
                                             </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        ))}
    </div>
);

export default function App() {
    const [showIntro, setShowIntro] = useState(true);
    const [activeTab, setActiveTab] = useState('intro');
    const [isBgmPlaying, setIsBgmPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        const audio = new Audio('https://mku1.uk/G/Sneaky.mp3');
        audio.loop = true;
        audio.volume = 0.5;
        audioRef.current = audio;

        return () => {
            audio.pause();
            audioRef.current = null;
        };
    }, []);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [activeTab]);

    const toggleBgm = () => {
        if (!audioRef.current) return;
        
        if (isBgmPlaying) {
            audioRef.current.pause();
            setIsBgmPlaying(false);
        } else {
            audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
            setIsBgmPlaying(true);
        }
    };

    const handleStart = () => {
        setShowIntro(false);
        if (audioRef.current) {
            audioRef.current.play()
                .then(() => setIsBgmPlaying(true))
                .catch(e => console.log("Auto-play blocked, waiting for interaction:", e));
        }
    };

    if (showIntro) {
        return <IntroScreen onStart={handleStart} />;
    }

    return (
        <div className="min-h-screen pb-safe bg-[#050505]">
            <main className="pt-6 min-h-screen max-w-lg mx-auto">
                {activeTab === 'intro' && <Introduction />}
                {activeTab === 'schedule' && <Schedule />}
                {activeTab === 'char' && <Characters />}
                {activeTab === 'place' && <Location />}
            </main>

            <ScrollToTop />

            <div className="max-w-lg mx-auto">
                <TabBar 
                    activeTab={activeTab} 
                    setTab={setActiveTab} 
                    isBgmPlaying={isBgmPlaying}
                    toggleBgm={toggleBgm}
                />
            </div>
        </div>
    );
}
