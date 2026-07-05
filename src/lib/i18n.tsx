import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "mr";

type Dict = Record<string, { en: string; mr: string }>;

export const dict = {
  nav_home: { en: "Home", mr: "मुख्यपृष्ठ" },
  nav_products: { en: "Products", mr: "उत्पादने" },
  nav_crops: { en: "Crops", mr: "पिके" },
  nav_about: { en: "About Us", mr: "आमच्याबद्दल" },
  nav_contact: { en: "Contact", mr: "संपर्क" },
  crops_title: { en: "Crops Guide", mr: "पीक मार्गदर्शक" },
  crops_sub: { en: "Choose a crop category — cereals, pulses, oilseeds, cash crops, fruits or spices — for full cultivation info and recommended Agroplus products.", mr: "पीक प्रकार निवडा — तृणधान्य, कडधान्य, तेलबिया, नगदी, फळे किंवा मसाला — संपूर्ण लागवड माहिती व शिफारस केलेली उत्पादने पहा." },
  view_crops: { en: "View Crops", mr: "पिके पहा" },
  season: { en: "Season", mr: "हंगाम" },
  sowing: { en: "Sowing", mr: "पेरणी" },
  harvest: { en: "Harvest", mr: "कापणी" },
  water_need: { en: "Water Need", mr: "पाण्याची गरज" },
  soil: { en: "Soil", mr: "जमीन" },
  yield_label: { en: "Avg. Yield", mr: "सरासरी उत्पादन" },
  pests_label: { en: "Common Pests / Diseases", mr: "प्रमुख कीड / रोग" },
  crop_tips: { en: "Cultivation Tips", mr: "लागवडीच्या टिप्स" },
  recommended_products: { en: "Recommended Agroplus Products", mr: "शिफारस केलेली उत्पादने" },
  precautions: { en: "Precautions", mr: "सावधगिरी" },
  target_crops: { en: "Best for Crops", mr: "योग्य पिके" },
  hero_title: { en: "Innovative Crop Solutions for Farmers", mr: "शेतकऱ्यांसाठी नाविन्यपूर्ण पीक उपाय" },
  hero_sub: { en: "Premium fertilizers, growth boosters and crop protection — trusted by farmers across Maharashtra.", mr: "उच्च प्रतीची खते, वाढ वर्धक आणि पीक संरक्षण — महाराष्ट्रातील शेतकऱ्यांचा विश्वास." },
  cta_products: { en: "View Products", mr: "उत्पादने पहा" },
  cta_whatsapp: { en: "Chat on WhatsApp", mr: "व्हॉट्सॲपवर चॅट करा" },
  cta_call: { en: "Call Now", mr: "आत्ता कॉल करा" },
  feat_title: { en: "Why Choose Agroplus?", mr: "अ‍ॅग्रोप्लस का निवडावे?" },
  feat1_t: { en: "ISO Certified Quality", mr: "ISO प्रमाणित गुणवत्ता" },
  feat1_d: { en: "Lab-tested formulations safe for all crops.", mr: "सर्व पिकांसाठी सुरक्षित प्रयोगशाळेत तपासलेली उत्पादने." },
  feat2_t: { en: "Bigger Yield", mr: "अधिक उत्पादन" },
  feat2_d: { en: "Stronger roots, healthier plants, better harvest.", mr: "मजबूत मुळे, निरोगी पीक, उत्तम काढणी." },
  feat3_t: { en: "Trusted by 10,000+ Farmers", mr: "१०,०००+ शेतकऱ्यांचा विश्वास" },
  feat3_d: { en: "Serving Maharashtra's farming community.", mr: "महाराष्ट्रातील शेतकरी समुदायाची सेवा." },
  feat4_t: { en: "Easy WhatsApp Ordering", mr: "सोपी व्हॉट्सॲप ऑर्डर" },
  feat4_d: { en: "One tap to order. We handle the rest.", mr: "एका टॅपवर ऑर्डर करा. बाकी आम्ही पाहू." },
  products_title: { en: "Our Products", mr: "आमची उत्पादने" },
  products_sub: { en: "Tap any product to see details and order on WhatsApp.", mr: "तपशील पाहण्यासाठी आणि ऑर्डर करण्यासाठी कोणत्याही उत्पादनावर टॅप करा." },
  view_details: { en: "View Details", mr: "तपशील पहा" },
  order_wa: { en: "Order on WhatsApp", mr: "व्हॉट्सॲपवर ऑर्डर करा" },
  benefits: { en: "Benefits", mr: "फायदे" },
  usage: { en: "How to Use", mr: "वापर पद्धत" },
  composition: { en: "Composition", mr: "घटक" },
  back: { en: "Back to Products", mr: "उत्पादनांकडे परत" },
  about_title: { en: "About Agroplus Crop Solutions LLP", mr: "अ‍ॅग्रोप्लस क्रॉप सोल्युशन्स बद्दल" },
  about_p1: { en: "Based in Pune, Agroplus Crop Solutions LLP works directly with farmers to deliver innovative, affordable and ISO-certified crop care products. Our mission is to increase farm income through better inputs and on-field guidance.", mr: "पुणे येथे स्थित, अ‍ॅग्रोप्लस क्रॉप सोल्युशन्स LLP शेतकऱ्यांसोबत थेट काम करून नाविन्यपूर्ण, परवडणारी आणि ISO-प्रमाणित पीक उत्पादने पुरवते. शेतकऱ्यांचे उत्पन्न वाढवणे हे आमचे ध्येय आहे." },
  about_p2: { en: "From plant supplements and bio-stimulants to insecticides and fungicides, every Agroplus product is tested in real fields with real farmers.", mr: "वनस्पती पूरकांपासून ते कीटकनाशके आणि बुरशीनाशकांपर्यंत, प्रत्येक अ‍ॅग्रोप्लस उत्पादन प्रत्यक्ष शेतात शेतकऱ्यांसह तपासले जाते." },
  contact_title: { en: "Contact Us", mr: "आमच्याशी संपर्क" },
  address_t: { en: "Address", mr: "पत्ता" },
  address_v: { en: "Gat No. 102, Jogeshwari Suncity, Kesnand, Pune, Maharashtra 412207", mr: "गट नं. १०२, जोगेश्वरी सनसिटी, केसनंद, पुणे, महाराष्ट्र ४१२२०७" },
  phone_t: { en: "Phone", mr: "फोन" },
  hours_t: { en: "Working Hours", mr: "कार्यालयीन वेळ" },
  hours_v: { en: "Mon – Sat, 9:00 AM – 7:00 PM", mr: "सोम – शनि, सकाळी ९:०० – सायं ७:००" },
  footer_tag: { en: "Innovative Crop Solutions for Farmers", mr: "शेतकऱ्यांसाठी नाविन्यपूर्ण पीक उपाय" },
  rights: { en: "All rights reserved.", mr: "सर्व हक्क राखीव." },
  lang_label: { en: "मराठी", mr: "English" },
} satisfies Dict;

export type DictKey = keyof typeof dict;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string }>({
  lang: "en", setLang: () => {}, t: (k) => k as string,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    if (saved === "en" || saved === "mr") setLangState(saved);
  }, []);
  const setLang = (l: Lang) => { setLangState(l); if (typeof window !== "undefined") localStorage.setItem("lang", l); };
  const t = (k: DictKey) => dict[k][lang];
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
