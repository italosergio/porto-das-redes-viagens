import { useEffect, useMemo, useState } from 'react';

const WA = '5598970012213';
const wa = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

const pacotes = [
  {
    id: 'varanda', nome: 'Varanda dos Lençóis', dias: '3 dias · 2 noites', preco: 1890,
    img: '/images/lagoa-bonita.webp', alt: 'Lagoa Bonita entre dunas dos Lençóis Maranhenses',
    resumo: 'O essencial sem pressa: Lagoa Bonita no pôr do sol, Lagoa Azul pela manhã e uma tarde livre para balançar na rede.',
    inclui: ['Hospedagem com café da manhã em Barreirinhas', 'Circuito Lagoa Bonita (pôr do sol)', 'Circuito Lagoa Azul', 'Transfer São Luís ⇄ Barreirinhas compartilhado'],
  },
  {
    id: 'rio', nome: 'Rio Preguiças sem Pressa', dias: '4 dias · 3 noites', preco: 2640, destaque: true,
    img: '/images/atins.webp', alt: 'Vila de Atins e o encontro do rio com o mar',
    resumo: 'Lagoas, o rio inteiro até o mar e um dia em Atins para comer camarão grelhado com os pés na areia.',
    inclui: ['Tudo do Varanda dos Lençóis', 'Lancha pelo Rio Preguiças: Vassouras, Mandacaru e Caburé', 'Dia livre em Atins com retorno de lancha', 'Guia local credenciado em todos os passeios'],
  },
  {
    id: 'travessia', nome: 'Travessia de Rede em Rede', dias: '6 dias · 5 noites', preco: 4380,
    img: '/images/travessia.webp', alt: 'Travessia a pé pelas dunas dos Lençóis Maranhenses',
    resumo: 'A travessia clássica dormindo em redários de comunidades dentro do parque, de Barreirinhas a Santo Amaro.',
    inclui: ['Travessia guiada com pernoites em redários', 'Refeições caseiras nas comunidades', 'Lagoas remotas fora do circuito comum', 'Retorno Santo Amaro → São Luís'],
  },
];

const roteiros = [
  { nome: 'Circuito Lagoa Bonita', tempo: 'Tarde · ~4h30', preco: 180, img: '/images/lagoa-bonita.webp', texto: 'Subida da duna grande e banho nas lagoas mais famosas do parque, com o sol se pondo atrás das dunas.' },
  { nome: 'Circuito Lagoa Azul', tempo: 'Manhã ou tarde · ~4h', preco: 160, img: '/images/lagoa-azul.webp', texto: 'Lagoas de água cristalina em tons de azul e verde, ideal para quem quer caminhar menos e nadar mais.' },
  { nome: 'Rio Preguiças de lancha', tempo: 'Dia inteiro · ~7h', preco: 240, img: '/images/vassouras.webp', texto: 'Vassouras e os macacos-prego, o farol de Mandacaru e o almoço em Caburé, entre o rio e o mar.' },
  { nome: 'Atins e Canto do Atins', tempo: 'Dia inteiro', preco: 320, img: '/images/atins.webp', texto: 'Vila de pescadores, lagoas da região e o camarão grelhado mais comentado da costa maranhense.' },
  { nome: 'Santo Amaro', tempo: 'Dia inteiro', preco: 380, img: '/images/santo-amaro.webp', texto: 'O lado mais preservado dos Lençóis: lagoas enormes coladas na cidade e dunas quase só para você.' },
  { nome: 'Pôr do sol nas dunas', tempo: 'Fim de tarde · ~2h', preco: 120, img: '/images/por-do-sol.webp', texto: 'O sol se deitando atrás das dunas na hora dourada, com banho de lagoa e retorno já no escuro manso.' },
];

const diferenciais = [
  { titulo: 'Grupos pequenos, de verdade', texto: 'No máximo 8 pessoas por saída. Rede boa é a que não aperta ninguém — passeio bom também.' },
  { titulo: 'Ritmo de varanda', texto: 'Nada de correr de lagoa em lagoa. Montamos o dia com folga para banho demorado, foto e sombra.' },
  { titulo: 'Guia da terra', texto: 'Quem conduz nasceu e cresceu entre Barreirinhas e as comunidades do parque. História local vem junto.' },
  { titulo: 'Preço fechado, sem surpresa', texto: 'O valor que você aprova no WhatsApp é o valor final: taxas, balsa e estacionamento já dentro.' },
  { titulo: 'Remarcação leve', texto: 'Choveu ou o voo atrasou? Remarcamos o passeio uma vez sem custo, avisando com 12h de antecedência.' },
  { titulo: 'Comunidade no roteiro', texto: 'Almoço, redário e artesanato comprados de quem vive no parque — a viagem sustenta quem sustenta o lugar.' },
];

const galeria = [
  { img: '/images/dunas.webp', legenda: 'Dunas a perder de vista' },
  { img: '/images/lagoa-azul.webp', legenda: 'Lagoa Azul' },
  { img: '/images/farol-mandacaru.webp', legenda: 'Farol de Mandacaru' },
  { img: '/images/por-do-sol.webp', legenda: 'Pôr do sol nas dunas' },
  { img: '/images/santo-amaro.webp', legenda: 'Santo Amaro' },
  { img: '/images/atins.webp', legenda: 'Atins' },
];

const faqs = [
  { q: 'Qual é a melhor época para conhecer os Lençóis?', a: 'De junho a setembro as lagoas estão cheias e o céu, limpo. Maio e outubro também são bons meses, com menos gente. De janeiro a abril chove mais e muitas lagoas ainda estão se formando.' },
  { q: 'Como chego a Barreirinhas?', a: 'São cerca de 260 km de São Luís (aprox. 4h de estrada). Nossos pacotes incluem transfer compartilhado; também organizamos carro privativo e buscamos você no aeroporto.' },
  { q: 'Preciso ter preparo físico para os passeios?', a: 'Os circuitos de lagoa envolvem caminhadas curtas na areia e a subida de uma duna. Quem tem mobilidade reduzida consegue fazer a Lagoa Azul e o passeio de lancha com adaptações — fale com a gente antes.' },
  { q: 'O que levar na mochila do passeio?', a: 'Roupa de banho, protetor solar, chapéu, água (levamos reserva no carro), chinelo e uma canga. Evite levar objetos de valor: a areia entra em tudo, sem exceção.' },
  { q: 'Como funciona a reserva e o pagamento?', a: 'Você monta a simulação aqui no site, envia pelo WhatsApp e a gente confirma disponibilidade. Reservamos com 30% de entrada via Pix e o restante pode ser pago na chegada, em Pix ou cartão.' },
  { q: 'E se chover no dia do passeio?', a: 'Chuva passageira não cancela passeio nos Lençóis — o céu abre rápido. Se a operação for suspensa por segurança, remarcamos sem custo ou devolvemos o valor do passeio.' },
];

const extras = [
  { id: 'privativo', nome: 'Transfer privativo São Luís ⇄ Barreirinhas', preco: 650, porPessoa: false },
  { id: 'quadri', nome: 'Quadriciclo nos Pequenos Lençóis (1 quadri p/ 2)', preco: 420, porPessoa: false },
  { id: 'sobrevoo', nome: 'Sobrevoo do parque nacional', preco: 780, porPessoa: true },
  { id: 'jantar', nome: 'Jantar de frutos do mar em Barreirinhas', preco: 140, porPessoa: true },
];

function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M6 14 Q32 52 58 14 L52 14 Q32 42 12 14 Z" fill="#b5532a" />
        <path d="M10 20 Q32 50 54 20" fill="none" stroke="#27356e" strokeWidth="4" strokeLinecap="round" />
        <path d="M14 27 Q32 48 50 27" fill="none" stroke="#e8a33d" strokeWidth="3" strokeLinecap="round" />
        <circle cx="6" cy="12" r="4" fill="#27356e" />
        <circle cx="58" cy="12" r="4" fill="#27356e" />
        <path d="M22 44v8M32 47v8M42 44v8" stroke="#b5532a" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="logo-texto">Porto das Redes<em>VIAGENS · BARREIRINHAS/MA</em></span>
    </span>
  );
}

const Franja = ({ className = '' }) => <div className={`franja ${className}`} aria-hidden="true" />;

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [faqAberta, setFaqAberta] = useState(0);
  const [pacoteId, setPacoteId] = useState('rio');
  const [pessoas, setPessoas] = useState(2);
  const [data, setData] = useState('');
  const [nome, setNome] = useState('');
  const [extrasSel, setExtrasSel] = useState([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pacote = pacotes.find((p) => p.id === pacoteId);
  const total = useMemo(() => {
    let t = pacote.preco * pessoas;
    extras.forEach((e) => {
      if (extrasSel.includes(e.id)) t += e.porPessoa ? e.preco * pessoas : e.preco;
    });
    return t;
  }, [pacote, pessoas, extrasSel]);

  const mensagemReserva = () => {
    const linhas = [
      `Olá, Porto das Redes Viagens! ${nome ? `Sou ${nome}. ` : ''}Quero reservar:`,
      `• Pacote: ${pacote.nome} (${pacote.dias})`,
      `• Pessoas: ${pessoas}`,
      data ? `• Data de início: ${new Date(`${data}T12:00:00`).toLocaleDateString('pt-BR')}` : '• Data: a definir',
      ...extras.filter((e) => extrasSel.includes(e.id)).map((e) => `• Extra: ${e.nome}`),
      `• Estimativa do site: ${brl(total)}`,
      'Pode confirmar a disponibilidade?',
    ];
    return wa(linhas.join('\n'));
  };

  return (
    <>
      <div className="listras-topo" aria-hidden="true" />
      <header className={`header ${scrolled ? 'solido' : ''}`}>
        <a href="#inicio" className="header-logo" aria-label="Porto das Redes Viagens — início"><Logo /></a>
        <button className="menu-btn" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Abrir menu">
          <span /><span /><span />
        </button>
        <nav className={`nav ${menu ? 'aberta' : ''}`}>
          <a href="#pacotes" onClick={() => setMenu(false)}>Pacotes</a>
          <a href="#roteiros" onClick={() => setMenu(false)}>Roteiros</a>
          <a href="#galeria" onClick={() => setMenu(false)}>Galeria</a>
          <a href="#faq" onClick={() => setMenu(false)}>Dúvidas</a>
          <a className="btn btn-terracota btn-pequeno" href={wa('Olá, Porto das Redes Viagens! Quero montar minha viagem aos Lençóis Maranhenses.')} target="_blank" rel="noreferrer">Reservar pelo WhatsApp</a>
        </nav>
      </header>

      <main id="inicio">
        {/* HERO */}
        <section className="hero">
          <img className="hero-img" src="/images/hero-lencois.webp" alt="Rede terracota e índigo à beira de lagoa dos Lençóis Maranhenses ao pôr do sol" />
          <div className="hero-veu" />
          <div className="hero-conteudo">
            <p className="hero-eyebrow">Agência em Barreirinhas · Lençóis Maranhenses/MA</p>
            <h1>Os Lençóis no ritmo de uma <em>rede na varanda</em></h1>
            <p className="hero-sub">
              Lagoas cristalinas, o Rio Preguiças até o mar e dias com folga para nadar, fotografar
              e descansar. A gente tece o roteiro; você só balança.
            </p>
            <div className="hero-acoes">
              <a className="btn btn-terracota" href="#simulador">Montar minha viagem</a>
              <a className="btn btn-contorno-claro" href="#pacotes">Ver pacotes e preços</a>
            </div>
            <ul className="hero-selos">
              <li>Grupos de até 8 pessoas</li>
              <li>Guia local credenciado</li>
              <li>Preço fechado no WhatsApp</li>
            </ul>
          </div>
          <Franja className="franja-hero" />
        </section>

        {/* SOBRE */}
        <section className="secao sobre">
          <div className="sobre-foto">
            <img src="/images/por-do-sol.webp" alt="Pôr do sol sobre as dunas dos Lençóis Maranhenses" />
            <span className="sobre-legenda">Fim de tarde nas dunas</span>
          </div>
          <div className="sobre-texto">
            <p className="eyebrow">Quem tece a viagem</p>
            <h2>Um porto para chegar, uma rede para ficar</h2>
            <p>
              A Porto das Redes nasceu na beira do Preguiças, onde todo mundo que volta do parque
              procura uma sombra e uma rede. A gente transformou esse jeito de receber em agência:
              roteiros costurados à mão, um por um, sem pacote engessado e sem correria.
            </p>
            <p>
              Você escolhe quantos dias tem; nós combinamos lagoas, rio, comunidades e descanso
              na medida certa — e acompanhamos pelo WhatsApp do primeiro “oi” até o transfer de volta.
            </p>
            <a className="btn btn-indigo" href={wa('Olá! Quero conhecer melhor a Porto das Redes Viagens e montar um roteiro.')} target="_blank" rel="noreferrer">
              Conversar com a agência
            </a>
          </div>
        </section>

        {/* PACOTES */}
        <section className="secao pacotes" id="pacotes">
          <div className="secao-cabeca">
            <p className="eyebrow">Pacotes completos</p>
            <h2>Três jeitos de se deitar nos Lençóis</h2>
            <p className="secao-sub">Valores por pessoa, em quarto duplo, com hospedagem, passeios e transfers descritos. Sem taxa escondida.</p>
          </div>
          <div className="pacotes-grade">
            {pacotes.map((p) => (
              <article key={p.id} className={`pacote ${p.destaque ? 'destaque' : ''}`}>
                <div className="pacote-tecido" aria-hidden="true" />
                {p.destaque && <span className="pacote-selo">Mais procurado</span>}
                <img src={p.img} alt={p.alt} loading="lazy" />
                <div className="pacote-corpo">
                  <p className="pacote-dias">{p.dias}</p>
                  <h3>{p.nome}</h3>
                  <p>{p.resumo}</p>
                  <ul>
                    {p.inclui.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                  <div className="pacote-preco">
                    <span>a partir de</span>
                    <strong>{brl(p.preco)}</strong>
                    <span>por pessoa</span>
                  </div>
                  <a className="btn btn-terracota btn-bloco" href={wa(`Olá, Porto das Redes Viagens! Tenho interesse no pacote ${p.nome} (${p.dias}, a partir de ${brl(p.preco)} por pessoa). Pode me passar mais detalhes?`)} target="_blank" rel="noreferrer">
                    Quero este pacote
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Franja />

        {/* ROTEIROS */}
        <section className="secao roteiros" id="roteiros">
          <div className="secao-cabeca">
            <p className="eyebrow">Passeios avulsos</p>
            <h2>Monte o dia fio a fio</h2>
            <p className="secao-sub">Já está em Barreirinhas? Escolha os passeios e combine no WhatsApp. Preços por pessoa, com guia e transporte local.</p>
          </div>
          <div className="roteiros-grade">
            {roteiros.map((r) => (
              <article key={r.nome} className="roteiro">
                <img src={r.img} alt={r.nome} loading="lazy" />
                <div className="roteiro-corpo">
                  <div className="roteiro-topo">
                    <h3>{r.nome}</h3>
                    <span className="roteiro-preco">{brl(r.preco)}</span>
                  </div>
                  <p className="roteiro-tempo">{r.tempo}</p>
                  <p>{r.texto}</p>
                  <a className="link-reserva" href={wa(`Olá, Porto das Redes Viagens! Quero reservar o passeio ${r.nome} (${brl(r.preco)} por pessoa). Quais os próximos dias disponíveis?`)} target="_blank" rel="noreferrer">
                    Reservar este passeio →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="diferenciais">
          <div className="secao">
            <div className="secao-cabeca claro">
              <p className="eyebrow claro">Por que com a gente</p>
              <h2>Tecido forte, trama bem-feita</h2>
            </div>
            <div className="diferenciais-grade">
              {diferenciais.map((d, i) => (
                <article key={d.titulo} className="diferencial">
                  <span className="diferencial-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </article>
              ))}
            </div>
          </div>
          <Franja className="franja-clara" />
        </section>

        {/* GALERIA */}
        <section className="secao galeria" id="galeria">
          <div className="secao-cabeca">
            <p className="eyebrow">Galeria</p>
            <h2>Retalhos da paisagem</h2>
          </div>
          <div className="galeria-grade">
            {galeria.map((g) => (
              <figure key={g.legenda}>
                <img src={g.img} alt={g.legenda} loading="lazy" />
                <figcaption>{g.legenda}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* SIMULADOR */}
        <section className="secao simulador" id="simulador">
          <div className="simulador-cartao">
            <div className="pacote-tecido" aria-hidden="true" />
            <div className="simulador-texto">
              <p className="eyebrow">Simulador de reserva</p>
              <h2>Costure sua viagem e envie pelo WhatsApp</h2>
              <p>Escolha o pacote, quantas pessoas vão e os extras. A estimativa aparece na hora e a mensagem já vai pronta para a nossa equipe confirmar a disponibilidade.</p>
              <div className="simulador-total">
                <span>Estimativa total</span>
                <strong>{brl(total)}</strong>
                <span>{brl(total / pessoas)} por pessoa · {pessoas} {pessoas === 1 ? 'pessoa' : 'pessoas'}</span>
              </div>
            </div>
            <form className="simulador-form" onSubmit={(e) => e.preventDefault()}>
              <label>
                Seu nome
                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" />
              </label>
              <label>
                Pacote
                <select value={pacoteId} onChange={(e) => setPacoteId(e.target.value)}>
                  {pacotes.map((p) => (
                    <option key={p.id} value={p.id}>{p.nome} — {p.dias} · {brl(p.preco)}/pessoa</option>
                  ))}
                </select>
              </label>
              <div className="form-dupla">
                <label>
                  Pessoas
                  <input type="number" min="1" max="16" value={pessoas}
                    onChange={(e) => setPessoas(Math.max(1, Math.min(16, Number(e.target.value) || 1)))} />
                </label>
                <label>
                  Data de início
                  <input type="date" value={data} onChange={(e) => setData(e.target.value)} />
                </label>
              </div>
              <fieldset>
                <legend>Extras</legend>
                {extras.map((e) => (
                  <label key={e.id} className="extra">
                    <input type="checkbox" checked={extrasSel.includes(e.id)}
                      onChange={(ev) => setExtrasSel(ev.target.checked ? [...extrasSel, e.id] : extrasSel.filter((x) => x !== e.id))} />
                    <span>{e.nome}</span>
                    <strong>{brl(e.preco)}{e.porPessoa ? '/pessoa' : ''}</strong>
                  </label>
                ))}
              </fieldset>
              <a className="btn btn-terracota btn-bloco" href={mensagemReserva()} target="_blank" rel="noreferrer">
                Enviar simulação pelo WhatsApp
              </a>
              <p className="simulador-nota">Estimativa sem compromisso. Confirmamos disponibilidade e valor final na conversa.</p>
            </form>
          </div>
        </section>

        {/* FAQ */}
        <section className="secao faq" id="faq">
          <div className="secao-cabeca">
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2>Antes de balançar, pergunte</h2>
          </div>
          <div className="faq-lista">
            {faqs.map((f, i) => (
              <div key={f.q} className={`faq-item ${faqAberta === i ? 'aberta' : ''}`}>
                <button onClick={() => setFaqAberta(faqAberta === i ? -1 : i)} aria-expanded={faqAberta === i}>
                  <span>{f.q}</span>
                  <span className="faq-sinal" aria-hidden="true">{faqAberta === i ? '−' : '+'}</span>
                </button>
                {faqAberta === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* CONTATO */}
        <section className="contato">
          <Franja className="franja-clara franja-invertida" />
          <div className="secao contato-grade">
            <div>
              <p className="eyebrow claro">Contato</p>
              <h2>A rede está armada. É só chegar.</h2>
              <p>Atendemos todos os dias, das 7h às 20h, pelo WhatsApp. Conte quantos dias você tem e a gente devolve o roteiro tecido sob medida.</p>
              <a className="btn btn-terracota" href={wa('Olá, Porto das Redes Viagens! Quero montar minha viagem aos Lençóis Maranhenses.')} target="_blank" rel="noreferrer">
                Falar no WhatsApp · (98) 97001-2213
              </a>
            </div>
            <ul className="contato-dados">
              <li><strong>Onde estamos</strong><span>Barreirinhas/MA — porta de entrada do Parque Nacional dos Lençóis Maranhenses</span></li>
              <li><strong>Atendimento</strong><span>Todos os dias, das 7h às 20h</span></li>
              <li><strong>WhatsApp</strong><span>(98) 97001-2213</span></li>
              <li><strong>Saídas</strong><span>Barreirinhas, Atins e Santo Amaro</span></li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="listras-topo" aria-hidden="true" />
        <div className="footer-grade">
          <Logo />
          <nav>
            <a href="#pacotes">Pacotes</a>
            <a href="#roteiros">Roteiros</a>
            <a href="#galeria">Galeria</a>
            <a href="#simulador">Simulador</a>
            <a href="#faq">Dúvidas</a>
          </nav>
          <p>Porto das Redes Viagens — agência fictícia criada para demonstração.<br />Lençóis Maranhenses · Barreirinhas/MA</p>
        </div>
      </footer>

      <a className="whats-flutuante" href={wa('Olá, Porto das Redes Viagens! Quero informações sobre os passeios nos Lençóis Maranhenses.')}
        target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp (98) 97001-2213">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path fill="#fff" d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.8 5 2.3 7L4.6 28l6.3-1.6c1.6.9 3.3 1.3 5.1 1.3 6.6 0 12-5.3 12-11.9S22.6 3 16 3zm5.9 16.9c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.2-3.9-.8-3.3-1.3-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.5 1.1 2.7.1.2.2.5 0 .8-.1.3-.2.5-.4.7l-.6.7c-.2.2-.4.5-.2.9.2.4 1 1.7 2.2 2.7 1.5 1.4 2.8 1.8 3.2 2 .4.2.6.2.9-.1.2-.3 1-1.2 1.3-1.6.3-.4.5-.3.9-.2.4.1 2.2 1 2.6 1.2.4.2.6.3.7.5.1.1.1.7-.2 1.3z"/>
        </svg>
      </a>
    </>
  );
}
