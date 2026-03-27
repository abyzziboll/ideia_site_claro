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
  Lock
} from 'lucide-react';
import './styles.css';
import logoK2 from './assets/K2 Software.svg';
import logoK2Symbol from './assets/Sistema K2.svg';

const fadeInProps = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="brand" href="#home" aria-label="K2 Software Home">
          <img src={logoK2} alt="K2 Software" style={{ height: 36, objectFit: 'contain' }} />
        </a>

        <nav className="nav">
          <a href="#solucoes">Soluções Corporativas</a>
          <a href="#impacto">Impacto</a>
          <a href="#metodo">Método K2</a>
        </nav>

        <a href="#contato" className="btn btn--primary btn--sm">
          Falar com um Consultor
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <motion.div className="hero__content" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <span className="pill">
            <Target size={16} style={{ marginRight: '8px' }} />
            Crescimento Previsível
          </span>
          <h1>
            Acelere suas vendas com uma operação inteligente.
          </h1>
          <p className="lead">
            Transforme sua gestão corporativa e financeira. Na K2 Software, unimos tecnologia e estratégia para empresas que não aceitam perder controle e receita.
          </p>

          <div className="hero__actions">
            <a href="#contato" className="btn btn--primary">
              Agendar Diagnóstico <ArrowRight size={20} />
            </a>
            <a href="#solucoes" className="btn btn--outline-dark">
              Conhecer a Metodologia
            </a>
          </div>
          
          <div style={{ display: 'flex', gap: '24px', marginTop: '40px', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500, flexWrap: 'wrap' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={18} color="var(--primary)"/> Implementação consultiva</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={18} color="var(--primary)"/> Suporte especializado</span>
          </div>
        </motion.div>

        <motion.div className="hero__media" initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <img 
            className="hero__img" 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
            alt="Profissional interagindo com o sistema de gestão K2" 
          />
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
      desc: "Administre o caixa, audite tributos e tenha uma visão exata sobre custos com segurança institucional."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Painéis de Decisão",
      desc: "Visualize margens e riscos de negócio instantaneamente para guiar seu time corporativo no que eleva a receita."
    }
  ];

  return (
    <section id="solucoes" className="section section--alt">
      <div className="container">
        <motion.div className="section__header" {...fadeInProps}>
          <h2>Tecnologia adaptada para escalar seu negócio</h2>
          <p className="lead">Muito mais que um ERP, a K2 Software estrutura os processos de ponta a ponta na sua empresa, do primeiro contato do cliente até o DRE.</p>
        </motion.div>

        <motion.div className="solutions-grid" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}>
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

function Metrics() {
  const stats = [
    { value: "+37%", label: "Conversão Comercial Média" },
    { value: "-41%", label: "Redução de Retrabalho" },
    { value: "90 dias", label: "Tempo p/ Ganho de Eficiência" }
  ];

  return (
    <section id="impacto" className="section">
      <div className="container">
        <motion.div className="section__header" {...fadeInProps}>
          <h2>Resultados medidos e auditados</h2>
        </motion.div>

        <motion.div className="metrics-grid" variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-50px" }}>
          {stats.map((item, idx) => (
            <motion.div className="metric-card" key={idx} variants={staggerItem}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Method() {
  const steps = [
    {
      title: "Diagnóstico e Arquitetura",
      desc: "Mapeamento em profundidade da sua estrutura atual: apontando onde recursos são perdidos."
    },
    {
      title: "Engenharia de Processos",
      desc: "A parametrização do ambiente K2 Software e treinamentos alinhados à cultura da sua equipe."
    },
    {
      title: "Evolução Contínua",
      desc: "Otimização perene. Revisamos resultados corporativos lado a lado com seus gestores."
    }
  ];

  return (
    <section id="metodo" className="section section--alt">
      <div className="container method-grid">
        <motion.div className="method-content" {...fadeInProps}>
          <div>
            <span className="pill" style={{ marginBottom: '16px' }}>Excelência Operacional</span>
            <h2>Nossa metodologia de implantação.</h2>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {steps.map((step, idx) => (
              <div className="method-step" key={idx}>
                <div className="method-step__number">{idx + 1}</div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="method-media" {...fadeInProps}>
          <BarChart size={48} style={{ marginBottom: '32px', opacity: 0.8 }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '24px' }}>Precisão na Tomada de Decisão</h2>
          <p style={{ fontSize: '1.25rem', lineHeight: 1.6, opacity: 0.9 }}>
            A K2 consolida não apenas dados de faturamento, mas inteligência corporativa. É o cruzamento perfeito entre a contabilidade gerencial e o motor de crescimento do negócio.
          </p>
          <img src={logoK2Symbol} alt="Símbolo K2" style={{ position: 'absolute', bottom: '-40px', right: '-40px', height: '200px', opacity: 0.1, filter: 'grayscale(100%) brightness(200%)' }} />
        </motion.div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contato" className="cta-section">
      <div className="container">
        <motion.div className="cta-box" {...fadeInProps}>
          <div>
            <h2>Disposto a modernizar a sua governança?</h2>
            <p>Deixe o amadorismo no passado. Fale agora com nossos consultores corporativos e entenda o impacto imediato da K2 Software no seu faturamento.</p>
          </div>
          
          <form style={{ background: 'var(--surface-card)', padding: '32px', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Nome completo" required style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--line-color)', fontSize: '1rem', width: '100%' }} />
            <input type="email" placeholder="E-mail corporativo" required style={{ padding: '16px', borderRadius: '8px', border: '1px solid var(--line-color)', fontSize: '1rem', width: '100%' }} />
            <button className="btn btn--primary" style={{ width: '100%', marginTop: '8px' }}>
              Solicitar Contato
            </button>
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
        <Metrics />
        <Method />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
