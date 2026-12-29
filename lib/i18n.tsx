import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "fr" | "en" | "ar";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "ar", label: "عربي" },
];
export const PHONE_DISPLAY = "+216 26 607 037";
export const PHONE_HREF = "tel:+21626607037";

const fr = {
  nav: { home: "Accueil", properties: "Nos biens", services: "Services", about: "À propos", contact: "Contact", menu: "Menu" },
  hero: {
    eyebrow: "Agence immobilière",
    title1: "Votre confiance,",
    title2: "notre engagement",
    sub: "Location, vente et gestion immobilière.",
    call: "Appelez-nous",
    browse: "Voir nos biens",
    badge: "Location · Vente · Gestion",
    scroll: "Découvrir",
  },
  properties: {
    title: "Nos biens",
    sub: "Une sélection de biens visités et vérifiés par notre équipe.",
    view: "Voir le bien",
    all: "Tous nos biens",
    price: "Prix sur demande",
    notFoundTitle: "Vous ne trouvez pas votre bonheur ?",
    notFoundText: "Dites-nous ce que vous cherchez, nous vous proposerons des biens adaptés.",
    items: [
      { title: "Villa avec piscine", desc: "Jardin et piscine privée", tag: "Villa" },
      { title: "Chambre meublée", desc: "Lit double et rangements", tag: "Meublé" },
      { title: "Salon spacieux", desc: "Canapés et plafond lumineux", tag: "Appartement" },
    ],
  },
  services: {
    title: "Nos services",
    sub: "Un seul interlocuteur pour louer, acheter, vendre ou faire gérer votre bien.",
    more: "En savoir plus",
    items: [
      {
        title: "Location",
        short: "Trouvez un logement à louer",
        long: "Nous vous aidons à trouver le logement qui correspond à votre budget et à votre quotidien.",
        points: ["Biens meublés ou vides", "Visites organisées avec vous", "Accompagnement jusqu'à la remise des clés"],
      },
      {
        title: "Vente",
        short: "Achetez ou vendez votre bien",
        long: "Acheteur ou vendeur, nous vous accompagnons à chaque étape de votre projet.",
        points: ["Mise en valeur de votre bien", "Mise en relation acheteurs et vendeurs", "Suivi jusqu'à la conclusion"],
      },
      {
        title: "Gestion immobilière",
        short: "Confiez-nous la gestion de votre bien",
        long: "Gardez l'esprit tranquille : nous nous occupons de votre bien au quotidien.",
        points: ["Recherche de locataires", "Suivi des loyers", "Suivi et entretien du bien"],
      },
    ],
    stepsTitle: "Comment ça marche",
    steps: [
      { title: "Vous nous contactez", text: "Par téléphone ou via le formulaire, dites-nous ce que vous cherchez." },
      { title: "Nous cherchons pour vous", text: "Nous sélectionnons les biens ou les solutions adaptés à votre besoin." },
      { title: "Vous décidez", text: "Vous visitez, vous comparez et nous vous accompagnons jusqu'au bout." },
    ],
  },
  about: {
    title: "À propos",
    sub: "Une agence à taille humaine, à votre écoute.",
    storyTitle: "Immobilier Salma",
    story1: "Immobilier Salma vous accompagne dans vos projets de location, de vente et de gestion immobilière.",
    story2: "Notre promesse tient en quelques mots : votre confiance, notre engagement. Chaque demande est suivie avec sérieux, du premier appel jusqu'à la remise des clés.",
    valuesTitle: "Nos valeurs",
    values: [
      { title: "Confiance", text: "Des échanges clairs et honnêtes à chaque étape." },
      { title: "Engagement", text: "Nous suivons votre projet jusqu'au bout." },
      { title: "Écoute", text: "Votre besoin et votre budget guident notre recherche." },
    ],
    cta: "Parlons de votre projet",
  },
  contact: {
    title: "Contact",
    sub: "Appelez-nous ou envoyez votre demande, nous vous rappelons.",
    phoneLabel: "Téléphone",
    callNow: "Appeler maintenant",
  },
  form: {
    title: "Que cherchez-vous ?",
    sub: "Laissez-nous vos coordonnées, nous vous rappelons.",
    name: "Nom",
    phone: "Téléphone",
    type: "Location ou achat",
    types: { rent: "Location", buy: "Achat", sell: "Vente", manage: "Gestion immobilière" },
    city: "Ville et budget",
    send: "Envoyer la demande",
    sending: "Envoi…",
    okTitle: "Demande envoyée",
    okText: "Merci, votre demande a bien été reçue.",
    again: "Envoyer une autre demande",
    error: "L'envoi a échoué. Réessayez ou appelez-nous.",
    invalid: "Indiquez votre nom et un numéro de téléphone valide.",
  },
  footer: { tagline: "Location · Vente · Gestion immobilière", rights: "Tous droits réservés." },
  notFound: { title: "Page introuvable", text: "Cette page n'existe pas ou a été déplacée.", home: "Retour à l'accueil" },
};

export type Dict = typeof fr;

const en: Dict = {
  nav: { home: "Home", properties: "Properties", services: "Services", about: "About", contact: "Contact", menu: "Menu" },
  hero: {
    eyebrow: "Real estate agency",
    title1: "Your trust,",
    title2: "our commitment",
    sub: "Rentals, sales and property management.",
    call: "Call us",
    browse: "View properties",
    badge: "Rentals · Sales · Management",
    scroll: "Discover",
  },
  properties: {
    title: "Our properties",
    sub: "A selection of properties visited and checked by our team.",
    view: "View property",
    all: "All properties",
    price: "Price on request",
    notFoundTitle: "Can't find what you want?",
    notFoundText: "Tell us what you are looking for and we will suggest suitable properties.",
    items: [
      { title: "Villa with pool", desc: "Garden and private pool", tag: "Villa" },
      { title: "Furnished bedroom", desc: "Double bed and storage", tag: "Furnished" },
      { title: "Spacious living room", desc: "Sofas and ceiling lighting", tag: "Apartment" },
    ],
  },
  services: {
    title: "Our services",
    sub: "One contact to rent, buy, sell or have your property managed.",
    more: "Learn more",
    items: [
      {
        title: "Rentals",
        short: "Find a home to rent",
        long: "We help you find the home that fits your budget and your daily life.",
        points: ["Furnished or unfurnished homes", "Visits arranged with you", "Support until you get the keys"],
      },
      {
        title: "Sales",
        short: "Buy or sell your property",
        long: "Whether you buy or sell, we support you at every step of your project.",
        points: ["Showcasing your property", "Connecting buyers and sellers", "Follow-up until the deal is closed"],
      },
      {
        title: "Property management",
        short: "Let us manage your property",
        long: "Keep your peace of mind: we look after your property day to day.",
        points: ["Finding tenants", "Rent follow-up", "Upkeep of the property"],
      },
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "You contact us", text: "By phone or through the form, tell us what you are looking for." },
      { title: "We search for you", text: "We select the properties or solutions that fit your need." },
      { title: "You decide", text: "You visit, you compare, and we support you all the way." },
    ],
  },
  about: {
    title: "About",
    sub: "A people-sized agency that listens to you.",
    storyTitle: "Immobilier Salma",
    story1: "Immobilier Salma supports you in your rental, sales and property management projects.",
    story2: "Our promise fits in a few words: your trust, our commitment. Every request is followed seriously, from the first call until the keys are handed over.",
    valuesTitle: "Our values",
    values: [
      { title: "Trust", text: "Clear and honest exchanges at every step." },
      { title: "Commitment", text: "We follow your project all the way." },
      { title: "Listening", text: "Your need and your budget guide our search." },
    ],
    cta: "Let's talk about your project",
  },
  contact: {
    title: "Contact",
    sub: "Call us or send your request and we will call you back.",
    phoneLabel: "Phone",
    callNow: "Call now",
  },
  form: {
    title: "What are you looking for?",
    sub: "Leave us your details and we will call you back.",
    name: "Name",
    phone: "Phone",
    type: "Rent or buy",
    types: { rent: "Rent", buy: "Buy", sell: "Sell", manage: "Property management" },
    city: "City and budget",
    send: "Send request",
    sending: "Sending…",
    okTitle: "Request sent",
    okText: "Thank you, your request has been received.",
    again: "Send another request",
    error: "Sending failed. Please try again or call us.",
    invalid: "Please enter your name and a valid phone number.",
  },
  footer: { tagline: "Rentals · Sales · Property management", rights: "All rights reserved." },
  notFound: { title: "Page not found", text: "This page doesn't exist or has been moved.", home: "Back to home" },
};

const ar: Dict = {
  nav: { home: "الرئيسية", properties: "عقاراتنا", services: "خدماتنا", about: "من نحن", contact: "اتصل بنا", menu: "القائمة" },
  hero: {
    eyebrow: "وكالة عقارية",
    title1: "ثقتكم",
    title2: "التزامنا",
    sub: "كراء وبيع وإدارة العقارات.",
    call: "اتصلوا بنا",
    browse: "عرض العقارات",
    badge: "كراء · بيع · إدارة",
    scroll: "اكتشفوا",
  },
  properties: {
    title: "عقاراتنا",
    sub: "مجموعة من العقارات التي زارها فريقنا وتحقق منها.",
    view: "عرض العقار",
    all: "كل العقارات",
    price: "السعر عند الطلب",
    notFoundTitle: "لم تجدوا ما تبحثون عنه؟",
    notFoundText: "أخبرونا بما تبحثون عنه وسنقترح عليكم عقارات مناسبة.",
    items: [
      { title: "فيلا مع مسبح", desc: "حديقة ومسبح خاص", tag: "فيلا" },
      { title: "غرفة نوم مفروشة", desc: "سرير مزدوج وخزائن", tag: "مفروش" },
      { title: "صالون واسع", desc: "أرائك وسقف مضيء", tag: "شقة" },
    ],
  },
  services: {
    title: "خدماتنا",
    sub: "جهة واحدة للكراء أو الشراء أو البيع أو إدارة عقاركم.",
    more: "اعرفوا المزيد",
    items: [
      {
        title: "الكراء",
        short: "ابحثوا عن مسكن للكراء",
        long: "نساعدكم على إيجاد المسكن المناسب لميزانيتكم ولحياتكم اليومية.",
        points: ["مساكن مفروشة أو غير مفروشة", "زيارات ننظمها معكم", "مرافقة حتى تسليم المفاتيح"],
      },
      {
        title: "البيع",
        short: "اشتروا أو بيعوا عقاركم",
        long: "سواء كنتم مشترين أو بائعين، نرافقكم في كل مرحلة من مشروعكم.",
        points: ["إبراز عقاركم", "ربط المشترين بالبائعين", "متابعة حتى إتمام الصفقة"],
      },
      {
        title: "إدارة العقارات",
        short: "كلّفونا بإدارة عقاركم",
        long: "اطمئنوا: نحن نهتم بعقاركم يومياً.",
        points: ["البحث عن مستأجرين", "متابعة معاليم الكراء", "متابعة وصيانة العقار"],
      },
    ],
    stepsTitle: "كيف نعمل",
    steps: [
      { title: "تتصلون بنا", text: "عبر الهاتف أو الاستمارة، أخبرونا بما تبحثون عنه." },
      { title: "نبحث لكم", text: "نختار العقارات أو الحلول المناسبة لحاجتكم." },
      { title: "أنتم تقررون", text: "تزورون وتقارنون ونرافقكم حتى النهاية." },
    ],
  },
  about: {
    title: "من نحن",
    sub: "وكالة قريبة منكم وتصغي إليكم.",
    storyTitle: "Immobilier Salma",
    story1: "ترافقكم Immobilier Salma في مشاريع الكراء والبيع وإدارة العقارات.",
    story2: "وعدنا في كلمات قليلة: ثقتكم التزامنا. نتابع كل طلب بجدية، من أول اتصال حتى تسليم المفاتيح.",
    valuesTitle: "قيمنا",
    values: [
      { title: "الثقة", text: "تواصل واضح وصادق في كل مرحلة." },
      { title: "الالتزام", text: "نتابع مشروعكم حتى النهاية." },
      { title: "الإصغاء", text: "حاجتكم وميزانيتكم توجهان بحثنا." },
    ],
    cta: "لنتحدث عن مشروعكم",
  },
  contact: {
    title: "اتصل بنا",
    sub: "اتصلوا بنا أو أرسلوا طلبكم وسنعاود الاتصال بكم.",
    phoneLabel: "الهاتف",
    callNow: "اتصلوا الآن",
  },
  form: {
    title: "عمّا تبحثون؟",
    sub: "اتركوا لنا بياناتكم وسنعاود الاتصال بكم.",
    name: "الاسم",
    phone: "رقم الهاتف",
    type: "كراء أو شراء",
    types: { rent: "كراء", buy: "شراء", sell: "بيع", manage: "إدارة العقارات" },
    city: "المدينة والميزانية",
    send: "إرسال الطلب",
    sending: "جارٍ الإرسال…",
    okTitle: "تم إرسال الطلب",
    okText: "شكراً، لقد استلمنا طلبكم.",
    again: "إرسال طلب آخر",
    error: "تعذّر الإرسال. حاولوا مجدداً أو اتصلوا بنا.",
    invalid: "يرجى إدخال الاسم ورقم هاتف صحيح.",
  },
  footer: { tagline: "كراء · بيع · إدارة العقارات", rights: "جميع الحقوق محفوظة." },
  notFound: { title: "الصفحة غير موجودة", text: "هذه الصفحة غير موجودة أو تم نقلها.", home: "العودة إلى الرئيسية" },
};

const DICTS: Record<Lang, Dict> = { fr, en, ar };
const STORAGE_KEY = "salma-lang";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; dir: "ltr" | "rtl" };
const LanguageContext = createContext<Ctx | null>(null);

function isLang(v: unknown): v is Lang {
  return v === "fr" || v === "en" || v === "ar";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: DICTS[lang], dir: lang === "ar" ? "rtl" : "ltr" }),
    [lang, setLang],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
