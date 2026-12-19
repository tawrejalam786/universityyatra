import { GUIDE_DETAILS_DATABASE as FRANCE_NAV_GUIDES } from "@/data/france-guides";
import { RUSSIA_GUIDES as RUSSIA_NAV_GUIDES } from "@/data/russia-guides";
import { UAE_GUIDES as UAE_NAV_GUIDES } from "@/data/uae-guides";
import { IRELAND_GUIDES as IRELAND_NAV_GUIDES } from "@/data/ireland-guides";
import { GERMANY_GUIDES as GERMANY_NAV_GUIDES } from "@/data/germany-guides";
import { GUIDE_DETAILS_DATABASE as UK_NAV_GUIDES } from "@/data/uk-guides";
import { AUSTRALIA_GUIDES as AUSTRALIA_NAV_GUIDES } from "@/data/australia-guides";
import NavbarClient from "./NavbarClient";
import { GUIDE_DETAILS_DATABASE } from "@/data/usa-guides";
import { CANADA_GUIDES } from "@/data/canada-guides";
import { FINLAND_GUIDES } from "@/data/finland-guides";
import { SPAIN_GUIDES } from "@/data/spain-guides";
import { ITALY_GUIDES } from "@/data/italy-guides";
import { HUNGARY_GUIDES } from "@/data/hungary-guides";
import { DENMARK_GUIDES } from "@/data/denmark-guides";
import { CHINA_GUIDES } from "@/data/china-guides";
import { SINGAPORE_GUIDES } from "@/data/singapore-guides";
import { JAPAN_GUIDES } from "@/data/japan-guides";
import { POLAND_GUIDES } from "@/data/poland-guides";
import { SWEDEN_GUIDES } from "@/data/sweden-guides";
import { SWITZERLAND_GUIDES } from "@/data/switzerland-guides";
import { CROATIA_GUIDES } from "@/data/croatia-guides";
import { CYPRUS_GUIDES } from "@/data/cyprus-guides";
import { GEORGIA_GUIDES } from "@/data/georgia-guides";
import { INDONESIA_GUIDES } from "@/data/indonesia-guides";
import { KAZAKHSTAN_GUIDES } from "@/data/kazakhstan-guides";
import { MALTA_GUIDES } from "@/data/malta-guides";
import { MAURITIUS_GUIDES } from "@/data/mauritius-guides";
import { LITHUANIA_GUIDES } from "@/data/lithuania-guides";
import { MALAYSIA_GUIDES } from "@/data/malaysia-guides";
import { MONACO_GUIDES } from "@/data/monaco-guides";
import { SOUTH_KOREA_GUIDES } from "@/data/south-korea-guides";
import { SAUDI_ARABIA_GUIDES } from "@/data/saudi-arabia-guides";
import { SRI_LANKA_GUIDES } from "@/data/sri-lanka-guides";
import { VIETNAM_GUIDES } from "@/data/vietnam-guides";
import { BELGIUM_GUIDES } from "@/data/belgium-guides";
import { guides as NEW_ZEALAND_GUIDES } from "@/data/new-zealand-content";

const newZealandSlugs = ["study-in-new-zealand", "cost-of-studying", "living-and-culture", "scholarships", "post-study-work-visa"];

// Navigation uses the same imported guide data as each country route.
const GUIDE_DATABASES = {
  "study-in-france": FRANCE_NAV_GUIDES,
  "study-in-russia": RUSSIA_NAV_GUIDES,
  "study-in-uae": UAE_NAV_GUIDES,
  "study-in-ireland": IRELAND_NAV_GUIDES,
  "study-in-germany": GERMANY_NAV_GUIDES,
  "study-in-uk": UK_NAV_GUIDES,
  "study-in-australia": AUSTRALIA_NAV_GUIDES,
  "study-in-usa": GUIDE_DETAILS_DATABASE,
  "study-in-canada": CANADA_GUIDES,
  "study-in-finland": FINLAND_GUIDES,
  "study-in-spain": SPAIN_GUIDES,
  "study-in-italy": ITALY_GUIDES,
  "study-in-hungary": HUNGARY_GUIDES,
  "study-in-denmark": DENMARK_GUIDES,
  "study-in-china": CHINA_GUIDES,
  "study-in-singapore": SINGAPORE_GUIDES,
  "study-in-japan": JAPAN_GUIDES,
  "study-in-poland": POLAND_GUIDES,
  "study-in-sweden": SWEDEN_GUIDES,
  "study-in-switzerland": SWITZERLAND_GUIDES,
  "study-in-croatia": CROATIA_GUIDES,
  "study-in-cyprus": CYPRUS_GUIDES,
  "study-in-georgia": GEORGIA_GUIDES,
  "study-in-indonesia": INDONESIA_GUIDES,
  "study-in-kazakhstan": KAZAKHSTAN_GUIDES,
  "study-in-malta": MALTA_GUIDES,
  "study-in-mauritius": MAURITIUS_GUIDES,
  "study-in-lithuania": LITHUANIA_GUIDES,
  "study-in-malaysia": MALAYSIA_GUIDES,
  "study-in-monaco": MONACO_GUIDES,
  "study-in-south-korea": SOUTH_KOREA_GUIDES,
  "study-in-saudi-arabia": SAUDI_ARABIA_GUIDES,
  "study-in-sri-lanka": SRI_LANKA_GUIDES,
  "study-in-vietnam": VIETNAM_GUIDES,
  "study-in-belgium": BELGIUM_GUIDES,
  "study-in-new-zealand": Object.fromEntries(NEW_ZEALAND_GUIDES.map((guide, index) => [newZealandSlugs[index], { ...guide, shortTitle: guide.title, heroImage: "/images/countries/auckland-new-zealand.webp" }])),
};

function guidesFromData(database) {
  const seen = new Set();
  return Object.entries(database).flatMap(([slug, guide]) => {
    // Aliases share the same guide; show each destination only once.
    if (seen.has(guide)) return [];
    seen.add(guide);
    return [{ slug, label: guide.shortTitle ?? guide.title ?? slug, heroImage: guide.heroImage }];
  });
}

/* ==========================================
   Countries (order yahin se). Folder = app/<folder>/[guide]/page.js
   code = flagcdn country code
========================================== */

const COUNTRIES = [
  { folder: "study-in-usa", name: "USA", code: "us" },
  { folder: "study-in-canada", name: "Canada", code: "ca" },
  { folder: "study-in-finland", name: "Finland", code: "fi" },
  { folder: "study-in-spain", name: "Spain", code: "es" },
  { folder: "study-in-italy", name: "Italy", code: "it" },
  { folder: "study-in-hungary", name: "Hungary", code: "hu" },
  { folder: "study-in-denmark", name: "Denmark", code: "dk" },
  { folder: "study-in-china", name: "China", code: "cn" },
  { folder: "study-in-singapore", name: "Singapore", code: "sg" },
  { folder: "study-in-japan", name: "Japan", code: "jp" },
  { folder: "study-in-poland", name: "Poland", code: "pl" },
  { folder: "study-in-sweden", name: "Sweden", code: "se" },
  { folder: "study-in-switzerland", name: "Switzerland", code: "ch" },
  { folder: "study-in-croatia", name: "Croatia", code: "hr" },
  { folder: "study-in-cyprus", name: "Cyprus", code: "cy" },
  { folder: "study-in-georgia", name: "Georgia", code: "ge" },
  { folder: "study-in-indonesia", name: "Indonesia", code: "id" },
  { folder: "study-in-kazakhstan", name: "Kazakhstan", code: "kz" },
  { folder: "study-in-malta", name: "Malta", code: "mt" },
  { folder: "study-in-mauritius", name: "Mauritius", code: "mu" },
  { folder: "study-in-lithuania", name: "Lithuania", code: "lt" },
  { folder: "study-in-malaysia", name: "Malaysia", code: "my" },
  { folder: "study-in-monaco", name: "Monaco", code: "mc" },
  { folder: "study-in-south-korea", name: "South Korea", code: "kr" },
  { folder: "study-in-saudi-arabia", name: "Saudi Arabia", code: "sa" },
  { folder: "study-in-sri-lanka", name: "Sri Lanka", code: "lk" },
  { folder: "study-in-vietnam", name: "Vietnam", code: "vn" },
  { folder: "study-in-belgium", name: "Belgium", code: "be" },
  { folder: "study-in-uk", name: "UK", code: "gb" },
  { folder: "study-in-germany", name: "Germany", code: "de" },
  { folder: "study-in-australia", name: "Australia", code: "au" },
  { folder: "study-in-ireland", name: "Ireland", code: "ie" },
  { folder: "study-in-france", name: "France", code: "fr" },
  { folder: "study-in-uae", name: "UAE", code: "ae" },
  { folder: "study-in-russia", name: "Russia", code: "ru" },
  { folder: "study-in-new-zealand", name: "New Zealand", code: "nz" },
];

const GROUPS = [
  { id: "guide", title: "Study Guide" },
  { id: "costs", title: "Costs & Funding" },
  { id: "admission", title: "Admission & Exams" },
  { id: "visa", title: "Visa & Career" },
];

/* slug ke keywords se decide hota hai link kis column mein jayega */
function classify(slug, folder) {
  if (slug === folder) return "guide";
  if (/living|culture/.test(slug)) return "costs";
  if (/cost|fee|scholar|aid|fund|loan/.test(slug)) return "costs";
  if (/admission|ielts|toefl|gre|gmat|exam|test|application/.test(slug)) return "admission";
  if (/visa|post-study|work|job|career/.test(slug)) return "visa";
  return "guide";
}

function buildCountries() {
  return COUNTRIES.map((c) => {
    const guides = guidesFromData(GUIDE_DATABASES[c.folder]);

    const columns = GROUPS.map((g) => ({
      id: g.id,
      title: g.title,
      items: guides
        .filter((x) => classify(x.slug, c.folder) === g.id)
        .map((x) => ({ href: `/study-abroad/${c.folder}/${x.slug}`, label: x.label })),
    })).filter((g) => g.items.length > 0);

    // Promo image: country ki main guide ka heroImage, nahi to pehli guide ka
    const main = guides.find((x) => x.slug === c.folder) ?? guides[0];

    return {
      slug: c.folder,
      name: c.name,
      code: c.code,
      image: main?.heroImage ?? null,
      columns,
    };
  });
}

export default function Navbar({ active = "Home" }) {
  const countries = buildCountries();
  return <NavbarClient active={active} countries={countries} />;
}
