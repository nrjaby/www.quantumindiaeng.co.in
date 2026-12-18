export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
};

const image = (photoId: string, width = 1400) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&q=85`;

export const articles: Article[] = [
  {
    slug: "selecting-process-valves",
    title: "Selecting a valve for demanding process conditions",
    category: "Engineering",
    date: "May 16, 2025",
    image: image("photo-1581092160562-40aa08e78837"),
    excerpt:
      "A practical checklist for matching valve design and materials to the operating conditions in your process.",
    paragraphs: [
      "Good valve selection starts with the process, not the catalogue. Record the medium, operating range, pressure, temperature and the required control or isolation duty before comparing equipment.",
      "Consider materials, connections, actuation and maintenance access together. Each choice affects service life, operating behavior and the effort required to keep the installation available.",
      "When conditions are uncertain, involve an application specialist early. A clear specification helps narrow the options and makes the final recommendation easier to review.",
    ],
  },
  {
    slug: "pump-service-life",
    title: "Practical steps for longer pump service life",
    category: "Maintenance",
    date: "April 28, 2025",
    image: image("photo-1581092580497-e0d23cbdf1dc"),
    excerpt:
      "Routine checks and operating observations that help maintenance teams protect pump performance.",
    paragraphs: [
      "Stable pump operation depends on the system around it. Confirm that suction conditions, flow range and connected equipment match the intended duty.",
      "Trend vibration, temperature, leakage and changes in noise. Small deviations can help identify developing issues before they become unplanned downtime.",
      "Keep service records with the equipment details and operating context. A consistent history supports better maintenance planning and product decisions.",
    ],
  },
  {
    slug: "industrial-system-reliability",
    title: "Improving reliability in industrial utility systems",
    category: "Operations",
    date: "April 02, 2025",
    image: image("photo-1516937941344-00b4e0337589"),
    excerpt:
      "How clear operating data and a system-wide view can improve utility reliability.",
    paragraphs: [
      "Utility systems connect many parts of a plant, so a local issue can have a wider effect. Start by documenting the main users, operating schedules and pressure or temperature requirements.",
      "Review isolation points, control behavior and maintenance access as one system. Clear drawings and consistent equipment records make it easier for teams to coordinate work.",
      "Use the findings to prioritize practical improvements. Focus first on the issues with the clearest operational impact and track results after changes are made.",
    ],
  },
];

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}
