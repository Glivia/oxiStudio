import {
  Palette,
  Lightbulb,
  Rocket,
  Users,
  Quote,
  Star,
  Mail,
  Send,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import oxiStudioLogo from './assets/oxi_studio_2x.png';

function App() {
  const navLinks = ['Início', 'Sobre', 'Projetos', 'Feedbacks', 'Contato'];
  const quickLinks = ['Início', 'Sobre', 'Projetos', 'Feedbacks', 'Contato'];
  const features = [
    {
      icon: Palette,
      title: 'IDENTIDADE VISUAL',
      description:
        'Criamos logotipos,manual de identidade visual e brandbooks que tornam sua marca única e recognizível.',
    },
    {
      icon: Lightbulb,
      title: 'ESTRATÉGIA DE MARCA',
      description:
        'Desenvolvemos estratégias de posicionamento que conectam sua marca ao público-alvo de forma autêntica.',
    },
    {
      icon: Rocket,
      title: 'PROJETOS DIGITAIS',
      description:
        'Sites institucionais, landing pages e interfaces modernas com foco em conversão e experiência do usuário.',
    },
    {
      icon: Users,
      title: 'CONSULTORIA',
      description:
        'Acompanhamento personalizado para entender o comportamento do seu público e otimizar resultados.',
    },
  ];
  const projects = [
    {
      title: 'Horizon Brand',
      category: 'Branding',
      description: 'Identidade completa para startup de tecnologia.',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
    },
    {
      title: 'Foodie App',
      category: 'Digital',
      description: 'UX/UI para aplicativo delivery.',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop',
    },
    {
      title: 'TechCorp Site',
      category: 'Web Design',
      description: 'Website institucional moderno.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    },
  ];
  const testimonials = [
    {
      text: 'Trabalho extraordinário! A equipe entendeu perfeitamente a essência da nossa marca e entregou algo muito além das expectativas.',
      name: 'Carlos Eduardo',
      role: 'CEO, Horizon Tech',
    },
    {
      text: 'Profissionais extremamente dedicados. Cada detalhe foi pensado com muito cuidado e estratégica.',
      name: 'Mariana Santos',
      role: 'Diretora de Marketing, Foodie',
    },
  ];
  const contactInfo = [
    { icon: Mail, title: 'Email', value: 'contato@oxistudio.com.br' },
    { icon: Phone, title: 'Telefone', value: '(11) 99999-9999' },
    { icon: MapPin, title: 'Endereço', value: 'Av. Paulista, 1000 - São Paulo, SP' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen font-sans">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-blue-600">OxiStudio</div>
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollToSection(link.toLowerCase())}
                className="text-slate-600 hover:text-blue-600 transition-colors text-sm font-medium"
              >
                {link}
              </button>
            ))}
          </div>
        </nav>
      </header>

{/* HERO SECTION */}
      <section id="início" className="bg-gradient-to-bl from-blue-600 via-blue-800 to-blue-950 pt-24 pb-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-30">
            <div className="text-white text-center md:text-left w-full md:w-2/5 md:pl-12">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
                Onde estratégia encontra design.
              </h1>
              <p className="text-xl md:text-2xl font-medium mb-6">Design, identidade e presença digital.</p>
              <p className="text-lg text-blue-100 mb-8">
                Criando marcas simples, fortes e funcionais. Orçamentos via DM.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button
                  onClick={() => scrollToSection('contato')}
                  className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors"
                >
                  Fale Conosco
                </button>
                <button
                  onClick={() => scrollToSection('projetos')}
                  className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
                >
                  Ver Projetos
                </button>
              </div>
            </div>
            <div className="flex justify-center items-center w-full md:w-3/5">
              <img src={oxiStudioLogo} alt="OXi Studio" style={{ width: '1400px', height: 'auto' }} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative block w-full" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0,60 C200,120 400,0 720,60 C1000,120 1200,0 1440,60 L1440,120 L0,120 Z" className="fill-white"></path>
          </svg>
        </div>
      </section>

      {/* NOSSO FOCO */}
      <section id="sobre" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Nosso Foco!
            </h2>
            <p className="text-slate-600 text-lg">
              O que esse estúdio faz e como ele pensa?
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-xl p-6 text-left hover:shadow-lg transition-all"
              >
                <feature.icon className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-blue-600 uppercase text-sm font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSSA VISÃO */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <div className="bg-blue-50 rounded-2xl py-12 px-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-600 uppercase tracking-wider mb-6">
              Nossa Visão
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Design não é só estética. É estratégia.
            </h3>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto mb-4">
              Acreditamos que cada elemento visual deve comunicar algo. Das cores às formas,
              cada escolha carrega um propósito estratégico que conecta sua marca ao público.
            </p>
            <p className="text-slate-800 font-semibold text-lg">
              Nada é aleatório. Cada escolha visual existe por um motivo.
            </p>
          </div>
        </div>
      </section>

      {/* NOSSOS PROJETOS */}
      <section id="projetos" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Nossos Projetos
            </h2>
            <p className="text-slate-600 text-lg">
              Confere alguns dos trabalhos...
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-b-xl overflow-hidden hover:shadow-lg transition-all"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="inline-block bg-blue-50 text-blue-600 text-xs px-3 py-1 rounded-full mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-slate-800 font-bold text-lg mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEEDBACKS */}
      <section id="feedbacks" className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Feedbacks
            </h2>
            <p className="text-slate-600 text-lg">
              O que nossos clientes dizem
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white shadow-sm rounded-xl p-8"
              >
                <Quote className="w-12 h-12 text-blue-600 mb-4" />
                <p className="text-slate-600 text-lg italic mb-6">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-800">{testimonial.name}</p>
                    <p className="text-slate-600 text-sm">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 text-blue-600 fill-blue-600"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              Entre em Contato
            </h2>
            <p className="text-slate-600 text-lg">
              Estamos prontos para criar algo incrível juntos
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-slate-600 text-sm">{info.title}</p>
                    <p className="text-slate-800 font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
              <div className="bg-blue-600 text-white rounded-xl p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5" />
                  <p className="font-bold">Horário de Atendimento</p>
                </div>
                <p className="text-blue-100">Seg a Sex: 09h às 18h</p>
                <p className="text-blue-100">Sábados: 09h às 13h</p>
              </div>
            </div>
            <div className="bg-white border border-slate-100 shadow-sm rounded-xl p-8">
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-slate-600 text-sm mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-slate-600 text-sm mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-slate-600 text-sm mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="(11) 99999-9999"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-slate-600 text-sm mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                    placeholder="Sua mensagem..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">OXi Studio</h3>
              <p className="text-blue-100">
                Criando marcas simples, fortes e funcionais. Design que conecta estratégia ao resultado.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="text-blue-100 hover:text-white transition-colors"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <button
                  aria-label="Instagram"
                  className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </button>
                <button
                  aria-label="Email"
                  className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </button>
                <button
                  aria-label="Contato"
                  className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </button>
                <button
                  aria-label="LinkedIn"
                  className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-500 pt-8 text-center text-blue-100">
            <p>&copy; 2026 OXi Studio. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;