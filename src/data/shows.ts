import type { Show } from "@/lib/types";

/**
 * Demo show catalogue, taken from the roadmap ("Feuille de route").
 * OWNER: Claude (structure). Codex may edit text values (descriptions, taglines).
 */
export const shows: Show[] = [
  {
    slug: "demandez-et-dediez",
    title: "Demandez et Dédiez",
    tagline: {
      fr: "Vos chansons, vos dédicaces, vos proches à l'antenne.",
      en: "Your songs, your dedications, your loved ones on air.",
    },
    description: {
      fr: "Une heure interactive où les auditeurs appellent pour demander leur musique préférée, saluer trois personnes spéciales et dédier une chanson à quelqu'un de cher. Un moment de connexion personnelle à travers la musique.",
      en: "An interactive hour where listeners call in to request their favourite music, greet three special people and dedicate a song to someone dear. A moment of personal connection through music.",
    },
    format: "interactive",
    family: "music",
    hosts: [],
    durationMinutes: 60,
  },
  {
    slug: "afrobeat-top-tunes",
    title: "Afrobeat Top Tunes",
    tagline: {
      fr: "Les meilleurs titres afro du moment.",
      en: "The hottest Afro tracks right now.",
    },
    description: {
      fr: "Découvrez les meilleurs titres afro-descendants en tête des plateformes de streaming. Des rythmes enivrants et des paroles engageantes dans une heure de célébration de la musique africaine moderne.",
      en: "Discover the top Afro-descendant tracks on the streaming charts. Intoxicating rhythms and engaging lyrics in an hour celebrating modern African music.",
    },
    format: "hit-parade",
    family: "music",
    hosts: [],
    durationMinutes: 60,
  },
  {
    slug: "entre-deux-mondes",
    title: "Entre Deux Mondes : La Vie Afro-Canadienne",
    tagline: {
      fr: "Les histoires de la diaspora africaine au Canada.",
      en: "Stories from the African diaspora in Canada.",
    },
    description: {
      fr: "Explorez les histoires inspirantes des membres de la diaspora africaine au Canada. Des entretiens avec des entrepreneurs, des étudiants et des membres actifs de la communauté, partageant leurs expériences et défis.",
      en: "Explore inspiring stories from members of the African diaspora in Canada. Interviews with entrepreneurs, students and active community members sharing their experiences and challenges.",
    },
    format: "interviews",
    family: "talk",
    hosts: [],
    durationMinutes: 60,
  },
  {
    slug: "retro-groove-night",
    title: "Rétro Groove Night",
    tagline: {
      fr: "Les succès qui ont bercé nos parents.",
      en: "The hits our parents grew up with.",
    },
    description: {
      fr: "Une soirée dédiée aux succès musicaux du passé qui ont bercé nos parents. Deux heures de nostalgie et de souvenirs intemporels.",
      en: "An evening of the musical hits our parents grew up with. Two hours of nostalgia and timeless memories.",
    },
    format: "music",
    family: "music",
    hosts: [],
    durationMinutes: 120,
  },
  {
    slug: "intelect",
    title: "Intelect",
    tagline: {
      fr: "Science, technologie et innovation.",
      en: "Science, technology and innovation.",
    },
    description: {
      fr: "Une émission dédiée à la science, la technologie, les mathématiques et l'innovation : avancées récentes, entrevues et conseils pratiques pour mieux vivre dans un monde numérique.",
      en: "A show about science, technology, mathematics and innovation: recent breakthroughs, interviews and practical tips for life in a digital world.",
    },
    format: "magazine",
    family: "talk",
    hosts: [],
    durationMinutes: 60,
  },
  {
    slug: "meditation-spirituelle",
    title: "Méditation Spirituelle",
    tagline: {
      fr: "Un dimanche matin de recueillement.",
      en: "A Sunday morning of reflection.",
    },
    description: {
      fr: "Chaque dimanche matin, une heure trente pour se connecter à sa spiritualité en écoutant et en méditant sur la parole de Dieu.",
      en: "Every Sunday morning, ninety minutes to connect with your spirituality by listening to and meditating on the word of God.",
    },
    format: "spiritual",
    family: "spirit",
    hosts: [],
    durationMinutes: 90,
  },
];

export function getShow(slug: string): Show | undefined {
  return shows.find((s) => s.slug === slug);
}
