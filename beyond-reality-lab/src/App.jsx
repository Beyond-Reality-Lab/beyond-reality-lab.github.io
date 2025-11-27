import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, Brain, Eye, Hand, Globe, Mail, 
  ExternalLink, ChevronDown, MapPin, Navigation, 
  Users, Building2, Lightbulb, Calendar, HelpCircle 
} from 'lucide-react';

/* Beyond Reality Lab Website 
  Updated based on persona-based feedback
*/

// ▼ 画像を使用する場合は、ここにimport文を追加し、下の変数(visionImagesなど)で使ってください
import matsumotoImg from './assets/matsumoto.jpg';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visionSlideIndex, setVisionSlideIndex] = useState(0);

  // Vision Slideshow Images (Placeholder URLs)
  // ※手持ちの画像がある場合は、importした変数を配列に入れてください
  const visionImages = [
    "https://images.unsplash.com/photo-1614726365723-49cfae96c4b4?q=80&w=1000&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop", 
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop"
  ];

  // Slideshow Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setVisionSlideIndex((prev) => (prev + 1) % visionImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [visionImages.length]);

  // Scroll Spy & Navbar Style
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'vision', 'research', 'students', 'industry', 'people', 'publications', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust detection area
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'research', label: 'Research' },
    { id: 'students', label: 'For Students' }, // New
    { id: 'industry', label: 'For Industry' }, // New
    { id: 'people', label: 'People' },
    { id: 'publications', label: 'Publications' },
    { id: 'contact', label: 'Access / Contact' },
  ];

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800 py-3 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-bold text-xl tracking-tighter flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
              <span className="text-white text-lg">B</span>
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden sm:inline-block">
              Beyond Reality Lab
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 sm:hidden">
              BR Lab
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 relative group ${activeSection === item.id ? 'text-cyan-400' : 'text-slate-400 hover:text-white'}`}
              >
                {item.label}
                <span className={`absolute -bottom-2 left-0 w-full h-0.5 bg-cyan-400 transform origin-left transition-transform duration-300 ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'}`}></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-4 shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-left text-lg font-medium text-slate-300 hover:text-cyan-400 py-2 border-b border-slate-800 last:border-0"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0">
          <BackgroundCanvas />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/50 to-slate-950 pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-purple-900/20 pointer-events-none mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="mb-6 inline-block">
            <span className="py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-xs font-bold tracking-widest uppercase backdrop-blur-sm animate-pulse">
              University of Tsukuba
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 text-white leading-tight">
            <span className="block mb-2 md:mb-0">HACK</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-purple-500 blur-sm absolute select-none opacity-50 animate-pulse">PERCEPTION</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-purple-500 relative">PERCEPTION</span>
          </h1>
          
          {/* General Audience Friendly Description */}
          <p className="text-lg md:text-2xl text-white font-medium mb-4 max-w-3xl mx-auto">
             人の感覚や行動を理解し、拡張する
          </p>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            VRやHCIの技術を用いて「現実とは何か」を問い直し、物理的な制約（空間・時間・身体）から解き放たれた新しい体験を実装します
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('research')}
              className="px-8 py-4 bg-white text-slate-950 font-bold rounded hover:bg-cyan-50 transition-colors flex items-center gap-2 group shadow-lg shadow-cyan-900/20"
            >
              Our Research <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('students')}
              className="px-8 py-4 bg-slate-800/50 border border-slate-600 text-white font-medium rounded hover:border-cyan-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors"
            >
              For Students
            </button>
            <button 
              onClick={() => scrollToSection('industry')}
              className="px-8 py-4 bg-slate-800/50 border border-slate-600 text-white font-medium rounded hover:border-orange-400 hover:text-orange-400 hover:bg-slate-800 transition-colors"
            >
              For Industry
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
          <ChevronDown className="w-8 h-8" />
        </div>
      </section>

      {/* News Banner */}
      <div className="bg-slate-900 border-y border-slate-800 py-3 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-4">
          <span className="text-cyan-400 font-bold text-sm whitespace-nowrap">LATEST NEWS</span>
          <div className="flex-1 overflow-hidden relative h-6">
            <div className="animate-marquee whitespace-nowrap text-slate-400 text-sm absolute">
              <span className="mr-8">2025.12.01 研究室ウェブサイトを公開しました。</span>
              <span className="mr-8">2025.04.01 筑波大学 システム情報系に松本啓吾研究室が発足しました。</span>
            </div>
          </div>
        </div>
      </div>

      {/* Vision Section */}
      <section id="vision" className="py-24 bg-slate-950 relative">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader title="VISION" subtitle="Why we go 'Beyond Reality'?" />

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <p className="text-2xl font-light leading-relaxed text-slate-200">
                私たちは、<span className="text-cyan-400 font-medium">「人間が現実をどう知覚しているか」</span>という根源的な問いに挑み、物理的な制約を乗り越える新しい体験を創出する研究室です。
              </p>
              <div className="space-y-4">
                <div className="p-6 bg-slate-900/50 border-l-4 border-purple-500 rounded-r">
                  <h3 className="text-xl font-bold text-white mb-2">Computational Perception</h3>
                  <p className="text-slate-400">
                    人間の知覚メカニズムを数理的にモデリングし、脳が「現実」と認識するプロセスを解明します。
                  </p>
                </div>
                <div className="p-6 bg-slate-900/50 border-l-4 border-orange-500 rounded-r">
                  <h3 className="text-xl font-bold text-white mb-2">Engineering Intervention</h3>
                  <p className="text-slate-400">
                    モデルに基づき、VR/HCI技術で工学的に介入。脳が信じ込むような強力な「錯覚」を実装します。
                  </p>
                </div>
              </div>
            </div>
            
            {/* Vision Slideshow */}
            <div className="relative h-96 w-full rounded-2xl overflow-hidden group bg-slate-900 border border-slate-800 shadow-2xl">
              {visionImages.map((img, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === visionSlideIndex ? 'opacity-40' : 'opacity-0'}`}
                >
                  <img src={img} alt="Vision Concept" className="w-full h-full object-cover mix-blend-luminosity" />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 to-transparent z-0"></div>
              
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                 <div className="relative w-48 h-48">
                    <div className="absolute inset-0 border-2 border-slate-600 rounded-full animate-ping opacity-20"></div>
                    <div className="absolute inset-4 border border-cyan-500/50 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Brain className="w-16 h-16 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                    </div>
                 </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/90 to-transparent z-20">
                <p className="text-sm text-cyan-400 font-mono flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  System: Neural_Reality_Override_v1.0
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeader title="RESEARCH" subtitle="Projects & Themes" />

          <div className="grid lg:grid-cols-3 gap-8">
            <ProjectCard 
              icon={<Globe className="w-8 h-8 text-cyan-400" />}
              title="Spatial Perception Hacking"
              subtitle="空間知覚のハッキング"
              description="狭い物理空間で、無限のVR空間を歩き回る技術（Redirected Walking）などを研究しています。視覚・触覚・前庭感覚を操作し、脳の空間認識をハックします。"
              application="【応用】家庭用VRでの広大なフィールド移動、リハビリテーション"
              tags={["Redirected Walking", "Cross-modal", "Haptics"]}
              color="cyan"
            />
            <ProjectCard 
              icon={<Hand className="w-8 h-8 text-orange-400" />}
              title="Augmented Embodiment"
              subtitle="身体性の拡張"
              description="アバタの手足の動きを操作することで、人間が本来持っていない身体能力（伸びる腕、分裂する手など）を獲得させる研究です。身体図式の変容メカニズムを探ります。"
              application="【応用】遠隔ロボット操作の効率化、メタバースでの身体能力拡張"
              tags={["Redirected Hand", "Avatar", "Body Schema"]}
              color="orange"
            />
            <ProjectCard 
              icon={<Brain className="w-8 h-8 text-purple-400" />}
              title="Computational Modeling"
              subtitle="知覚の計算モデル"
              description="人間がどのように世界を知覚・予測しているかを数理モデル化（自由エネルギー原理など）します。経験則ではなく、理論に基づいた強力な錯覚生成手法を構築します。"
              application="【応用】酔わないVR移動手法の最適化、UI/UXの自動最適化"
              tags={["Free Energy Principle", "Psychophysics", "Optimization"]}
              color="purple"
            />
          </div>
        </div>
      </section>

      {/* NEW: For Students Section */}
      <section id="students" className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-cyan-900/30 rounded-lg">
              <Users className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">For Students</h2>
              <p className="text-slate-400">配属を希望する学生の皆さんへ</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                Lab Life (活動イメージ)
              </h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li className="flex gap-2"><span className="text-cyan-400">●</span> <b>コアタイムなし:</b> 研究は自主性を重んじます。成果が出れば自分のペースでOK。</li>
                <li className="flex gap-2"><span className="text-cyan-400">●</span> <b>全体ゼミ (週1回):</b> 進捗報告や論文紹介を行います。</li>
                <li className="flex gap-2"><span className="text-cyan-400">●</span> <b>1on1 (随時):</b> 教員と個別にディスカッションする時間を大切にしています。</li>
                <li className="flex gap-2"><span className="text-cyan-400">●</span> <b>開発と実験:</b> Unityでの実装や実験が活動の中心です。</li>
              </ul>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl">
               <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-orange-400" />
                Skills & Mindset
              </h3>
              <ul className="space-y-3 text-slate-300 text-sm">
                <li className="flex gap-2"><span className="text-orange-400">●</span> <b>歓迎スキル:</b> Unity (C#), Python, R, 電子工作, 3Dモデリング</li>
                <li className="flex gap-2"><span className="text-orange-400">●</span> <b>知的好奇心:</b> 「人間」への興味と「技術」への探求心があること</li>
                <li className="flex gap-2"><span className="text-orange-400">●</span> <b>自走力:</b> 未知の問題に対して、自分で調べて手を動かせること</li>
              </ul>
            </div>
          </div>

          {/* Q&A Accordion Style (Simplified) */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
               <HelpCircle className="w-5 h-5 text-purple-400" /> Q & A
            </h3>
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800">
              <h4 className="font-bold text-white mb-2">Q. プログラミングに自信がありませんが大丈夫ですか？</h4>
              <p className="text-slate-400 text-sm">A. 配属後に学ぶ意欲があれば大丈夫です。ただし、研究では必ず実装が必要になるため、自ら学習する姿勢が不可欠です。</p>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-800">
              <h4 className="font-bold text-white mb-2">Q. 文系出身や心理学専攻でも応募できますか？</h4>
              <p className="text-slate-400 text-sm">A. はい、歓迎します。当研究室は心理物理学的な実験手法も重視しているため、実験計画や統計解析の知識は大いに役立ちます。</p>
            </div>
          </div>

          <div className="mt-8 text-center">
             <a href="#contact" className="inline-block px-8 py-3 bg-cyan-900/50 text-cyan-300 border border-cyan-700 rounded-full hover:bg-cyan-900 transition-colors font-bold text-sm">
                研究室見学・面談を申し込む
             </a>
          </div>
        </div>
      </section>

      {/* NEW: For Industry Section */}
      <section id="industry" className="py-24 bg-slate-900">
        <div className="max-w-5xl mx-auto px-6">
           <div className="flex items-center gap-4 mb-12">
            <div className="p-3 bg-orange-900/30 rounded-lg">
              <Building2 className="w-8 h-8 text-orange-400" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">For Industry</h2>
              <p className="text-slate-400">企業の皆様へ（共同研究・技術相談）</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-white mb-4 border-l-4 border-orange-500 pl-4">
                想定される応用分野
              </h3>
              <p className="text-slate-300 mb-6 leading-relaxed">
                当研究室の「知覚操作」「身体性拡張」技術は、エンターテインメントに限らず、幅広い産業分野への応用が可能です。
              </p>
              <ul className="grid gap-3">
                {[
                  "メタバース・VR空間での移動インターフェース",
                  "遠隔操作ロボット・重機の操作性向上",
                  "リハビリテーション・運動トレーニング",
                  "錯覚を利用した新しいアミューズメント体験",
                  "触覚フィードバックデバイスの評価・開発"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 bg-slate-800 p-3 rounded text-sm text-slate-200">
                    <ArrowRight className="w-4 h-4 text-orange-400 flex-shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-4 border-l-4 border-cyan-500 pl-4">
                産学連携の流れ
              </h3>
              <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-700">
                <div className="relative pl-10">
                  <div className="absolute left-0 top-0 w-7 h-7 bg-slate-800 border-2 border-cyan-500 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                  <h4 className="font-bold text-white">お問い合わせ・技術相談</h4>
                  <p className="text-sm text-slate-400 mt-1">まずはメールにてご連絡ください。オンラインでのカジュアルな面談も可能です。</p>
                </div>
                <div className="relative pl-10">
                  <div className="absolute left-0 top-0 w-7 h-7 bg-slate-800 border-2 border-cyan-500 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                  <h4 className="font-bold text-white">テーマ検討・リソース確認</h4>
                  <p className="text-sm text-slate-400 mt-1">貴社の課題と当研究室のシーズ（技術・知見）がマッチするか検討します。</p>
                </div>
                <div className="relative pl-10">
                  <div className="absolute left-0 top-0 w-7 h-7 bg-slate-800 border-2 border-cyan-500 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                  <h4 className="font-bold text-white">共同研究契約の締結</h4>
                  <p className="text-sm text-slate-400 mt-1">筑波大学の産学連携本部を通じ、契約書・NDAなどを締結し研究を開始します。</p>
                </div>
              </div>
              <div className="mt-8">
                 <a href="#contact" className="text-orange-400 font-bold hover:underline flex items-center gap-2">
                    お問い合わせはこちら <ArrowRight className="w-4 h-4" />
                 </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* People Section */}
      <section id="people" className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader title="PEOPLE" subtitle="Who we are" />

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden md:flex">
            <div className="md:w-1/3 bg-slate-800 relative group min-h-[300px]">
              {/* Photo Placeholder */}
              {/* [画像差し替え手順]
                 1. プロジェクトの src/assets フォルダに写真(例: matsumoto.jpg)を入れる
                 2. このファイルの先頭で import matsumotoImg from './assets/matsumoto.jpg' する
                 3. 下の img src を {matsumotoImg} に書き換える
              */}
              <img 
                src={matsumotoImg} 
                alt="松本 啓吾 / Keigo Matsumoto"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>
              <div className="absolute bottom-4 left-6 z-20">
                  <span className="text-white font-bold text-lg drop-shadow-md">Assist. Prof. Matsumoto</span>
              </div>
            </div>
            <div className="p-8 md:w-2/3 flex flex-col justify-center">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white">松本 啓吾 / Keigo Matsumoto</h3>
                <p className="text-cyan-400 font-medium">助教 / Ph.D. (Information Science and Technology)</p>
                <p className="text-slate-500 text-sm mt-1">筑波大学 システム情報系 / University of Tsukuba</p>
              </div>
              
              <blockquote className="text-slate-300 italic mb-6 border-l-2 border-slate-700 pl-4 py-1 text-sm leading-relaxed">
                「『現実とは何か？』という問いを、理工学的に解き明かしたい人。ビヨンドリアリティ研究室は、そんな好奇心と実装力を持った仲間を歓迎します。一緒に、教科書に載っていない新しい現実を作りましょう。」
              </blockquote>

              <div className="flex gap-4">
                <SocialLink href="https://keigomatsumoto.net/" label="Personal Website" />
                <SocialLink href="https://scholar.google.com/citations?user=vf6PJHgAAAAJ&hl=ja" label="Google Scholar" />
                <SocialLink href="https://researchmap.jp/keigomatsumoto" label="researchmap" />
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-2">Members</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <MemberSlot role="D1" status="Recruiting" />
              <MemberSlot role="M1" status="Recruiting" />
              <MemberSlot role="B4" status="Recruiting" />
              <MemberSlot role="Researcher" status="Open" />
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionHeader title="PUBLICATIONS" subtitle="Academic Achievements" />
          
          <p className="text-slate-400 mb-8">
            主要な研究成果リストおよび最新の業績は、以下のデータベースにて随時更新しています。<br className="hidden md:inline"/>
            代表的な論文については、各Researchプロジェクトの詳細からもご覧いただけます。
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <a 
               href="https://scholar.google.com/citations?user=vf6PJHgAAAAJ&hl=ja" 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center justify-center gap-3 px-6 py-4 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 hover:border-cyan-500 transition-all group"
             >
               <Globe className="w-5 h-5 text-cyan-400" />
               <span className="text-white font-medium">Google Scholar</span>
               <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white" />
             </a>
             <a 
               href="https://researchmap.jp/keigomatsumoto" 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center justify-center gap-3 px-6 py-4 bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 hover:border-orange-500 transition-all group"
             >
               <Globe className="w-5 h-5 text-orange-400" />
               <span className="text-white font-medium">researchmap</span>
               <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-white" />
             </a>
          </div>
        </div>
      </section>

      {/* Access / Contact Section */}
      <section id="contact" className="py-24 bg-slate-950 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          
          {/* For Students / Inquiries */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-cyan-400 rounded-full"></span>
              Contact
            </h3>
            <div className="prose prose-invert prose-slate">
              <p className="text-slate-300">
                研究内容に関するご質問、研究室見学の申し込み、講演・共同研究のご依頼などは、下記メールアドレスまでお気軽にご連絡ください。
              </p>
              
              <div className="my-8 p-6 bg-slate-900/80 border border-slate-700 rounded-xl relative group overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-50">
                    <Mail className="w-12 h-12 text-slate-700" />
                </div>
                <h4 className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Email</h4>
                <a href="mailto:matsumoto@iit.tsukuba.ac.jp" className="text-xl md:text-2xl font-mono text-cyan-400 font-bold hover:text-cyan-300 transition-colors break-all">
                  matsumoto@iit.tsukuba.ac.jp
                </a>
                <p className="text-xs text-slate-500 mt-2">※ クリックでメールソフトが起動します</p>
              </div>
            </div>
          </div>

          {/* Access & Location */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
              Access
            </h3>
            
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 space-y-8 backdrop-blur-sm">
                
                {/* Address */}
                <div className="flex gap-4">
                    <div className="mt-1 bg-slate-800 p-2 rounded-lg h-fit">
                        <MapPin className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-lg mb-2">Laboratory Address</h4>
                        <p className="text-slate-300 leading-relaxed text-sm">
                            〒305-8573<br/>
                            茨城県つくば市天王台1-1-1<br/>
                            筑波大学 第三エリア 3D棟<br/>
                        </p>
                    </div>
                </div>

                {/* Transportation */}
                <div className="flex gap-4">
                    <div className="mt-1 bg-slate-800 p-2 rounded-lg h-fit">
                        <Navigation className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-lg mb-2">Transportation</h4>
                        <div className="space-y-4 text-slate-300 text-sm">
                            <p>
                                <span className="block text-slate-400 font-bold text-xs mb-1">BY TRAIN & BUS</span>
                                つくばエクスプレス「つくば駅」A3出口よりバスターミナル6番乗り場へ。<br/>
                                「筑波大学循環（右回り）」行きバスに乗車、「第三エリア前」下車すぐ。
                            </p>
                        </div>
                    </div>
                </div>

                {/* Map Link Button */}
                <div className="pt-2">
                    <a 
                        href="https://www.tsukuba.ac.jp/images/pdf/ut_map_tsukuba_naka.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-lg border border-slate-700 hover:border-orange-500 transition-all group"
                    >
                        Campus Map (PDF) <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white" />
                    </a>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-bold text-white mb-2">Beyond Reality Lab</h2>
            <p className="text-slate-500 text-sm">
              筑波大学 システム情報系 松本啓吾研究室<br/>
              University of Tsukuba, Tsukuba, Japan
            </p>
          </div>
          <div className="flex gap-6 text-slate-500 text-sm">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="https://www.tsukuba.ac.jp/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">University of Tsukuba</a>
          </div>
          <div className="text-slate-600 text-sm">
            &copy; 2025 Beyond Reality Lab.
          </div>
        </div>
      </footer>
    </div>
  );
};

// Sub Components

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-16 text-center">
    <h2 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">{title}</h2>
    <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mb-4"></div>
    <p className="text-slate-400 font-medium tracking-wide uppercase text-sm">{subtitle}</p>
  </div>
);

const ProjectCard = ({ icon, title, subtitle, description, application, tags, color }) => {
  const colorClasses = {
    cyan: "group-hover:border-cyan-500/50 shadow-cyan-900/20",
    orange: "group-hover:border-orange-500/50 shadow-orange-900/20",
    purple: "group-hover:border-purple-500/50 shadow-purple-900/20",
  };
  
  const textClasses = {
    cyan: "text-cyan-400",
    orange: "text-orange-400",
    purple: "text-purple-400",
  };

  return (
    <div className={`bg-slate-950 border border-slate-800 p-8 rounded-xl hover:-translate-y-2 transition-all duration-300 group hover:shadow-2xl h-full flex flex-col ${colorClasses[color]}`}>
      <div className={`mb-6 p-4 bg-slate-900 rounded-full inline-block ${textClasses[color]} bg-opacity-50 w-fit`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-1">{title}</h3>
      <p className={`text-sm font-bold mb-4 ${textClasses[color]}`}>{subtitle}</p>
      
      <p className="text-slate-400 mb-4 leading-relaxed text-sm flex-grow">
        {description}
      </p>
      
      {application && (
        <div className="mb-6 p-3 bg-slate-900/50 rounded border-l-2 border-slate-700 text-xs text-slate-300">
          {application}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag, i) => (
          <span key={i} className="text-xs px-2 py-1 bg-slate-900 border border-slate-700 rounded text-slate-300">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

const MemberSlot = ({ role, status }) => (
  <div className="bg-slate-900/30 border border-dashed border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center aspect-square text-center hover:bg-slate-800/50 transition-colors cursor-default">
    <span className="text-slate-500 text-sm font-bold mb-2">{role}</span>
    <span className="text-slate-600 text-xs uppercase tracking-widest">{status}</span>
  </div>
);

const SocialLink = ({ href, label }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="text-slate-400 hover:text-white text-sm border-b border-transparent hover:border-slate-400 transition-all cursor-pointer"
  >
    {label}
  </a>
);

// Interactive Background Canvas
const BackgroundCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width, height;
    let particles = [];
    
    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    
    const createParticles = () => {
      particles = [];
      const count = Math.floor(width * height / 15000); // Density
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 1,
          color: Math.random() > 0.5 ? 'rgba(6, 182, 212, ' : 'rgba(168, 85, 247, ' // Cyan or Purple
        });
      }
    };

    let mouse = { x: null, y: null };
    
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x != null) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distance = Math.sqrt(dx*dx + dy*dy);
            if (distance < 150) {
                const angle = Math.atan2(dy, dx);
                p.x += Math.cos(angle) * 2;
                p.y += Math.sin(angle) * 2;
            }
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + '0.5)';
        ctx.fill();
        
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distance = Math.sqrt(dx*dx + dy*dy);
          
          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(100, 116, 139, ${1 - distance/100})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });
      
      requestAnimationFrame(animate);
    };

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    
    resize();
    createParticles();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

export default App;