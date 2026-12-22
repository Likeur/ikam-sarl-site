import partenariatImg from '../assets/photos/partenariat.jpg';
import bureauImg from '../assets/photos/bureau.jpg';
import paysageImg from '../assets/photos/paysage.jpg';
import routeImg from '../assets/photos/route.jpg';
import agroalimentaireImg from '../assets/photos/agroalimentaire.jpg';
import immobilierImg from '../assets/photos/immobilier.jpg';
import hotellerieImg from '../assets/photos/hotellerie.jpg';
import conseilImg from '../assets/photos/conseil.jpg';
import automobileImg from '../assets/photos/automobile.jpg';
import logistiqueImg from '../assets/photos/logistique.jpg';
import numeriqueImg from '../assets/photos/numerique.jpg';
import environnementImg from '../assets/photos/environnement.jpg';

// Contenu central du site IKAM SARL.
// Les coordonnées marquées « À compléter » dans le brief sont regroupées ici :
// remplacez-les ici seulement, elles se mettent à jour partout sur le site.

export const site = {
  name: 'IKAM SARL',
  tagline: 'Construire des opportunités, développer des solutions, créer de la valeur.',
  description:
    "IKAM SARL est une entreprise multisectorielle basée en République Démocratique du Congo : agroalimentaire, immobilier et fourniture de matériaux de construction, hôtellerie, conseil, automobile, logistique, numérique et environnement.",
  // Adresse publique du site. Sur Vercel, c'est l'adresse de production (le domaine perso dès qu'il est relié) ;
  // sur GitHub Pages, SITE_ORIGIN est fourni par le workflow ; en local, valeur par défaut ci-dessous.
  url: process.env.SITE_ORIGIN
    ? process.env.SITE_ORIGIN
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://ikam-sarl.vercel.app',
  contact: {
    address: '', // À compléter
    phone: '', // À compléter, ex. '+243 000 000 000'
    email: '', // À compléter, ex. 'contact@ikam-sarl.com'
    location: 'République Démocratique du Congo',
  },
  legal: [
    { label: 'RCCM', value: 'CD/LSH/RCCM/26-B-03460' },
    { label: 'Id. Nat.', value: '05-A0101-N21528Z' },
    { label: 'N° Impôt', value: 'A2665700' },
    { label: 'INPP', value: '22093.80' },
    { label: 'ONEM', value: '044776A26' },
  ],
};

// Photos Unsplash (licence Unsplash), stockées dans src/assets/photos et optimisées au build par Astro.
export const photos = {
  partenariat: { src: partenariatImg, alt: 'Deux hommes d’affaires se serrant la main' },
  bureau: { src: bureauImg, alt: 'Espace de travail moderne et épuré' },
  paysage: { src: paysageImg, alt: 'Lever de soleil sur un paysage brumeux' },
  route: { src: routeImg, alt: 'Vue aérienne d’une route qui traverse la forêt' },
};

// Préfixe les chemins internes avec le sous-chemin de déploiement
// (vide sur Vercel, « /ikam-sarl-site » sur GitHub Pages).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const withBase = (path: string) => `${base}${path}`;

export const nav = [
  { label: 'Accueil', href: withBase('/#accueil') },
  { label: 'À propos', href: withBase('/#a-propos') },
  { label: 'Nos activités', href: withBase('/#activites') },
  { label: 'Partenariats', href: withBase('/#partenariats') },
  { label: 'Contact', href: withBase('/#contact') },
];

export const activities = [
  {
    n: '01',
    title: 'Agroalimentaire',
    icon: 'wheat',
    image: agroalimentaireImg,
    alt: 'Agricultrice plantant dans un champ',
    text: "Production agricole, transformation des produits, élevage, aquaculture, irrigation et commercialisation des produits agroalimentaires.",
  },
  {
    n: '02',
    title: 'Immobilier et matériaux de construction',
    icon: 'building',
    image: immobilierImg,
    alt: 'Façade d’immeuble blanche aux lignes épurées',
    text: "Fourniture de matériaux de construction, acquisition, vente et location de biens, et gestion immobilière.",
  },
  {
    n: '03',
    title: 'Hôtellerie et événementiel',
    icon: 'hotel',
    image: hotellerieImg,
    alt: 'Chambre d’hôtel lumineuse au lit blanc',
    text: "Hébergement, restauration, organisation de conférences, de séminaires, d'événements professionnels et accueil de délégations.",
  },
  {
    n: '04',
    title: 'Services et conseils',
    icon: 'briefcase',
    image: conseilImg,
    alt: 'Salle de réunion lumineuse',
    text: "Conseil stratégique, études de marché, développement commercial, accompagnement des investisseurs et montage de projets.",
  },
  {
    n: '05',
    title: 'Automobile et gestion de flotte',
    icon: 'car',
    image: automobileImg,
    alt: 'Rangée de fourgons blancs d’une flotte',
    text: "Import-export, vente, distribution et location de véhicules, pièces détachées et gestion de flottes automobiles.",
  },
  {
    n: '06',
    title: 'Logistique et transport',
    icon: 'truck',
    image: logistiqueImg,
    alt: 'Grand entrepôt clair',
    text: "Transport de marchandises et de personnes, stockage, entreposage, gestion des approvisionnements et coordination logistique.",
  },
  {
    n: '07',
    title: 'Technologies et numérique',
    icon: 'cpu',
    image: numeriqueImg,
    alt: 'Poste de travail sur un bureau blanc',
    text: "Développement informatique, logiciels, plateformes digitales, intelligence artificielle, cybersécurité et solutions technologiques.",
  },
  {
    n: '08',
    title: 'Environnement et développement durable',
    icon: 'leaf',
    image: environnementImg,
    alt: 'Rangées de panneaux solaires',
    text: "Recyclage, assainissement, traitement de l'eau, gestion des déchets et mise en place de solutions environnementales.",
  },
] as const;

export const values = [
  { title: 'Professionnalisme', text: 'Agir avec rigueur, sérieux et responsabilité.' },
  { title: 'Intégrité', text: 'Construire des relations fondées sur la confiance et la transparence.' },
  { title: 'Innovation', text: 'Rechercher constamment de nouvelles approches et opportunités.' },
  { title: 'Excellence', text: 'Privilégier la qualité dans nos prestations et réalisations.' },
  { title: 'Engagement', text: 'Accompagner nos partenaires dans la concrétisation de leurs objectifs.' },
  { title: 'Diversification', text: 'Explorer différents secteurs pour multiplier les opportunités de développement.' },
];

export const commitments = [
  'Une approche professionnelle et structurée.',
  'Une vision ouverte sur plusieurs secteurs économiques.',
  'Une attention particulière portée aux besoins des clients.',
  'Une recherche permanente de nouvelles opportunités.',
  'Une volonté de bâtir des partenariats durables.',
];

