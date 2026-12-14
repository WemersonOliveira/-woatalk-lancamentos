import { InstitutionalFooter } from "@/components/institutional-footer";
import { lessonCatalog } from "@/lib/lesson-catalog.mjs";
import type { Metadata } from "next";
import "./aulas-ao-vivo.css";

export const metadata: Metadata = {
  title: "Aulas ao Vivo | WOA Talk",
  description: "Conheça as aulas ao vivo, as aulas especiais e as modalidades de conversação da WOA Talk.",
  alternates: {
    canonical: "https://www.woatalk.com.br/aulasaovivo",
  },
  robots: { index: true, follow: true },
};

const whatsappUrl = "https://wa.me/556181176884";

const highlights = [
  { icon: "◉", title: "Conversação ao vivo", detail: "Encontros semanais" },
  { icon: "✦", title: "Oliver AI Tutor", detail: "Pratique também fora da aula" },
  { icon: "▣", title: "WOA Talk Starter", detail: "Aprendizado gamificado" },
  { icon: "＋", title: "Mais de 400 aulas", detail: "Materiais e mentorias" },
];

const languages = [
  { name: "Inglês", code: "gb" },
  { name: "Francês", code: "fr" },
  { name: "Espanhol", code: "es" },
  { name: "Italiano", code: "it" },
  { name: "Russo", code: "ru" },
];

const lessons = lessonCatalog.map((lesson) => ({
  ...lesson,
  number: String(lesson.id).padStart(2, "0"),
  video: lesson.youtubeId ? `https://www.youtube.com/watch?v=${lesson.youtubeId}` : null,
  pdf: `/aulas-ao-vivo${lesson.pdf}`,
  image: `/aulas-ao-vivo${lesson.image}`,
  theme: lesson.theme === "sunset" ? "earth" : lesson.theme === "eagle" ? "career" : lesson.theme,
}));

const clubPlans = [
  { term: "6 meses", original: "R$ 697", pix: "R$ 297", installment: "12x de R$ 29,00", href: "https://www.asaas.com/000/c/xjryjv84b8goduo7" },
  { term: "1 ano", original: "R$ 987", pix: "R$ 487", installment: "12x de R$ 49,83", href: "https://www.asaas.com/000/c/i3kruhez2bvcmzy3" },
];

const exclusivePlans = [
  { term: "3 meses", original: "R$ 1.497", pix: "R$ 947,00", installment: "12x de R$ 95,58", href: "https://www.asaas.com/c/qq0erawef1mnkfyc" },
  { term: "6 meses", original: "R$ 1.987", pix: "R$ 1.487,00", installment: "12x de R$ 148,92", href: "https://www.asaas.com/c/5rn16zlohfmee7z6" },
  { term: "1 ano", original: "R$ 2.987", pix: "R$ 1.897,00", installment: "12x de R$ 193,92", href: "https://www.asaas.com/c/znhmmx5thpj8upsn" },
];

export default function AulasAoVivoPage() {
  return (
    <div className="aulas-ao-vivo-page">

      <main id="conteudo">
        <header className="site-header">
          <a className="brand" href="#inicio" aria-label="WOA Talk — início">
            <img className="brand-logo" src="/aulas-ao-vivo/images/woa-logo-header.webp" alt="WOA Talk" />
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#aulas">Aulas especiais</a>
            <a href="#experiencia">Aprendizado</a>
            <a href="#idiomas">Idiomas</a>
            <a href="#planos">Planos</a>
            <a href="#comparativo">Comparativo</a>
            <a href="#aulas-ao-vivo">Aulas ao vivo</a>
            <a href="#historia">Mr. Oliver</a>
            <a href="#depoimentos">Depoimentos</a>
          </nav>
        </header>

        <section className="hero-section" id="inicio" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true">
            <span className="orb orb-one" />
            <span className="orb orb-two" />
            <span className="light-beam" />
          </div>
          <div className="hero-copy">
            <p className="eyebrow"><span /> AULAS AO VIVO · UMA NOVA FORMA DE APRENDER</p>
            <h1 id="hero-title">Destrave sua<span>conversação.</span>Aprenda <em>falando.</em></h1>
            <p className="hero-description">Menos teoria isolada. Mais conversas reais, prática guiada e confiança para usar um novo idioma no seu dia a dia.</p>
            <div className="hero-actions">
              <a className="button button-primary hero-lessons-cta" href="#aulas">
                Assista às 4 aulas especiais de conversação e saiba se elas são para você.
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="hero-proof">
              <span className="proof-line" />
              <p>Pratique no seu ritmo. Evolua a cada conversa.</p>
            </div>
          </div>
          <div className="hero-visual" aria-label="Área reservada para a fotografia de Oliver">
            <div className="visual-ring ring-back" />
            <div className="visual-ring ring-front" />
            <div className="visual-glow" />
            <div className="hero-portrait">
              <img src="/aulas-ao-vivo/images/oliver-hero.webp" alt="Mr. Oliver, criador do Método WOA" />
              <div className="hero-portrait-label">
                <strong translate="no">Mr. Oliver</strong>
                <span>Criador do Método WOA</span>
              </div>
            </div>
            <div className="visual-caption">
              <span className="caption-dot" />
              <span>Aprender é colocar em prática.</span>
            </div>
          </div>
          <div className="hero-bottom">
            <span className="scroll-label">DESCUBRA SUA PRÓXIMA JORNADA</span>
            <span className="scroll-line" />
            <span className="scroll-number">WOA TALK · AULAS AO VIVO</span>
          </div>
        </section>

        <section className="lessons-section" id="aulas">
          <div className="section-heading">
            <p className="eyebrow">EXPERIMENTE O MÉTODO NA PRÁTICA</p>
            <h2>Quatro aulas especiais.<br /><span>Um novo jeito de aprender.</span></h2>
            <p>Explore temas diferentes e comece a desenvolver sua comunicação com experiências práticas.</p>
          </div>
          <div className="lesson-grid">
            {lessons.map((lesson) => (
              <article className={`lesson-card lesson-${lesson.theme}`} key={lesson.number}>
                {lesson.video ? (
                  <details className="lesson-player">
                    <summary className="lesson-poster">
                      <img className="lesson-background" src={lesson.image} alt="" loading="lazy" />
                      <span className="lesson-art-shade" />
                      <span className="lesson-topic">AULA {lesson.number} — {lesson.topic}</span>
                      <span className="lesson-poster-copy">
                        <strong>{lesson.title}</strong>
                        <span>{lesson.description}</span>
                      </span>
                      <span className="lesson-play" aria-label="Reproduzir aula">
                        <svg className="lesson-play-icon" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M8 5.8c0-.78.85-1.26 1.52-.86l10.1 6.2a1 1 0 0 1 0 1.72l-10.1 6.2A1 1 0 0 1 8 18.2V5.8Z" fill="currentColor" />
                        </svg>
                      </span>
                    </summary>
                    <div className="lesson-video-embed">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${lesson.video.split("v=")[1]}?autoplay=1`}
                        title={`Aula ${lesson.number}: ${lesson.title}`}
                        loading="lazy"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </details>
                ) : (
                  <div className="lesson-poster lesson-poster-unavailable">
                    <img className="lesson-background" src={lesson.image} alt="" loading="lazy" />
                    <span className="lesson-art-shade" />
                    <span className="lesson-topic">AULA {lesson.number} — {lesson.topic}</span>
                    <span className="lesson-poster-copy">
                      <strong>{lesson.title}</strong>
                      <span>{lesson.description}</span>
                    </span>
                    <span className="lesson-play lesson-play-disabled" aria-hidden="true">
                      <svg className="lesson-play-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5.8c0-.78.85-1.26 1.52-.86l10.1 6.2a1 1 0 0 1 0 1.72l-10.1 6.2A1 1 0 0 1 8 18.2V5.8Z" fill="currentColor" />
                      </svg>
                    </span>
                  </div>
                )}
                <div className="lesson-card-footer">
                  <span className={lesson.video ? "lesson-next-step" : "lesson-recording-unavailable"}>
                    {lesson.video ? "Pronto para dar o próximo passo?" : "Gravação indisponível"}
                  </span>
                  {lesson.pdf ? (
                    <a className="lesson-pdf-link" href={lesson.pdf} target="_blank" rel="noreferrer">
                      <span aria-hidden="true">↓</span> Baixar material da aula
                      <svg className="external-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7" /><path d="M7 7h10v10" />
                      </svg>
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-strip" id="experiencia">
          <div className="strip-intro">
            <p className="eyebrow">APRENDIZADO EM MOVIMENTO</p>
            <h2>Uma estrutura completa para você <span>se comunicar.</span></h2>
          </div>
          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-item" key={item.title}>
                <span className="highlight-icon" aria-hidden="true">{item.icon}</span>
                <div><h3>{item.title}</h3><p>{item.detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="language-band" id="idiomas">
          <div>
            <p className="eyebrow">CINCO IDIOMAS. NOVAS POSSIBILIDADES.</p>
            <h2>Qual idioma combina com você?</h2>
          </div>
          <div className="language-list">
            {languages.map((language, index) => (
              <span className="language-chip" key={language.name}>
                <span className="language-number">0{index + 1}</span>
                <img className="language-flag" src={`https://cdn.ipregistry.co/flags/wikimedia/${language.code}.svg`} alt={`Bandeira ${language.name}`} width="20" height="15" loading="lazy" />
                {language.name}
              </span>
            ))}
          </div>
        </section>

        <section className="plans-intro section-heading">
          <p className="eyebrow">ESCOLHA COMO QUER PRATICAR</p>
          <h2>Seu próximo passo <span>começa aqui.</span></h2>
          <p>Escolha a modalidade e o período que combinam com seu momento. Todas as opções incluem a estrutura de aprendizagem WOA.</p>
        </section>

        <section className="plans-section" id="planos">
          <div className="plans-group club-plans">
            <div className="plans-group-heading">
              <div><p className="plan-kicker">WOA TALK CLUB</p><h3>Conversação em turmas abertas</h3></div>
              <span className="plan-group-note">Sem limite máximo de participantes</span>
            </div>
            <div className="plan-grid plan-grid-two">
              {clubPlans.map((plan) => (
                <article className="plan-card club-plan" key={plan.term}>
                  <p className="plan-term">{plan.term}</p>
                  <p className="plan-original">De <s>{plan.original}</s></p>
                  <p className="plan-price-label">à vista no Pix</p>
                  <p className="plan-price">{plan.pix}</p>
                  <p className="plan-installment">ou {plan.installment}</p>
                  <a className="plan-cta" href={plan.href} target="_blank" rel="noreferrer">
                    Escolher plano
                    <svg className="external-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" /><path d="M7 7h10v10" />
                    </svg>
                  </a>
                </article>
              ))}
            </div>
            <p className="club-promo-note">🚀 O melhor momento para começar é agora. Garanta seu preço promocional antes do próximo reajuste!</p>
          </div>

          <div className="plans-group exclusive-plans">
            <div className="plans-group-heading">
              <div><p className="plan-kicker">WOA EXCLUSIVE</p><h3>Conversação em grupos reduzidos</h3></div>
              <span className="plan-group-note">Até 7 participantes por turma</span>
            </div>
            <div className="plan-grid">
              {exclusivePlans.map((plan) => (
                <article className="plan-card exclusive-plan" key={plan.term}>
                  <p className="plan-term">{plan.term}</p>
                  <p className="plan-original">De <s>{plan.original}</s></p>
                  <p className="plan-price-label">à vista no Pix</p>
                  <p className="plan-price">{plan.pix}</p>
                  <p className="plan-installment">ou {plan.installment}</p>
                  <a className="plan-cta" href={plan.href} target="_blank" rel="noreferrer">
                    Escolher plano
                    <svg className="external-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7 17 17 7" /><path d="M7 7h10v10" />
                    </svg>
                  </a>
                </article>
              ))}
            </div>
          </div>
          <p className="plans-note">Condições e formas de pagamento conforme os links de contratação de cada plano.</p>
        </section>

        <section className="comparison-section" id="comparativo">
          <div className="section-heading">
            <p className="eyebrow comparison-eyebrow">DUAS EXPERIÊNCIAS.<br />O MESMO OBJETIVO.</p>
            <h2>Compare e escolha <span>seu jeito de aprender.</span></h2>
            <p>As duas modalidades compartilham a estrutura WOA. A principal diferença está no tamanho das turmas ao vivo.</p>
          </div>
          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th scope="col">O que está incluído</th>
                  <th scope="col"><span className="comparison-club">WOA TALK CLUB</span><small>Turmas abertas</small></th>
                  <th scope="col"><span className="comparison-exclusive">WOA EXCLUSIVE</span><small>Grupos reduzidos</small></th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Formato das aulas ao vivo</th><td>Turmas abertas</td><td>Grupos exclusivos</td></tr>
                <tr><th scope="row">Participantes por turma</th><td>Sem limite máximo</td><td><strong>Até 7 alunos</strong></td></tr>
                <tr><th scope="row">Aulas semanais de conversação</th><td>✓</td><td>✓</td></tr>
                <tr><th scope="row">Oliver AI Tutor</th><td>✓</td><td>✓</td></tr>
                <tr><th scope="row">Aplicativo WOA Talk</th><td>✓</td><td>✓</td></tr>
                <tr><th scope="row">Mais de 400 aulas e materiais</th><td>✓</td><td>✓</td></tr>
                <tr><th scope="row">Acesso aos idiomas disponíveis</th><td>✓</td><td>✓</td></tr>
              </tbody>
            </table>
          </div>
          <p className="comparison-note">A estrutura de aprendizagem é compartilhada. Escolha entre a dinâmica das turmas abertas ou a interação em grupos de até 7 participantes.</p>
        </section>

        <section id="aulas-ao-vivo" className="live-class-section">
          <div className="live-class-copy">
            <p className="eyebrow">CONVERSAÇÃO DE VERDADE</p>
            <h2>Você aprende <span>participando.</span></h2>
            <p>Nas aulas ao vivo, alunos e professor se encontram para praticar, trocar experiências e desenvolver confiança para falar.</p>
            <div className="live-class-actions">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                Agende sua aula experimental ao vivo
                <svg className="external-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" /><path d="M7 7h10v10" />
                </svg>
              </a>
            </div>
          </div>
          <figure className="live-class-visual">
            <img src="/aulas-ao-vivo/images/Alunos%20seção1.png" alt="Aula ao vivo com Mr. Oliver e quatro alunos" />
            <figcaption>Aulas ao vivo com interação entre professor e alunos</figcaption>
          </figure>
        </section>

        <section className="oliver-story" id="historia">
          <div className="story-photo-stack">
            <figure className="story-photo story-photo-paris">
              <img src="/aulas-ao-vivo/images/foto_paris_melhorada.png" alt="Mr. Oliver em Paris, diante da Torre Eiffel, com a bandeira do Brasil" />
              <figcaption>Uma jornada pelo mundo</figcaption>
            </figure>
            <figure className="story-photo story-photo-chef">
              <img src="/aulas-ao-vivo/images/Chef%20%C3%A0%20Beira%20da%20Fonte%20Iluminada.png" alt="Mr. Oliver durante sua experiência profissional como chef" />
              <figcaption>Experiências que inspiraram o método</figcaption>
            </figure>
          </div>
          <div className="story-copy">
            <p className="eyebrow">A HISTÓRIA POR TRÁS DO MÉTODO</p>
            <h2>Uma trajetória de descobertas. <span>Uma nova forma de aprender.</span></h2>
            <p className="story-lead">Oliver também já esteve do outro lado: queria conhecer o mundo, conversar com pessoas e ampliar suas oportunidades, mas não encontrava nos métodos tradicionais o caminho que procurava.</p>
            <div className="story-timeline">
              <article><span>01</span><div><h3>O desejo de ir além</h3><p>A vontade de viajar, conhecer pessoas, assistir a filmes sem legendas e conquistar novas oportunidades esbarrava no custo dos cursos e na dificuldade com os métodos disponíveis.</p></div></article>
              <article><span>02</span><div><h3>Um encontro em Paris</h3><p>O encontro com Dominique, um francês que falava sete idiomas, abriu novas perspectivas. A partir dessa convivência, Oliver passou a explorar outras formas de aprender e se comunicar.</p></div></article>
              <article><span>03</span><div><h3>Aprender vivendo o idioma</h3><p>Ao viver e trabalhar como chef por aproximadamente quatro anos e meio em diferentes países — Portugal, Espanha, França, Suíça, Reino Unido e Rússia —, Oliver levou a comunicação para o cotidiano.</p></div></article>
              <article><span>04</span><div><h3>Uma experiência que virou missão</h3><p>As experiências e os desafios vividos ajudaram a construir a base do Método WOA. Em 2014, nasceu a WOA Educacional, com a proposta de tornar a aprendizagem mais acessível, prática e conectada à vida real.</p></div></article>
            </div>
            <p className="story-signature">“Você não aprende um idioma apenas estudando. Aprende colocando-o em prática.”</p>
            <span className="story-author">Oliver · Criador do Método WOA</span>
          </div>
        </section>

        <section className="testimonials-section" id="depoimentos">
          <div className="section-heading">
            <p className="eyebrow">EXPERIÊNCIAS DE QUEM JÁ COMEÇOU</p>
            <h2>O que dizem nossos <span>exploradores.</span></h2>
            <p>Relatos de alunos sobre a prática, a metodologia e a evolução na comunicação.</p>
          </div>
          <div className="testimonial-grid">
            <article className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</div>
              <blockquote>“Estou gostando muito da metodologia do curso porque ela é muito prática e eficaz. As aulas e materiais disponibilizados são de fácil compreensão, o que torna o estudo mais tranquilo. Além disso, o Prof. Oliver é muito prestativo e se disponibiliza para tirar qualquer dúvida que ocorrer.”</blockquote>
              <div className="testimonial-author"><img className="student-avatar" src="/aulas-ao-vivo/images/testimonials/mariana.webp" alt="" /><p className="testimonial-name">Mariana Araújo</p></div>
            </article>
            <article className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</div>
              <blockquote>“Estou muito feliz de ser aluna do Prof Oliver no método WOA Language Hacking porque eu descobri o meu propósito de aprender inglês. Hoje com a metodologia da WOA Idiomas eu vejo que posso aprender inglês me divertindo, de maneira leve e descontraída e conectada ao meu propósito que é me comunicar com pessoas de uma maneira mais fluida.”</blockquote>
              <div className="testimonial-author"><img className="student-avatar" src="/aulas-ao-vivo/images/testimonials/michelle.webp" alt="" /><p className="testimonial-name">Michelle Prata</p></div>
            </article>
            <article className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</div>
              <blockquote>“Sou aluno do Prof Oliver do método WOA Language Hacking e estou gostando bastante da metodologia, porque tenho adquirido muito novo vocabulário, também tenho melhorado e aprendido a forma correta de pronunciar as palavras. E principalmente sentir a melhora constante na pronúncia é o que mais me motiva dentro da metodologia.”</blockquote>
              <div className="testimonial-author"><img className="student-avatar" src="/aulas-ao-vivo/images/testimonials/lutgart.webp" alt="" /><p className="testimonial-name">Lutgart Lima</p></div>
            </article>
            <article className="testimonial-card">
              <div className="testimonial-stars" aria-label="5 de 5 estrelas">★★★★★</div>
              <blockquote>“Eu escolhi intensificar os estudos em inglês com o método WOA Idiomas em função de toda a estrutura que este método tem nos oferecer. Estou muito feliz com as mentorias e com a possibilidade de participação nas salas de conversação. É toda uma estrutura que favorece bastante nosso aprendizado.”</blockquote>
              <div className="testimonial-author"><img className="student-avatar" src="/aulas-ao-vivo/images/testimonials/vitor.webp" alt="" /><p className="testimonial-name">Vitor Santos</p></div>
            </article>
          </div>
          <p className="testimonial-note">Depoimentos reproduzidos conforme o briefing recebido. Fotos dos alunos não foram incluídas porque não há imagens autorizadas disponíveis nesta etapa.</p>
        </section>

        <section className="final-cta-section" id="aula-experimental">
          <div className="final-cta-content">
            <p className="eyebrow">SEU PRÓXIMO PASSO COMEÇA COM UMA CONVERSA</p>
            <h2>Pronto para destravar <span>sua conversação?</span></h2>
            <p>Conheça a metodologia WOA e converse com nossa equipe para agendar sua aula experimental.</p>
            <a className="final-cta-button" href={whatsappUrl} target="_blank" rel="noreferrer">
              Agende sua aula experimental ao vivo
              <svg className="external-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7 17 17 7" /><path d="M7 7h10v10" />
              </svg>
            </a>
            <small>Atendimento pelo WhatsApp</small>
          </div>
        </section>

        <InstitutionalFooter privacyHref="/privacidade" />
      </main>
    </div>
  );
}