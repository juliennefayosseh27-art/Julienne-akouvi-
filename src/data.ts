import { Product } from './types';
import luckyBraceletImg from './assets/images/lucky_bracelet_1779362240731.png';
import elasticCoversImg from './assets/images/elastic_covers_1779362629594.png';
import akouviProfileImg from './assets/images/akouvi_profile_1779362933408.png';
import nutrifarinePackImg from './assets/images/nutrifarine_pack_1779363155708.png';
import condomVipImg from './assets/images/condom_vip_pack_1779363779809.png';
import lashileVentrePlatImg from './assets/images/lashile_ventre_plat_1779363998744.png';
import skynLubricantPackImg from './assets/images/skyn_lubricant_pack_1779364193549.png';
import pixieWigPackImg from './assets/images/pixie_wig_pack_1779364429148.png';
import luxuryWatchSetImg from './assets/images/luxury_watch_set_1779365112233_1779364779526.png';
import playboyLeatherBeltImg from './assets/images/playboy_leather_belt_1779364999011.png';
import straightBobWigImg from './assets/images/straight_bob_wig_1779365217639.png';

export const AFRICAN_COUNTRIES = [
  { name: 'Côte d\'Ivoire', code: 'CI', currency: 'XOF', flag: '🇨🇮', mobileMoney: ['orange_money', 'mtn_momo', 'wave'] },
  { name: 'Sénégal', code: 'SN', currency: 'XOF', flag: '🇸🇳', mobileMoney: ['orange_money', 'wave'] },
  { name: 'Cameroun', code: 'CM', currency: 'XAF', flag: '🇨🇲', mobileMoney: ['orange_money', 'mtn_momo'] },
  { name: 'Bénin', code: 'BJ', currency: 'XOF', flag: '🇧🇯', mobileMoney: ['mtn_momo', 'moov'] },
  { name: 'Togo', code: 'TG', currency: 'XOF', flag: '🇹🇬', mobileMoney: ['tmoney', 'moov'] },
  { name: 'Mali', code: 'ML', currency: 'XOF', flag: '🇲🇱', mobileMoney: ['orange_money', 'moov'] },
  { name: 'Gabon', code: 'GA', currency: 'XAF', flag: '🇬🇦', mobileMoney: ['airtel_money'] },
  { name: 'Burkina Faso', code: 'BF', currency: 'XOF', flag: '🇧🇫', mobileMoney: ['orange_money', 'mobicash'] }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-7',
    name: 'Bracelet Énergétique Lumineux "LUCKY Wealth" (Yooperite)',
    category: 'artisanat',
    image: luckyBraceletImg,
    description: 'Magnifique bracelet de perles de syénite réactives à Yooperlite. Sous de la lumière UV, les inclusions minérales s’illuminent d\'une ferveur de feu spectaculaire (Blaze Energy). Symbole d\'élégance, de prospérité et d\'ondes positives. Assemblé avec professionnalisme à Lomé, Togo.',
    retailPrice: 5000,
    wholesalePrice: 3000,
    wholesaleMinQty: 10,
    stock: 450,
    rating: 5.0,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Artisanat & Accessoires'
    }
  },
  {
    id: 'prod-8',
    name: 'Kit de 6 Couvercles Élastiques en Silicone',
    category: 'artisanat',
    image: elasticCoversImg,
    description: 'Couvercles extensibles et hermétiques en silicone de qualité supérieure, fournis en lot de 6 tailles différentes (catégories) pour s’adapter à tous vos récipients, bols, bocaux et fruits. Solution éco-responsable réutilisable pour conserver la fraîcheur de vos aliments et éliminer le plastique à usage unique.',
    retailPrice: 2000,
    wholesalePrice: 1200,
    wholesaleMinQty: 15,
    stock: 600,
    rating: 4.8,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Artisanat & Ustensiles'
    }
  },
  {
    id: 'prod-9',
    name: 'NutriFarine - Farine Multi-Céréales Équilibrée (Enfants & Adultes)',
    category: 'alimentation',
    image: nutrifarinePackImg,
    description: 'Une farine 100% naturelle et complète, riche en nutriments essentiels. Composée de soja, maïs, mil, sorgho, riz, arachide, fenugrec, datte, banane et coco pour offrir un parfait équilibre en protéines, fibres, vitamines et minéraux à tout âge.',
    retailPrice: 1000,
    wholesalePrice: 800,
    wholesaleMinQty: 20,
    stock: 800,
    rating: 4.9,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et de détail de produits nutritionnels et artisanaux de haute qualité.',
      image: akouviProfileImg,
      location: 'Agoè Legbassito-Adidome, Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Agroalimentaire & Nutrition'
    }
  },
  {
    id: 'prod-10',
    name: 'Condom VIP - Préservatifs Ultra-Fins Sensation Seconde Peau',
    category: 'alimentation',
    image: condomVipImg,
    description: 'L\'expérience VIP de la protection avec la technologie exclusive SKYNFEEL de Manix. Sensation seconde peau ultra-fine et naturelle, testée électroniquement à 100% pour assurer une protection et un confort d\'élite absolue.',
    retailPrice: 500,
    wholesalePrice: 350,
    wholesaleMinQty: 10,
    stock: 1200,
    rating: 5.0,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Santé, Beauté & Bien-être'
    }
  },
  {
    id: 'prod-11',
    name: 'Lashilé Beauty Ventre Flat - Cure Shots Détox & Digestion (Hommes & Femmes)',
    category: 'alimentation',
    image: lashileVentrePlatImg,
    description: 'Une solution réelle et prouvée pour un ventre plat, conçue pour hommes et femmes (Unisexe). Formulée sous forme de délicieux shots à base de plantes et de minéraux (fenouil, menthe poivrée, romarin, calcium) goût pêche-citron. Réduit les ballonnements, facilite la digestion, favorise le drainage, 100% Vegan et sans sucres. Cure de 14 jours.',
    retailPrice: 8000,
    wholesalePrice: 5000,
    wholesaleMinQty: 5,
    stock: 450,
    rating: 4.9,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Santé, Beauté & Bien-être'
    }
  },
  {
    id: 'prod-12',
    name: 'SKYN All Night Long - Gel Lubrifiant Premium à Base de Silicone (80ml)',
    category: 'alimentation',
    image: skynLubricantPackImg,
    description: 'Ressentez tout, toute la nuit. Une glisse infinie et extrêmement discrète avec le gel lubrifiant SKYN All Night Long. Formule premium en silicone longue durée, conçue pour un confort exceptionnellement doux et durable. Totalement compatible avec l\'usage de préservatifs.',
    retailPrice: 5000,
    wholesalePrice: 3500,
    wholesaleMinQty: 5,
    stock: 950,
    rating: 5.0,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Santé, Beauté & Bien-être'
    }
  },
  {
    id: 'prod-13',
    name: 'Mèche Pixie Bouclée Premium - Perruque Courte Style Restructuré (Femme & Homme)',
    category: 'mode',
    image: pixieWigPackImg,
    description: 'Somptueuse mèche courte et bouclée style Pixie d\'un charme authentique et moderne, idéalement adaptée pour femmes et hommes (mêle et féminin). Offre un volume naturel avec des boucles redessinées et résistantes. Disponible en divers coloris premium (rouge bordeaux, noir intense, blond doré). Produit de luxe confectionné de façon artisanale. Disponible sur commande uniquement (délai de préparation d\'une semaine).',
    retailPrice: 12000,
    wholesalePrice: 6000,
    wholesaleMinQty: 5,
    stock: 250,
    rating: 4.9,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Coiffure & Esthétique d\'Afrique'
    }
  },
  {
    id: 'prod-14',
    name: 'Coffret Parure de Luxe "Diamond Dream" - Montre, Collier, Boucles d\'Oreilles & Bague',
    category: 'mode',
    image: luxuryWatchSetImg,
    description: 'Une parure d\'exception ultra-élégante comprenant une montre de luxe entièrement pavée de cristaux étincelants, un collier à pendentif raffiné, des boucles d\'oreilles assorties et une bague scintillante. Soigneusement disposés sur un coussin de soie satinée blanche au cœur d\'un somptueux coffret de présentation en forme de cœur. Le cadeau d\'élégance absolu pour briller de mille feux.',
    retailPrice: 5000,
    wholesalePrice: 3000,
    wholesaleMinQty: 10,
    stock: 350,
    rating: 5.0,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Artisanat & Accessoires de Mode'
    }
  },
  {
    id: 'prod-15',
    name: 'Ceinture Premium en Cuir de Luxe Homme avec Boucle Automatique',
    category: 'mode',
    image: playboyLeatherBeltImg,
    description: 'Ceinture haut de gamme en cuir véritable pour homme, dotée d\'une boucle automatique en métal poli style Playboy chic. Fournie dans sa boîte cadeau et son sac de présentation haut de gamme assortis. Un design intemporel, élégant et robuste. Disponible sur commande uniquement (délai de préparation d\'une semaine).',
    retailPrice: 5000,
    wholesalePrice: 3500,
    wholesaleMinQty: 5,
    stock: 400,
    rating: 5.0,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Artisanat & Accessoires de Mode'
    }
  },
  {
    id: 'prod-16',
    name: 'Perruque Bob Lisse de Luxe - Cheveux Naturels Premium (Coupe Courte Droite)',
    category: 'mode',
    image: straightBobWigImg,
    description: 'Magnifique perruque bob courte, droite et lisse, confectionnée avec des cheveux naturels de qualité supérieure. Offre une brillance naturelle divine, une glisse parfaite et une durabilité accrue. Un look chic et raffiné, parfait pour toutes les occasions et adaptable à tous styles. Disponible sur commande uniquement (délai de préparation d\'une semaine).',
    retailPrice: 6000,
    wholesalePrice: 4000,
    wholesaleMinQty: 5,
    stock: 300,
    rating: 5.0,
    featured: true,
    creator: {
      name: 'Akouvi Fayosseh',
      bio: 'Coopérative de jeunes diplômés et entrepreneurs dynamiques investis pour la promotion du commerce de gros et détail de produits de haute qualité.',
      image: akouviProfileImg,
      location: 'Lomé, Togo',
      businessName: 'Jd’Ashop Togo',
      category: 'Coiffure & Esthétique d\'Afrique'
    }
  }
];
