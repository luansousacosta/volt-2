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

const previewHighlights = [
  'Fluxo de conteúdo pronto para publicar em qualquer CMS.',
  'Componentes reutilizáveis que aceleram novas páginas e campanhas.',
  'SEO técnico e métricas de performance monitoradas em tempo real.',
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

      <section className={`${styles.section} ${styles.previewSection}`} id="previa">
        <Container size={'large'}>
          <div className={styles.previewContent}>
            <div className={styles.previewCopy}>
              <Title
                name={'Veja uma prévia da experiência'}
                subtitle={'Apresentamos layout, fluxo de conteúdo e integrações antes da implementação final.'}
                color={'var(--standard-white)'}
                maxWidth={'520px'}
              />
              <p className={styles.previewDescription}>
                Cada projeto começa com uma versão navegável que permite validar mensagens, interações e visual antes de entrar
                em desenvolvimento. Assim, garantimos que sua equipe aprove o conceito com confiança.
              </p>
              <ul className={styles.previewHighlights}>
                {previewHighlights.map((item) => (
                  <li key={item}>
                    <span className={styles.previewIcon} aria-hidden={'true'}>
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.previewMockup}>
              <div className={styles.previewBrowser}>
                <div className={styles.previewBrowserBar}>
                  <span />
                  <span />
                  <span />
                </div>

                <div className={styles.previewHero}>
                  <div>
                    <span className={styles.previewBadge}>Volt Studio</span>
                    <h3>Site completo em 4 semanas</h3>
                    <p>Copy alinhada à sua marca, animações suaves e páginas prontas para converter.</p>
                  </div>
                  <div className={styles.previewHeroCta}>
                    <div className={styles.previewButton}>Vamos conversar</div>
                    <span>Retorno em até 24h úteis</span>
                  </div>
                </div>

                <div className={styles.previewGrid}>
                  <div className={`${styles.previewCard} ${styles.previewCardHighlight}`}>
                    <h4>Agendamento integrado</h4>
                    <p>Integre com CRM, Google Calendar ou RD Station sem complicação.</p>
                  </div>
                  <div className={styles.previewCard}>
                    <h4>Biblioteca de blocos</h4>
                    <p>Seções moduladas para campanhas, lançamentos e novos produtos.</p>
                  </div>
                  <div className={styles.previewCard}>
                    <h4>Analytics em foco</h4>
                    <p>Eventos configurados e dashboards para acompanhamento de resultados.</p>
                  </div>
                </div>

                <div className={styles.previewFooter}>
                  <div className={styles.previewAvatar} aria-hidden={'true'} />
                  <div>
                    <strong>Dashboard de resultados</strong>
                    <p>Visualize leads, agendamentos e funil de conversão em tempo real.</p>
                  </div>
                </div>
              </div>
            </div>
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
