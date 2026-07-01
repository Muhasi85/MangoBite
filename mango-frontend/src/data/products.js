// Logo assets for hand-crafted agency cards (variant: 'agency')
import msvLogo from '../assets/MSV.png'
import vibesysLogo from '../assets/Vibesys.png'
import zusaLogo from '../assets/Zusa.png'
import infotrozLogo from '../assets/Infotroz.png'
// Hot deals / trending images
import trendImg1 from '../assets/hot-deals/adoby.png'
import trendImg2 from '../assets/hot-deals/C program.png'
import trendImg3 from '../assets/hot-deals/Core Java Fundamentals.png'
import trendImg4 from '../assets/hot-deals/full-stack.png'
import trendImg5 from '../assets/hot-deals/node.png'
import trendImg6 from '../assets/hot-deals/Oriented Programming (OOP).png'
import trendImg7 from '../assets/hot-deals/shopify.png'
import trendImg8 from '../assets/hot-deals/tally and gst.png'
// New Arrivals images
import newImg1 from '../assets/new-arrivals/digital_marketing.png'
import newImg2 from '../assets/new-arrivals/web&app.png'
import newImg3 from '../assets/new-arrivals/graphic_design.png'
import newImg4 from '../assets/new-arrivals/workpress.png'

const sellers = ['MangoDevs', 'CyberStack', 'NeonForge', 'PixelByte', 'CodeMonk', 'TamilTech', 'BiteWorks', 'ZenoLabs']
const tags = ['React', 'Tailwind', 'Node.js', 'TypeScript', 'Next.js', 'Vue', 'MongoDB', 'Firebase', 'Stripe', 'GraphQL']
const colorThemes = [
  { from: '#00F0FF', to: '#0099FF' },
  { from: '#FFD60A', to: '#F2B807' },
  { from: '#B026FF', to: '#7A1FCC' },
  { from: '#00F0FF', to: '#B026FF' },
  { from: '#FFD60A', to: '#B026FF' },
  { from: '#FF3D71', to: '#B026FF' },
  { from: '#00E676', to: '#00F0FF' },
  { from: '#FFD60A', to: '#FF3D71' },
]

const adjectives = ['Premium', 'Ultimate', 'Neon', 'Cyber', 'Pixel', 'Quantum', 'Hyper', 'Modern', 'Pro', 'Elite']
const types = ['Dashboard', 'Template', 'Kit', 'Bundle', 'Suite', 'Toolkit', 'Pack', 'System', 'Boilerplate', 'Starter']

// Bite Listing — category-specific product profiles
// EXPORTED so Category.jsx can use these to build category-specific filter UI.
export const biteListingProfiles = {
    'new': {
    adj: ['Digital', 'Web & App', 'Graphic', 'WordPress'],
    type: ['Marketing', 'Development', 'Designing', 'Development'],
    tags: ['Trending', 'New', 'Popular', 'Certificate'],
    sellers: ['MangoDevs', 'TamilTech', 'CodeMonk', 'BiteWorks'],
    themes: [
      { from: '#FF8A00', to: '#FFD60A' },
      { from: '#00F0FF', to: '#0099FF' },
      { from: '#B026FF', to: '#FF3D71' },
      { from: '#00E676', to: '#00F0FF' },
    ],
    priceRange: [299, 1499],
    images: [
      newImg3,
      newImg4,
      newImg1,
      newImg2,
    ],
  },
  'trending': {
    adj: ['Adobe', 'C', 'Java', 'FullStack', 'Node', 'OOP', 'Shopify', 'Tally'],
    type: ['Creative Suite', 'Programming', 'Fundamentals', 'Development', 'Backend', 'Concepts', 'Store Dev', 'GST Billing'],
    tags: ['Beginner', 'Certificate', 'Trending', 'Popular', 'Top Rated'],
    sellers: ['MangoDevs', 'TamilTech', 'CodeMonk', 'BiteWorks', 'ZenoLabs', 'CyberStack', 'NeonForge', 'PixelByte'],
    themes: [
      { from: '#FF8A00', to: '#FFD60A' },
      { from: '#00F0FF', to: '#0099FF' },
      { from: '#B026FF', to: '#7A1FCC' },
      { from: '#00E676', to: '#00F0FF' },
      { from: '#FFD60A', to: '#F2B807' },
      { from: '#FF3D71', to: '#B026FF' },
      { from: '#00F0FF', to: '#B026FF' },
      { from: '#FFD60A', to: '#FF3D71' },
    ],
    priceRange: [299, 1499],
    images: [
      trendImg5,
      trendImg6,
      trendImg7,
      trendImg8,
      trendImg1,
      trendImg2,
      trendImg3,
      trendImg4,
    ],
  },
  'home-listing': {
    adj: ['Smart', 'Eco', 'Compact', 'Pro', 'Premium', 'Solar', 'Energy', 'Hybrid'],
    type: ['Solar Panel', 'Inverter', 'Washing Machine', 'Refrigerator', 'Mixer Grinder', 'Air Conditioner', 'Water Purifier', 'Microwave'],
    tags: ['BEE 5-Star', 'Inverter', '1-Yr Warranty', 'Eco', 'Smart'],
    sellers: ['HomeFix', 'SolarKart', 'GreenPower', 'ApplianceHub', 'EcoLiving'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#00F0FF', to: '#0099FF' }, { from: '#FFD60A', to: '#F2B807' }],
    priceRange: [499, 5999],
    images: [
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80', // solar panel roof
      'https://images.unsplash.com/photo-1559302995-f1d7e5d1d8de?w=600&q=80', // solar panels field
      'https://images.unsplash.com/photo-1604754742629-3e5728249d73?w=600&q=80', // washing machine
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600&q=80', // refrigerator
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80', // mixer grinder
      'https://images.unsplash.com/photo-1581275288578-bfb98aa25ce2?w=600&q=80', // AC unit
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80', // water purifier
      'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&q=80', // microwave
    ],
  },
  'solar-panel': {
    adj: ['MaxPower', 'EcoSun', 'PolyTech', 'MonoTech', 'Smart', 'Hybrid'],
    type: ['Solar Panel 100W', 'Solar Panel 200W', 'Solar Inverter', 'Solar Battery', 'Solar Kit', 'Solar Charger'],
    tags: ['Monocrystalline', '25-Yr Warranty', 'BIS Certified', 'High Efficiency', 'IP68'],
    sellers: ['SolarKart', 'GreenPower', 'SunTech', 'EcoLiving', 'MangoSolar'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#FFD60A', to: '#F2B807' }, { from: '#00E676', to: '#FFD60A' }],
    priceRange: [1499, 24999],
    images: [
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80',
      'https://images.unsplash.com/photo-1559302995-f1d7e5d1d8de?w=600&q=80',
      'https://images.unsplash.com/photo-1611365892117-bce8f87f1ecd?w=600&q=80',
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=600&q=80',
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80',
    ],
  },
  'fruits': {
    adj: ['Fresh', 'Organic', 'Seasonal', 'Premium', 'Hill', 'Farm'],
    type: ['Mango Box', 'Apple Pack', 'Banana Bunch', 'Grape Crate', 'Orange Box', 'Pomegranate Pack', 'Mixed Basket', 'Berry Mix'],
    tags: ['Farm Fresh', 'Pesticide Free', 'Seasonal', 'Hand Picked', 'Local'],
    sellers: ['FruitWala', 'FarmDirect', 'GreenBasket', 'HillFresh', 'OrchardKart'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#FF3D71', to: '#FFD60A' }, { from: '#00E676', to: '#FFD60A' }],
    priceRange: [89, 999],
    images: [
      'https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&q=80', // mangoes
      'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80', // apples
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80', // bananas
      'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&q=80', // grapes
      'https://images.unsplash.com/photo-1547514701-42782101795e?w=600&q=80', // oranges
      'https://images.unsplash.com/photo-1614207082205-7b2e0b6e6f29?w=600&q=80', // pomegranate
      'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&q=80', // mixed fruit basket
      'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&q=80', // berries
    ],
  },
  'food': {
    adj: ['Homestyle', 'Gourmet', 'Authentic', 'Premium', 'Royal', 'Spicy'],
    type: ['Biryani Pack', 'Curry Kit', 'Snack Box', 'Sweet Box', 'Meal Combo', 'Pickle Jar', 'Masala Pack', 'Chutney Pack'],
    tags: ['Homemade', 'No Preservatives', 'Hot & Fresh', 'Traditional', 'Family Pack'],
    sellers: ['BiteKitchen', 'AmmaKadai', 'MaduraiSpice', 'ChennaiBites', 'TamilTaste'],
    themes: [{ from: '#FF3D71', to: '#FFD60A' }, { from: '#FFD60A', to: '#FF8A00' }, { from: '#B026FF', to: '#FF3D71' }],
    priceRange: [99, 1299],
    images: [
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80', // biryani
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', // curry
      'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80', // snacks
      'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80', // sweets
      'https://images.unsplash.com/photo-1626777553635-95f0f3eea7e3?w=600&q=80', // thali combo
      'https://images.unsplash.com/photo-1612257999691-c0d0e1cc9c2c?w=600&q=80', // pickle jar
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80', // masala spices
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&q=80', // chutney
    ],
  },
  'organic': {
    adj: ['Pure', 'Certified', 'Natural', 'Wild', 'Farm', 'Hill'],
    type: ['Veggie Box', 'Grain Pack', 'Honey Jar', 'Spice Set', 'Pulses Kit', 'Tea Pack', 'Oil Bottle', 'Millet Pack'],
    tags: ['USDA Organic', 'Chemical Free', 'Native Seed', 'Cold Pressed', 'Traditional'],
    sellers: ['OrganicWorld', 'GreenLeaf', 'PureFarms', 'NativeSeed', 'EarthFresh'],
    themes: [{ from: '#00E676', to: '#FFD60A' }, { from: '#00E676', to: '#00F0FF' }, { from: '#FFD60A', to: '#F2B807' }],
    priceRange: [149, 1499],
    images: [
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80', // veggies basket
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80', // grains
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80', // honey jar
      'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&q=80', // spices
      'https://images.unsplash.com/photo-1612257999779-2bc3a02ce98c?w=600&q=80', // pulses
      'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=80', // tea leaves
      'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?w=600&q=80', // oil bottle
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=600&q=80', // millet
    ],
  },
  'drug': {
    adj: ['Wellness', 'Care', 'Daily', 'Family', 'Trusted', 'Essential'],
    type: ['Vitamin C Pack', 'Pain Relief', 'First Aid Kit', 'Multivitamin', 'Cough Syrup', 'Antiseptic', 'BP Monitor', 'Glucometer'],
    tags: ['OTC', 'Doctor Approved', 'FDA', 'Family Care', 'Daily Use'],
    sellers: ['MedKart', 'HealthFirst', 'CarePharm', 'WellnessHub', 'BitePharma'],
    themes: [{ from: '#00F0FF', to: '#0099FF' }, { from: '#00E676', to: '#00F0FF' }, { from: '#FF3D71', to: '#00F0FF' }],
    priceRange: [69, 1999],
    images: [
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80', // pills bottle
      'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=600&q=80', // medicine strips
      'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600&q=80', // first aid kit
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80', // vitamins
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&q=80', // cough syrup
      'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&q=80', // antiseptic
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80', // BP monitor
      'https://images.unsplash.com/photo-1579165466949-3180a3d056d5?w=600&q=80', // pharmacy
    ],
  },
  'juice': {
    adj: ['Cold-Pressed', 'Fresh', 'Pure', 'Natural', 'Tropical', 'Detox'],
    type: ['Orange Juice', 'Mango Juice', 'Apple Juice', 'Pomegranate Juice', 'Mixed Berry', 'Detox Blend', 'Coconut Water', 'Sugarcane'],
    tags: ['No Sugar', 'Cold Pressed', 'Glass Bottle', 'Same Day', '100% Pure'],
    sellers: ['JuiceBar', 'FreshSqueeze', 'GreenJuice', 'CoolPress', 'BiteFresh'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#FF3D71', to: '#FFD60A' }, { from: '#00E676', to: '#FFD60A' }],
    priceRange: [49, 399],
    images: [
      'https://images.unsplash.com/photo-1600271886742-f049e6e4ee71?w=600&q=80', // orange juice
      'https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80', // mango juice
      'https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=600&q=80', // apple juice
      'https://images.unsplash.com/photo-1568715135999-acf24bff45ba?w=600&q=80', // pomegranate juice
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80', // berry smoothie
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80', // detox green
      'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600&q=80', // coconut
      'https://images.unsplash.com/photo-1622543925917-763d8aaaccd7?w=600&q=80', // sugarcane
    ],
  },
  'toys': {
    adj: ['Educational', 'Smart', 'Wooden', 'Colorful', 'Mini', 'Big'],
    type: ['Building Blocks', 'Puzzle Set', 'RC Car', 'Doll House', 'Plush Toy', 'Board Game', 'Art Set', 'Science Kit'],
    tags: ['Ages 3+', 'BIS Safe', 'Educational', 'Eco Wood', 'Battery Free'],
    sellers: ['ToyHub', 'PlayMango', 'KidsKart', 'FunFactory', 'BiteToys'],
    themes: [{ from: '#FF3D71', to: '#B026FF' }, { from: '#FFD60A', to: '#FF3D71' }, { from: '#00F0FF', to: '#B026FF' }],
    priceRange: [99, 2499],
    images: [
      'https://images.unsplash.com/photo-1558877385-8c1a8d5b9e07?w=600&q=80', // building blocks
      'https://images.unsplash.com/photo-1611604548018-d56bbd85d681?w=600&q=80', // puzzle
      'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=600&q=80', // RC car
      'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80', // doll house
      'https://images.unsplash.com/photo-1559454403-b8fb88521f0c?w=600&q=80', // plush toy
      'https://images.unsplash.com/photo-1611371805429-8b5c1b2c34ba?w=600&q=80', // board game
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&q=80', // art set
      'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=600&q=80', // science kit
    ],
  },
  'baby-dress': {
    adj: ['Soft', 'Cute', 'Cotton', 'Premium', 'Newborn', 'Toddler'],
    type: ['Onesie Pack', 'Frock', 'Romper Set', 'Sleepsuit', 'Party Wear', 'Festive Set', 'T-Shirt Pack', 'Dungaree'],
    tags: ['100% Cotton', 'GOTS Certified', 'Skin Safe', 'Easy Wash', '0-2 Yrs'],
    sellers: ['BabyBlush', 'TinyTots', 'CuddleCo', 'MumKart', 'BiteBaby'],
    themes: [{ from: '#FF3D71', to: '#FFD60A' }, { from: '#B026FF', to: '#FF3D71' }, { from: '#00F0FF', to: '#FF3D71' }],
    priceRange: [199, 1499],
    images: [
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80',
      'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=600&q=80',
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80',
      'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80',
      'https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=600&q=80',
    ],
  },
  'party-items': {
    adj: ['Festive', 'Glitter', 'Rainbow', 'Themed', 'Premium', 'Bulk'],
    type: ['Balloon Pack', 'Decor Set', 'Birthday Kit', 'Photo Props', 'Banner Pack', 'Party Favors', 'Lighting Set', 'Tableware'],
    tags: ['Reusable', 'Eco Friendly', 'Theme Match', 'Easy Setup', 'Bulk Pack'],
    sellers: ['PartyMango', 'FiestaHub', 'CelebKart', 'JoyParty', 'BitePartys'],
    themes: [{ from: '#FF3D71', to: '#B026FF' }, { from: '#FFD60A', to: '#FF3D71' }, { from: '#B026FF', to: '#FF3D71' }],
    priceRange: [129, 1999],
    images: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80', // balloons
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80', // birthday decor
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80', // party setup
      'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=600&q=80', // photo booth
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&q=80', // banners
      'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=600&q=80', // party favors
      'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=600&q=80', // lighting
      'https://images.unsplash.com/photo-1530841344095-502ca4d9b1d4?w=600&q=80', // tableware
    ],
  },
  'ladies-cosmetic': {
    adj: ['Luxe', 'Glow', 'Matte', 'Glossy', 'Velvet', 'Natural'],
    type: ['Lipstick Set', 'Eyeshadow Palette', 'Face Serum', 'Foundation Kit', 'Skincare Combo', 'Nail Polish Pack', 'Mascara', 'Blush Compact'],
    tags: ['Cruelty Free', 'Paraben Free', 'Long Lasting', 'Skin Safe', 'Vegan'],
    sellers: ['GlowMango', 'BeautyHub', 'LuxeKart', 'SkinFirst', 'BiteBeauty'],
    themes: [{ from: '#FF3D71', to: '#B026FF' }, { from: '#B026FF', to: '#7A1FCC' }, { from: '#FFD60A', to: '#FF3D71' }],
    priceRange: [199, 2999],
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80', // lipstick
      'https://images.unsplash.com/photo-1583241800698-9c2e0f0e6149?w=600&q=80', // eyeshadow palette
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80', // face serum
      'https://images.unsplash.com/photo-1631214540242-86a7f51e3aa6?w=600&q=80', // foundation
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80', // skincare
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=600&q=80', // nail polish
      'https://images.unsplash.com/photo-1631730486572-226d1f595b68?w=600&q=80', // mascara
      'https://images.unsplash.com/photo-1583241800698-9c2e0f0e6149?w=600&q=80', // blush
    ],
  },

  // ─────────────────────────────────────────────────────────────────
  // B2B section — new consumer categories (Men, Women, Kids, Baby...)
  // Each slug uses the b2b- prefix to avoid clashing with legacy slugs.
  // ─────────────────────────────────────────────────────────────────
  'b2b-men': {
    adj: ['Premium', 'Designer', 'Classic', 'Modern', 'Imported', 'Urban', 'Royal', 'Elite'],
    type: ['Perfume', 'Shades', 'Watch', 'Wallet', 'Belt', 'T-Shirt', 'Shoes', 'Cap'],
    tags: ['Designer', 'Premium', 'Imported', 'Casual', 'Formal'],
    sellers: ['UrbanMan', 'ManCo', 'StyleHub', 'NovaWear', 'ClassicFit'],
    themes: [{ from: '#00F0FF', to: '#0099BB' }, { from: '#7B1ACC', to: '#B026FF' }, { from: '#1A1A2A', to: '#3D3D55' }],
    priceRange: [299, 4999],
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80', // perfume
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80', // shades
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80', // watch
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80', // wallet
      'https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=600&q=80', // belt
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80', // t-shirt
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80', // shoes
      'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&q=80', // cap
    ],
  },
  'b2b-women': {
    adj: ['Elegant', 'Designer', 'Premium', 'Festive', 'Royal', 'Chic', 'Trendy', 'Glamour'],
    type: ['Dress', 'Handbag', 'Heels', 'Perfume', 'Earrings', 'Saree', 'Necklace', 'Cosmetic Kit'],
    tags: ['Designer', 'Premium', 'Imported', 'Festive', 'Casual'],
    sellers: ['Vogue', 'EthnoChic', 'GlamHaus', 'StylePoint', 'AnnaCouture'],
    themes: [{ from: '#FF3D71', to: '#B026FF' }, { from: '#FFD60A', to: '#F2B807' }, { from: '#7B1ACC', to: '#FF3D71' }],
    priceRange: [399, 7999],
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80', // dress
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80', // handbag
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80', // heels
      'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80', // perfume women
      'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=600&q=80', // earrings
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80', // saree
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', // necklace
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80', // cosmetic kit
    ],
  },
  'b2b-kids': {
    adj: ['Fun', 'Smart', 'Educational', 'Colorful', 'Safe', 'Eco', 'Adventure', 'Creative'],
    type: ['Toy Set', 'Cycle', 'Backpack', 'T-Shirt', 'Crayon Set', 'Lunch Box', 'Football', 'Board Game'],
    tags: ['Ages 3+', 'Educational', 'BIS Safe', 'Eco', 'Award Winning'],
    sellers: ['KiddoLand', 'FunZone', 'LearnPlay', 'TinyTots', 'EduToys'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#00E676', to: '#00C853' }, { from: '#FF3D71', to: '#FFD60A' }],
    priceRange: [199, 2999],
    images: [
      'https://images.unsplash.com/photo-1558877385-81a1c7e67d72?w=600&q=80', // toy set
      'https://images.unsplash.com/photo-1532330393533-443990a51d10?w=600&q=80', // kids cycle
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80', // backpack
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&q=80', // kids tshirt
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80', // crayons
      'https://images.unsplash.com/photo-1561365452-adb940139ffa?w=600&q=80', // lunch box
      'https://images.unsplash.com/photo-1614632537190-23e4146777db?w=600&q=80', // football
      'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600&q=80', // board game
    ],
  },
  'b2b-baby': {
    adj: ['Soft', 'Organic', 'Gentle', 'Premium', 'Cozy', 'Comfort', 'Natural', 'Pure'],
    type: ['Onesie', 'Diaper Pack', 'Feeding Bottle', 'Stroller', 'Plush Toy', 'Baby Cot', 'Bib Set', 'Baby Wipes'],
    tags: ['100% Cotton', 'GOTS Certified', 'Skin Safe', 'Hypoallergenic', '0-2 Yrs'],
    sellers: ['BabyBee', 'LittleCloud', 'TinyHaven', 'PureNest', 'GentleCo'],
    themes: [{ from: '#FF3D71', to: '#FFD60A' }, { from: '#00F0FF', to: '#00E676' }, { from: '#7B1ACC', to: '#FF3D71' }],
    priceRange: [199, 5999],
    images: [
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=600&q=80', // onesie / baby clothes
      'https://images.unsplash.com/photo-1515488764276-beab7607c1e6?w=600&q=80', // diaper / baby essentials
      'https://images.unsplash.com/photo-1544126592-807ade215a0b?w=600&q=80', // feeding bottle
      'https://images.unsplash.com/photo-1581952976147-5a2d15560349?w=600&q=80', // stroller
      'https://images.unsplash.com/photo-1584473457406-6240486418e9?w=600&q=80', // plush toy
      'https://images.unsplash.com/photo-1586683086372-7d27bd47e85b?w=600&q=80', // baby cot
      'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80', // bib set
      'https://images.unsplash.com/photo-1607000975331-91b6ad29a8db?w=600&q=80', // baby wipes
    ],
  },
  'b2b-home': {
    adj: ['Smart', 'Eco', 'Compact', 'Pro', 'Premium', 'Solar', 'Energy', 'Hybrid'],
    type: ['Solar Panel', 'Inverter', 'Washing Machine', 'Refrigerator', 'Mixer Grinder', 'Air Conditioner', 'Water Purifier', 'Microwave'],
    tags: ['BEE 5-Star', 'Inverter', '1-Yr Warranty', 'Eco', 'Smart'],
    sellers: ['HomeFix', 'SolarKart', 'GreenPower', 'ApplianceHub', 'EcoLiving'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#00F0FF', to: '#0099FF' }, { from: '#FFD60A', to: '#F2B807' }],
    priceRange: [499, 5999],
    images: [
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=80',
      'https://images.unsplash.com/photo-1559302995-f1d7e5d1d8de?w=600&q=80',
      'https://images.unsplash.com/photo-1604754742629-3e5728249d73?w=600&q=80',
      'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600&q=80',
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80',
      'https://images.unsplash.com/photo-1581275288578-bfb98aa25ce2?w=600&q=80',
      'https://images.unsplash.com/photo-1563453392212-326f5e854473?w=600&q=80',
      'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=600&q=80',
    ],
  },
  'b2b-fruit': {
    adj: ['Fresh', 'Organic', 'Farm', 'Seasonal', 'Premium', 'Hand-Picked', 'Native', 'Sweet'],
    type: ['Mango Box', 'Apple Pack', 'Banana Bunch', 'Grape Crate', 'Orange Box', 'Pomegranate Pack', 'Mixed Basket', 'Berry Mix'],
    tags: ['Farm Fresh', 'Pesticide Free', 'Seasonal', 'Hand Picked', 'Local'],
    sellers: ['FarmDirect', 'NaturoFresh', 'OrchardCo', 'GreenBasket', 'FieldGold'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#00E676', to: '#00C853' }, { from: '#FF3D71', to: '#FFD60A' }],
    priceRange: [149, 2499],
    images: [
      'https://images.unsplash.com/photo-1605027990121-cbae9e0642db?w=600&q=80', // mango
      'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&q=80', // apple
      'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80', // banana
      'https://images.unsplash.com/photo-1599819177626-b1f6c2ec0b1d?w=600&q=80', // grape
      'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=600&q=80', // orange
      'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=600&q=80', // pomegranate
      'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600&q=80', // mixed basket
      'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&q=80', // berry mix
    ],
  },
  'b2b-juice': {
    adj: ['Cold-Pressed', 'Fresh', 'Pure', 'Organic', 'Natural', 'Detox', 'Vital', 'Energy'],
    type: ['Orange Juice', 'Mango Juice', 'Apple Juice', 'Pomegranate Juice', 'Mixed Berry', 'Detox Blend', 'Coconut Water', 'Sugarcane Juice'],
    tags: ['No Sugar', 'Cold Pressed', 'Glass Bottle', 'Same Day', '100% Pure'],
    sellers: ['JuicePure', 'BotanicalCo', 'FreshPress', 'ZestyHub', 'DetoxLab'],
    themes: [{ from: '#FFD60A', to: '#FF8A00' }, { from: '#FF3D71', to: '#B026FF' }, { from: '#00E676', to: '#00C853' }],
    priceRange: [99, 999],
    images: [
      'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&q=80', // orange juice
      'https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=600&q=80', // mango juice
      'https://images.unsplash.com/photo-1601924928233-2c4dac6e8f60?w=600&q=80', // apple juice
      'https://images.unsplash.com/photo-1546173159-315724a31696?w=600&q=80', // pomegranate juice
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80', // berry juice
      'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600&q=80', // green detox
      'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600&q=80', // coconut water
      'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=600&q=80', // sugarcane (fallback)
    ],
  },
  'b2b-organic': {
    adj: ['Pure', 'Native', 'Traditional', 'Premium', 'Certified', 'Wild', 'Farm', 'Heritage'],
    type: ['Veggie Box', 'Grain Pack', 'Honey Jar', 'Spice Set', 'Pulses Kit', 'Tea Pack', 'Oil Bottle', 'Millet Pack'],
    tags: ['USDA Organic', 'Chemical Free', 'Native Seed', 'Cold Pressed', 'Traditional'],
    sellers: ['SoilToBowl', 'PureEarth', 'NativeGrains', 'OrganicAcre', 'WildHarvest'],
    themes: [{ from: '#00E676', to: '#00C853' }, { from: '#FFD60A', to: '#F2B807' }, { from: '#FF3D71', to: '#FFD60A' }],
    priceRange: [199, 1999],
    images: [
      'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600&q=80', // veggie box
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80', // grain pack
      'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=600&q=80', // honey jar
      'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=80', // spice set
      'https://images.unsplash.com/photo-1622484212850-eb596d769edc?w=600&q=80', // pulses
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80', // tea
      'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80', // oil bottle
      'https://images.unsplash.com/photo-1612257999691-c4f44c01a14e?w=600&q=80', // millet
    ],
  },
  'b2b-medicine': {
    adj: ['Plus', 'Care', 'Family', 'Pro', 'Daily', 'Active', 'Vital', 'Health'],
    type: ['Vitamin C Pack', 'Pain Relief', 'First Aid Kit', 'Multivitamin', 'Cough Syrup', 'Antiseptic', 'BP Monitor', 'Glucometer'],
    tags: ['OTC', 'Doctor Approved', 'FDA', 'Family Care', 'Daily Use'],
    sellers: ['HealthCare', 'MediHub', 'PharmaPlus', 'VitaCo', 'WellnessKart'],
    themes: [{ from: '#00F0FF', to: '#0099BB' }, { from: '#FF3D71', to: '#B026FF' }, { from: '#00E676', to: '#00C853' }],
    priceRange: [99, 2999],
    images: [
      'https://images.unsplash.com/photo-1550572017-edd951b55104?w=600&q=80', // vitamin
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&q=80', // pain relief
      'https://images.unsplash.com/photo-1603807008857-ad66b70431e2?w=600&q=80', // first aid kit
      'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&q=80', // multivitamin
      'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&q=80', // cough syrup
      'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&q=80', // antiseptic
      'https://images.unsplash.com/photo-1583912267550-d6c2ac3196c0?w=600&q=80', // BP monitor
      'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=600&q=80', // glucometer
    ],
  },
}

// ============================================================================
// CUSTOM PRODUCT OVERRIDES
// ----------------------------------------------------------------------------
// Some categories don't want auto-generated products — they need exact,
// hand-crafted entries (e.g. specific agencies, fixed catalog).
// When a slug appears here, generateProducts returns these products verbatim
// instead of running the procedural generator.
//
// Products with variant: 'agency' render a minimal card (logo + title + arrow)
// and navigate to /agency/:slug instead of /product/:id.
// ============================================================================
export const customProducts = {
  'digital-marketing': [
    {
      id: 'msv-technology',
      title: 'MSV Technology',
      variant: 'agency',
      link: '/agency/msv-technology',
      image: msvLogo,
      // theme is used only for the card hover-glow accent color
      theme: { from: '#00F0FF', to: '#0099FF' },
      // Tags + productType still populated so the per-category filter UI works
      productType: 'Digital Marketing Agency',
      tags: ['SEO', 'Social Media', 'Branding'],
      // Required by code paths that read these fields (cart, sort, etc.) but
      // not rendered in the agency variant card. Safe defaults.
      seller: 'MSV Technology',
      price: 0,
      originalPrice: null,
      rating: '0',
      reviews: 0,
      sales: 0,
      isNew: false,
      isBestseller: false,
      isPremium: false,
      placeholder: false,
    },
    {
      id: 'vibesys',
      title: 'Vibesys',
      variant: 'agency',
      link: '/agency/vibesys',
      image: vibesysLogo,
      theme: { from: '#00E676', to: '#00C853' },
      productType: 'Digital Marketing Agency',
      tags: ['Performance Ads', 'Content', 'Analytics'],
      seller: 'Vibesys',
      price: 0,
      originalPrice: null,
      rating: '0',
      reviews: 0,
      sales: 0,
      isNew: false,
      isBestseller: false,
      isPremium: false,
      placeholder: false,
    },
    {
      id: 'zusa-technologies',
      title: 'ZUSA Technologies',
      variant: 'agency',
      link: '/agency/zusa-technologies',
      image: zusaLogo,
      logoBg: '#0A1628', // dark navy matches the Zusa logo's own background
      theme: { from: '#FFD60A', to: '#FF8A00' },
      productType: 'Digital Marketing Agency',
      tags: ['Digital Marketing', 'Web Development', 'SEO'],
      seller: 'ZUSA Technologies',
      price: 0,
      originalPrice: null,
      rating: '0',
      reviews: 0,
      sales: 0,
      isNew: false,
      isBestseller: false,
      isPremium: false,
      placeholder: false,
    },
    {
      id: 'infotroz',
      title: 'Infotroz Solutions',
      variant: 'agency',
      link: '/agency/infotroz',
      image: infotrozLogo,
      theme: { from: '#B026FF', to: '#7B1ACC' },
      productType: 'Digital Marketing Agency',
      tags: ['Cloud Solutions', 'AI/ML', 'IT Consulting'],
      seller: 'Infotroz Solutions',
      price: 0,
      originalPrice: null,
      rating: '0',
      reviews: 0,
      sales: 0,
      isNew: false,
      isBestseller: false,
      isPremium: false,
      placeholder: false,
    },
  ],
}

// ─────────────────────────────────────────────────────────────────────────────
// AGENCY PRODUCTS — registered by product ID so /product/:id resolves.
// Source of truth is the `products` array inside each agencyContent entry
// where variant === 'products' (currently: MSV Technology, Vibesys).
// We mirror those entries here keyed by id so the standard Product detail page
// can short-circuit via generateProducts(id, 1).
// ─────────────────────────────────────────────────────────────────────────────
import { agencyContent } from './agencyContent'

Object.values(agencyContent).forEach((agency) => {
  if (agency?.variant !== 'products' || !Array.isArray(agency.products)) return
  agency.products.forEach((p) => {
    customProducts[p.id] = [
      {
        ...p,
        placeholder: !p.image, // gradient fallback when no image uploaded yet
      },
    ]
  })
})

export function generateProducts(slug, count = 24) {
  // Short-circuit: if this slug has hand-crafted products, return them as-is.
  if (customProducts[slug]) {
    return customProducts[slug]
  }

  const products = []
  const seed = slug ? slug.charCodeAt(0) : 7
  const profile = biteListingProfiles[slug]

  // If this is a Bite Listing category, use its custom profile
  const adjList = profile ? profile.adj : adjectives
  const typeList = profile ? profile.type : types
  const sellerList = profile ? profile.sellers : sellers
  const tagList = profile ? profile.tags : tags
  const themeList = profile ? profile.themes : colorThemes
  const priceRange = profile ? profile.priceRange : null

  for (let i = 0; i < count; i++) {
    const adj = adjList[(i + seed) % adjList.length]
    const type = typeList[(i * 3 + seed) % typeList.length]
    const seller = sellerList[(i + seed) % sellerList.length]
    const theme = themeList[(i + seed) % themeList.length]
    const tagSet = [
      tagList[(i + seed) % tagList.length],
      tagList[(i * 2 + seed) % tagList.length],
      tagList[(i * 3 + seed) % tagList.length],
    ].filter((v, idx, a) => a.indexOf(v) === idx)

    // Price: profile-specific range OR default tier
    let price
    if (priceRange) {
      const [min, max] = priceRange
      price = Math.round((min + ((i * 37 + seed * 11) % (max - min))) / 10) * 10 + 9
    } else {
      price = [29, 39, 49, 59, 69, 79, 89, 99, 129, 149][(i + seed) % 10]
    }

    // Title: Bite Listing items use cleaner "Adjective Type" without trailing code
    const title = profile
      ? `${adj} ${type}`
      : `${adj} ${type} ${String.fromCharCode(65 + (i % 26))}${i + 1}`

    // Pick an image from the profile's pool (round-robin by index)
    const image = profile && profile.images && profile.images.length > 0
      ? profile.images[i % profile.images.length]
      : null

    products.push({
      id: `${slug || 'p'}-${i + 1}`,
      title,
      productType: type,
      seller,
      price,
      originalPrice: i % 4 === 0 ? Math.round(price * 1.4 / 10) * 10 + 9 : null,
      rating: (3.5 + ((i * 7 + seed) % 15) / 10).toFixed(1),
      reviews: 12 + ((i * 17 + seed) % 480),
      sales: 120 + ((i * 23 + seed) % 4200),
      tags: tagSet,
      theme,
      image,
      isNew: i % 7 === 0,
      isBestseller: i % 5 === 0,
      isPremium: i % 6 === 0,
      placeholder: !image,
    })
  }
  return products
}

export const homeFeaturedCategories = [
  { name: 'Web Templates', slug: 'web-app-dev', count: 240, color: 'cyan', icon: 'Code2' },
  { name: 'Mobile Apps', slug: 'gaming-app', count: 180, color: 'purple', icon: 'Smartphone' },
  { name: 'Dashboards', slug: 'crm-software', count: 95, color: 'mango', icon: 'LayoutDashboard' },
  { name: 'E-Commerce', slug: 'e-commerce', count: 156, color: 'cyan', icon: 'ShoppingBag' },
  { name: 'Courses', slug: 'java-course', count: 320, color: 'mango', icon: 'GraduationCap' },
  { name: 'Plugins', slug: 'wordpress-dev', count: 412, color: 'purple', icon: 'Puzzle' },
]

export const categoryTitles = {
  'all': 'All Categories',
  'trending': 'Trending Now',
  'new': 'New Arrivals',
  'bestsellers': 'Bestsellers',
  'sellers': 'Top Sellers',
  'web-app-dev': 'Web & App Development',
  'hrm-software': 'HRM Software',
  'e-invoice': 'E-Invoice Software',
  'crm-software': 'CRM Software',
  'gst-billing': 'GST Billing Software',
  'e-way-business': 'E-Way Business Software',
  'erp-software': 'ERP Software',
  'tally-mobile': 'Tally on Mobile',
  'e-commerce': 'E-Commerce Solutions',
  'educational-app': 'Educational Apps',
  'training-app': 'Training Apps',
  'exam-app': 'Exam Apps',
  'tuition-app': 'Tuition Apps',
  'informative-app': 'Informative Apps',
  'gaming-app': 'Gaming Apps',
  'java-course': 'Java Course',
  'python-course': 'Python Course',
  'c-programming': 'C Programming Course',
  'fullstack-dev': 'Full Stack Development',
  'wordpress-dev': 'WordPress Development',
  'digital-marketing': 'Digital Marketing',
  'web-app-design': 'Web & App Design',
  'angular-course': 'Angular Course',
  'nodejs-course': 'Node.js Course',
  'shopify-dev': 'Shopify Development',
  'beautician': 'Beautician Class',
  'content-writing': 'Content Writing & Blogging',
  'graphic-design': 'Graphic Design',
  'virtual-assistance': 'Virtual Assistance',
  'creative-hobby': 'Creative & Hobby',
  'sale': 'Sale',
  'tally-gst': 'Tally & GST',
  'sivapatham': 'Sivapatham',
  'murugan-siru-kaithai': 'Murugan Siru Kaithai',
  'yatra': 'Yatra',
  'siddha-factory': 'Siddha Factory',
  'astro-consultant': 'Astro Consultant',
  'annathanam': 'Annathanam',
  'bite-listing': 'Bite Listing',
  'home-listing': 'Home Appliances and Solar Panels',
  'solar-panel': 'Solar Panel',
  'fruits': 'Fresh Fruits',
  'food': 'Food & Gourmet',
  'organic': 'Organic Produce',
  'drug': 'Wellness & OTC',
  'juice': 'Fresh Juice',
  'toys': 'Toys & Games',
  'baby-dress': 'Baby Dress',
  'party-items': 'Party Items',
  'ladies-cosmetic': 'Ladies Cosmetic',
  // B2B section
  'b2b': 'B2B Marketplace',
  'b2b-men': "Men's Collection",
  'b2b-women': "Women's Collection",
  'b2b-kids': "Kids' Collection",
  'b2b-baby': 'Baby Essentials',
  'b2b-home': 'Home Appliances & Solar',
  'b2b-fruit': 'Fresh Fruits',
  'b2b-juice': 'Fresh Juices',
  'b2b-organic': 'Organic Produce',
  'b2b-medicine': 'Medicine & Healthcare',
}

export const categoryDescriptions = {
  'all': 'Browse the complete catalog of premium digital assets — every template, plugin, course, and software solution in one place.',
  'trending': 'The most loved, most downloaded, and most talked-about products this week. See what every developer is grabbing right now.',
  'new': 'Fresh drops from our top creators. The newest templates, plugins, and tools — ship something today no one else has.',
  'bestsellers': 'The hits. Top-selling products of all time, ranked by total downloads and developer love.',
}
