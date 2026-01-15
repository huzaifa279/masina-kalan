
import { VillageInfo, Institution, RouteInfo, View, GalleryItem } from './types';

// The sunset mountain scene provided as the main visual identity
export const HERO_IMAGE = "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200&h=800";

export const VILLAGE_DATA: VillageInfo = {
  introduction: {
    en: "Masina Kalan is a peaceful and beautiful village known for its strong community values, simple lifestyle, and natural surroundings. The people of Masina Kalan are hardworking, hospitable, and deeply connected to their traditions. Agriculture and small local businesses are the main sources of livelihood, and village life reflects unity, respect, and cooperation among residents.",
    ur: "مسینہ کلاں ایک پرامن اور خوبصورت گاؤں ہے جو اپنی مضبوط سماجی اقدار، سادہ طرز زندگی اور قدرتی ماحول کے لیے جانا جاتا ہے۔ مسینہ کلاں کے لوگ محنتی، مہمان نواز اور اپنی روایات سے گہرا تعلق رکھتے ہیں۔ زراعت اور چھوٹے مقامی کاروبار روزگار کے اہم ذرائع ہیں، اور دیہاتی زندگی رہائشیوں کے درمیان اتحاد، احترام اور تعاون کی عکاسی کرتی ہے۔"
  },
  location: {
    en: "Masina Kalan is located in Khyber Pakhtunkhwa (KPK), District Abbottabad, under Union Council Pattan Kalan. The village is surrounded by hills and greenery, giving it a pleasant climate and scenic views. Its location connects it with nearby villages and towns through a main road and several smaller internal roads.",
    ur: "مسینہ کلاں خیبر پختونخوا (KPK)، ضلع ایبٹ آباد میں یونین کونسل پٹن کلاں کے تحت واقع ہے۔ یہ گاؤں پہاڑیوں اور ہریالی سے گھرا ہوا ہے، جو اسے خوشگوار آب و ہوا اور دلکش مناظر فراہم کرتا ہے۔ اس کا مقام اسے مین روڈ اور کئی چھوٹی اندرونی سڑکوں کے ذریعے قریبی دیہاتوں اور شہروں سے جوڑتا ہے۔"
  },
  history: {
    en: "Masina Kalan has a proud and brave history. The ancestors of this village played an active role in the struggle for freedom during the Sikh period. The local people stood firmly against oppression and fought to protect their land, honor, and independence. Their sacrifices and courage are still remembered and respected today, and this spirit of bravery and freedom remains an important part of Masina Kalan’s identity.",
    ur: "مسینہ کلاں کی تاریخ فخر اور بہادری سے بھری ہوئی ہے۔ اس گاؤں کے آباؤ اجداد نے سکھ دور میں آزادی کی جدوجہد میں بھرپور کردار ادا کیا۔ مقامی لوگ ظلم کے خلاف ڈٹ گئے اور اپنی زمین، عزت اور آزادی کے تحفظ کے لیے لڑے۔ ان کی قربانیاں اور ہمت آج بھی یاد رکھی جاتی ہیں اور ان کا احترام کیا جاتا ہے، اور بہادری اور آزادی کا یہ جذبہ مسینہ کلاں کی شناخت کا ایک اہم حصہ ہے۔"
  }
};

export const SCHOOLS: Institution[] = [
  {
    id: 's1',
    name: { en: "Government Primary School Masina Kalan", ur: "گورنمنٹ پرائمری سکول مسینہ کلاں" },
    description: { 
      en: "This school provides primary education to boys of the village. It has approximately 120 students who are taught by 4 teachers, and it plays an important role in basic education for the local community.", 
      ur: "یہ سکول گاؤں کے لڑکوں کو پرائمری تعلیم فراہم کرتا ہے۔ اس میں تقریباً 120 طلباء ہیں جنہیں 4 اساتذہ پڑھاتے ہیں، اور یہ مقامی کمیونٹی کے لیے بنیادی تعلیم میں اہم کردار ادا کرتا ہے۔" 
    },
    image: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 's2',
    name: { en: "Government Primary School for Girls, Masina Kalan", ur: "گورنمنٹ پرائمری سکول برائے طالبات، مسینہ کلاں" },
    description: { 
      en: "This school is dedicated to girls’ primary education in the village. It has around 100 students and is managed by 2 female teachers, offering a supportive and safe learning environment for girls.", 
      ur: "یہ سکول گاؤں میں لڑکیوں کی پرائمری تعلیم کے لیے وقف ہے۔ اس میں تقریباً 100 طالبات ہیں اور اسے 2 خواتین اساتذہ سنبھالتی ہیں، جو لڑکیوں کے لیے ایک معاون اور محفوظ تعلیمی ماحول فراہم کرتا ہے۔" 
    },
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 's3',
    name: { en: "Bright Future Islamic Academy Masina Kalan", ur: "برائٹ فیوچر اسلامک اکیڈمی مسینہ کلاں" },
    description: { 
      en: "Bright Future Islamic Academy provides both Islamic and modern education to students. The academy has about 80 students and 5 teachers, focusing on academic learning along with moral and religious development.", 
      ur: "برائٹ فیوچر اسلامک اکیڈمی طلباء کو اسلامی اور جدید دونوں طرح کی تعلیم فراہم کرتی ہے۔ اکیڈمی میں تقریباً 80 طلباء اور 5 اساتذہ ہیں، جو اخلاقی اور مذہبی ترقی کے ساتھ ساتھ تعلیمی سیکھنے پر توجہ مرکوز کرتے ہیں۔" 
    },
    image: "https://images.unsplash.com/photo-1577891742242-d7cd74320421?auto=format&fit=crop&q=80&w=800"
  }
];

export const MASJIDS: Institution[] = [
  {
    id: 'm1',
    name: { en: "Jamia Masjid Diyar-e-Habib (Upper Masina Kalan)", ur: "جامع مسجد دیارِ حبیب (اپر مسینہ کلاں)" },
    description: { 
      en: "Jamia Masjid Diyar-e-Habib is the main and old historical mosque of the village. It is located in Upper Masina Kalan and holds great religious and historical importance for the local community. The mosque is a central place for daily prayers, Jummah, and religious gatherings.", 
      ur: "جامع مسجد دیارِ حبیب گاؤں کی مرکزی اور پرانی تاریخی مسجد ہے۔ یہ اپر مسینہ کلاں میں واقع ہے اور مقامی کمیونٹی کے لیے بڑی مذہبی اور تاریخی اہمیت کی حامل ہے۔ یہ مسجد روزانہ کی نمازوں، جمعہ اور مذہبی اجتماعات کے لیے ایک مرکزی مقام ہے۔" 
    },
    image: "https://images.unsplash.com/photo-1542667593-37982079366e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 'm2',
    name: { en: "Gulzar-e-Madina Masjid (Lower Masina Kalan)", ur: "گلزارِ مدینہ مسجد (لوئر مسینہ کلاں)" },
    description: { 
      en: "Gulzar-e-Madina Masjid is located in Lower Masina Kalan, near the Lower Bazaar. It serves the residents of the lower area of the village and is an important place for worship, community prayers, and religious activities.", 
      ur: "گلزارِ مدینہ مسجد لوئر مسینہ کلاں میں لوئر بازار کے قریب واقع ہے۔ یہ گاؤں کے نچلے علاقے کے رہائشیوں کی خدمت کرتی ہے اور عبادت، باجماعت نمازوں اور مذہبی سرگرمیوں کے لیے ایک اہم جگہ ہے۔" 
    },
    image: "https://images.unsplash.com/photo-1564769625805-241c303799b1?auto=format&fit=crop&q=80&w=800"
  }
];

export const ROUTES: RouteInfo[] = [
  {
    id: 'r1',
    title: { en: "From Abbottabad City", ur: "ایبٹ آباد شہر سے" },
    steps: [
      { en: "Travel towards Thandiyani Road from Abbottabad City.", ur: "ایبٹ آباد شہر سے ٹھنڈیانی روڈ کی طرف سفر کریں۔" },
      { en: "Continue on Thandiyani Road until you reach Jabban Bazaar.", ur: "ٹھنڈیانی روڈ پر جاری رہیں جب تک آپ جبن بازار نہ پہنچ جائیں۔" },
      { en: "From Jabban Bazaar, take the road leading directly to Masina Kalan through hilly scenery.", ur: "جبن بازار سے پہاڑی مناظر کے درمیان براہ راست مسینہ کلاں جانے والی سڑک لیں۔" }
    ]
  },
  {
    id: 'r2',
    title: { en: "From Rawalpindi", ur: "راولپنڈی سے" },
    steps: [
      { en: "Head towards Murree via Murree Road from Rawalpindi.", ur: "راولپنڈی سے مری روڈ کے ذریعے مری کی طرف جائیں۔" },
      { en: "Continue towards Kohala Pull and cross the Jhelum River bridge.", ur: "کوہالہ پل کی طرف سفر جاری رکھیں اور دریائے جہلم کا پل پار کریں۔" },
      { en: "After Kohala Pull, travel onwards to Dulai Bazaar.", ur: "کوہالہ پل کے بعد دولائی بازار کی طرف سفر کریں۔" },
      { en: "From Dulai Bazaar, take the local road leading directly to Masina Kalan.", ur: "دولائی بازار سے مقامی سڑک لیں جو براہ راست مسینہ کلاں کی طرف جاتی ہے۔" }
    ]
  }
];

// Added GALLERY data to fix error in components/Gallery.tsx
export const GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Scenic Green Fields", ur: "خوبصورت سبز کھیت" },
    type: 'image'
  },
  {
    id: 'g2',
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Morning Mist in Mountains", ur: "پہاڑوں میں صبح کی دھند" },
    type: 'image'
  },
  {
    id: 'g3',
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Forest Pathways", ur: "جنگل کے راستے" },
    type: 'image'
  },
  {
    id: 'g4',
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Sunset View", ur: "غروب آفتاب کا منظر" },
    type: 'image'
  },
  {
    id: 'g5',
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Village Lake Side", ur: "گاؤں کی جھیل کا کنارہ" },
    type: 'image'
  },
  {
    id: 'g6',
    url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=800",
    caption: { en: "Natural Bridge", ur: "قدرتی پل" },
    type: 'image'
  }
];