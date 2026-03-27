import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  LineChart, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  Target,
  BarChart,
  FileBadge,
  Lock,
  Star,
  Quote
} from 'lucide-react';
import './styles.css';
import logoK2 from './assets/K2 Software.svg';
import logoK2Symbol from './assets/Sistema K2.svg';

const fadeInProps = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-120px" },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }
};

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#home" aria-label="K2 Software Home">
          <img src={logoK2} alt="K2 Software" style={{ height: 36, objectFit: 'contain' }} />
        </a>

        <nav className="nav">
          <a href="#solucoes">Plataforma</a>
          <a href="#depoimentos">Clientes</a>
          <a href="#impacto">Resultados</a>
        </nav>

        <a href="#contato" className="btn btn--primary btn--sm">
          Falar com um Especialista
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      
      {/* Vídeo de Background Estilo SaaS */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        disableRemotePlayback 
        disablePictureInPicture 
        controlsList="nodownload nofullscreen noplaybackrate nozoom" 
        className="hero__bg-video"
      >
        <source src="https://videos.pexels.com/video-files/3129957/3129957-hd_1920_1080_30fps.mp4" type="video/mp4" />
      </video>

      <div className="container hero__grid">
        <motion.div className="hero__content" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
          
          <div className="google-badge" style={{ marginBottom: '40px', marginTop: 0 }}>
            <div className="stars">
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
              <Star size={18} fill="currentColor" />
            </div>
            <span>5.0 Avaliação Geral no Google</span>
          </div>

          <h1>
            Acelere vendas com uma operação inteligente.
          </h1>
          <p className="lead">
            Transforme sua gestão corporativa e financeira. Na K2 Software, unimos tecnologia de ponta e estratégia para empresas que não aceitam perder controle da receita.
          </p>

          <div className="hero__actions">
            <a href="#contato" className="btn btn--primary">
              Agendar Diagnóstico <ArrowRight size={20} />
            </a>
            <a href="#solucoes" className="btn btn--ghost">
              Conhecer a Plataforma
            </a>
          </div>
          
        </motion.div>

        <motion.div className="hero__media" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}>
          {/* Foto Autêntica de uma pessoa trabalhando no sistema */}
          <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop" alt="Especialista financeira trabalhando na K2" style={{ borderRadius: 'var(--radius-xl)' }} />
          
          <motion.div 
            className="hero__floating-card" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 1, duration: 0.8 }}
          >
            <div className="floating-icon">
              <TrendingUp size={24} />
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: '1.25rem', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>+37% Conversão</strong>
              <span style={{ color: 'var(--text-muted)' }}>Média registrada pelos clientes K2.</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Solutions() {
  const solutions = [
    {
      icon: <LineChart size={32} />,
      title: "Motor de Vendas",
      desc: "Organize seu funil, padronize conexões e aumente a conversão comercial de forma controlada e sem achismos."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Governança Orientada",
      desc: "Administre o caixa, audite tributos e tenha uma visão exata sobre custos operacionais com segurança institucional."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Painéis de Decisão",
      desc: "Visualize as margens e riscos de negócio instantaneamente para guiar seu time corporativo no que eleva a receita."
    }
  ];

  return (
    <section id="solucoes" className="section section--alt">
      <div className="container">
        <motion.div className="section__header" {...fadeInProps}>
          <h2>Tecnologia adaptada para escalar seu negócio</h2>
          <p className="lead">Muito mais que um ERP, a K2 Software estrutura os processos de ponta a ponta na sua empresa, elevando o nível profissional do seu time.</p>
        </motion.div>

        <motion.div className="solutions-grid" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
          {solutions.map((item, idx) => (
            <motion.div className="solution-card" key={idx} variants={staggerItem}>
              <div className="solution-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="depoimentos" className="section">
      <div className="container">
        <motion.div className="section__header" {...fadeInProps}>
          <span className="pill">Casos de Sucesso</span>
          <h2>A prova social de quem parou de perder dinheiro.</h2>
        </motion.div>

        <motion.div className="testimonials-grid" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-100px" }}>
          
          <motion.article className="testimonial-card" variants={staggerItem}>
            <div>
              <div className="stars" style={{ marginBottom: '24px' }}>
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
              </div>
              <p className="testimonial-text">
                "Saímos de infinitas planilhas perdidas para um painel real de receita. A K2 organizou nossa gestão em tempo recorde, e a velocidade do time de vendas quase dobrou com os dados em mãos."
              </p>
            </div>
            <div className="testimonial-author">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&h=256&auto=format&fit=crop" alt="Diretor Financeiro Sorrindo" className="author-img" />
              <div className="author-info">
                <strong>Roberto Alcantara</strong>
                <span>Diretor Financeiro &bull; TechLogística Brasil</span>
              </div>
            </div>
          </motion.article>

          <motion.article className="testimonial-card" variants={staggerItem}>
            <div>
              <div className="stars" style={{ marginBottom: '24px' }}>
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
                <Star size={24} fill="currentColor" />
              </div>
              <p className="testimonial-text">
                "O que nos fez escolher a K2 foi o método humano na implementação. Eles não jogam o sistema em você. Eles sentam e reconstroem os gargalos operacionais que estavam drenando o lucro."
              </p>
            </div>
            <div className="testimonial-author">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=256&h=256&auto=format&fit=crop" alt="Gestora Comercial Sorrindo" className="author-img" />
              <div className="author-info">
                <strong>Luciana Mendes</strong>
                <span>Gestora Comercial &bull; Grupo Alpha</span>
              </div>
            </div>
          </motion.article>

        </motion.div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section id="impacto" className="section section--alt">
      <div className="container">
        
        <motion.div className="stats-banner" {...fadeInProps}>
          <div className="stat-item">
            <strong>+37%</strong>
            <span>Conversão Comercial Média</span>
          </div>
          <div className="stat-item" style={{ borderLeft: '1px solid rgba(255,255,255,0.2)', borderRight: '1px solid rgba(255,255,255,0.2)' }}>
            <strong>-41%</strong>
            <span>Redução de Retrabalho</span>
          </div>
          <div className="stat-item">
            <strong>90d</strong>
            <span>Tempo Médio p/ Eficiência Plena</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contato" className="section" style={{ padding: '0 0 160px' }}>
      <div className="container">
        <motion.div className="cta-box" {...fadeInProps}>
          <h2>Disposto a modernizar a sua governança?</h2>
          <p>Deixe o amadorismo no passado. Fale agora com nossos consultores corporativos e entenda o impacto imediato da K2 Software no seu faturamento.</p>

          <form style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Seu nome completo" required style={{ padding: '24px', borderRadius: '16px', border: '1px solid var(--line-color)', fontSize: '1.1rem', width: '100%', background: 'var(--bg-secondary)' }} />
            <input type="email" placeholder="E-mail corporativo principal" required style={{ padding: '24px', borderRadius: '16px', border: '1px solid var(--line-color)', fontSize: '1.1rem', width: '100%', background: 'var(--bg-secondary)' }} />
            
            <button className="btn btn--primary" style={{ width: '100%', padding: '24px', borderRadius: '16px', fontSize: '1.15rem' }}>
              Quero um Diagnóstico Gratuito
            </button>
            <small style={{ color: 'var(--text-light)', marginTop: '8px', display: 'block' }}>Os seus dados estão seguros conosco de acordo com a LGPD.</small>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <img src={logoK2} alt="K2 Software" style={{ height: '40px', objectFit: 'contain' }} />
          
          <div className="trust-badges">
            <div className="trust-badge">
              <ShieldCheck size={24} /> Segurança de Dados
            </div>
            <div className="trust-badge">
              <Lock size={24} /> Governança Corporativa
            </div>
            <div className="trust-badge">
              <FileBadge size={24} /> Conformidade Fidedigna
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} K2 Software. Excelência em Sistemas Corporativos. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Solutions />
        <Testimonials />
        <Impact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
