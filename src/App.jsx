import { useState, useEffect, useRef } from 'react';
import perfilImg from './assets/perfil.jpeg';
import ProjectCard from './assets/components/ProjectCard';
import './index.css';

function App() {
  // Mobile menu state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const navRef = useRef(null);
  const hamburgerRef = useRef(null);

  // Close menu function
  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = '';
  };

  // Toggle menu function
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    document.body.style.overflow = !isMenuOpen ? 'hidden' : '';
  };

  // Update active section on scroll
  useEffect(() => {
    const sections = document.querySelectorAll('section');
    
    const updateActiveSection = () => {
      let current = '';
      const scrollPosition = window.scrollY + 150;
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          current = section.getAttribute('id');
        }
      });
      
      setActiveSection(current || 'home');
    };
    
    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection();
    
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  // Close menu on window resize (desktop)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        closeMenu();
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  // Handle smooth scroll and close menu
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      closeMenu();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome')?.value.trim();
    showToast(nome ? `✨ Obrigado ${nome}! Mensagem enviada com sucesso.` : '📨 Mensagem enviada! Em breve retornarei.');
    e.target.reset();
  };

  // Toast notification
  const showToast = (msg) => {
    const existingToast = document.querySelector('.toast-msg');
    if(existingToast) existingToast.remove();
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerText = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      if(toast.parentNode) toast.remove();
    }, 3000);
  };

  return (
    <>
      <header className="header">
        <nav className="nav" ref={navRef}>
          <div className="logo">
            <a href="#home" onClick={(e) => handleNavClick(e, '#home')}>Port<span>fólio</span></a>
          </div>
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#home" className={`nav-link ${activeSection === 'home' ? 'active' : ''}`} onClick={(e) => handleNavClick(e, '#home')}>Início</a></li>
            <li><a href="#sobre" className={`nav-link ${activeSection === 'sobre' ? 'active' : ''}`} onClick={(e) => handleNavClick(e, '#sobre')}>Sobre</a></li>
            <li><a href="#projetos" className={`nav-link ${activeSection === 'projetos' ? 'active' : ''}`} onClick={(e) => handleNavClick(e, '#projetos')}>Projetos</a></li>
            <li><a href="#contato" className={`nav-link ${activeSection === 'contato' ? 'active' : ''}`} onClick={(e) => handleNavClick(e, '#contato')}>Contato</a></li>
          </ul>
          <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} ref={hamburgerRef}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </nav>
      </header>

      <section id="home" className="home">
        <div className="home-content">
          <div className="home-text">
            <h3>Olá, eu sou</h3>
            <h1>Antonio Alamberg Rodrigues Silva</h1>
            <h2>Desenvolvedor</h2>
            <p>Transformando ideias em soluções digitais inovadoras</p>
            <div className="home-buttons">
              <a href="#contato" className="btn-primary" onClick={(e) => handleNavClick(e, '#contato')}>Contrate-me</a>
              <a href="#projetos" className="btn-secondary" onClick={(e) => handleNavClick(e, '#projetos')}>Ver Projetos</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/Silva123-web?tab=repositories" target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-github"></i></a>
              <a href="https://wa.me/5586999094808" target="_blank" rel="noopener noreferrer" className="social-link"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="home-image">
            <div className="profile-img-wrapper">
              <img className="profile-img" src={perfilImg} alt="Antonio Alamberg" />
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="sobre">
        <div className="container">
          <h2 className="section-title">Sobre Mim</h2>
          <div className="sobre-content">
            <div className="sobre-text">
              <h3>Quem sou eu?</h3>
              <p>Eu sou Antonio Alamberg Rodrigues Silva, 42 anos, residente em Barro Duro – Piauí, profissional dedicado à educação e ao constante desenvolvimento pessoal e acadêmico. Casado há oito anos, construí uma trajetória marcada pelo compromisso com o ensino e a transformação social por meio da educação.
                Atuo como professor efetivo nas prefeituras de Barro Duro e Passagem Franca, contribuindo de forma significativa para a formação de alunos e para o fortalecimento da educação pública na minha região. Possuo formação em Pedagogia pela FAK e em Letras – Inglês pela UESPI, além de estar atualmente em processo de graduação em Tecnologia em Sistemas para Internet (TSI), ampliando meus conhecimentos na área tecnológica.
                Sou especialista em Psicopedagogia Clínica e Institucional e em Gestão Escolar pela FAEME, áreas que reforçam a minha atuação educacional com uma visão ampla e estratégica do processo de ensino-aprendizagem.
                Além da minha vida profissional, aprecio estar em família com momentos de lazer, assisto filmes, novelas, jornais, séries e musicais, atividades que contribuem para meu equilíbrio pessoal e bem-estar.
                Demonstro a todos instante força, resiliência e fé diante dos desafios, realizo tratamento de diálise há mais de um ano, mantendo uma postura positiva diante da vida, guiado pela minha frase de destaque:
                "Um dia de cada vez."</p>
              
              <div className="skills">
                <h4>Área de Atuação e Habilidades</h4>
                <div className="skill-tags">
                  <span>Educação infantil</span>
                  <span>Professor</span>
                  <span>Língua inglesa</span>
                  <span>Psicopedagogia</span>
                  <span>Desenvolvedor em Formação</span>
                </div>
              </div>

              <div className="info-pessoal">
                <h4>Informações Pessoais</h4>
                <ul>
                  <li><i className="fas fa-map-marker-alt"></i>Barro Duro – Piauí</li>
                  <li><i className="fas fa-envelope"></i>alamberg_silva@hotmail.com</li>
                  <li><i className="fas fa-phone"></i>+55 86 9909-4808</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projetos" className="projetos">
        <div className="container">
          <h2 className="section-title">Meus Projetos</h2>
          <div className="projetos-grid">
            <ProjectCard 
              title="Em Teste"
              description="Projeto em desenvolvimento"
              techs={["sem codigo no momento"]}
              demoLink="https://github.com/Silva123-web?tab=repositories"
              codeLink="#"
              icon="fa-store"
            />
            <ProjectCard 
              title="Sistema de Tarefas"
              description="Em andamento"
              techs={["Em desenvolvimento"]}
              demoLink="https://github.com/Silva123-web?tab=repositories"
              codeLink="#"
              icon="fa-tasks"
            />
          </div>
        </div>
      </section>

      <section id="contato" className="contato">
        <div className="container">
          <h2 className="section-title">Entre em Contato</h2>
          <div className="contato-content">
            <div className="contato-info">
              <h3>Vamos conversar!</h3>
              <p>Estou sempre aberto a novos projetos, oportunidades de trabalho e parcerias. Entre em contato e vamos criar algo incrível juntos!</p>
              <div className="contato-detalhes">
                <div className="detalhe-item"><i className="fas fa-envelope"></i>
                  <div>
                    <h4>Email</h4>
                    <p>alamberg_silva@hotmail.com</p>
                  </div>
                </div>
                <div className="detalhe-item"><i className="fab fa-whatsapp"></i>
                  <div>
                    <h4>WhatsApp</h4>
                    <p>+55 86 9909-4808</p>
                  </div>
                </div>
              </div>
              <div className="redes-sociais">
                <a href="https://github.com/Silva123-web?tab=repositories" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-github"></i></a>
                <a href="https://wa.me/5586999094808" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-whatsapp"></i></a>
              </div>
            </div>
            <div className="contato-form">
              <form id="contactForm" onSubmit={handleSubmit}>
                
                 
                <p>🐙 <strong>GitHub:</strong> <a href="https://github.com/Silva123-web?tab=repositories" target="_blank">entrar no GitHub</a></p>
                
                <p>📱 <strong>WhatsApp direto:</strong>
                    <a href="https://wa.me/5586999110059"
                        target="_blank" class="whatsapp-link">
                       Enviar mensagem no WhatsApp
                    </a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Antonio Alamberg. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}

export default App;