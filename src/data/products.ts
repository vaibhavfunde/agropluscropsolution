import trioAsset from "@/assets/trio.asset.json";
import aliatorAsset from "@/assets/aliator.asset.json";
import growplusAsset from "@/assets/grow-plus.asset.json";
import agriSefronAsset from "@/assets/agri-sefron.asset.json";
import metaxylGoldAsset from "@/assets/metaxyl-gold.asset.json";
import aRichHumicAsset from "@/assets/a-rich-humic.asset.json";
import gibraAsset from "@/assets/gibra.jpeg";
import humixoAsset from "@/assets/humixo.jpeg";
import crystalAsset from "@/assets/crystal.jpeg";
import growGoldAsset from "@/assets/grow-gold.jpeg";
import stickWetAsset from "@/assets/stick-wet.jpeg";
import plantBoosterAsset from "@/assets/plant-booster.jpeg";
import growplus from "@/assets/grow-plus.jpeg";
import blackglod from "@/assets/black-gold.jpeg";
import agrisefron from "@/assets/agri-sefron.jpeg";

import metaxylgold from "@/assets/metaxyl-gold.jpeg";

import a_rich_humic from "@/assets/a-rich-humic.jpeg";
import aliator from "@/assets/aliator.jpeg";

export type Product = {
  id: string;
  name: { en: string; mr: string };
  category: { en: string; mr: string };
  tagline: { en: string; mr: string };
  image: string;
  composition: { en: string; mr: string };
  benefits: { en: string[]; mr: string[] };
  usage: { en: string; mr: string };
  sizes: string[];
  targetCrops?: { en: string; mr: string };
  precautions?: { en: string[]; mr: string[] };
};

const COMMON_PRECAUTIONS = {
  en: [
    "Store in a cool, dry place away from children & food.",
    "Use protective gloves and mask while spraying.",
    "Do not mix with strong acids or alkalies.",
    "Spray during cool hours — early morning or evening.",
  ],
  mr: [
    "थंड, कोरड्या जागी, मुले व अन्नापासून दूर साठवा.",
    "फवारणीच्या वेळी हातमोजे व मास्क वापरा.",
    "तीव्र आम्ल किंवा क्षारांसोबत मिसळू नका.",
    "थंड वेळी फवारणी करा — सकाळी लवकर किंवा संध्याकाळी.",
  ],
};

export const products: Product[] = [
  {
    id: "grow-plus",
    name: { en: "Grow Plus", mr: "ग्रो प्लस" },
    category: { en: "Plant Growth Booster", mr: "वनस्पती वाढ वर्धक" },
    tagline: { en: "For lush, vigorous crop growth", mr: "तुमच्या पिकांच्या भरघोस वाढीसाठी" },
    image: growplus,
    composition: { en: "Humic acid, fulvic acid, seaweed extract, micronutrients", mr: "ह्युमिक आम्ल, फुलविक आम्ल, समुद्री शैवाल अर्क, सूक्ष्म अन्नद्रव्ये" },
    benefits: {
      en: ["Increases nutrient absorption", "Strong, vigorous plant growth", "Boosts immunity & photosynthesis", "Suitable for spray and drip irrigation"],
      mr: ["पिकांची अन्नद्रव्ये शोषण्याची क्षमता वाढते", "जोमदार आणि सशक्त वाढ होते", "प्रतिकारशक्ती आणि प्रकाशसंश्लेषण क्रिया वाढते", "फवारणी आणि ठिबक सिंचन दोन्हीसाठी उपयुक्त"],
    },
    usage: { en: "2-3 ml per litre of water. Spray every 15 days during growth stage.", mr: "२-३ मिली प्रति लिटर पाणी. वाढीच्या टप्प्यात दर १५ दिवसांनी फवारणी करा." },
    sizes: ["250 ml", "500 ml", "1 L"],
    targetCrops: { en: "Wheat, maize, cotton, sugarcane, all vegetables & fruits", mr: "गहू, मका, कापूस, ऊस, सर्व भाजीपाला व फळे" },
    precautions: COMMON_PRECAUTIONS,
  },
  {
    id: "black-gold",
    name: { en: "Black Gold Liquid", mr: "ब्लॅक गोल्ड लिक्विड" },
    category: { en: "Plant Supplement", mr: "वनस्पती पूरक" },
    tagline: { en: "Premium liquid plant supplement", mr: "उत्कृष्ट लिक्विड वनस्पती पूरक" },
    image:blackglod,
    composition: { en: "Organic carbon, humic substances, NPK enrichers", mr: "सेंद्रिय कर्ब, ह्युमिक पदार्थ, NPK वर्धक" },
    benefits: {
      en: ["Improves soil fertility", "Increases flowering & fruiting", "Suitable for vegetables, fruits & cereals", "ISO 9001:2015 certified"],
      mr: ["जमिनीची सुपीकता वाढते", "फुलोरा आणि फळधारणा वाढते", "भाजीपाला, फळे आणि धान्यांसाठी उपयुक्त", "ISO ९००१:२०१५ प्रमाणित"],
    },
    usage: { en: "3 ml per litre of water. Use as foliar spray or drip every 10-15 days.", mr: "३ मिली प्रति लिटर पाणी. दर १०-१५ दिवसांनी फवारणी किंवा ठिबकद्वारे वापरा." },
    sizes: ["500 ml", "1 L", "5 L"],
    targetCrops: { en: "Paddy, banana, grapes, pomegranate, vegetables", mr: "भात, केळी, द्राक्षे, डाळिंब, भाजीपाला" },
    precautions: COMMON_PRECAUTIONS,
  },
  {
    id: "agri-sefron",
    name: { en: "Agri Sefron", mr: "अ‍ॅग्री सेफ्रॉन" },
    category: { en: "Fungicide", mr: "बुरशीनाशक" },
    tagline: { en: "Carbendazim 12% + Mancozeb 63% WP", mr: "कार्बेन्डाझीम १२% + मॅन्कोझेब ६३% WP" },
    image: agrisefron,
    composition: { en: "Carbendazim 12% + Mancozeb 63% Wettable Powder", mr: "कार्बेन्डाझीम १२% + मॅन्कोझेब ६३% पाण्यात विरघळणारी पावडर" },
    benefits: {
      en: ["Controls leaf spot, blight & rust", "Broad-spectrum protective + curative action", "Works on grapes, tomato, potato, onion", "Long-lasting protection"],
      mr: ["पानांवरील ठिपके, करपा आणि गंज नियंत्रित करते", "व्यापक संरक्षणात्मक + उपचारात्मक क्रिया", "द्राक्षे, टोमॅटो, बटाटा, कांद्यावर परिणामकारक", "दीर्घकाळ संरक्षण"],
    },
    usage: { en: "2 grams per litre of water. Spray when disease symptoms first appear.", mr: "२ ग्रॅम प्रति लिटर पाणी. रोगाची लक्षणे दिसताच फवारणी करा." },
    sizes: ["250 g", "500 g", "1 kg"],
    targetCrops: { en: "Grapes, tomato, potato, onion, wheat, pomegranate, banana", mr: "द्राक्षे, टोमॅटो, बटाटा, कांदा, गहू, डाळिंब, केळी" },
    precautions: {
      en: ["Wear gloves, mask and full-sleeve clothes.", "Do not eat, drink or smoke while spraying.", "Keep 7-day pre-harvest interval.", "Wash sprayer and clothes after use."],
      mr: ["हातमोजे, मास्क व पूर्ण बाह्यांचे कपडे वापरा.", "फवारणीच्या वेळी खाऊ-पिऊ नका.", "कापणीआधी ७ दिवस फवारणी थांबवा.", "वापरानंतर पंप व कपडे धुवा."],
    },
  },
  {
    id: "metaxyl-gold",
    name: { en: "Metaxyl Gold", mr: "मेटाक्सिल गोल्ड" },
    category: { en: "Fungicide", mr: "बुरशीनाशक" },
    tagline: { en: "Metalaxyl 8% + Mancozeb 64% WP", mr: "मेटालॅक्सिल ८% + मॅन्कोझेब ६४% WP" },
    image: metaxylgold,
    composition: { en: "Metalaxyl 8% + Mancozeb 64% Wettable Powder", mr: "मेटालॅक्सिल ८% + मॅन्कोझेब ६४% पाण्यात विरघळणारी पावडर" },
    benefits: {
      en: ["Systemic + contact dual action", "Controls downy mildew & late blight", "Excellent on grapes, potato, tomato, onion", "Quick uptake and long-lasting protection"],
      mr: ["आंतरप्रवाही + संपर्क दुहेरी क्रिया", "डाऊनी मिल्ड्यू आणि लेट ब्लाइट नियंत्रित करते", "द्राक्षे, बटाटा, टोमॅटो, कांद्यावर उत्कृष्ट", "जलद शोषण आणि दीर्घकाळ संरक्षण"],
    },
    usage: { en: "2.5 grams per litre of water. Spray at first sign of disease, repeat after 10-12 days.", mr: "२.५ ग्रॅम प्रति लिटर पाणी. रोगाची लक्षणे दिसताच फवारणी करा, १०-१२ दिवसांनी पुन्हा करा." },
    sizes: ["250 g", "500 g", "1 kg"],
    targetCrops: { en: "Grapes, potato, tomato, onion, paddy, cucurbits", mr: "द्राक्षे, बटाटा, टोमॅटो, कांदा, भात, वेलवर्गीय भाज्या" },
    precautions: {
      en: ["Do not exceed recommended dose.", "Use protective kit during spraying.", "Avoid spray drift to nearby food crops.", "10-day pre-harvest interval."],
      mr: ["शिफारशीपेक्षा जास्त मात्रा वापरू नका.", "फवारणीच्या वेळी संरक्षण किट वापरा.", "जवळच्या अन्न पिकांवर थेंब उडू देऊ नका.", "कापणीआधी १० दिवस फवारणी थांबवा."],
    },
  },
  {
    id: "a-rich-humic",
    name: { en: "A-Rich Humic", mr: "ए-रिच ह्युमिक" },
    category: { en: "Bio-Stimulant", mr: "जैव उत्तेजक" },
    tagline: { en: "Humic acid 76% — powerful soil conditioner", mr: "ह्युमिक आम्ल ७६% — शक्तिशाली माती सुधारक" },
    image: a_rich_humic,
    composition: { en: "Humic Acid 75%, Fulvic Acid 1%, Potassium 6%, Dextrose monohydrate 8%, Moisture 10%", mr: "ह्युमिक आम्ल ७५%, फुलविक आम्ल १%, पोटॅशियम ६%, डेक्सट्रोज मोनोहायड्रेट ८%, ओलावा १०%" },
    benefits: {
      en: ["Activates soil microbes & phosphorus", "Improves soil texture and water retention", "Boosts root development and yield", "Suitable for all crops — fruits, vegetables, cereals"],
      mr: ["जमिनीतील सूक्ष्मजीव आणि स्फुरद सक्रिय करते", "मातीचा पोत आणि पाणी धरून ठेवण्याची क्षमता सुधारते", "मुळांची वाढ आणि उत्पादन वाढवते", "सर्व पिकांसाठी उपयुक्त — फळे, भाजीपाला, धान्ये"],
    },
    usage: { en: "1 kg per acre. Apply to soil through drip irrigation.", mr: "१ किलो प्रति एकर. ठिबक सिंचनाद्वारे जमिनीत वापरा." },
    sizes: ["1 kg"],
    targetCrops: { en: "All crops — sugarcane, banana, grapes, vegetables, cereals", mr: "सर्व पिके — ऊस, केळी, द्राक्षे, भाजीपाला, धान्ये" },
    precautions: COMMON_PRECAUTIONS,
  },
  {
    id: "aliator",
    name: { en: "Aliator", mr: "अ‍ॅलिएटर" },
    category: { en: "Insecticide", mr: "कीटकनाशक" },
    tagline: { en: "Thiamethoxam 12.6% + Lambda-Cyhalothrin 9.5%", mr: "थायामेथोक्झाम १२.६% + लॅम्बडा-सायहॅलोथ्रिन ९.५%" },
    image: aliator,
    composition: { en: "Thiamethoxam 12.6% ZC + Lambda-Cyhalothrin 9.5% ZC", mr: "थायामेथोक्झाम १२.६% ZC + लॅम्बडा-सायहॅलोथ्रिन ९.५% ZC" },
    benefits: {
      en: ["Dual-action systemic + contact", "Controls aphids, jassids, thrips, bollworm", "Effective on cotton, pulses, vegetables", "Quick knockdown effect"],
      mr: ["दुहेरी क्रिया - आंतरप्रवाही + संपर्क", "मावा, तुडतुडे, थ्रिप्स, बोंडअळी नियंत्रण", "कापूस, कडधान्ये, भाजीपाल्यावर परिणामकारक", "त्वरित कीड नियंत्रण"],
    },
    usage: { en: "80-100 ml per acre in 200 L water. Spray during early pest infestation.", mr: "८०-१०० मिली प्रति एकर २०० लिटर पाण्यात. किडीच्या सुरुवातीच्या टप्प्यात फवारणी करा." },
    sizes: ["250 ml", "500 ml", "1 L"],
    targetCrops: { en: "Cotton, soybean, pigeon pea, chilli, tomato, brinjal", mr: "कापूस, सोयाबीन, तूर, मिरची, टोमॅटो, वांगी" },
    precautions: {
      en: ["Highly toxic — keep away from children & livestock.", "Do not spray near beehives.", "Wash hands and face after use.", "15-day pre-harvest interval."],
      mr: ["अत्यंत विषारी — मुले व जनावरांपासून दूर ठेवा.", "मधमाश्यांच्या पोळ्याजवळ फवारू नका.", "वापरानंतर हात-तोंड धुवा.", "कापणीआधी १५ दिवस फवारणी थांबवा."],
    },
  },
  {
    id: "gibra",
    name: { en: "Gibra", mr: "गिब्रा" },
    category: { en: "Plant Growth Regulator", mr: "वनस्पती वाढ नियंत्रक" },
    tagline: { en: "Gibberellic Acid 0.001% SL", mr: "जिबरेलिक आम्ल ०.००१% SL" },
    image: gibraAsset,
    composition: { en: "Gibberellic Acid 0.001% SL", mr: "जिबरेलिक आम्ल ०.००१% SL" },
    benefits: {
      en: ["Boosts cell elongation and stem growth", "Improves flowering and fruit size", "Increases yield in grapes, sugarcane, vegetables", "Breaks seed dormancy & uniform germination"],
      mr: ["पेशी वाढ आणि खोडाच्या वाढीस चालना", "फुलोरा आणि फळाचा आकार सुधारतो", "द्राक्षे, ऊस, भाजीपाला उत्पादन वाढवते", "बियाण्याची सुप्तावस्था तोडतो आणि एकसमान उगवण"],
    },
    usage: { en: "1 ml per litre of water. Spray at flowering and fruit-setting stage.", mr: "१ मिली प्रति लिटर पाणी. फुलोरा आणि फळधारणेच्या वेळी फवारणी करा." },
    sizes: ["500 ml", "1 L"],
    targetCrops: { en: "Grapes, sugarcane, pomegranate, tomato, banana", mr: "द्राक्षे, ऊस, डाळिंब, टोमॅटो, केळी" },
    precautions: {
      en: ["Do not exceed recommended dose — overdose harms plants.", "Use freshly prepared solution.", "Spray in cool hours only.", "Keep away from children."],
      mr: ["शिफारशीपेक्षा जास्त वापरू नका — पिकांना अपाय होतो.", "ताजे तयार केलेले द्रावण वापरा.", "फक्त थंड वेळी फवारणी.", "मुलांपासून दूर ठेवा."],
    },
  },
  {
    id: "humixo",
    name: { en: "Humixo", mr: "ह्युमिक्सो" },
    category: { en: "Soil Conditioner", mr: "माती सुधारक" },
    tagline: { en: "Potassium Humate Flakes 98%", mr: "पोटॅशियम ह्युमेट फ्लेक्स ९८%" },
    image: humixoAsset,
    composition: { en: "Potassium Humate Flakes 98% (imported)", mr: "पोटॅशियम ह्युमेट फ्लेक्स ९८% (आयात केलेले)" },
    benefits: {
      en: ["Improves soil structure & aeration", "Enhances nutrient uptake", "Stimulates root development", "Boosts microbial activity in soil"],
      mr: ["मातीची रचना आणि हवा खेळती ठेवते", "अन्नद्रव्ये शोषण वाढवते", "मुळांच्या वाढीस चालना", "मातीतील सूक्ष्मजीव क्रिया वाढवते"],
    },
    usage: { en: "1-2 grams per litre of water for foliar spray or 1 kg per acre via drip.", mr: "१-२ ग्रॅम प्रति लिटर पाणी फवारणीसाठी किंवा ठिबकद्वारे १ किलो प्रति एकर." },
    sizes: ["500 g", "1 kg"],
    targetCrops: { en: "All crops — banana, grapes, sugarcane, onion, vegetables", mr: "सर्व पिके — केळी, द्राक्षे, ऊस, कांदा, भाजीपाला" },
    precautions: COMMON_PRECAUTIONS,
  },
  {
    id: "crystal",
    name: { en: "Crystal", mr: "क्रिस्टल" },
    category: { en: "Insecticide", mr: "कीटकनाशक" },
    tagline: { en: "Emamectin Benzoate 5% SG", mr: "इमॅमेक्टिन बेन्झोएट ५% SG" },
    image: crystalAsset,
    composition: { en: "Emamectin Benzoate 5% SG", mr: "इमॅमेक्टिन बेन्झोएट ५% SG" },
    benefits: {
      en: ["Controls bollworm, fruit borer & caterpillars", "Effective at low doses", "Safe for beneficial insects", "Works on cotton, chilli, vegetables, pulses"],
      mr: ["बोंडअळी, फळ पोखरणारी अळी आणि सुरवंट नियंत्रण", "कमी मात्रेत परिणामकारक", "उपयुक्त किटकांसाठी सुरक्षित", "कापूस, मिरची, भाजीपाला, कडधान्यांवर परिणामकारक"],
    },
    usage: { en: "100 grams per acre in 200 L water. Spray at early pest stage.", mr: "१०० ग्रॅम प्रति एकर २०० लिटर पाण्यात. किडीच्या सुरुवातीच्या टप्प्यात फवारणी करा." },
    sizes: ["100 g", "250 g", "500 g"],
    targetCrops: { en: "Cotton, chilli, brinjal, gram, sugarcane, pulses", mr: "कापूस, मिरची, वांगी, हरभरा, ऊस, कडधान्ये" },
    precautions: {
      en: ["Use protective clothing & mask.", "Avoid spraying near water bodies.", "7-day pre-harvest interval.", "Do not reuse empty container — destroy safely."],
      mr: ["संरक्षक कपडे व मास्क वापरा.", "पाणवठ्याजवळ फवारू नका.", "कापणीआधी ७ दिवस फवारणी थांबवा.", "रिकामे डब्बे पुन्हा वापरू नका — सुरक्षितपणे नष्ट करा."],
    },
  },
  {
    id: "grow-gold",
    name: { en: "Grow Gold", mr: "ग्रो गोल्ड" },
    category: { en: "Plant Growth Promoter", mr: "वनस्पती वाढ प्रवर्तक" },
    tagline: { en: "For cotton, pulses and oilseeds", mr: "कापूस, कडधान्ये आणि तेलबियांसाठी" },
    image: growGoldAsset,
    composition: { en: "Amino acids, seaweed extract, micronutrients", mr: "अमिनो आम्ल, समुद्री शैवाल अर्क, सूक्ष्म अन्नद्रव्ये" },
    benefits: {
      en: ["Increases boll & pod formation", "Reduces flower drop", "Improves seed weight and quality", "Drought tolerance support"],
      mr: ["बोंडे आणि शेंगांची संख्या वाढते", "फुलगळ कमी होते", "बियांचे वजन आणि गुणवत्ता सुधारते", "अवर्षण सहनशीलतेस मदत"],
    },
    usage: { en: "2 ml per litre of water. Spray at flowering and boll/pod stage.", mr: "२ मिली प्रति लिटर पाणी. फुलोरा आणि बोंड/शेंग अवस्थेत फवारणी करा." },
    sizes: ["250 ml", "500 ml", "1 L"],
    targetCrops: { en: "Cotton, soybean, groundnut, gram, pigeon pea, onion", mr: "कापूस, सोयाबीन, भुईमूग, हरभरा, तूर, कांदा" },
    precautions: COMMON_PRECAUTIONS,
  },
  {
    id: "stick-wet",
    name: { en: "Stick Wet", mr: "स्टिक वेट" },
    category: { en: "Spray Adjuvant", mr: "फवारणी सहायक" },
    tagline: { en: "Silicon-based spreader • sticker • activator", mr: "सिलिकॉन आधारित स्प्रेडर • स्टिकर • अ‍ॅक्टिव्हेटर" },
    image: stickWetAsset,
    composition: { en: "Silicon-based surfactant, all-purpose spray adjuvant", mr: "सिलिकॉन आधारित सर्फॅक्टंट, सर्व प्रकारच्या फवारणीसाठी सहायक" },
    benefits: {
      en: ["Improves spray coverage on leaves", "Reduces droplet runoff", "Increases effectiveness of pesticides", "Works with all sprays — insecticide, fungicide, fertilizer"],
      mr: ["पानांवर फवारणीचे चांगले आवरण", "थेंब वाहून जाण्याचे प्रमाण कमी", "कीटकनाशकांची परिणामकारकता वाढते", "सर्व फवारणीसोबत वापरता येतो — कीटकनाशक, बुरशीनाशक, खते"],
    },
    usage: { en: "0.5 ml per litre of water. Add to any spray solution.", mr: "०.५ मिली प्रति लिटर पाणी. कोणत्याही फवारणी द्रावणात मिसळा." },
    sizes: ["100 ml sachet", "500 ml"],
    targetCrops: { en: "All crops — mix with any insecticide / fungicide / fertilizer spray", mr: "सर्व पिके — कोणत्याही फवारणीत मिसळा" },
    precautions: COMMON_PRECAUTIONS,
  },
  {
    id: "plant-booster",
    name: { en: "Plant Booster", mr: "प्लांट बूस्टर" },
    category: { en: "Plant Tonic", mr: "वनस्पती टॉनिक" },
    tagline: { en: "All-in-one plant tonic for all crops", mr: "सर्व पिकांसाठी संपूर्ण वनस्पती टॉनिक" },
    image: plantBoosterAsset,
    composition: { en: "Plant extracts, amino acids, balanced micronutrients", mr: "वनस्पती अर्क, अमिनो आम्ल, संतुलित सूक्ष्म अन्नद्रव्ये" },
    benefits: {
      en: ["Healthy green foliage", "Strong flowering and fruiting", "Boosts overall plant vigour", "Suitable for fruits, vegetables and cereals"],
      mr: ["हिरवीगार निरोगी पाने", "जोमदार फुलोरा आणि फळधारणा", "एकूण वनस्पती शक्ती वाढते", "फळे, भाजीपाला आणि धान्यांसाठी उपयुक्त"],
    },
    usage: { en: "2 ml per litre of water. Spray every 15 days.", mr: "२ मिली प्रति लिटर पाणी. दर १५ दिवसांनी फवारणी करा." },
    sizes: ["250 ml", "500 ml", "1 L"],
    targetCrops: { en: "Tomato, chilli, gram, pomegranate, sugarcane, cotton, all crops", mr: "टोमॅटो, मिरची, हरभरा, डाळिंब, ऊस, कापूस, सर्व पिके" },
    precautions: COMMON_PRECAUTIONS,
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);
