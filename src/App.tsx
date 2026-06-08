import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Menu,
  MessageSquareText,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import heroImage from "./assets/salon-hero.jpg";
import leadsData from "../data/leads.json";
import { offerSteps, packages, proofPoints, replyTemplates, salon, services } from "./content";
import type { Lead } from "./types";

const leads = leadsData as Lead[];

const navItems = [
  { id: "home", label: "Accueil" },
  { id: "demo", label: "Demo salon" },
  { id: "offer", label: "Offre" },
  { id: "crm", label: "CRM" },
  { id: "outreach", label: "Prospection" },
  { id: "closing", label: "Vente" },
];

function buildWhatsappLink(service: string) {
  const text = encodeURIComponent(
    `Bonjour ${salon.name}, je voudrais demander un rendez-vous pour: ${service}. Voici mes disponibilites: `,
  );
  return `https://wa.me/${salon.whatsapp.replace(/\D/g, "")}?text=${text}`;
}

function csvEscape(value: unknown) {
  const clean = value === null || value === undefined ? "" : String(value);
  return `"${clean.replace(/"/g, '""')}"`;
}

function buildCsv(rows: Lead[]) {
  const headers = Object.keys(rows[0] ?? {});
  const body = rows.map((row) =>
    headers.map((header) => csvEscape(row[header as keyof Lead])).join(","),
  );
  return [headers.join(","), ...body].join("\n");
}

function downloadCsv() {
  const blob = new Blob([buildCsv(leads)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "beauty-leads.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function App() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLeadId, setSelectedLeadId] = useState(leads[0]?.id ?? "");
  const [tone, setTone] = useState<"demo" | "insight" | "soft" | "darija">("demo");

  const selectedLead = useMemo(
    () => leads.find((lead) => lead.id === selectedLeadId) ?? leads[0],
    [selectedLeadId],
  );

  const dm = useMemo(() => {
    if (!selectedLead) return "";
    if (tone === "darija") {
      return `Bonjour, franchement votre page deja behya. Juste fama haja: cliente eli theb taamel reservation lezma tal9a services/adresse rapidement. J'ai remarque: ${selectedLead.evidenceOfPain}. Najem nwarikom concept sghir mta page premium connectee b WhatsApp, thebou nabaathhoulkom ?`;
    }
    if (tone === "insight") {
      return `Bonjour, petite remarque utile: votre Instagram donne une bonne impression, mais ${selectedLead.evidenceOfPain}. J'aide les salons a mettre les services, infos utiles et reservation WhatsApp dans une page mobile tres claire. Je peux vous montrer un mini concept ?`;
    }
    if (tone === "soft") {
      return `Bonjour, vous acceptez une petite idee d'amelioration pour votre page Instagram/reservation ? J'ai remarque un point concret: ${selectedLead.evidenceOfPain}. C'est rapide, visuel, et ca peut aider vos clientes a reserver plus facilement.`;
    }
    return selectedLead.personalizedDmDraft;
  }, [selectedLead, tone]);

  return (
    <div className="min-h-screen bg-pearl text-ink">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-pearl/92 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <button
            className="flex items-center gap-3 text-left"
            onClick={() => setActive("home")}
            aria-label="Retour accueil"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-sm font-semibold text-pearl">
              MB
            </span>
            <span>
              <span className="block text-sm font-semibold">Maison Booking</span>
              <span className="block text-xs text-ink/62">Beauty client system</span>
            </span>
          </button>
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active === item.id ? "bg-ink text-pearl" : "text-ink/70 hover:bg-ink/6"
                }`}
                onClick={() => setActive(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/12 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-ink/10 px-4 pb-4 md:hidden">
            {navItems.map((item) => (
              <button
                key={item.id}
                className="block w-full border-b border-ink/8 py-3 text-left text-sm"
                onClick={() => {
                  setActive(item.id);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {active === "home" && <Home onNavigate={setActive} />}
        {active === "demo" && <DemoSalon />}
        {active === "offer" && <Offer />}
        {active === "crm" && <Crm />}
        {active === "outreach" && (
          <Outreach
            dm={dm}
            selectedLead={selectedLead}
            selectedLeadId={selectedLeadId}
            setSelectedLeadId={setSelectedLeadId}
            setTone={setTone}
            tone={tone}
          />
        )}
        {active === "closing" && <Closing />}
      </main>
    </div>
  );
}

function Home({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-pearl">
        <img
          src={heroImage}
          alt="Salon de beaute premium"
          className="absolute inset-0 h-full w-full object-cover opacity-58"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/78 to-ink/14" />
        <div className="relative mx-auto grid min-h-[calc(100svh-68px)] max-w-7xl content-center px-4 py-14 md:px-6">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full bg-pearl/12 px-4 py-2 text-sm text-pearl/88 backdrop-blur">
              Vercel demo + CRM + outreach system pour salons tunisiens
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Transformez les visites Instagram en demandes de rendez-vous claires.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-pearl/82">
              Un systeme premium pour vendre aux salons de beaute: demo mobile, catalogue
              services, WhatsApp booking, CRM local, scripts DM et closing playbook.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button className="btn-primary" onClick={() => onNavigate("demo")}>
                Voir le demo salon <ArrowRight size={18} />
              </button>
              <button className="btn-secondary-dark" onClick={() => onNavigate("outreach")}>
                Generer un DM <MessageSquareText size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-silk py-6">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 md:grid-cols-4 md:px-6">
          {proofPoints.map((point) => (
            <article key={point.label} className="rounded-lg border border-ink/10 bg-pearl p-4">
              <point.icon className="mb-3 text-sage" size={22} />
              <p className="text-sm font-semibold">{point.label}</p>
              <p className="mt-1 text-sm text-ink/65">{point.value}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Pain reel</p>
            <h2 className="section-title">Le salon a deja l'attention. Le probleme est apres.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Clientes qui demandent prix, services, adresse et disponibilite en DM.",
              "Aucun chemin clair entre une story Instagram et une reservation WhatsApp.",
              "Image premium sur les photos, mais experience mobile encore manuelle.",
              "Aucune trace des demandes: pas de scoring, pas de prochaine action, pas de suivi.",
            ].map((text) => (
              <div key={text} className="flex gap-3 rounded-lg border border-ink/10 bg-white p-5">
                <Check className="mt-1 shrink-0 text-rosewood" size={18} />
                <p className="text-sm leading-6 text-ink/72">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function DemoSalon() {
  return (
    <>
      <section className="bg-silk">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">Demo fictif</p>
            <h1 className="section-title">{salon.name}</h1>
            <p className="mt-5 text-lg leading-8 text-ink/70">{salon.promise}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a className="btn-primary" href={buildWhatsappLink("Consultation beaute")} target="_blank" rel="noreferrer">
                Demander un rendez-vous <Phone size={18} />
              </a>
              <a className="btn-secondary" href="#services">
                Voir les services <ArrowRight size={18} />
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
            <img src={heroImage} alt="Interieur premium de salon" className="h-72 w-full object-cover md:h-[440px]" />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Catalogue services</p>
            <h2 className="section-title">Chaque service mene a une demande WhatsApp claire.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink/64">
            Le bouton pre-remplit le message pour reduire les allers-retours et aider l'equipe a repondre vite.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.name} className="rounded-lg border border-ink/10 bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                  <p className="mt-2 text-sm text-ink/62">{service.duration} · {service.price}</p>
                </div>
                <ShieldCheck className="shrink-0 text-sage" size={22} />
              </div>
              <p className="mt-4 min-h-20 text-sm leading-6 text-ink/70">{service.detail}</p>
              <a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-rosewood" href={buildWhatsappLink(service.name)} target="_blank" rel="noreferrer">
                Demander ce service <ExternalLink size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink py-12 text-pearl">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 md:grid-cols-3 md:px-6">
          {["Adresse claire", "Horaires visibles", "Avis et photos regroupes"].map((item) => (
            <div key={item} className="rounded-lg border border-pearl/14 p-5">
              <p className="text-lg font-semibold">{item}</p>
              <p className="mt-2 text-sm leading-6 text-pearl/68">
                Une cliente doit pouvoir decider sans attendre une reponse DM pour les informations basiques.
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function Offer() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <p className="eyebrow">Offre productisee</p>
      <h1 className="section-title max-w-3xl">Vendre un systeme de reservation, pas un site web basique.</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {offerSteps.map((step) => (
          <article key={step.title} className="rounded-lg border border-ink/10 bg-white p-5">
            <step.icon className="mb-4 text-rosewood" size={24} />
            <h2 className="font-semibold">{step.title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/66">{step.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {packages.map((pack) => (
          <article key={pack.name} className="rounded-lg border border-ink/10 bg-silk p-6">
            <p className="text-sm font-semibold text-rosewood">{pack.name}</p>
            <h2 className="mt-2 text-3xl font-semibold">{pack.price}</h2>
            <p className="mt-3 min-h-12 text-sm leading-6 text-ink/66">{pack.bestFor}</p>
            <ul className="mt-5 space-y-3">
              {pack.includes.map((item) => (
                <li key={item} className="flex gap-2 text-sm">
                  <Check className="mt-0.5 shrink-0 text-sage" size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Crm() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">CRM local</p>
          <h1 className="section-title">Leads recherches, scores et prochaine action.</h1>
        </div>
        <button className="btn-secondary" onClick={downloadCsv}>
          Export CSV <Download size={18} />
        </button>
      </div>
      <div className="mt-8 overflow-x-auto rounded-lg border border-ink/10 bg-white">
        <table className="min-w-[920px] w-full text-left text-sm">
          <thead className="bg-silk text-ink/66">
            <tr>
              <th className="px-4 py-3">Business</th>
              <th className="px-4 py-3">Ville</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Pain evidence</th>
              <th className="px-4 py-3">Next action</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t border-ink/8">
                <td className="px-4 py-4 font-semibold">{lead.businessName}</td>
                <td className="px-4 py-4">{lead.city}</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-sage/12 px-3 py-1 font-semibold text-sage">
                    {lead.opportunityScore}/100
                  </span>
                </td>
                <td className="px-4 py-4">{lead.status}</td>
                <td className="max-w-sm px-4 py-4 text-ink/66">{lead.evidenceOfPain}</td>
                <td className="max-w-xs px-4 py-4 text-ink/66">{lead.nextAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-ink/58">
        Source de verite: <span className="font-semibold">data/leads.json</span>. Lancez <span className="font-semibold">npm run export:leads</span> pour exporter le CSV dans le repo.
      </p>
    </section>
  );
}

function Outreach({
  dm,
  selectedLead,
  selectedLeadId,
  setSelectedLeadId,
  setTone,
  tone,
}: {
  dm: string;
  selectedLead?: Lead;
  selectedLeadId: string;
  setSelectedLeadId: (id: string) => void;
  setTone: (tone: "demo" | "insight" | "soft" | "darija") => void;
  tone: "demo" | "insight" | "soft" | "darija";
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <p className="eyebrow">Instagram DM first</p>
      <h1 className="section-title max-w-3xl">Generer des messages personnalises. Jamais de spam.</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-ink/10 bg-silk p-5">
          <label className="label" htmlFor="lead">Prospect</label>
          <select
            id="lead"
            className="input"
            value={selectedLeadId}
            onChange={(event) => setSelectedLeadId(event.target.value)}
          >
            {leads.map((lead) => (
              <option key={lead.id} value={lead.id}>
                {lead.businessName} · {lead.city}
              </option>
            ))}
          </select>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {(["demo", "insight", "soft", "darija"] as const).map((item) => (
              <button
                key={item}
                className={`rounded-lg border px-3 py-3 text-sm ${
                  tone === item ? "border-ink bg-ink text-pearl" : "border-ink/10 bg-white"
                }`}
                onClick={() => setTone(item)}
              >
                {item}
              </button>
            ))}
          </div>
          {selectedLead && (
            <div className="mt-5 rounded-lg bg-white p-4 text-sm leading-6 text-ink/70">
              <p className="font-semibold text-ink">{selectedLead.bestOfferAngle}</p>
              <p className="mt-2">{selectedLead.evidenceOfPain}</p>
            </div>
          )}
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-semibold">Message DM</p>
            <button className="icon-btn" onClick={() => navigator.clipboard.writeText(dm)} aria-label="Copy DM">
              <Copy size={18} />
            </button>
          </div>
          <textarea className="min-h-60 w-full resize-y rounded-lg border border-ink/10 bg-pearl p-4 text-sm leading-7 outline-none focus:border-sage" value={dm} readOnly />
          <p className="mt-3 text-sm text-ink/58">
            Validation manuelle obligatoire avant envoi. Remplacez le prospect fictif par un vrai salon recherche.
          </p>
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <p className="eyebrow">Systeme de vente</p>
      <h1 className="section-title max-w-3xl">Sound confident, not desperate.</h1>
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        <article className="rounded-lg border border-ink/10 bg-silk p-6">
          <h2 className="text-xl font-semibold">Discovery questions</h2>
          <ol className="mt-5 space-y-3 text-sm leading-6 text-ink/72">
            <li>1. Quels services voulez-vous vendre en priorite ?</li>
            <li>2. Quelles questions reviennent le plus souvent en DM ?</li>
            <li>3. Vos clientes reservent surtout par Instagram, WhatsApp ou telephone ?</li>
            <li>4. Vous voulez afficher les prix ou garder certains services sur demande ?</li>
            <li>5. Le vrai objectif: plus de clientes, moins de messages, ou image plus premium ?</li>
          </ol>
        </article>
        <article className="rounded-lg border border-ink/10 bg-white p-6">
          <h2 className="text-xl font-semibold">Objection replies</h2>
          <div className="mt-5 space-y-4">
            {Object.entries(replyTemplates).map(([key, value]) => (
              <div key={key} className="border-b border-ink/8 pb-4 last:border-0">
                <p className="text-sm font-semibold capitalize text-rosewood">{key}</p>
                <p className="mt-2 text-sm leading-6 text-ink/70">{value}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
      <div className="mt-6 rounded-lg bg-ink p-6 text-pearl">
        <h2 className="text-xl font-semibold">Deposit rule</h2>
        <p className="mt-3 text-sm leading-6 text-pearl/74">
          Starter: 50% upfront. Premium: 40-50% upfront, remainder before final hand-off. After the first demo or audit, stop custom free work and move to a paid starter.
        </p>
      </div>
    </section>
  );
}

export default App;
