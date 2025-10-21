import * as React from 'react';

import AttributeGrid from '../components/AttributeGrid';
import Container from '../components/Container';
import Hero from '../components/Hero';
import Layout from '../components/Layout/Layout';
import Quote from '../components/Quote';
import Title from '../components/Title';

import * as styles from './index.module.css';

const services = [
  {
    title: 'Sites institucionais',
    description:
      'Presença digital profissional com páginas rápidas, responsivas e pensadas para converter visitantes em clientes.',
  },
  {
    title: 'Lojas virtuais',
    description:
      'Catálogo completo para seus produtos com checkout integrado, gestão simplificada e foco em aumento de vendas.',
  },
  {
    title: 'Landing pages de campanhas',
    description:
      'Páginas direcionadas para lançamentos e captação de leads, otimizadas para SEO e mensuração de resultados.',
  },
];

const projects = [
  {
    title: 'Cafeteria Horizonte',
    description:
      'Transformamos o cardápio e a agenda de eventos em um hub digital intuitivo que ajudou a triplicar as reservas semanais.',
    highlights: ['Integração com Google Maps', 'Seção de eventos atualizada automaticamente', 'Blog com receitas da casa'],
  },
  {
    title: 'Estúdio Core Fit',
    description:
      'Criamos uma experiência dinâmica para apresentar planos, horários e depoimentos reais dos alunos do estúdio de pilates.',
    highlights: ['Área de alunos com planos personalizados', 'Automação de formulários de contato', 'Layout pensado para mobile'],
  },
  {
    title: 'Florista Aurora',
    description:
      'Uma loja virtual completa com kits sazonais, assinatura de flores e entregas rastreáveis em tempo real.',
    highlights: ['Checkout seguro', 'Gestão de assinatura', 'Painel para acompanhamento de pedidos'],
  },
];

const testimonials = [
  {
    quote:
      '“A Volt cuidou de tudo: identidade visual, conteúdo e estratégia. Em menos de dois meses dobramos o número de contatos qualificados.”',
    author: 'Marina Costa — Cofundadora da Florista Aurora',
  },
  {
    quote:
      '“Nosso novo site está sempre atualizado e pronto para campanhas. A equipe é proativa e entrega sugestões antes mesmo que eu peça.”',
    author: 'Renato Silva — Diretor do Estúdio Core Fit',
  },
];

const IndexPage = () => {
  const goToContact = React.useCallback(() => {
    const section = document.getElementById('contato');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <Layout>
      <Hero
        maxWidth={'620px'}
        image={'/banner2.png'}
        title={'Criamos sites modernos para negócios que querem crescer.'}
        subtitle={'Somos a Volt Studio, especialistas em sites rápidos, acessíveis e prontos para gerar resultados.'}
        ctaText={'Comece seu projeto'}
        ctaAction={goToContact}
        ctaStyle={styles.heroButton}
      />

      <section className={styles.section} id="servicos">
        <Container size={'large'}>
          <Title
            name={'Soluções completas para sua presença digital'}
            subtitle={'Do conceito ao lançamento, acompanhamos você em cada etapa do processo.'}
          />
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <article className={styles.card} key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} id="projetos">
        <Container size={'large'}>
          <Title
            name={'Projetos recentes'}
            subtitle={'Alguns dos lançamentos que entregamos nos últimos meses.'}
          />
          <div className={styles.projectsGrid}>
            {projects.map((project) => (
              <article className={`${styles.card} ${styles.projectCard}`} key={project.title}>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <ul>
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Quote
        bgColor={'var(--standard-light-grey)'}
        title={'Nosso compromisso'}
        quote={'“Cada site é construído com foco em performance, acessibilidade e facilidade de manutenção.”'}
      />

      <section className={styles.section}>
        <Container size={'medium'}>
          <Title
            name={'Clientes felizes, resultados reais'}
            subtitle={'Histórias de empresas que confiam na Volt para contar sua história online.'}
            maxWidth={'680px'}
          />
          <div className={styles.testimonialsGrid}>
            {testimonials.map((item) => (
              <blockquote className={styles.testimonial} key={item.author}>
                <p>{item.quote}</p>
                <cite>{item.author}</cite>
              </blockquote>
            ))}
          </div>
        </Container>
      </section>

      <section className={`${styles.section} ${styles.sectionCta}`} id="contato">
        <Container size={'medium'}>
          <Title
            name={'Pronto para começar?'}
            subtitle={'Conte sobre seu projeto e vamos criar um cronograma em até 24 horas úteis.'}
            maxWidth={'620px'}
          />
          <p className={styles.ctaText}>
            Preencha nosso briefing inicial ou fale diretamente com a equipe. Estamos prontos para entender suas metas e sugerir
            o melhor formato de site para o seu negócio.
          </p>
          <div className={styles.ctaActions}>
            <a className={styles.primaryButton} href="mailto:ola@voltstudio.com">
              Enviar um e-mail
            </a>
            <a className={styles.secondaryButton} href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">
              Conversar no WhatsApp
            </a>
          </div>
        </Container>
      </section>

      <AttributeGrid />
    </Layout>
  );
};

export default IndexPage;
