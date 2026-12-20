/**
 * TEMPORARY ADMIN HELPER — DO NOT PUBLISH TO PRODUCTION.
 * Delete the entire `src/admin/` folder and remove the `/admin/image-generator`
 * route from `src/App.tsx` before deploying/publishing the live website.
 *
 * Reads all keys directly from `src/data/demoImages.ts` and maps each slot to:
 * - its ordered demo group (honey → fashion → restaurant → gym → clinic → agency → personal → coaching → portfolio)
 * - its target JPEG/image filename inside `demo-images/`
 * - its recommended aspect ratio
 * - a ready-to-use, brand-free, text-free generation prompt
 */

import { DEMO_IMAGES, type DemoImageKey } from '../data/demoImages';

export type DemoGroup =
  | 'honey'
  | 'fashion'
  | 'restaurant'
  | 'gym'
  | 'clinic'
  | 'agency'
  | 'personal'
  | 'coaching'
  | 'portfolio';

export type SlotAspectRatio = '1:1' | '16:9' | '4:3' | '3:4' | '4:5';
export type SlotKind = 'photo' | 'illustration';

export interface ImagePromptSlot {
  key: DemoImageKey;
  demo: DemoGroup;
  currentPath: string;
  /** File path relative to `demo-images/`, e.g. `fashion/product-3.jpg` */
  targetFile: string;
  /** Full folder path inside the downloaded ZIP */
  zipPath: string;
  /** Short human label */
  label: string;
  aspectRatio: SlotAspectRatio;
  kind: SlotKind;
  prompt: string;
}

export const DEMO_GROUP_ORDER: DemoGroup[] = [
  'honey',
  'fashion',
  'restaurant',
  'gym',
  'clinic',
  'agency',
  'personal',
  'coaching',
  'portfolio',
];

export const DEMO_GROUP_LABELS: Record<DemoGroup, string> = {
  honey: 'Honey (Bonofota)',
  fashion: 'Fashion (Sutakothon)',
  restaurant: 'Restaurant (Chular Swad)',
  gym: 'Gym (Dom Fitness)',
  clinic: 'Clinic (Swosti Care)',
  agency: 'Agency (Ruprekha Studio)',
  personal: 'Personal Brand (Anik)',
  coaching: 'Coaching (Alo Pathshala)',
  portfolio: 'Portfolio Card Previews',
};

const NO_TEXT_PHOTO =
  'Clean professional commercial photography, crisp focus, natural lighting, no text, no letters, no labels, no logos, no brand names, no watermarks, no real or recognizable people.';

const ILLUSTRATION_RULE =
  'Simple friendly flat modern vector-style illustrated avatar portrait, warm approachable expression, clean geometric shapes, subtle textured solid pastel background, shoulders-up centered composition, NOT a realistic photo of a face, no text, no letters, no logos, no watermarks.';

function toJpgFile(currentPath: string): string {
  return currentPath
    .replace(/^\/demo-images\//, '')
    .replace(/\.svg$/i, '.jpg');
}

function makeSlot(
  key: DemoImageKey,
  demo: DemoGroup,
  label: string,
  aspectRatio: SlotAspectRatio,
  kind: SlotKind,
  promptBody: string,
): ImagePromptSlot {
  const currentPath = DEMO_IMAGES[key];
  const targetFile = toJpgFile(currentPath);
  return {
    key,
    demo,
    currentPath,
    targetFile,
    zipPath: `demo-images/${targetFile}`,
    label,
    aspectRatio,
    kind,
    prompt: `${promptBody} Aspect ratio ${aspectRatio}. ${
      kind === 'illustration' ? ILLUSTRATION_RULE : NO_TEXT_PHOTO
    }`,
  };
}

export const DEMO_IMAGE_PROMPT_SLOTS: ImagePromptSlot[] = [
  // 1. HONEY (priority first: hero 1:1, jar-500g, jar-1kg)
  makeSlot(
    'honeyHero',
    'honey',
    'Honey Hero Jar & Honeycomb',
    '1:1',
    'photo',
    'Minimalist sunlit studio hero shot of an unbranded clear glass jar filled with rich golden raw wildflower honey, wooden honey dipper resting beside it with a slow glossy honey drizzle, small piece of natural beeswax honeycomb on a warm cream linen surface and soft sage shadows, serene earthy amber and warm cream color palette.',
  ),
  makeSlot(
    'honeyJar500g',
    'honey',
    '500g Honey Jar',
    '1:1',
    'photo',
    'Clean square product photo of a single medium 500g unbranded glass jar of golden amber wildflower honey with a natural kraft-paper lid wrap and twine, no label text, centered on a soft warm cream seamless studio backdrop with gentle morning shadows and tiny golden light reflection.',
  ),
  makeSlot(
    'honeyJar1kg',
    'honey',
    '1kg Honey Jar',
    '1:1',
    'photo',
    'Clean square product photo of a single tall 1kg unbranded glass jar of deep amber raw forest honey with a matte dark wood lid and plain blank cream paper seal, paired with a small wooden dipper at its base, centered on a soft warm cream studio surface with crisp softbox lighting.',
  ),

  // 2. FASHION (Sutakothon)
  makeSlot(
    'fashionHero1',
    'fashion',
    'Fashion Editorial Look 1',
    '3:4',
    'photo',
    'High-craft editorial fashion flat-lay and draped textile still life showing soft blush pink cotton muslin saree fabric artfully draped with subtle woven border over a pale stone plinth, soft diffused daylight, quiet luxury South Asian boutique aesthetic, blush and ivory tones, no faces or models.',
  ),
  makeSlot(
    'fashionHero2',
    'fashion',
    'Fashion Editorial Look 2',
    '3:4',
    'photo',
    'Minimalist South Asian menswear editorial still life showing neatly folded charcoal black and warm sand linen panjabi garments stacked on a light plaster pedestal with dried botanical stems and soft window shadows, calm neutral monochrome and blush-beige studio palette, no faces or tags.',
  ),
  makeSlot(
    'fashionProduct1',
    'fashion',
    'Blush Cotton Muslin Saree',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a neatly folded blush pink cotton muslin saree with a delicate minimal woven border, draped corner showing airy translucent texture, soft pastel blush-cream background, studio softbox lighting.',
  ),
  makeSlot(
    'fashionProduct2',
    'fashion',
    'Midnight Linen Panjabi',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a crisp tailored charcoal black linen-cotton South Asian panjabi tunic laid flat cleanly with neat collar and tonal buttons, subtle linen weave texture, soft light cool-grey background.',
  ),
  makeSlot(
    'fashionProduct3',
    'fashion',
    'Rose Stitch Cotton Kurti',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a dusty rose soft cotton kurti laid flat neatly showing minimal delicate neckline embroidery thread detail, airy natural cotton drape, soft pale pink-ivory studio backdrop.',
  ),
  makeSlot(
    'fashionProduct4',
    'fashion',
    'Heavyweight Charcoal Tee',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a heavyweight charcoal black relaxed-fit blank cotton t-shirt with thick ribbed collar laid flat smoothly, crisp folds showing dense knit fabric quality, clean neutral off-white background.',
  ),
  makeSlot(
    'fashionProduct5',
    'fashion',
    'Ivory Gold-Border Saree',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a folded warm ivory half-silk cotton saree featuring a refined subtle metallic gold border, gentle natural sheen in diffused light, warm cream seamless studio background.',
  ),
  makeSlot(
    'fashionProduct6',
    'fashion',
    'Soft Olive Everyday Panjabi',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a soft washed olive-green breathable cotton panjabi tunic laid flat neatly with clean mandarin collar and simple wooden buttons, pale sage-grey studio background.',
  ),
  makeSlot(
    'fashionProduct7',
    'fashion',
    'Pastel Block-Print Three-Piece',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a coordinated pastel mauve and pale sage cotton three-piece kameez, salwar, and airy dupatta neatly folded and layered together with delicate minimal geometric block-print motifs, soft cream background.',
  ),
  makeSlot(
    'fashionProduct8',
    'fashion',
    'Crisp Knit Cotton Polo',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of an ivory off-white knit cotton piqué blank polo shirt with clean button placket and structured collar laid flat neatly, subtle breathable texture, soft light greige studio backdrop.',
  ),
  makeSlot(
    'fashionProduct9',
    'fashion',
    'Dusk Rose Winter Shawl',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a cozy dusk rose brushed cotton-viscose winter shawl softly folded and curled to highlight fluffy texture and neat hand-twisted fringe tassels, pale warm cream background.',
  ),
  makeSlot(
    'fashionProduct10',
    'fashion',
    'Everyday Canvas Tote Bag',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a sturdy blank natural cream heavy cotton canvas tote bag standing upright cleanly with reinforced shoulder straps, minimal stitching detail, zero print, soft sand-white background.',
  ),
  makeSlot(
    'fashionProduct11',
    'fashion',
    'Washed Indigo Linen Shirt',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a relaxed washed indigo blue linen-cotton blank button-down shirt laid flat smoothly with rolled sleeves tab and soft natural wrinkles, crisp light neutral grey background.',
  ),
  makeSlot(
    'fashionProduct12',
    'fashion',
    'Cream Festive Panjabi',
    '1:1',
    'photo',
    'Centered square e-commerce product photo of a warm cream textured jacquard cotton festive panjabi tunic laid flat neatly showing subtle monochrome woven pattern and crisp collar cuffs, light champagne-ivory studio background.',
  ),

  // 3. RESTAURANT (Chular Swad)
  makeSlot(
    'restaurantHero',
    'restaurant',
    'Restaurant Hero Spread',
    '16:9',
    'photo',
    'Appetizing wide editorial food photography spread on a warm rustic wooden table featuring freshly cooked fragrant chicken khichuri bowl, crispy chicken burger, chilled mint lime drink with ice, small bowl of caramel pudding, fresh herbs and ceramic plates, warm golden natural window light, rich crimson-amber accents.',
  ),
  makeSlot(
    'restaurantDish1',
    'restaurant',
    'Smoked Chicken Khichuri',
    '1:1',
    'photo',
    'Appetizing top-45-degree food photo of a ceramic bowl filled with warm golden bhuna khichuri rice topped with spiced roasted chicken piece, crispy fried shallots, sliced fresh cucumber and green chili garnish, soft warm cream tabletop.',
  ),
  makeSlot(
    'restaurantDish2',
    'restaurant',
    'Garlic Butter Rice Bowl',
    '1:1',
    'photo',
    'Appetizing food photo of a fragrant garlic butter rice bowl topped with glossy golden pepper chicken strips, pale herb drizzle sauce, and finely chopped spring onions, clean minimalist ceramic dish on a warm light wood surface.',
  ),
  makeSlot(
    'restaurantDish3',
    'restaurant',
    'Pepper Beef Tehari',
    '1:1',
    'photo',
    'Appetizing food photo of aromatic mustard-oil beef tehari with tender dark spiced beef cubes nestled in fluffy golden-brown spiced rice, garnished with a lime wedge and fresh onion rings, warm matte stoneware plate.',
  ),
  makeSlot(
    'restaurantDish4',
    'restaurant',
    'Golden Egg Fried Rice',
    '1:1',
    'photo',
    'Appetizing food photo of wok-tossed golden egg fried rice mixed with fluffy scrambled egg, sweet corn kernels, and fresh green scallions, served beside crispy fried chicken bites in a clean bowl on soft linen.',
  ),
  makeSlot(
    'restaurantDish5',
    'restaurant',
    'Creamy Chicken Polao',
    '1:1',
    'photo',
    'Appetizing food photo of classic South Asian mild morog polao fragrant basmati rice served with a juicy golden-brown braised chicken leg, half boiled egg, and subtle crispy onion garnish in a white ceramic bowl.',
  ),
  makeSlot(
    'restaurantDish6',
    'restaurant',
    'Crispy Chili Chicken Burger',
    '1:1',
    'photo',
    'Appetizing close-up studio food photo of a gourmet crispy fried chicken burger on a soft toasted sesame bun with crisp green lettuce, melted cheddar slice, and creamy light chili mayo drizzle on a clean ceramic plate.',
  ),
  makeSlot(
    'restaurantDish7',
    'restaurant',
    'Double Cheese Beef Smash',
    '1:1',
    'photo',
    'Appetizing close-up food photo of a juicy double smash beef burger with two seared patties, two glossy melted cheddar cheese slices, crisp pickle coins, and soft golden brioche bun, warm clean restaurant tabletop.',
  ),
  makeSlot(
    'restaurantDish8',
    'restaurant',
    'Smoky BBQ Chicken Bun',
    '1:1',
    'photo',
    'Appetizing close-up food photo of a grilled chicken burger glazed in glossy smoky dark BBQ sauce topped with fresh crunchy cabbage slaw inside a soft toasted golden bun, clean warm studio food styling.',
  ),
  makeSlot(
    'restaurantDish9',
    'restaurant',
    'Classic Egg & Cheese Burger',
    '1:1',
    'photo',
    'Appetizing food photo of a cozy soft butter bun breakfast burger filled with thick fluffy seasoned omelette, melted yellow cheese slice, and hint of honey mustard sauce, warm sunlit neutral surface.',
  ),
  makeSlot(
    'restaurantDish10',
    'restaurant',
    'Naga Crunch Chicken Burger',
    '1:1',
    'photo',
    'Appetizing food photo of an extra-crispy crunchy chicken burger coated in vibrant glossy red-orange chili glaze balanced with cool white herb ranch sauce and crisp lettuce on a toasted brioche bun.',
  ),
  makeSlot(
    'restaurantDish11',
    'restaurant',
    'Mint Lime Cooler',
    '1:1',
    'photo',
    'Refreshing food photography of a tall clear glass filled with sparkling mint lime cooler, crystal ice cubes, fresh crushed mint sprigs, bright lime wheel garnish, condensation droplets on glass, bright airy pastel green background.',
  ),
  makeSlot(
    'restaurantDish12',
    'restaurant',
    'House Spiced Borhani',
    '1:1',
    'photo',
    'Refreshing food photo of a chilled pale cream-green spiced yogurt borhani drink served in a minimalist clear tumbler glass topped with a delicate mint leaf and tiny pinch of roasted cumin speckle, soft neutral surface.',
  ),
  makeSlot(
    'restaurantDish13',
    'restaurant',
    'Cold Choco Shake',
    '1:1',
    'photo',
    'Appetizing beverage photo of a creamy cold iced chocolate milk shake in a clear straight glass with glossy dark cocoa swirl along the inside wall and fine cocoa dusting on top, warm clean cream backdrop.',
  ),
  makeSlot(
    'restaurantDish14',
    'restaurant',
    'Sweet Mango Lassi',
    '1:1',
    'photo',
    'Refreshing beverage photo of a thick golden-yellow sweet mango lassi yogurt smoothie in a clear glass garnished with two tiny fresh mango cubes and a green mint tip, bright sunlit cream table.',
  ),
  makeSlot(
    'restaurantDish15',
    'restaurant',
    'Chilled Rose Milk',
    '1:1',
    'photo',
    'Appetizing beverage photo of a chilled pastel blush-pink rose milk drink in a tall clear glass showing suspended tiny soaked basil seeds and delicate dried rose petal garnish on top, clean soft ivory surface.',
  ),
  makeSlot(
    'restaurantDish16',
    'restaurant',
    'Caramel Egg Pudding',
    '1:1',
    'photo',
    'Appetizing dessert photo of a silky smooth unmolded golden caramel egg pudding custard square glistening with rich amber caramel glaze pooling neatly on a simple white porcelain dessert plate.',
  ),
  makeSlot(
    'restaurantDish17',
    'restaurant',
    'Rich Cocoa Brownie',
    '1:1',
    'photo',
    'Appetizing dessert photo of a thick dark chocolate fudge brownie square with glossy crackly top and tender moist crumb center resting on a small ceramic plate with a few fine cocoa crumbs.',
  ),
  makeSlot(
    'restaurantDish18',
    'restaurant',
    'Chilled Cardamom Firni',
    '1:1',
    'photo',
    'Appetizing dessert photo of chilled creamy white milk-and-rice firni served in a small rustic terracotta clay cup garnished with finely slivered green pistachios and delicate saffron strands.',
  ),
  makeSlot(
    'restaurantDish19',
    'restaurant',
    'Creamy Sweet Doi',
    '1:1',
    'photo',
    'Appetizing dessert photo of thick velvety lightly caramelized sweet doi yogurt set inside a small smooth traditional clay cup, clean cream background with gentle soft daylight and wooden spoon resting beside it.',
  ),
  makeSlot(
    'restaurantDish20',
    'restaurant',
    'Berry Cream Cupcake',
    '1:1',
    'photo',
    'Appetizing dessert photo of a single fluffy vanilla sponge cupcake in a plain cream paper liner topped with a neat swirl of pastel pink strawberry buttercream frosting and half fresh berry garnish.',
  ),

  // 4. GYM (Dom Fitness)
  makeSlot(
    'gymHero',
    'gym',
    'Gym Interior Hero',
    '16:9',
    'photo',
    'Sleek modern boutique strength and conditioning gym interior with matte black dumbbells on a tidy rack, steel squat rack, soft charcoal rubber flooring, subtle warm energetic orange linear LED accent lighting along dark architectural walls, crisp athletic editorial mood, completely empty of people.',
  ),
  makeSlot(
    'gymTrainer1',
    'gym',
    'Trainer — Rafiq Hasan (Avatar)',
    '1:1',
    'illustration',
    'Friendly male strength coach wearing a simple dark charcoal athletic crewneck shirt with subtle orange collar trim, confident warm smile, short neat dark hair, dark slate background with muted warm orange geometric circle accent.',
  ),
  makeSlot(
    'gymTrainer2',
    'gym',
    'Trainer — Nadia Karim (Avatar)',
    '1:1',
    'illustration',
    'Friendly female cardio fitness coach wearing a sporty slate-black jacket with subtle peach-orange accent line, upbeat cheerful expression, neat ponytail, dark charcoal background with soft amber glow shape.',
  ),
  makeSlot(
    'gymTrainer3',
    'gym',
    'Trainer — Tanvir Ahmed (Avatar)',
    '1:1',
    'illustration',
    'Friendly male functional training coach wearing a clean dark graphite athletic tee, approachable calm smile, neat short beard, dark charcoal background with subtle orange diagonal accent.',
  ),
  makeSlot(
    'gymTrainer4',
    'gym',
    'Trainer — Farhana Islam (Avatar)',
    '1:1',
    'illustration',
    'Friendly female mobility and core instructor wearing a clean muted slate-navy workout top, gentle relaxed smile, soft dark hair, dark charcoal background with warm coral-orange rounded arc accent.',
  ),

  // 5. CLINIC (Swosti Care)
  makeSlot(
    'clinicHero',
    'clinic',
    'Clinic Reception & Care Space',
    '16:9',
    'photo',
    'Calm, bright modern healthcare clinic interior lounge with soft white curved walls, light oak wood desk, potted indoor greenery, spotless glass partitions, pale sky-blue and teal serene accents, warm natural daylight streaming through large windows, peaceful and hygienic, empty of people.',
  ),
  makeSlot(
    'clinicDoctor1',
    'clinic',
    'Doctor — Dr. Tareq Mahmud (Avatar)',
    '1:1',
    'illustration',
    'Friendly male general physician wearing a crisp white coat over a calm sky-blue collared shirt with a simple stethoscope around shoulders, reassuring gentle smile, soft light-blue pastel background.',
  ),
  makeSlot(
    'clinicDoctor2',
    'clinic',
    'Doctor — Dr. Farida Sultana (Avatar)',
    '1:1',
    'illustration',
    'Friendly female pediatrician wearing a crisp white medical coat over a soft teal scarf and top with a minimalist stethoscope, warm caring expression, soft pale aqua pastel background.',
  ),
  makeSlot(
    'clinicDoctor3',
    'clinic',
    'Doctor — Dr. Samira Rahman (Avatar)',
    '1:1',
    'illustration',
    'Friendly female women’s health doctor wearing a neat white medical coat over a gentle slate-blue blouse with minimal glasses and stethoscope, calm welcoming smile, soft pale ice-blue background.',
  ),
  makeSlot(
    'clinicDoctor4',
    'clinic',
    'Doctor — Dr. Imran Karim (Avatar)',
    '1:1',
    'illustration',
    'Friendly male dentist wearing neat pale royal-blue medical scrubs and subtle crisp coat lapel, cheerful trustworthy smile, soft clean powder-blue pastel background.',
  ),

  // 6. AGENCY (Ruprekha Studio)
  makeSlot(
    'agencyHero',
    'agency',
    'Agency Studio Desk Hero',
    '16:9',
    'photo',
    'Minimalist creative design studio workspace shot from an elevated clean angle featuring a sleek matte laptop displaying abstract geometric wireframes without text, color swatch cards in deep navy and teal, ceramic coffee cup, architectural sketchbook and pen on a pale oak table with dramatic calm daylight shadows.',
  ),
  makeSlot(
    'agencyWork1',
    'agency',
    'Advisory Firm Portal Case',
    '16:9',
    'photo',
    'Clean overhead studio showcase of a sleek silver laptop on a cool slate desk displaying an abstract minimalist multi-column corporate layout grid composed purely of navy, off-white, and subtle teal blocks with zero readable text.',
  ),
  makeSlot(
    'agencyWork2',
    'agency',
    'Minimal Brand System Case',
    '16:9',
    'photo',
    'Refined flat-lay stationery showcase of blank textured cotton paper cards, teal and deep navy Pantone-style color chips, dark ceramic tray, and brushed metal ruler arranged cleanly on a pale stone surface with soft shadows.',
  ),
  makeSlot(
    'agencyWork3',
    'agency',
    'Craft Goods Storefront Case',
    '16:9',
    'photo',
    'Minimalist art-directed showcase of a blank tablet resting on a warm travertine block next to a handmade matte ceramic vase and dried eucalyptus leaf, serene editorial navy and teal muted mood, clean negative space.',
  ),
  makeSlot(
    'agencyWork4',
    'agency',
    'Quarterly Growth Plan Case',
    '16:9',
    'photo',
    'Clean architectural studio desk still life featuring translucent frosted acrylic bar blocks arranged in an ascending geometric growth sculpture on a deep navy matte surface lit softly with calm sea-teal rim light.',
  ),
  makeSlot(
    'agencyWork5',
    'agency',
    'Client Inquiry Hub Case',
    '16:9',
    'photo',
    'Sleek abstract studio composition of floating layered frosted glass cards and subtle dark navy rounded tiles illuminated by gentle teal ambient backlighting, calm modern productivity aesthetic.',
  ),
  makeSlot(
    'agencyWork6',
    'agency',
    'Single-Page Product Launch Case',
    '16:9',
    'photo',
    'Minimalist studio photography of a blank matte cream hardcover lookbook beside a modern smartphone screen angled cleanly on deep slate stone, crisp daylight beam and soft teal shadow accent.',
  ),
  makeSlot(
    'agencyTeam1',
    'agency',
    'Team — Nadia Rahman (Avatar)',
    '1:1',
    'illustration',
    'Friendly female creative director wearing a sleek dark navy turtleneck with subtle teal geometric earrings, thoughtful confident smile, soft cool mist-grey background with navy circular accent.',
  ),
  makeSlot(
    'agencyTeam2',
    'agency',
    'Team — Tanvir Hasan (Avatar)',
    '1:1',
    'illustration',
    'Friendly male frontend developer wearing minimal thin round glasses and a clean teal collared crewneck sweater, relaxed upbeat smile, pale cool ice-grey background.',
  ),
  makeSlot(
    'agencyTeam3',
    'agency',
    'Team — Mehjabin Islam (Avatar)',
    '1:1',
    'illustration',
    'Friendly female content strategist wearing a neat slate-blue blazer over a crisp ivory top, warm approachable smile, calm soft dove-grey background with pale teal shape.',
  ),
  makeSlot(
    'agencyTeam4',
    'agency',
    'Team — Rafiqul Alam (Avatar)',
    '1:1',
    'illustration',
    'Friendly male project coordinator wearing a crisp white shirt under a muted teal cardigan, steady reassuring smile, clean light cool-slate pastel background.',
  ),

  // 7. PERSONAL BRAND (Anik Chowdhury)
  makeSlot(
    'personalAvatar',
    'personal',
    'Personal Portrait — Anik (Avatar)',
    '4:5',
    'illustration',
    'Friendly modern illustrated avatar portrait of a calm South Asian male independent business consultant wearing stylish minimalist glasses and a deep violet-indigo casual blazer over a soft off-white tee, warm approachable smile, clean soft lavender background with subtle violet rounded organic shape.',
  ),
  makeSlot(
    'personalWork1',
    'personal',
    'Freelancer Pricing Reset Case',
    '16:9',
    'photo',
    'Clean overhead minimalist flat-lay of three neatly stacked matte ivory wooden pricing blocks of ascending height next to a brass pen and blank open notebook on a soft lavender-tinted desk surface, crisp daylight.',
  ),
  makeSlot(
    'personalWork2',
    'personal',
    '30-Day Content Calendar Case',
    '16:9',
    'photo',
    'Minimalist overhead studio photo of a clean grid of blank cream square sticky notes neatly organized in neat rows on a pale lilac-grey desk with a muted violet ceramic mug beside it, calm organized vibe.',
  ),
  makeSlot(
    'personalWork3',
    'personal',
    'Simple Inquiry Tracker Case',
    '16:9',
    'photo',
    'Clean modern desk still life of a sleek blank tablet resting beside tidy pastel violet index tabs, a minimalist fountain pen, and soft potted plant shadow on a crisp white table.',
  ),

  // 8. COACHING CENTER (Alo Pathshala)
  makeSlot(
    'coachingHero',
    'coaching',
    'Coaching Study & Classroom Hero',
    '16:9',
    'photo',
    'Warm inspiring modern study library table scene with neatly stacked blank hardcover textbooks, open lined notebook, wooden pencil cup, small brass desk lamp glowing warmly, deep forest-green painted wall backdrop with soft golden morning window light, calm focused academic mood, empty of people.',
  ),
  makeSlot(
    'coachingTeacher1',
    'coaching',
    'Teacher — Kamrul Hasan (Avatar)',
    '1:1',
    'illustration',
    'Friendly male mathematics teacher wearing minimalist glasses and a neat forest-green button-down shirt, calm patient smile, soft warm parchment-cream pastel background.',
  ),
  makeSlot(
    'coachingTeacher2',
    'coaching',
    'Teacher — Nusrat Jahan (Avatar)',
    '1:1',
    'illustration',
    'Friendly female English teacher wearing a warm amber-ochre scarf over a neat dark green kurta, encouraging welcoming smile, soft pale warm cream background.',
  ),
  makeSlot(
    'coachingTeacher3',
    'coaching',
    'Teacher — Sajib Ahmed (Avatar)',
    '1:1',
    'illustration',
    'Friendly male physics teacher wearing a smart dark emerald polo shirt with subtle collar detail, thoughtful cheerful smile, soft light sage-cream pastel background.',
  ),
  makeSlot(
    'coachingTeacher4',
    'coaching',
    'Teacher — Tanjila Akter (Avatar)',
    '1:1',
    'illustration',
    'Friendly female chemistry teacher wearing neat round glasses and a sage-green blazer over an ivory top, approachable warm smile, soft pale mint-cream pastel background.',
  ),
  makeSlot(
    'coachingTeacher5',
    'coaching',
    'Teacher — Mahfuz Rahman (Avatar)',
    '1:1',
    'illustration',
    'Friendly male IELTS instructor wearing a tidy warm tan sweater vest over a crisp white shirt, confident encouraging smile, soft cream-sand pastel background.',
  ),
  makeSlot(
    'coachingTeacher6',
    'coaching',
    'Teacher — Rina Chowdhury (Avatar)',
    '1:1',
    'illustration',
    'Friendly female ICT and computer teacher wearing a neat muted forest-green top with crisp ivory scarf, bright friendly smile, soft pale sage-ivory pastel background.',
  ),

  // 9. PORTFOLIO CARD PREVIEWS (Home & /portfolio browser frame)
  makeSlot(
    'portfolioHoney',
    'portfolio',
    'Portfolio Preview — Honey',
    '16:9',
    'photo',
    'Wide sunlit editorial composition showcasing an unbranded clear glass jar of golden wildflower honey, wooden dipper dripping honey, and beeswax comb on a warm cream rustic table with soft sage botanical shadows, rich amber-gold artisanal food store mood.',
  ),
  makeSlot(
    'portfolioFashion',
    'portfolio',
    'Portfolio Preview — Fashion',
    '16:9',
    'photo',
    'Wide editorial boutique showcase of neatly draped blush pink muslin saree fabric, folded charcoal linen panjabi, and ivory woven textile arranged artfully on pale plaster risers with soft natural shadows, quiet modern South Asian fashion mood.',
  ),
  makeSlot(
    'portfolioGym',
    'portfolio',
    'Portfolio Preview — Gym',
    '16:9',
    'photo',
    'Wide moody athletic studio showcase featuring matte black dumbbells, kettlebells, and steel gym frame on dark charcoal flooring illuminated by warm subtle orange linear accent light, sleek modern fitness club aesthetic.',
  ),
  makeSlot(
    'portfolioClinic',
    'portfolio',
    'Portfolio Preview — Clinic',
    '16:9',
    'photo',
    'Wide airy bright healthcare clinic reception desk scene with smooth white architectural surfaces, light wood accents, calm sky-blue and teal tones, and indoor greenery in soft daylight, reassuring clean medical aesthetic.',
  ),
  makeSlot(
    'portfolioAgency',
    'portfolio',
    'Portfolio Preview — Agency',
    '16:9',
    'photo',
    'Wide modern creative studio desk overview with sleek silver laptop, blank stationery swatches in deep navy and teal, ceramic espresso cup, and minimalist architectural blocks in calm directional light.',
  ),
  makeSlot(
    'portfolioRestaurant',
    'portfolio',
    'Portfolio Preview — Restaurant',
    '16:9',
    'photo',
    'Wide appetizing restaurant overhead table spread showing fragrant chicken khichuri bowl, crispy toasted burger, bright mint lime cooler glass with ice, and golden caramel pudding on warm wood with natural warm lighting.',
  ),
  makeSlot(
    'portfolioPersonal',
    'portfolio',
    'Portfolio Preview — Personal Brand',
    '16:9',
    'photo',
    'Wide clean modern desk aesthetic with blank open planning notebook, sleek matte tablet, subtle violet-tinted ceramic mug, brass pen, and soft sunlight shadows across an airy white workspace.',
  ),
  makeSlot(
    'portfolioCoaching',
    'portfolio',
    'Portfolio Preview — Coaching',
    '16:9',
    'photo',
    'Wide warm study desk composition featuring neat stacks of blank forest-green and amber hardcover books, open crisp notebook, wooden pencil cup, and soft glowing brass lamp beside a leafy plant in morning light.',
  ),
];
