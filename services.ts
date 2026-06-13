export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  cover: string;
  icon: "Code" | "Smartphone" | "Film" | "Presentation";
  bullets: string[];
  process: { title: string; desc: string }[];
};

export const services: Service[] = [
  {
    slug: "sites",
    title: "Criação de Sites",
    short: "Sites institucionais e landing pages com foco em resultados.",
    intro:
      "Construo sites rápidos, modernos e fáceis de gerir, pensados para representarem o teu negócio com profissionalismo e converterem visitantes em clientes.",
    cover: "/project-1-cover.webp",
    icon: "Code",
    bullets: [
      "Sites institucionais",
      "Landing pages",
      "Lojas online simples",
      "Otimização para Google (SEO básico)",
      "Versão mobile responsiva",
      "Integração com WhatsApp e formulários",
    ],
    process: [
      { title: "Conversa inicial", desc: "Percebo o que precisas e o público-alvo." },
      { title: "Proposta", desc: "Envio uma proposta clara com prazo e valor." },
      { title: "Construção", desc: "Desenvolvo o site com revisões pelo caminho." },
      { title: "Lançamento", desc: "Coloco o site online e ensino-te a gerir." },
    ],
  },
  {
    slug: "aplicativos",
    title: "Criação de Aplicativos",
    short: "Apps simples e funcionais para o teu negócio ou ideia.",
    intro:
      "Crio aplicativos web que funcionam em qualquer telemóvel, sem necessidade de instalação. Ideal para pequenas empresas que querem ter o seu próprio sistema online.",
    cover: "/project-2-cover.webp",
    icon: "Smartphone",
    bullets: [
      "Aplicativos web responsivos",
      "Sistemas de gestão simples",
      "Painel administrativo",
      "Login de utilizadores",
      "Integração com base de dados",
      "Notificações e alertas",
    ],
    process: [
      { title: "Levantamento", desc: "Mapeamos juntos o que o aplicativo deve fazer." },
      { title: "Protótipo", desc: "Mostro como vai ficar antes de programar." },
      { title: "Desenvolvimento", desc: "Construo passo a passo com testes." },
      { title: "Entrega", desc: "Entrego o aplicativo a funcionar e dou apoio." },
    ],
  },
  {
    slug: "edicao-video",
    title: "Edição de Vídeo",
    short: "Edição limpa e profissional para os teus vídeos.",
    intro:
      "Edito os teus vídeos com cortes precisos, cor cuidada, legendas e música. Bom para conteúdos para redes sociais, eventos ou divulgação do teu trabalho.",
    cover: "/project-3-cover.webp",
    icon: "Film",
    bullets: [
      "Cortes e montagem",
      "Correção de cor",
      "Legendas em português",
      "Música e efeitos sonoros",
      "Formato para Instagram, TikTok e YouTube",
      "Entrega rápida",
    ],
    process: [
      { title: "Material", desc: "Envias-me os ficheiros de vídeo originais." },
      { title: "Briefing", desc: "Combinamos o estilo e a duração final." },
      { title: "Edição", desc: "Edito e envio uma primeira versão." },
      { title: "Ajustes", desc: "Faço alterações até ficares satisfeito." },
    ],
  },
  {
    slug: "videos-apresentacao",
    title: "Vídeos de Apresentação",
    short: "Vídeos curtos e impactantes para apresentar o teu negócio.",
    intro:
      "Crio vídeos de apresentação para apresentares a tua marca, produto ou serviço de forma clara e profissional. Perfeitos para o site, redes sociais ou reuniões.",
    cover: "/project-1-cover.webp",
    icon: "Presentation",
    bullets: [
      "Guião adaptado ao teu negócio",
      "Animação de logótipo",
      "Voz off em português (opcional)",
      "Imagens e gráficos personalizados",
      "Música de fundo",
      "Formato horizontal e vertical",
    ],
    process: [
      { title: "Ideia", desc: "Conversamos sobre a mensagem que queres passar." },
      { title: "Guião", desc: "Escrevo o guião e mostro-te para aprovar." },
      { title: "Produção", desc: "Monto o vídeo com animação e som." },
      { title: "Entrega", desc: "Recebes o vídeo final em alta qualidade." },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
