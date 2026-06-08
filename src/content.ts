import {
  BarChart3,
  CalendarCheck,
  ClipboardList,
  MessageCircle,
  SearchCheck,
  Sparkles,
  Star,
  Target,
} from "lucide-react";

export const salon = {
  name: "Maison Elyssa Beauty",
  tagline: "Soins visage, ongles, lashes et bridal beauty a Tunis",
  promise:
    "Une page premium fictive inspiree des besoins reels des salons tunisiens: services clairs, demande WhatsApp rapide, confiance mobile et moins de questions repetitives.",
  whatsapp: "+21600000000",
  city: "Tunis",
  hours: "Lun-Sam, 10:00-19:00",
};

export const services = [
  {
    name: "Glow Facial Signature",
    duration: "60 min",
    price: "a partir de DT 120",
    detail: "Nettoyage, soin eclat et conseils peau pour clientes qui veulent un resultat visible avant un evenement.",
  },
  {
    name: "Lash Lift + Tint",
    duration: "45 min",
    price: "a partir de DT 85",
    detail: "Regard ouvert, finition naturelle, demande de rendez-vous directe par WhatsApp.",
  },
  {
    name: "Manucure Premium",
    duration: "50 min",
    price: "a partir de DT 65",
    detail: "Couleurs, finition propre, option renfort et proposition de photos avant choix.",
  },
  {
    name: "Bridal Beauty Plan",
    duration: "Sur devis",
    price: "Pack sur demande",
    detail: "Plan mariee, essais, timing et reservation prioritaire avec formulaire court.",
  },
];

export const offerSteps = [
  {
    icon: SearchCheck,
    title: "Audit rapide",
    text: "On repere les questions qui bloquent: prix, services, adresse, reservation, preuve sociale.",
  },
  {
    icon: Sparkles,
    title: "Demo mobile",
    text: "Une page premium qui montre a quoi votre salon peut ressembler avec un vrai chemin de reservation.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp flow",
    text: "Chaque service peut ouvrir une demande pre-remplie, plus claire pour votre equipe.",
  },
  {
    icon: BarChart3,
    title: "Suivi",
    text: "Evenements, leads, prochaines actions et messages replies dans un seul workflow.",
  },
];

export const packages = [
  {
    name: "Starter",
    price: "DT 400-600",
    bestFor: "Tester vite avec un concept vendable",
    includes: ["Audit digital", "Page demo premium", "WhatsApp CTA", "Plan d'amelioration"],
  },
  {
    name: "Growth",
    price: "DT 900-1,400",
    bestFor: "Salon qui veut une vraie presence mobile",
    includes: ["Accueil", "Services", "Galerie", "Avis", "SEO", "Deploiement"],
  },
  {
    name: "Premium",
    price: "DT 1,500-2,500",
    bestFor: "Image premium + systeme de reservation",
    includes: ["Catalogue complet", "Formulaire", "Analytics", "CRM", "Support lancement"],
  },
];

export const proofPoints = [
  {
    icon: CalendarCheck,
    label: "Demandes plus propres",
    value: "Service + jour + contact",
  },
  {
    icon: Target,
    label: "Objectif DM",
    value: "Permission d'envoyer le demo",
  },
  {
    icon: ClipboardList,
    label: "CRM local",
    value: "JSON source + export CSV",
  },
  {
    icon: Star,
    label: "Positionnement",
    value: "Premium, pas site basique",
  },
];

export const replyTemplates = {
  price:
    "Ca depend du niveau souhaite. Le starter est entre DT 400 et 600: audit + page demo premium + WhatsApp booking. Le systeme complet est plutot DT 1,500-2,500 selon services, catalogue, formulaire, analytics et contenu. Si vous voulez, je vous pose 3 questions rapides et je vous dis quelle option est logique pour vous.",
  demo:
    "Avec plaisir. Je vous envoie le lien. Regardez surtout la version mobile: l'objectif est que la cliente comprenne les services et puisse demander un rendez-vous WhatsApp sans chercher. Apres, je peux l'adapter a votre vraie image, vos soins et vos prix.",
  website:
    "Tres bien, dans ce cas l'objectif n'est pas de remplacer pour remplacer. Je peux regarder si votre site actuel aide vraiment une cliente mobile a choisir un service et demander un rendez-vous rapidement. Souvent le gain vient de la structure, du WhatsApp flow et du suivi, pas seulement du design.",
  notInterested:
    "Aucun souci, merci pour votre reponse. Je vous souhaite beaucoup de succes. Si un jour vous voulez ameliorer la partie reservation/WhatsApp, je serai content de vous montrer une idee concrete.",
};
