export const SITE = {
  name: "Aureon Digital Agency",
  slogan: "Ti ke vizionin, ne japim formen.",
  email: "sales@aureondigitalagency.com",
  phone: "+355 069 684 6095",
  phoneHref: "tel:+355696846095",
  founded: 2025,
  experienceYears: 1,
  businesses: 9,
  projects: 12,
  teamSize: 7,
  linkedin: "https://www.linkedin.com/in/aureon-digital-agency-4281b9429",
  instagram:
    "https://www.instagram.com/aureondigitalagency?igsh=MWxtb2Q0Y3d0bXFubw==",
  url: "https://aureondigitalagency.com",
} as const;

export const NAV = [
  { href: "/", label: "Kryefaqja" },
  { href: "/rreth-nesh", label: "Rreth Nesh" },
  { href: "/sherbimet", label: "Shërbimet" },
  { href: "/projektet", label: "Projektet" },
  { href: "/kontakti", label: "Kontakt" },
] as const;

export const SERVICES = [
  {
    slug: "seo",
    title: "SEO",
    short: "Rrit dukshmërinë organike dhe tërheq klientë të rinj.",
    description:
      "Strategji SEO të personalizuara që ndihmojnë biznesin tënd të gjendet më lehtë në Google. Nga auditimi teknik te përmbajtja dhe backlink-et — ndërtojmë autoritet digjital që sjell trafik me vlerë.",
    points: [
      "Audit teknik & on-page SEO",
      "Hulumtim fjalësh kyçe",
      "Optimizim përmbajtjeje",
      "Raportim mujor i performancës",
    ],
  },
  {
    slug: "web",
    title: "Web Development",
    short: "Website moderne, të shpejta dhe të optimizuara për konvertim.",
    description:
      "Ndërtojmë faqe web që nuk duken vetëm bukur — ato punojnë. Nga landing pages te platforma komplekse, fokusi ynë është përvojë e qartë, shpejtësi dhe dizajn që përfaqëson markën tënde.",
    points: [
      "Dizajn modern & responsive",
      "Next.js & teknologji të reja",
      "Optimizim shpejtësie",
      "Mirëmbajtje & mbështetje",
    ],
  },
  {
    slug: "app",
    title: "App Development",
    short: "Aplikacione mobile që e çojnë biznesin më pranë klientëve.",
    description:
      "Zhvillojmë aplikacione të qëndrueshme dhe intuitive për iOS dhe Android. Nga ideja deri te publikimi — krijojmë produkte digjitale që përdoruesit i duan dhe bizneset i shfrytëzojnë.",
    points: [
      "iOS & Android",
      "UI/UX i fokusuar te përdoruesi",
      "Integrime API & backend",
      "Publikim në App Store / Play Store",
    ],
  },
] as const;

export const PROJECTS = [
  {
    title: "Paolo Antik Bar",
    url: "https://paolo-antik-bar.vercel.app/",
    category: "Web Development",
    description: "Website elegante për një bar antik me atmosferë unike.",
  },
  {
    title: "Acqua Prima",
    url: "https://acqua-prima.vercel.app/",
    category: "Web Development",
    description: "Prezencë digjitale e pastër dhe moderne për markën Acqua Prima.",
  },
  {
    title: "Dessert Restaurant",
    url: "https://dessert-restaurant-website.vercel.app/",
    category: "Web Development",
    description: "Website joshëse për një restaurant ëmbëlsirash.",
  },
  {
    title: "Sole District",
    url: "https://sole-district-gamma.vercel.app/",
    category: "Web Development",
    description: "Platformë web për Sole District me stil bashkëkohor.",
  },
] as const;

export const STATS = [
  { value: "2025", label: "Viti i krijimit" },
  { value: "1+", label: "Vit eksperiencë" },
  { value: "9", label: "Biznese" },
  { value: "12", label: "Projekte" },
  { value: "7", label: "Anëtarë ekipi" },
] as const;
