import React, { useState, useEffect } from 'react';
import {
  TrendingUp, Check, MapPin, X,
  Ghost, Smartphone, CalendarOff, BellOff, Lightbulb,
  Coins, Cpu, Database, ArrowUpRight, Calculator,
  Target, Zap, ArrowUp, Percent
} from 'lucide-react';

const WhatsAppIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToVideo = () => {
    const el = document.getElementById('vsl-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappLink = "https://wa.me/5566992412448?text=Olá! Vim pela página e gostaria de mais informações para o meu restaurante em Cuiabá.";

  return (
    <div className="min-h-screen bg-[#fcfcf9] text-[#051209] relative overflow-x-hidden font-sans">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300;400;700;800&display=swap');
        body, html, * { font-family: 'Montserrat', sans-serif !important; font-weight: 300; font-style: normal !important; }
        h1, h2, h3 { font-weight: 400 !important; }
        .text-gold-bold {
          background: linear-gradient(to right, #cca35e 20%, #cca35e 40%, #fff9e6 50%, #cca35e 60%, #cca35e 80%);
          background-size: 200% auto;
          color: #cca35e;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 4s linear infinite;
          font-weight: 700 !important;
        }
        @keyframes shine { to { background-position: 200% center; } }
        .animate-percentage {
          background: linear-gradient(to right, #cca35e 20%, #fff9e6 50%, #cca35e 80%);
          background-size: 200% auto;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shine 3s linear infinite, grow-pulse 2s ease-in-out infinite;
          display: inline-block;
        }
        @keyframes grow-pulse {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0px rgba(204,163,94,0)); }
          50% { transform: scale(1.05); filter: drop-shadow(0 0 15px rgba(204,163,94,0.4)); }
        }
        @keyframes float-label {
          0%, 100% { transform: translateY(0); opacity: 0.8; }
          50% { transform: translateY(-5px); opacity: 1; }
        }
        .animate-float-label { animation: float-label 4s ease-in-out infinite; }
        .glass-card {
          background: rgba(255,255,255,0.03);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.05);
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow { animation: bounce-slow 2s infinite ease-in-out; }
        ::selection { background: #cca35e; color: white; }
      `}} />

      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white/95 backdrop-blur-md py-3 shadow-sm border-b border-[#cca35e]/20' : 'bg-transparent py-6 md:py-8'}`}>
        <div className="container mx-auto px-6 md:px-12 relative flex justify-end items-center h-10 md:h-12">
          <div className={`absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] z-20 ${scrolled ? 'left-1/2 -translate-x-1/2 w-48 md:w-64' : 'left-6 md:left-12 translate-x-0 w-40 md:w-52'}`}>
            <img src="https://i.postimg.cc/crtTc8By/image.png" alt="Club Empar" className="w-full h-auto object-contain brightness-0 opacity-80" />
          </div>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#1a472a] hover:text-[#cca35e] transition-colors duration-300 font-bold relative z-10">
            <WhatsAppIcon className="w-4 h-4" />
            Quero saber mais
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-32 pb-6 overflow-hidden bg-[#051209] text-center">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <iframe
            src="https://player.vimeo.com/video/1189810315?background=1&autoplay=1&loop=1&muted=1&badge=0&autopause=0&player_id=0&app_id=58479"
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 opacity-70 grayscale-[0.3]"
            frameBorder="0" allow="autoplay; fullscreen" title="Dining Celebration Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051209]/90 via-[#051209]/65 to-[#051209]/90 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-[#051209]/50"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
          <div className="mb-6 flex flex-col items-center text-white">
            <span className="uppercase tracking-[0.4em] text-[10px] md:text-xs font-bold mb-4 opacity-80">CHEGAMOS, CUIABÁ</span>
            <div className="h-[1px] w-20 bg-white opacity-20"></div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-8 max-w-5xl tracking-tight text-white/95">
            Seu restaurante não precisa baixar preço. Precisa fazer <br />
            <span className="text-gold-bold">o cliente voltar.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl leading-relaxed tracking-wide font-light">
            A estratégia definitiva para eliminar taxas abusivas <br />
            e garantir o salão cheio em todas as estações do ano.
          </p>
          <div className="flex flex-col items-center gap-6">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center justify-center px-12 py-5 bg-white text-[#051209] transition-all duration-300 hover:bg-[#cca35e] hover:text-white rounded-sm shadow-xl hover:scale-105">
              <WhatsAppIcon className="w-5 h-5 mr-3 relative z-10" />
              <span className="uppercase tracking-[0.2em] text-sm font-bold relative z-10">Solicitar parceria</span>
            </a>
            <div className="flex items-center gap-3 text-white/40">
              <MapPin className="w-4 h-4" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Vagas limitadas na capital</span>
            </div>
          </div>
        </div>
      </section>

      {/* Botão Assista ao Vídeo */}
      <div className="flex justify-center -mb-8 relative z-20">
        <button onClick={scrollToVideo} className="group flex flex-col items-center gap-2 bg-[#cca35e] text-[#051209] px-8 py-4 rounded-full shadow-2xl hover:bg-[#b38f50] transition-all duration-500 hover:scale-110 active:scale-95 animate-bounce-slow">
          <ArrowUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform duration-300" />
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">Assista ao vídeo</span>
        </button>
      </div>

      {/* VSL */}
      <section id="vsl-section" className="py-8 md:py-16 bg-white relative border-y border-gray-100 text-center text-[#051209]">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-5xl mb-4 tracking-tight text-[#051209]">
            A revolução da <span className="text-gold-bold">gastronomia cuiabana</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-10 font-light text-lg md:text-xl">
            Entenda como protegemos sua margem de lucro.
          </p>
          <div className="max-w-4xl mx-auto relative">
            <div className="relative aspect-video bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-xl">
              <iframe
                src="https://player.vimeo.com/video/1190106302?badge=0&autopause=0&player_id=0&app_id=58479"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute top-0 left-0 w-full h-full"
                title="Apresentação Club Empar"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Desafios */}
      <section className="py-16 md:py-24 bg-[#051209] relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" alt="Restaurante vazio" className="w-full h-full object-cover opacity-25 grayscale-[0.6]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051209]/95 via-[#051209]/85 to-[#051209]/95"></div>
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-5xl text-white mb-8 leading-tight">Comida boa não garante <span className="text-gold-bold">restaurante cheio.</span></h2>
            <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
              Você investe no melhor chef, nos melhores ingredientes, <br />
              mas ainda sofre com a instabilidade do movimento. <span className="text-white font-medium">Onde está o erro?</span>
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: Ghost, title: 'Cliente "fantasma"', desc: 'O cliente vai uma vez, elogia a comida, mas você nunca mais o vê. Seu faturamento está escorrendo pelas mãos.' },
              { icon: Smartphone, title: 'Refém de apps', desc: 'Você trabalha para o aplicativo de delivery. Altas taxas e nenhum controle sobre quem é o seu cliente de verdade.' },
              { icon: Percent, title: 'Guerra de preço', desc: 'Promoções agressivas que corroem sua margem de lucro para atrair um público que só busca o menor preço.' },
              { icon: CalendarOff, title: 'Terça-feira vazia', desc: 'Cozinha pronta, equipe paga, mas o salão vazio. Falta previsibilidade de movimento durante a semana.' },
              { icon: BellOff, title: 'Silêncio digital', desc: 'Você não tem como avisar seu melhor cliente que hoje tem um prato novo ou um evento especial.' },
            ].map((item, i) => (
              <div key={i} className="p-8 bg-white/[0.03] border border-white/10 rounded-sm hover:bg-white/[0.05] transition-all duration-500 backdrop-blur-sm">
                <div className="w-12 h-12 bg-[#cca35e]/10 rounded-full flex items-center justify-center mb-8 text-[#cca35e]">
                  <item.icon size={24} />
                </div>
                <h3 className="text-white text-xl mb-4">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
            <div className="p-8 bg-[#cca35e]/5 border border-[#cca35e]/30 rounded-sm hover:bg-[#cca35e]/10 transition-all duration-500 backdrop-blur-sm text-white">
              <div className="w-12 h-12 bg-[#cca35e] rounded-full flex items-center justify-center mb-8 text-[#051209]">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-[#cca35e] font-bold text-xl mb-4">A solução? Inteligência</h3>
              <p className="text-white/70 text-sm leading-relaxed">Mudar o foco da atração para a retenção. É aqui que o lucro real do seu restaurante está escondido.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparativo */}
      <section className="py-16 md:py-20 bg-white border-t border-gray-100 text-center text-[#051209]">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-3xl md:text-5xl mb-12 tracking-tight">A clareza dos <span className="text-gold-bold">resultados</span></h2>
          <div className="flex flex-col lg:flex-row items-stretch justify-center gap-8 lg:gap-0 max-w-6xl mx-auto">
            <div className="flex-1 bg-gray-50 border border-gray-200 p-8 md:p-12 rounded-t-2xl lg:rounded-tr-none lg:rounded-l-2xl text-left">
              <div className="flex items-center gap-4 mb-8">
                <X className="w-6 h-6 text-red-400" />
                <h3 className="text-2xl text-gray-500 tracking-tight font-medium">Sem Club Empar</h3>
              </div>
              <ul className="space-y-6 text-gray-400 font-light">
                {['Incerteza sobre o movimento.', 'Taxas abusivas de delivery.', 'Marketing sem foco local.'].map((t, i) => (
                  <li key={i} className="flex gap-4"><X className="w-5 h-5 shrink-0 opacity-50"/>{t}</li>
                ))}
              </ul>
            </div>
            <div className="flex-1 bg-white border-2 border-[#cca35e] p-8 md:p-12 rounded-b-2xl lg:rounded-bl-none lg:rounded-r-2xl shadow-2xl text-left">
              <div className="flex items-center gap-4 mb-8">
                <Check className="w-6 h-6 text-[#cca35e]" />
                <h3 className="text-2xl tracking-tight font-medium text-[#051209]">Com Club Empar</h3>
              </div>
              <ul className="space-y-6 text-[#051209] font-medium">
                {['Mesas ocupadas sempre.', 'Zero comissão por venda.', 'Público qualificado de Cuiabá.'].map((t, i) => (
                  <li key={i} className="flex gap-4"><Check className="w-5 h-5 text-[#cca35e] shrink-0"/>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Transforme Clientes */}
      <section className="py-16 md:py-24 bg-[#051209] relative overflow-hidden text-center text-white border-y border-white/5">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Salão cheio" className="w-full h-full object-cover opacity-20 grayscale-[0.4]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#051209]/95 via-[#051209]/80 to-[#051209]/95"></div>
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl md:text-6xl mb-6 tracking-tight leading-tight">
              Transforme clientes ocasionais <br />
              em <span className="text-gold-bold">clientes frequentes.</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl font-light max-w-3xl mx-auto leading-relaxed">Sua operação fica mais inteligente e seu lucro <br /> mais previsível com tecnologia de ponta.</p>
          </div>
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative inline-block mb-4">
                <div className="absolute inset-0 bg-[#cca35e]/20 blur-2xl rounded-full"></div>
                <span className="relative text-7xl md:text-8xl font-bold leading-none animate-percentage">35%+</span>
              </div>
              <p className="text-xl md:text-2xl text-white font-medium mb-4 animate-float-label">Aumento médio de faturamento</p>
              <div className="h-[1px] w-24 bg-[#cca35e] opacity-40"></div>
            </div>
            <div className="lg:col-span-8 grid md:grid-cols-2 gap-6 text-left">
              {[
                { icon: Coins, title: 'Cashback inteligente', desc: 'Não é desconto, é crédito para próxima visita. Dinheiro que só circula no seu caixa.' },
                { icon: Cpu, title: 'Fidelização auto', desc: 'O sistema trabalha sozinho. Cadastra, segmenta e envia mensagens sem você apertar um botão.' },
                { icon: ArrowUpRight, title: 'Ticket médio alto', desc: 'Clientes com cashback tendem a pedir pratos mais caros e vinhos superiores.' },
                { icon: Database, title: 'Dados do cliente', desc: 'Saiba quem são, o que comem e quando vêm. O poder da informação nas suas mãos.' },
              ].map((item, i) => (
                <div key={i} className="glass-card p-8 rounded-sm hover:border-[#cca35e]/40 transition-all duration-500">
                  <div className="w-12 h-12 bg-[#cca35e]/10 rounded-full flex items-center justify-center mb-6 text-[#cca35e]">
                    <item.icon size={22} />
                  </div>
                  <h3 className="text-[#cca35e] font-bold text-lg mb-3 uppercase tracking-wider">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Matemática do Lucro */}
      <section className="py-16 md:py-24 bg-[#051209] relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop" alt="Detalhe premium" className="w-full h-full object-cover opacity-15 grayscale" />
          <div className="absolute inset-0 bg-[#051209]/90"></div>
        </div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-white">
          <div className="grid lg:grid-cols-2 gap-16 md:gap-20 items-center text-left">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[1px] bg-[#cca35e]"></div>
                <span className="text-[#cca35e] uppercase tracking-[0.3em] text-[10px] font-bold">Inteligência Financeira</span>
              </div>
              <h2 className="text-3xl md:text-5xl mb-6 md:mb-8 leading-tight">Atrair vs. Fidelizar: <br /><span className="text-gold-bold">A matemática que o seu financeiro ignora.</span></h2>
              <p className="text-white/60 text-lg font-light leading-relaxed mb-8 md:mb-10">Manter um cliente custa <span className="text-white font-medium">7x menos</span> do que atrair um novo. A nossa inteligência transforma visitas casuais em um fluxo de caixa previsível.</p>
              <div className="grid gap-6">
                {[
                  { icon: Target, title: 'Foco no LTV', desc: 'Aumentamos o tempo de vida do cliente no seu salão.' },
                  { icon: Zap, title: 'Retorno Imediato', desc: 'A cada R$ 1,00 em cashback, o cliente retorna gastando R$ 4,50.' },
                  { icon: Calculator, title: 'Custo Zero de Anúncio', desc: 'Pare de pagar para redes sociais e bonifique quem te dá lucro.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center shrink-0 border border-white/10 group-hover:border-[#cca35e]/50 transition-all">
                      <item.icon className="text-[#cca35e] w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-10 md:p-12 rounded-sm border-l-4 border-l-[#cca35e] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5"><TrendingUp size={200} /></div>
                <div className="mb-12">
                  <p className="text-white/30 text-xs uppercase tracking-widest mb-4">Impacto de Retenção</p>
                  <div className="text-6xl font-bold mb-2 animate-percentage">+240%</div>
                  <p className="text-white/60 font-light">Margem de lucro em clientes recorrentes vs. primeira visita.</p>
                </div>
                <div className="space-y-4">
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-[#cca35e] w-[85%]"></div>
                  </div>
                  <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/40">
                    <span>Custo de Fidelização</span>
                    <span>Retorno Operacional</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#cca35e]/20 blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 md:py-24 bg-white relative overflow-hidden border-t border-gray-100 text-center text-[#051209]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#cca35e]/5 rounded-full filter blur-[100px]"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="flex justify-center mb-12 md:mb-16">
            <div className="relative p-10 md:p-14 bg-white border border-gray-100 rounded-full shadow-2xl shadow-[#cca35e]/10">
              <img src="https://i.postimg.cc/G9J5yDKJ/image.png" alt="Logo Club Empar" className="w-24 md:w-32 object-contain brightness-0 opacity-80" />
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-[1.1] tracking-tight max-w-4xl mx-auto">Sua marca como destino <span className="text-gold-bold">favorito em Cuiabá.</span></h2>
          <p className="text-[#7c9075] text-lg md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Não concorra apenas por preço. Conquiste <br /> fidelidade e fluxo constante com parceiros de elite. <br />
            <strong className="block text-[#1a472a] mt-4 font-bold tracking-widest text-sm uppercase">Curadoria seletiva de parceiros</strong>
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center justify-center px-12 py-5 bg-[#1a472a] text-white transition-all duration-500 hover:bg-[#051209] rounded-sm shadow-2xl overflow-hidden uppercase font-bold tracking-widest text-sm">
            <WhatsAppIcon className="w-5 h-5 mr-3 relative z-10" />
            <span className="relative z-10">Consultar disponibilidade</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 md:py-16 bg-white border-t border-gray-100 text-center text-[#051209]">
        <div className="container mx-auto px-6 flex flex-col items-center">
          <div className="flex items-center justify-center gap-6 mb-8 group">
            <span className="text-gray-400 text-xs uppercase tracking-[0.3em] font-bold">Desenvolvido por</span>
            <a href="https://perfowise.com.br/" target="_blank" rel="noopener noreferrer" className="transition-all duration-500 hover:scale-110 active:scale-95 flex items-center">
              <img src="https://i.postimg.cc/SKGPg3B5/Prancheta-1-co-pia-6.png" alt="Perfowise Logo" className="h-10 md:h-12 w-auto object-contain brightness-0 opacity-40 group-hover:opacity-80 transition-all duration-500" />
            </a>
          </div>
          <p className="text-gray-400 text-[10px] md:text-xs tracking-[0.4em] uppercase font-light">&copy; {new Date().getFullYear()} Club Empar • Cuiabá, MT. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Botão Flutuante WhatsApp */}
      <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-[100] w-14 h-14 md:w-16 md:h-16 bg-[#1a472a] border border-white rounded-full flex items-center justify-center text-white hover:bg-[#051209] transition-all duration-500 shadow-2xl scale-110">
        <WhatsAppIcon className="w-7 h-7 md:w-8 md:h-8" />
      </a>
    </div>
  );
}
