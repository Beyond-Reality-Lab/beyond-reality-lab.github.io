import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Brain, Eye, Hand, Globe, Mail, ExternalLink, ChevronDown, MapPin, Navigation } from 'lucide-react';

/* Beyond Reality Lab Website */

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Contact Form State removed for static site optimization

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'vision', 'research', 'people', 'publications', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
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
    { id: 'vision', label: 'Vision' },
    { id: 'research', label: 'Research' },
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
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="font-bold text-xl tracking-tighter flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('home')}>
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
              <span className="text-white text-lg">B</span>
            </div>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              Beyond Reality Lab
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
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
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-slate-800 p-6 flex flex-col gap-4 shadow-2xl">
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
        {/* Abstract Background Animation Container */}
        <div className="absolute inset-0 z-0">
          <BackgroundCanvas />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/50 to-slate-950 pointer-events-none"></div>
          {/* Aesthetic Overlay: Left is dark/mono, Right is vivid */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-purple-900/20 pointer-events-none mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="mb-6 inline-block">
            <span className="py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-cyan-400 text-xs font-bold tracking-widest uppercase backdrop-blur-sm animate-pulse">
              University of Tsukuba
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-6 text-white leading-tight">
            <span className="block mb-2 md:mb-0">HACK</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-purple-500 blur-sm absolute select-none opacity-50 animate-pulse">PERCEPTION</span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-purple-500 relative">PERCEPTION</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light">
            知覚をハックし、物理的現実を超えろ。<br/>
            <span className="text-slate-500 text-base md:text-lg mt-2 block">
              Computational Perception & Engineering
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => scrollToSection('vision')}
              className="px-8 py-4 bg-white text-slate-950 font-bold rounded hover:bg-cyan-50 transition-colors flex items-center gap-2 group"
            >
              Explore Vision <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="px-8 py-4 bg-transparent border border-slate-600 text-white font-medium rounded hover:border-cyan-400 hover:text-cyan-400 transition-colors"
            >
              Access / Contact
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
                    モデルに基づき、VR/Haptics技術で工学的に介入。脳が信じ込むような強力な「錯覚」を実装します。
                  </p>
                </div>
              </div>
            </div>
            
            {/* Conceptual Visual */}
            <div className="relative h-96 w-full rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950"></div>
              {/* Graphic representation of Perception */}
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="relative w-48 h-48">
                    <div className="absolute inset-0 border-2 border-slate-600 rounded-full animate-ping opacity-20"></div>
                    <div className="absolute inset-4 border border-cyan-500/50 rounded-full animate-spin-slow"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Brain className="w-16 h-16 text-white" />
                    </div>
                    {/* Particles */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-purple-500/20 rounded-full blur-2xl"></div>
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-orange-500/20 rounded-full blur-2xl"></div>
                 </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-sm text-slate-300 font-mono">System: Neural_Reality_Override_v1.0</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-24 bg-slate-900 relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <SectionHeader title="RESEARCH" subtitle="Projects & Themes" />

          <div className="grid lg:grid-cols-3 gap-8">
            <ProjectCard 
              icon={<Globe className="w-8 h-8 text-cyan-400" />}
              title="Spatial Perception Hacking"
              subtitle="空間知覚のハッキング"
              description="物理的には狭い部屋にいながら、脳には「無限の荒野を歩いている」と錯覚させる。視覚・固有感覚・前庭感覚を統合的に操作し、Redirected Walking技術を進化させます。"
              tags={["Redirected Walking", "Cross-modal", "Haptics"]}
              color="cyan"
            />
            <ProjectCard 
              icon={<Hand className="w-8 h-8 text-orange-400" />}
              title="Augmented Embodiment"
              subtitle="身体性の拡張"
              description="VRアバタと実身体の動きに意図的な「ズレ」を生じさせ、身体図式を変容させる。人間が本来持っていない身体能力の獲得や、届かない場所に手が届く体験を実現します。"
              tags={["Redirected Hand", "Avatar", "Body Schema"]}
              color="orange"
            />
            <ProjectCard 
              icon={<Brain className="w-8 h-8 text-purple-400" />}
              title="Computational Modeling"
              subtitle="知覚の計算モデル"
              description="自由エネルギー原理などの理論を用いて、人間が外界をどう知覚・予測しているかをモデル化。理論に裏打ちされた、より効率的で強力な錯覚提示手法を構築します。"
              tags={["Free Energy Principle", "Psychophysics", "Optimization"]}
              color="purple"
            />
          </div>
        </div>
      </section>

      {/* People Section */}
      <section id="people" className="py-24 bg-slate-950">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader title="PEOPLE" subtitle="Who we are" />

          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden md:flex">
            <div className="md:w-1/3 bg-slate-800 relative group min-h-[300px]">
              {/* Photo */}
              {/* ※実際の写真を使用する場合は、ここに画像をインポートしてsrcに設定してください */}
              <img 
                src="src/assets/matsumoto.jpg" 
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
              
              <blockquote className="text-slate-300 italic mb-6 border-l-2 border-slate-700 pl-4 py-1">
                「『現実とは何か？』という問いを、哲学ではなく工学で解き明かしたい人。ビヨンドリアリティ研究室は、そんな好奇心と実装力を持った仲間を歓迎します。一緒に、教科書に載っていない新しい現実を作りましょう。」
              </blockquote>

              <div className="flex gap-4">
                 {/* Updated URLs based on search results */}
                 <SocialLink href="https://scholar.google.com/citations?user=vf6PJHgAAAAJ&hl=ja" label="Google Scholar" />
                 <SocialLink href="https://researchmap.jp/keigomatsumoto" label="researchmap" />
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-2">Members</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Future members slots */}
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
            最新の研究成果および過去の業績は、以下の外部データベースにて公開しています。
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             {/* Updated URLs based on search results */}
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

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-950 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/10 to-transparent pointer-events-none"></div>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16">
          
          {/* For Students */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-cyan-400 rounded-full"></span>
              For Students (配属希望の方へ)
            </h3>
            <div className="prose prose-invert prose-slate">
              <p className="text-slate-300">
                筑波大学システム情報系の学生で、当研究室への配属を希望する方を歓迎します。
              </p>
              <h4 className="text-white font-bold mt-4">求める人物像・スキル</h4>
              <ul className="list-disc pl-5 text-slate-400 space-y-2">
                <li>Unity / C# / Python などのプログラミング経験、または強い習得意欲</li>
                <li>人間の知覚や認知メカニズムへの深い興味</li>
                <li>ハードウェア（電子工作、VRデバイス）をいじるのが好きな方</li>
              </ul>
              <div className="mt-8 p-6 bg-slate-900 border border-slate-800 rounded-lg">
                <p className="text-sm text-slate-400 mb-4">
                  研究室見学や面談は随時受け付けています。まずはメールにてご連絡ください。
                </p>
                <a href="mailto:matsumoto@iit.tsukuba.ac.jp" className="inline-flex items-center gap-2 text-cyan-400 font-bold hover:underline">
                  <Mail className="w-4 h-4" /> matsumoto@iit.tsukuba.ac.jp
                </a>
              </div>
            </div>
          </div>

          {/* Access & Location (Replaced Contact Form) */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
              Access & Location
            </h3>
            
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-8 space-y-8 backdrop-blur-sm">
                
                {/* Address */}
                <div className="flex gap-4">
                    <div className="mt-1 bg-slate-800 p-2 rounded-lg h-fit">
                        <MapPin className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-bold text-lg mb-2">Laboratory Address</h4>
                        <p className="text-slate-300 leading-relaxed">
                            〒305-8573<br/>
                            茨城県つくば市天王台1-1-1<br/>
                            筑波大学 第三エリア (3D棟/3F棟)<br/>
                            <span className="text-sm text-slate-500">※ 詳細な部屋番号はアポイントメント時にお伝えします</span>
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
                            <p>
                                <span className="block text-slate-400 font-bold text-xs mb-1">BY CAR</span>
                                常磐自動車道「桜土浦IC」より約20分。<br/>
                                学内への入構にはゲート通過のための手続きが必要です。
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
                        View Campus Map <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white" />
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
             <a href="#" className="hover:text-white transition-colors">Access</a>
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

const ProjectCard = ({ icon, title, subtitle, description, tags, color }) => {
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
    <div className={`bg-slate-950 border border-slate-800 p-8 rounded-xl hover:-translate-y-2 transition-all duration-300 group hover:shadow-2xl ${colorClasses[color]}`}>
      <div className={`mb-6 p-4 bg-slate-900 rounded-full inline-block ${textClasses[color]} bg-opacity-50`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-1">{title}</h3>
      <p className={`text-sm font-bold mb-4 ${textClasses[color]}`}>{subtitle}</p>
      <p className="text-slate-400 mb-6 leading-relaxed text-sm">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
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
        // Move
        p.x += p.vx;
        p.y += p.vy;
        
        // Bounce
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Mouse interaction (Perception Hacking effect: repulsion)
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
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + '0.5)';
        ctx.fill();
        
        // Connect lines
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