import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, Heart, Users, Brain, MessageCircle, Eye, Ear, Lightbulb, Coffee, Calendar, Gift, HelpingHand } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// Importando as imagens
import image1 from './assets/refined_images/image_1_refined.png';
import image5 from './assets/refined_images/image_5_refined.png';
import image6 from './assets/refined_images/image_6_simple.png';

function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (cardId) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const sections = [
    {
      id: 'hero',
      title: 'Como Fazer Amigos e Transformar Conversas em Conexões',
      subtitle: 'Dicas Práticas para Construir Conexões Duradouras',
      description: 'Um guia simples para criar e nutrir novas amizades',
      image: image1
    },
    {
      id: 'importance',
      title: 'Por Que as Amizades São Importantes',
      subtitle: 'As conexões que fazemos moldam quem somos e como vivemos',
      cards: [
        {
          icon: Heart,
          title: 'Bem-estar Emocional',
          description: 'Amigos proporcionam apoio emocional, reduzindo o estresse e a ansiedade em até 50% durante momentos difíceis.'
        },
        {
          icon: Brain,
          title: 'Saúde Mental',
          description: 'Pessoas com círculos sociais fortes têm 30% menos probabilidade de desenvolver depressão e melhor função cognitiva.'
        },
        {
          icon: Users,
          title: 'Crescimento Pessoal',
          description: 'Amizades diversas expandem perspectivas, desenvolvem empatia e criam oportunidades para novas experiências.'
        }
      ],
      image: image5
    },
    {
      id: 'mindset',
      title: 'Mentalidade para Fazer Amigos',
      subtitle: 'Cultive estas atitudes essenciais:',
      items: [
        'Autenticidade - seja genuíno, não tente ser quem você não é',
        'Curiosidade - interesse sincero pelos outros cria conexões reais',
        'Vulnerabilidade - compartilhar experiências pessoais constrói confiança',
        'Confiança - acredite que você tem valor a oferecer em uma amizade',
        'Paciência - amizades significativas levam tempo para se desenvolver'
      ],
      note: 'Lembre-se: As pessoas são naturalmente atraídas por aqueles que demonstram confiança e autenticidade.',
      image: image6
    },
    {
      id: 'places',
      title: 'Onde Conhecer Novas Pessoas',
      subtitle: 'Existem inúmeras oportunidades para fazer novas conexões no seu dia a dia',
      cards: [
        {
          title: 'Ambiente Educacional',
          description: 'Universidades, cursos livres, workshops e grupos de estudo conectam pessoas com interesses intelectuais semelhantes.'
        },
        {
          title: 'Ambiente Profissional',
          description: 'Colegas de trabalho, eventos da indústria e grupos profissionais oferecem conexões baseadas em objetivos compartilhados.'
        },
        {
          title: 'Hobbies e Atividades',
          description: 'Esportes, aulas de arte, voluntariado e clubes de leitura reúnem pessoas com paixões semelhantes.'
        },
        {
          title: 'Comunidades Online',
          description: 'Grupos do Facebook, fóruns e aplicativos de amizade podem ser pontos de partida para conexões que se tornam presenciais.'
        }
      ]
    },
    {
      id: 'conversation',
      title: 'Iniciando uma Conversa',
      subtitle: 'As primeiras palavras podem ser as mais difíceis, mas também as mais importantes',
      examples: [
        '"Muito legal seu/sua ____ (item, camiseta, livro). Onde você conseguiu?"',
        '"Você já experimentou o ____ (café, restaurante) aqui perto? Dizem que é muito bom."',
        '"O que você achou do ____ (evento, palestra, aula) até agora?"',
        '"Notei que você está ____ (lendo, trabalhando em algo). Estou pensando em iniciar também, vale a pena?"'
      ],
      tip: 'Dica: Perguntas abertas (que não podem ser respondidas com sim/não) incentivam respostas mais elaboradas.'
    },
    {
      id: 'listening',
      title: 'Habilidades de Escuta Ativa',
      subtitle: 'Ouvir para entender, não apenas para responder',
      steps: [
        {
          number: '01',
          icon: Eye,
          title: 'Mantenha Contato Visual',
          description: 'Olhe diretamente para a pessoa que está falando, demonstrando atenção plena e respeito.'
        },
        {
          number: '02',
          icon: MessageCircle,
          title: 'Elimine Distrações',
          description: 'Guarde o celular e evite olhar ao redor. Mostre que aquele momento é dedicado à conversa.'
        },
        {
          number: '03',
          icon: Ear,
          title: 'Faça Perguntas Relevantes',
          description: '"Como você se sentiu quando isso aconteceu?" ou "O que você decidiu fazer depois?"'
        },
        {
          number: '04',
          icon: Heart,
          title: 'Demonstre Empatia',
          description: 'Use frases como "Isso deve ter sido difícil" ou "Entendo por que você se sentiu assim".'
        }
      ]
    },
    {
      id: 'interests',
      title: 'Encontrando Interesses Comuns',
      subtitle: 'Encontrar pontos de conexão transforma conversas superficiais em oportunidades para amizades mais profundas.',
      items: [
        'Faça perguntas exploratórias sobre hobbies, filmes, música ou experiências de vida',
        'Compartilhe experiências pessoais para incentivar reciprocidade',
        'Preste atenção a detalhes que possam revelar interesses comuns',
        'Mantenha-se atualizado sobre tópicos culturais e notícias para ter pontos de referência'
      ],
      tip: 'Dica profissional: O método FORM (Família, Ocupação, Recreação, Motivação) é uma estrutura útil para descobrir interesses comuns em conversas iniciais.'
    },
    {
      id: 'silence',
      title: 'Evitando Silêncios Constrangedores',
      subtitle: 'Estratégias para manter o fluxo da conversa mesmo quando parece que os assuntos estão se esgotando',
      strategies: [
        {
          title: 'Perguntas Abertas',
          description: 'Use perguntas que exigem mais que respostas sim/não. "O que você mais gosta no seu trabalho?" em vez de "Você gosta do seu trabalho?"'
        },
        {
          title: 'Tópicos Atuais',
          description: 'Tenha alguns assuntos atuais em mente: um filme recente, um evento local ou uma notícia interessante (evite política ou temas controversos inicialmente).'
        },
        {
          title: 'História Pessoal',
          description: 'Compartilhe uma experiência pessoal relacionada ao tema para aprofundar a conversa e criar oportunidade para a outra pessoa fazer o mesmo.'
        },
        {
          title: 'Mudança de Ambiente',
          description: 'Sugira uma mudança física - caminhar até outro local, pegar um café, ou observar algo no ambiente para criar novos estímulos de conversa.'
        }
      ]
    },
    {
      id: 'maintaining',
      title: 'Construindo e Mantendo a Amizade',
      subtitle: 'As pequenas atitudes consistentes são o que transformam conhecidos em amigos',
      actions: [
        {
          icon: Brain,
          title: 'Lembre-se dos Detalhes',
          description: 'Guarde informações importantes sobre seus amigos como aniversários, preferências e desafios pessoais para demonstrar que você se importa.'
        },
        {
          icon: Calendar,
          title: 'Planeje Encontros',
          description: 'Tome a iniciativa de marcar atividades regulares. Sugira algo específico em vez de um vago "vamos nos encontrar algum dia".'
        },
        {
          icon: MessageCircle,
          title: 'Mantenha Contato',
          description: 'Envie mensagens periódicas sem motivo específico além de manter a conexão. Compartilhe algo que lembrou você da pessoa.'
        },
        {
          icon: Gift,
          title: 'Celebre Conquistas',
          description: 'Demonstre entusiasmo genuíno pelas realizações dos seus amigos, comemorando suas vitórias como se fossem suas.'
        },
        {
          icon: HelpingHand,
          title: 'Ofereça Apoio',
          description: 'Esteja presente nos momentos difíceis. Pergunte "Como posso ajudar?" e realmente cumpra o que prometer.'
        }
      ]
    },
    {
      id: 'challenge',
      title: 'Seu Desafio',
      subtitle: 'Hoje, dê um pequeno passo em direção a uma nova amizade.',
      description: 'Escolha uma ação desta apresentação e coloque-a em prática nas próximas 24 horas:',
      actions: [
        'Inicie uma conversa com alguém novo',
        'Pratique a escuta ativa com um colega',
        'Reconecte-se com um amigo distante',
        'Convide alguém para um café ou atividade'
      ],
      note: 'Lembre-se: cada amizade significativa começou com um simples "olá".'
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const currentSection = Math.floor(scrollPosition / windowHeight);
      setActiveSection(Math.min(currentSection, sections.length - 1));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold text-foreground">Guia de Amizades</h1>
            <div className="flex space-x-2">
              {sections.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    const element = document.getElementById(sections[index].id);
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${activeSection === index ? 'bg-primary' : 'bg-muted'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Como Fazer Amigos e Transformar Conversas em Conexões
            </h1>
            <h2 className="text-xl lg:text-2xl text-primary mb-4 font-semibold">
              Dicas Práticas para Construir Conexões Duradouras
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Um guia simples para criar e nutrir novas amizades
            </p>
            <button
              onClick={() => {
                const element = document.getElementById('importance');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-primary hover:bg-primary-foreground text-primary-foreground px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Começar Jornada
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <img
              src={image1}
              alt="Duas figuras de madeira se dando as mãos"
              className="max-w-full h-auto rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Importance Section */}
      <section id="importance" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Por Que as Amizades São Importantes
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              As conexões que fazemos moldam quem somos e como vivemos
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {sections[1].cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6 mx-auto">
                  <card.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 text-center">
                  {card.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <img
              src={image5}
              alt="Grupo de amigos fazendo high five"
              className="max-w-md h-auto rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Mindset Section */}
      <section id="mindset" className="min-h-screen flex items-center justify-center px-4 py-20 bg-card">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Mentalidade para Fazer Amigos
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Cultive estas atitudes essenciais:
            </p>
            <ul className="space-y-4 mb-8">
              {sections[2].items.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                  <p className="text-foreground leading-relaxed">{item}</p>
                </motion.li>
              ))}
            </ul>
            <div className="bg-muted p-6 rounded-xl border-l-4 border-primary">
              <p className="text-foreground font-medium">
                {sections[2].note}
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <img
              src={image6}
              alt="Pessoas conversando ao redor de uma mesa"
              className="max-w-full h-auto rounded-2xl shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Places Section */}
      <section id="places" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Onde Conhecer Novas Pessoas
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Existem inúmeras oportunidades para fazer novas conexões no seu dia a dia
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {sections[3].cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {card.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversation Section */}
      <section id="conversation" className="min-h-screen flex items-center justify-center px-4 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Iniciando uma Conversa
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              As primeiras palavras podem ser as mais difíceis, mas também as mais importantes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {sections[4].examples.map((example, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <p className="text-foreground italic text-lg">
                  {example}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-muted p-6 rounded-xl border-l-4 border-primary max-w-4xl mx-auto"
          >
            <p className="text-foreground font-medium text-lg">
              {sections[4].tip}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Listening Section */}
      <section id="listening" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Habilidades de Escuta Ativa
            </h2>
            <p className="text-xl text-muted-foreground">
              Ouvir para entender, não apenas para responder
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {sections[5].steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center mb-6">
                  <div className="text-3xl font-bold text-primary mr-4">
                    {step.number}
                  </div>
                  <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section id="interests" className="min-h-screen flex items-center justify-center px-4 py-20 bg-card">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Encontrando Interesses Comuns
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Encontrar pontos de conexão transforma conversas superficiais em oportunidades para amizades mais profundas.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <ul className="space-y-6 mb-12">
              {sections[6].items.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start space-x-4 bg-muted p-6 rounded-xl"
                >
                  <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-foreground leading-relaxed text-lg">{item}</p>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-muted p-8 rounded-xl border-l-4 border-primary"
            >
              <div className="flex items-center mb-4">
                <Lightbulb className="w-6 h-6 text-primary mr-3" />
                <span className="font-bold text-primary">Dica Profissional</span>
              </div>
              <p className="text-foreground text-lg">
                {sections[6].tip}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Silence Section */}
      <section id="silence" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Evitando Silêncios Constrangedores
            </h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto">
              Estratégias para manter o fluxo da conversa mesmo quando parece que os assuntos estão se esgotando
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {sections[7].strategies.map((strategy, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
              >
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  {strategy.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {strategy.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Maintaining Section */}
      <section id="maintaining" className="min-h-screen flex items-center justify-center px-4 py-20 bg-card">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Construindo e Mantendo a Amizade
            </h2>
            <p className="text-xl text-muted-foreground">
              As pequenas atitudes consistentes são o que transformam conhecidos em amigos
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sections[8].actions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-muted rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-background rounded-full mb-6 mx-auto shadow-md">
                  <action.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4 text-center">
                  {action.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {action.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section id="challenge" className="min-h-screen flex items-center justify-center px-4 py-20 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Seu Desafio
            </h2>
            <p className="text-2xl mb-8 opacity-90">
              Hoje, dê um pequeno passo em direção a uma nova amizade.
            </p>
            <p className="text-xl mb-12 opacity-80 max-w-4xl mx-auto">
              Escolha uma ação desta apresentação e coloque-a em prática nas próximas 24 horas:
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
              {sections[9].actions.map((action, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-background/10 backdrop-blur-sm p-6 rounded-xl border border-border/20 hover:bg-background/20 transition-all cursor-pointer"
                >
                  <p className="text-lg font-medium">
                    {action}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="bg-background/10 backdrop-blur-sm p-8 rounded-xl border border-border/20 max-w-4xl mx-auto"
            >
              <p className="text-2xl font-bold">
                {sections[9].note}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card text-foreground py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">
            Como Fazer Amigos e Transformar Conversas em Conexões
          </h3>
          <p className="text-muted-foreground mb-8">
            Um guia prático para construir relacionamentos duradouros
          </p>
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-primary hover:bg-primary-foreground text-primary-foreground px-6 py-3 rounded-full transition-all"
            >
              Voltar ao Topo
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
