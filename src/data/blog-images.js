// AI image library for blog articles.
//
// RULES (owner's standing instruction):
//  - Article covers are GENERATED images, never quarry photos and never
//    photos reused from the site. A quarry slab next to an article about
//    choosing material reads as a product ad, not an editorial illustration.
//  - Before generating anything, check this library: if an image already
//    fits the topic, REUSE it. Generate only when nothing fits.
//  - Every generated image is registered here, so the next article on the
//    same topic reuses instead of regenerating.
//
// SHAPE
//   slug      unique library key, used as the filename in /images/blog-ai/
//   file      path served by the site
//   scene     what is depicted, in Arabic — this is the alt text
//   prompt    the English prompt that produced it, kept so an image can be
//             regenerated or refined later with the same intent
//   topics    keywords an article is matched against when deciding reuse
//   usedBy    post slugs that currently use this image ("" = unused)
//
// Adding an image: append an entry and copy the file into
// public/images/blog-ai/<slug>.jpg — see scripts/blog_image_match.py.

export const BLOG_AI_DIR = '/images/blog-ai/';

export const BLOG_AI_IMAGES = [
  {
    "slug": "stone-handover-inspection",
    "file": "/images/blog-ai/stone-handover-inspection.jpg",
    "scene": "مهندس موقع يفحص لوح حجر على واجهة مكسوة حديثاً بطرق المطرقة مع مقاول يشاهد",
    "prompt": "Editorial documentary photograph: a Saudi site engineer in a beige hard hat and a contractor in a white thobe inspecting a freshly clad natural stone villa facade, the engineer tapping a stone slab with the handle of a small hammer and marking a joint with a pencil, beige limestone wall with clean horizontal joints, bright morning light, no text, no logos, no watermark",
    "topics": ["فحص التركيب", "تسليم", "عيوب", "استلام"],
    "usedBy": ["stone-installation-handover-checklist"]
  },
  {
    "slug": "stone-contractor-contract",
    "file": "/images/blog-ai/stone-contractor-contract.jpg",
    "scene": "مقاول يسلم عقداً مطبوعاً لمهندس موقع أمام واجهة فيلا مكسوة بالحجر الطبيعي مع ألواح حجر مكدسة",
    "prompt": "Editorial documentary photograph: a Saudi contractor in a white thobe handing a printed contract on a clipboard to a site engineer wearing a beige hard hat, standing in front of a villa facade partly clad in beige natural stone with visible joints, stacked stone slabs and a wooden trestle nearby, warm late-morning light, shallow depth of field, no text, no logos, no watermark",
    "topics": ["مقاول حجر", "عقد", "دفعات", "ضمان"],
    "usedBy": ["stone-contractor-contract-terms"]
  },
  {
    "slug": "facade-installation-schedule",
    "file": "/images/blog-ai/facade-installation-schedule.jpg",
    "scene": "صورة من مشروع حقيقي لواجهة مبنى أثناء تكسيتها بالحجر الأبيض على سقالة معدنية",
    "prompt": "Project photograph of a villa facade under natural stone cladding on steel scaffolding, workers on the scaffold, cut stone panels stacked on the ground, daylight.",
    "topics": [
      "تركيب الحجر",
      "سقالة",
      "واجهة"
    ],
    "usedBy": [
      "stone-facade-installation-schedule-cost"
    ]
  },
  {
    "slug": "stone-entrance-columns",
    "file": "/images/blog-ai/stone-entrance-columns.jpg",
    "scene": "صورة توضيحية مولدة لمدخل فيلا سعودية بعمودين مكسوين بالحجر البيج وتاجين منقوشين وكورنيش علوي",
    "prompt": "Editorial architecture photograph of a modern Saudi villa entrance in beige natural stone: two stone-clad columns with simple carved capitals framing a tall dark wooden door, a projecting stone cornice above, clean pavement, warm morning light, no people, no text, no logos.",
    "topics": [
      "مدخل فيلا",
      "أعمدة حجرية",
      "واجهة"
    ],
    "usedBy": [
      "stone-villa-entrance-columns-cost"
    ]
  },
  {
    "slug": "stone-retaining-wall",
    "file": "/images/blog-ai/stone-retaining-wall.jpg",
    "scene": "صورة توضيحية مولدة لجدار ساند منخفض مكسو بحجر بيج في حوش فيلا سعودية مع غطاء حجري مسطح",
    "prompt": "Editorial architecture photograph of a low garden retaining wall clad in beige natural stone blocks in a modern Saudi villa courtyard, wall about two metres high with a flat stone coping, sandy soil and young palm planting behind, clean horizontal joints, warm late-afternoon light, no people, no text, no logos.",
    "topics": [
      "جدار ساند",
      "حجر",
      "حوش"
    ],
    "usedBy": [
      "stone-retaining-wall-cost-saudi"
    ]
  },
  {
    "slug": "stone-window-frames",
    "file": "/images/blog-ai/stone-window-frames.jpg",
    "scene": "صورة توضيحية مولدة لواجهة فيلا سعودية بحجر بيج ونافذة يحيط بها إطار حجري بارز بعتب بارز",
    "prompt": "Editorial architecture photograph of a modern Saudi villa facade in beige natural stone, showing a large window framed by a projecting carved stone surround with a protruding sill, clean joints, palm shadow, warm daylight, no people, no text, no logos.",
    "topics": [
      "إطار نافذة",
      "حجر",
      "واجهة"
    ],
    "usedBy": [
      "stone-window-surrounds-cost-saudi"
    ]
  },
  {
    "slug": "outdoor-kitchen-stone",
    "file": "/images/blog-ai/outdoor-kitchen-stone.jpg",
    "scene": "صورة توضيحية مولدة لمطبخ خارجي في حوش فيلا سعودية بسطح حجر داكن وشواية مدمجة وجدار مكسو بحجر بيج",
    "prompt": "Editorial architecture photograph of an outdoor courtyard kitchen at a modern Saudi villa: a built-in polished dark basalt stone counter with a stainless steel built-in grill, warm beige natural stone cladding on the wall behind, simple clay pots with herbs at the edge, soft late-afternoon daylight, shallow depth of field, no people, no text, no logos.",
    "topics": [
      "مطبخ خارجي",
      "حوش",
      "شواية",
      "حجر طبيعي"
    ],
    "usedBy": [
      "outdoor-kitchen-stone-cost-saudi"
    ]
  },
  {
    "slug": "villa-facade-budget",
    "file": "/images/blog-ai/villa-facade-budget.jpg",
    "scene": "صورة توضيحية مولدة لواجهة فيلا سعودية حديثة مكسوة بحجر طبيعي بيج بفواصل رأسية منتظمة وظل نخلة على الجدار",
    "prompt": "Editorial architecture photograph of a modern Saudi villa facade partly clad in beige natural stone with a clean vertical joint pattern, scaffolding-free view, palm shadow on the wall, daylight, no people, no text, no logos.",
    "topics": [
      "واجهة فيلا",
      "ميزانية",
      "حجر طبيعي"
    ],
    "usedBy": [
      "villa-facade-stone-budget-300m"
    ]
  },
  {
    "slug": "stone-shopfront-saudi",
    "file": "/images/blog-ai/stone-shopfront-saudi.jpg",
    "scene": "صورة توضيحية مولدة لواجهة محل تجاري حديث في شارع سعودي مكسوة بألواح حجر طبيعي بيج حول واجهة زجاجية كبيرة",
    "prompt": "Editorial photograph of a modern retail shopfront in a Saudi city street clad in warm beige natural stone panels around a large glass window and dark signage band, clean pavement in front, daylight, no people, no text, no logos.",
    "topics": [
      "واجهة محل",
      "حجر تجاري",
      "تكسية"
    ],
    "usedBy": [
      "stone-shopfront-cost-saudi"
    ]
  },
  {
    "slug": "basalt-outdoor-floor",
    "file": "/images/blog-ai/basalt-outdoor-floor.jpg",
    "scene": "صورة توضيحية مولدة لممر خارجي في فيلا سعودية مرصوف بألواح بازلت رمادية داكنة مقابل جدار حجري كريمي",
    "prompt": "Editorial photograph of a Saudi villa outdoor walkway paved with dark grey basalt slabs in a regular pattern, contrasting with cream limestone wall cladding, clean joints, daylight, a small drain channel visible at the edge, no people, no text, no logos.",
    "topics": [
      "بازلت",
      "أرضيات خارجية",
      "ممرات"
    ],
    "usedBy": [
      "basalt-outdoor-flooring-saudi"
    ]
  },
  {
    "slug": "stone-column-cladding",
    "file": "/images/blog-ai/stone-column-cladding.jpg",
    "scene": "صورة توضيحية مولدة لمدخل فيلا سعودية بعمودين مكسوين بحجر طبيعي كريمي بفواصل منتظمة وقاعدة حجرية داكنة",
    "prompt": "Editorial architecture photograph of a Saudi villa entrance with two square columns clad in cream natural stone tiles with visible joints and a thin darker stone base, warm daylight, clean landscaping at the bottom of the frame, no people, no text, no logos.",
    "topics": [
      "أعمدة",
      "تكسية",
      "حجر طبيعي"
    ],
    "usedBy": [
      "stone-column-cladding-cost"
    ]
  },
  {
    "slug": "marble-staircase-saudi",
    "file": "/images/blog-ai/marble-staircase-saudi.jpg",
    "scene": "صورة توضيحية مولدة لدرج فيلا حديث مكسو بالرخام الكريمي مع نائمة رخامية وحافة مستقيمة ودرابزين معدني بسيط",
    "prompt": "Editorial interior photograph of a modern villa staircase clad in cream marble treads with a slim stone riser and a simple metal handrail, daylight from a side window, clean joints, no people, no text, no logos.",
    "topics": [
      "درج",
      "رخام",
      "عدد الدرجات"
    ],
    "usedBy": [
      "marble-staircase-cost-saudi"
    ]
  },
  {
    "slug": "bathroom-stone-medina",
    "file": "/images/blog-ai/bathroom-stone-medina.jpg",
    "scene": "صورة توضيحية مولدة لجدار مغسلة في حمام حديث مكسو بألواح حجر طبيعي بعروق ظاهرة مع رف حجري ومرآة",
    "prompt": "Editorial interior photograph of a modern Saudi bathroom vanity wall clad in large natural stone tiles with visible veining, a stone shelf and a mirror above, matte honed finish, warm neutral lighting, a floor drain detail at the bottom of the frame, no people, no text, no logos.",
    "topics": [
      "حمامات",
      "حجر طبيعي",
      "مقاومة الماء"
    ],
    "usedBy": [
      "bathroom-stone-guide-saudi"
    ]
  },
  {
    "slug": "stone-thickness-samples",
    "file": "/images/blog-ai/stone-thickness-samples.jpg",
    "scene": "صورة توضيحية مولدة لثلاث شرائح حجر طبيعي بسماكات مختلفة تقف على طاولة عمل وتُظهر حواف القص",
    "prompt": "Editorial studio photograph of three natural stone slabs standing upright side by side on a workbench, showing cut edges of increasing thickness from about two to four centimetres, cream limestone and grey basalt tones, soft directional light, shallow depth of field, no people, no text, no logos.",
    "topics": [
      "سماكة الحجر",
      "مقاسات",
      "تركيب"
    ],
    "usedBy": [
      "stone-thickness-guide-saudi"
    ]
  },
  {
    "slug": "courtyard-stone-paving-saudi",
    "file": "/images/blog-ai/courtyard-stone-paving-saudi.jpg",
    "scene": "صورة توضيحية مولدة لفناء فيلا سعودي مرصوف بألواح حجر جيري كريمي مع شريط حجر داكن يحدد المحيط",
    "prompt": "Editorial architecture photograph of a Saudi villa courtyard paved with natural cream limestone slabs in a regular grid, a darker stone border course framing the paving, a low cream wall and an olive tree at the edge, warm late-afternoon light, clean joints, no people, no text, no logos.",
    "topics": [
      "أرضيات الحوش",
      "حجر طبيعي",
      "رصف"
    ],
    "usedBy": [
      "courtyard-stone-paving-saudi"
    ]
  },
  {
    "slug": "terrazzo-tiles-saudi",
    "file": "/images/blog-ai/terrazzo-tiles-saudi.jpg",
    "scene": "صورة توضيحية مولدة لبلاط تيرازو جاهز بكسر رخام ظاهر داخل الجسم، مع عينتين وقطعة مقلوبة تُظهر الحافة في فناء سعودي",
    "prompt": "Professional architecture editorial photograph in a bright Saudi residential courtyard, close view of genuine cement terrazzo floor tiles with natural marble chips through a warm cream matrix, subtle grid of tight joints. Two loose square samples and one cross-section edge neatly placed on the floor near the center with terrazzo granules visible through the edge, softly lit by daylight. Modern sand-tone walls in background, no text, no people, no flags, no logos.",
    "topics": [
      "تيرازو",
      "بلاط تيرازو",
      "أرضيات"
    ],
    "usedBy": [
      "terrazzo-tiles-prices-saudi"
    ]
  },
  {
    "slug": "flexible-stone-sheets-saudi",
    "file": "/images/blog-ai/flexible-stone-sheets-saudi.jpg",
    "scene": "صورة توضيحية مولدة لعينتين على طاولة: صفيحة رقيقة رمادية بملمس صخري ولوح بيج بمظهر الترافرتين",
    "prompt": "Editorial photograph of a partly curled slate veneer with visible mesh backing beside a beige travertine-look sheet on a workbench in a Saudi design studio. Diffuse daylight, no people or text.",
    "topics": [
      "الحجر المرن",
      "قشرة",
      "صفائح طينية"
    ],
    "usedBy": [
      "flexible-stone-sheets-saudi-prices"
    ]
  },
  {
    "slug": "garden-stone-waterfall",
    "file": "/images/blog-ai/garden-stone-waterfall.jpg",
    "scene": "صورة توضيحية مولدة لشلال حديقة جاهز بملمس صخري داكن وإطار إضاءة دافئ يصب في قاعدة ماء داخل فناء فيلا سعودي بأرض حجرية كريمية",
    "prompt": "Photorealistic editorial architecture photograph of a ready-made artificial-stone garden waterfall about two metres tall in a Saudi villa courtyard: dark grey textured rock face with a slim warm LED strip frame, water sheeting into a rectangular dark basin, cream limestone paving around it, olive tree and a few desert ornamental plants, low cream villa wall behind, warm late-afternoon light, sharp detail, no people, no text, no watermark, no logos",
    "topics": [
      "شلال",
      "نافورة",
      "حديقة",
      "فايبر حجري"
    ],
    "usedBy": [
      "garden-stone-waterfall-cost-saudi"
    ]
  },
  {
    "slug": "doorway-marble-threshold",
    "file": "/images/blog-ai/doorway-marble-threshold.jpg",
    "scene": "صورة توضيحية مولدة لعتبة رخام بيج تفصل بين البلاط والأرضية الخشبية عند باب داخلي",
    "prompt": "Low angle editorial interior photo of cream marble threshold across a Saudi home doorway, between tile and wood floors, no branding.",
    "topics": [
      "عتبة رخام",
      "باب داخلي",
      "فرق منسوب"
    ],
    "usedBy": [
      "marble-door-threshold-saudi-cost"
    ]
  },
  {
    slug: 'marble-mosaic-vanity',
    file: '/images/blog-ai/marble-mosaic-vanity.jpg',
    scene: 'صورة توضيحية مولّدة لجدار مغسلة مكسو بفسيفساء رخامية بنية مع خلاط نحاسي وحوض أبيض',
    prompt: 'Architecture magazine detail of a contemporary Saudi powder room, dark brown natural marble square mosaic splashback with cream veining, brushed brass wall faucet and white ceramic basin, soft daylight and warm ivory plaster, no text or branding.',
    topics: ['موزاييك', 'فسيفساء رخامية', 'جدار المغسلة'],
    usedBy: ['stone-mosaic-vanity-wall-saudi'],
  },
  {
    slug: 'stone-pebbles-garden-bed',
    file: '/images/blog-ai/stone-pebbles-garden-bed.jpg',
    scene: 'صورة توضيحية مولّدة لحوض نباتات مغطى بحصى أبيض مستدير تفصله حافة معدنية عن ممر مرصوف',
    prompt: 'Photorealistic editorial Saudi residential landscape detail, low view of a planted bed covered in rounded white river pebbles, dark metal edging separating loose stones from stable beige stone pavers, olive and desert ornamental plants, cream courtyard wall, gentle sunlight, no lettering.',
    topics: ['حصى الزينة', 'أحواض الزرع', 'حافة الممر'],
    usedBy: ['garden-pebbles-bag-cost-saudi'],
  },
  {
    slug: 'stone-villa-fence',
    file: '/images/blog-ai/stone-villa-fence.jpg',
    scene: 'صورة توضيحية مولّدة لسور فيلا مكسو بحجر طبيعي كريمي وبوابة معدنية سوداء',
    prompt: 'Editorial architecture photograph of a Saudi villa boundary wall clad in warm cream Riyadh limestone with neat horizontal courses, a black metal gate section in the middle, clean paved sidewalk in front, soft morning light, a few desert shrubs along the base, modern residential street in Medina, realistic professional photo, no people, no text.',
    topics: ['سور فيلا', 'حجر الرياض', 'كسوة سور'],
    usedBy: ['stone-villa-fence-cost-saudi'],
  },
  {
    slug: 'stacked-stone-tv-wall',
    file: '/images/blog-ai/stacked-stone-tv-wall.jpg',
    scene: 'صورة توضيحية مولدة لتلفزيون معلق على جدار داخلي مكسو بشرائح حجر طبيعية بدرجات البيج والرمادي',
    prompt: 'Interior editorial architecture photo of a flat-screen television against an ivory and gray natural stacked-stone strip wall, with walnut console and soft side light in a modern Medina living room.',
    topics: ['شرائح الحجر', 'تلفزيون', 'كسوة جدار'],
    usedBy: ['stacked-stone-tv-wall-saudi-prices'],
  },
  {
    slug: 'hashemite-stone-facade-villa',
    file: '/images/blog-ai/hashemite-stone-facade-villa.jpg',
    scene:
      'صورة توضيحية مولدة لواجهة فيلا بحجر كريمي وفني يفحص استواءه بميزان ماء',
    prompt:
      'Editorial architectural photograph of a modern Saudi villa facade clad in warm cream and honey-yellow Hashemite (Jordanian) natural stone blocks with precise masonry joints, a stonemason gloved hand checking joint alignment with a spirit level in the foreground, soft late-afternoon light, clean professional composition, no text, no watermark',
    topics: [
      'حجر كريمي, واجهات, فحص استواء, فيلا',
    ],
    usedBy: ['hashemite-stone-saudi-prices'],
  },
  {
    slug: 'choosing-stone-countertop',
    file: '/images/blog-ai/choosing-stone-countertop.jpg',
    scene:
      'شخص يقارن بين عيّنتي حجر على طاولة معمل، إحداهما رخام والأخرى جرانيت، في مكتب تصميم داخلي',
    prompt:
      'A person comparing two stone samples on a desk in an interior design office, one marble one granite, warm daylight, professional editorial photography, shallow depth of field',
    topics: [
      'اختيار, مقارنة, رخام, جرانيت, سطح العمل, المطبخ',
    ],
    usedBy: [''],
  },
  {
    slug: 'travertine-facade-install',
    file: '/images/blog-ai/travertine-facade-install.jpg',
    scene:
      'رافعة تركّب ألواح ترافرتينو كبيرة على واجهة مبنى حديث، وعامل بمعدات سلامة، عند الغروب',
    prompt:
      'A construction crane installing large travertine facade panels on a modern building, worker in safety gear, golden hour, documentary photography',
    topics: [
      'واجهات, ترافرتينو, تركيب, خارجي, مبنى, رافعة',
    ],
    usedBy: [''],
  },
  {
    slug: 'spec-sheet-measuring',
    file: '/images/blog-ai/spec-sheet-measuring.jpg',
    scene:
      'حجار يقيس سماكة لوح حجر بكالبر رقمي على طاولة عمل مع ورقة مواصفات مطبوعة',
    prompt:
      'A stonemason using a digital caliper to measure the thickness of a stone slab on a workbench with a printed spec sheet, warm workshop light, close-up documentary photography',
    topics: [
      'مواصفات, قياس, سماكة, فحص, ورشة',
    ],
    usedBy: [''],
  },
  {
    slug: 'installation-tapping-check',
    file: '/images/blog-ai/installation-tapping-check.jpg',
    scene:
      'مركّب يطرق بلاطة أرضية كبيرة للتحقق من الفراغات، مستوى وفواصل على القاعدة',
    prompt:
      'An installer tapping a large stone floor tile checking for hollow spots, level and spacers on the subfloor, construction detail photography',
    topics: [
      'مركّب يطرق بلاطة أرضية كبيرة للتحقق من الفراغات، مستوى وفواصل على القاعدة',
    ],
    usedBy: [''],
  },
  {
    slug: 'riyadh-stone-villa',
    file: '/images/blog-ai/riyadh-stone-villa.jpg',
    scene:
      'داخل فيلا حديثة بجدران حجر جيري فاتح وإضاءة بعد الظهر الدافئة',
    prompt:
      'A modern residential villa interior with pale limestone walls and warm afternoon light, architectural interior photography, no people',
    topics: [
      'داخل فيلا حديثة بجدران حجر جيري فاتح وإضاءة بعد الظهر الدافئة',
    ],
    usedBy: [''],
  },
  {
    slug: 'basalt-facade-cladding',
    file: '/images/blog-ai/basalt-facade-cladding.jpg',
    scene:
      'تكسية جدار بازلت داكن على واجهة مبنى حديث، تفاصيل السطح المشقوق، إضاءة يومية',
    prompt:
      'A dark basalt stone wall cladding on a modern building exterior, split-face texture detail, overcast daylight, architectural close-up photography',
    topics: [
      'تكسية جدار بازلت داكن على واجهة مبنى حديث، تفاصيل السطح المشقوق، إضاءة يومية',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-care-routine',
    file: '/images/blog-ai/stone-care-routine.jpg',
    scene:
      'عامل صيانة ينظف أرضية حجر مصقولة كبيرة بممسحة ناعمة وصابون محايد',
    prompt:
      'A maintenance worker cleaning a large polished stone floor with a soft mop and neutral soap, warm interior light, documentary photography',
    topics: [
      'عامل صيانة ينظف أرضية حجر مصقولة كبيرة بممسحة ناعمة وصابون محايد',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-price-factors-medina',
    file: '/images/blog-ai/stone-price-factors-medina.jpg',
    scene:
      'مقاول ورب منزل يراجعان عرض سعر مكتوباً على مكتب مع عيّنات حجر وشريط قياس',
    prompt:
      'A contractor and a homeowner reviewing a written stone quotation on a desk with stone samples and a tape measure, warm office daylight, editorial photography',
    topics: [
      'سعر الحجر, عرض سعر رخام, مقارنة عروض, المدينة المنورة, تكلفة الحجر',
    ],
    usedBy: ['stone-quantity-waste-calculation'],
  },
  {
    slug: 'buying-natural-stone-checklist',
    file: '/images/blog-ai/buying-natural-stone-checklist.jpg',
    scene:
      'يد تقدم عيّنة حجر طبيعي كبيرة لعميل داخل معرض حجر في المدينة المنورة',
    prompt:
      'A shop assistant\'s hands presenting a large natural stone sample tile to a client inside a stone showroom, warm daylight from the side, editorial photography, shallow depth of field',
    topics: [
      'شراء الحجر, عيّنة رخام, معرض حجر, المدينة المنورة, سماكة الألواح',
    ],
    usedBy: ['stone-wholesale-vs-retail-pricing'],
  },
  {
    slug: 'calacatta-marble-guide',
    file: '/images/blog-ai/calacatta-marble-guide.jpg',
    scene:
      'لوح رخام كالاكاتا بعروق رمادية وذهبية داخل مستودع حجر مضاء، ويد تلمع السطح المصقول',
    prompt:
      'A large Calacatta marble slab with grey and gold veining standing in a bright stone warehouse, soft daylight, a hand resting on the polished surface, editorial photography',
    topics: [
      'كالاكاتا, رخام إيطالي, عروق الرخام, الرخام الأبيض, مستودع حجر',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-finishes-guide',
    file: '/images/blog-ai/stone-finishes-guide.jpg',
    scene:
      'ثلاث عيّنات حجر جنباً إلى جنب تُظهر تشطيباً مصقولاً وآخر مطفأً وثالثاً مجروشاً على طاولة ورشة',
    prompt:
      'Three stone sample tiles side by side showing polished, honed and textured finishes on a workshop table, soft daylight, editorial photography, macro detail',
    topics: [
      'تشطيبات الحجر, مصقول, مطفأ, ساندبلاست, عيّنات تشطيب',
    ],
    usedBy: [''],
  },
  {
    slug: 'medina-stone-facade-home-designs',
    file: '/images/blog-ai/medina-stone-facade-home-designs.jpg',
    scene:
      'منظر لواجهات منازل مغشاة بالحجر الطبيعي في حي سكني',
    prompt:
      'A quiet residential street with villas clad in natural stone, a different facade design per house, warm morning sunlight, wide architectural photography, no people, no text',
    topics: [
      'تصاميم واجهات, منازل, حجر طبيعي, المدينة المنورة, واجهات فلل',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facade-annual-maintenance-cleaning',
    file: '/images/blog-ai/stone-facade-annual-maintenance-cleaning.jpg',
    scene:
      'تنظيف واجهة حجرية بفرشاة ناعمة وماء في الشمس',
    prompt:
      'A worker gently washing a natural stone facade with a soft brush and water from ground level, daylight, editorial photography, no text',
    topics: [
      'تنظيف واجهات, صيانة, حجر, فرشاة, حماية',
    ],
    usedBy: [''],
  },
  {
    slug: 'marble-kitchen-acids',
    file: '/images/blog-ai/marble-kitchen-acids.jpg',
    scene:
      'يد تمسح عصير حموض مسكوبا على سطح رخامي كريمي داخل مطبخ بإضاءة نافذة طبيعية، مع إظهار نسيج السطح ولمعته.',
    prompt:
      'Editorial photograph in a kitchen: a hand wiping spilled citrus juice from a creamy marble countertop with a soft cloth, close-up on surface texture and matte finish, natural window light, documentary style, no text or lettering.',
    topics: [
      'رخام المطبخ, تآكل الرخام, عزل الرخام, صقل الرخام, عناية يومية',
    ],
    usedBy: [''],
  },
  {
    slug: 'guest-washbasin-marble',
    file: '/images/blog-ai/guest-washbasin-marble.jpg',
    scene:
      'زاوية مغسل ضيافة ضيقة في منزل بالمدينة المنورة مع حوض رخام دائري على كونسول بسيط',
    prompt:
      'A narrow guest washbasin corner in a bright Medina home, a round marble basin on a simple console, warm side light from a window highlighting the stone veins, editorial interior photography',
    topics: [
      'مغاسل ضيافة, رخام الضيافة, حوض صغير, المدينة المنورة, تصميم داخلي',
    ],
    usedBy: [''],
  },
  {
    slug: 'granite-vs-travertine-vs-limestone-facades',
    file: '/images/blog-ai/granite-vs-travertine-vs-limestone-facades.jpg',
    scene:
      'ثلاث عيّنات حجر للواجهات معروضة تحت الشمس للمقارنة بينها',
    prompt:
      'Three large facade stone slabs leaning against a wall in a stone yard, grey granite beige travertine and pale limestone, soft daylight, editorial photography, no people, no text',
    topics: [
      'مقارنة, جرانيت, ترافرتينو, حجر جيري, واجهات, عينات',
    ],
    usedBy: [''],
  },
  {
    slug: 'sandstone-facades-cladding',
    file: '/images/blog-ai/sandstone-facades-cladding.jpg',
    scene:
      'نجار حجر يثبّت لوح حجر رملي مشطوف على واجهة فيلا بيديه ومطرقة مطاطية، وعامل آخر يفحص الاستواء بخيط، وغبار القطع في الضوء.',
    prompt:
      'Editorial scene: a mason carefully setting a rough-hewn sandstone panel onto a villa facade with a rubber mallet, a second worker checking alignment with a string line, dust from cutting visible in daylight, close-up of stone texture and shadow, no text',
    topics: [
      'واجهات حجر رملي, تثبيت الحجر, عزل الحجر, واجهات فلل, المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facade-fixing-systems',
    file: '/images/blog-ai/stone-facade-fixing-systems.jpg',
    scene:
      'نجار حجر يركّب كلبًا من معدن مقاوم للصدأ في حافة لوح حجر جيري على سقالة، وعامل يثبت اللوح، وميزان ماء في المقدمة وغبار في ضوء النهار.',
    prompt:
      'Editorial scene: a stonemason fastening a stainless steel anchor bracket to the edge of a limestone panel on a scaffold, a helper holding the panel steady, level in the foreground, dust particles in warm daylight, close-up of the fixing detail, no text',
    topics: [
      'تثبيت الحجر, كلاليب معدنية, تركيب الواجهات, فواصل الحجر, المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-stain-removal',
    file: '/images/blog-ai/stone-stain-removal.jpg',
    scene:
      'يدان تضعان عجينة امتصاص بيضاء على بقعة زيتية داكنة في سطح رخامي داخل مطبخ بإضاءة دافئة.',
    prompt:
      'Editorial photograph: hands applying a thick off-white poultice paste on a dark oil stain on a marble countertop, plastic film at the side, close-up of working hands in warm kitchen light, documentary style, no text or lettering.',
    topics: [
      'تنظيف الرخام, بقع زيتية, ضمادة امتصاص, عزل الرخام, صقل الرخام',
    ],
    usedBy: [''],
  },
  {
    slug: 'hotel-stone-sinks-medina',
    file: '/images/blog-ai/hotel-stone-sinks-medina.jpg',
    scene:
      'فريق صيانة يفحص صفاً من المغاسل الحجرية في حمام فندق قيد التأثيث بالمدينة المنورة',
    prompt:
      'A maintenance team inspecting a row of stone washbasins in a hotel bathroom under renovation in Medina, tools on a towel, daylight from an open window, editorial photography',
    topics: [
      'مغاسل فنادق, رخام المدينة المنورة, صيانة المغاسل, حوض فندقي, توريد حجر',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facade-cost-factors',
    file: '/images/blog-ai/stone-facade-cost-factors.jpg',
    scene:
      'مهندس ومقاول يراجعان نماذج حجر لواجهة على طاولة في مكتب موقع بناء بالمدينة المنورة، مع مقياس سماكة ومخطط واجهة على الطاولة، وضوء النهار من النافذة.',
    prompt:
      'Editorial scene: an architect and a contractor reviewing stone cladding samples on a table at a construction site office, calipers and a thickness gauge beside the samples, drawing of a facade elevation on the table, daylight through a window, no text',
    topics: [
      'تكلفة واجهات الحجر, سماكة الحجر, قطع الحجر, ميزانية الواجهة, المدينة المنورة',
    ],
    usedBy: ['stone-prices-january-2027-changes'],
  },
  {
    slug: 'natural-marble-washbasins',
    file: '/images/blog-ai/natural-marble-washbasins.jpg',
    scene:
      'يد نحّات حجر تلمّع الجزء الداخلي لمغسل رخام دائري في ورشة عمل مع ضوء جانبي',
    prompt:
      'A stonemason\'s hands polishing the interior of a round natural marble vessel sink in a workshop, water flowing over the stone, side daylight through a window, editorial photography, shallow depth of field',
    topics: [
      'مغاسل رخام',
      'أحواض حمام',
      'تشطيب الحجر',
      'المدينة المنورة',
      'ورشة حجر',
      'سماكة الألواح',
    ],
    usedBy: [''],
  },
  {
    slug: 'facade-slab-thickness-20-30-50mm',
    file: '/images/blog-ai/facade-slab-thickness-20-30-50mm.jpg',
    scene:
      'قياس سماكة لوح حجر بفركار على طاولة عمل قبل تجهيز واجهة',
    prompt:
      'Three natural stone wall panels of different thicknesses standing side by side in a stone workshop, a caliper measuring the panel edge, diffused daylight, editorial photography, no text',
    topics: [
      'سماكة ألواح',
      'قياس',
      'واجهات',
      'حجر',
      'مصنع',
    ],
    usedBy: [''],
  },
  {
    slug: 'villa-facades-medina',
    file: '/images/blog-ai/villa-facades-medina.jpg',
    scene:
      'مهندس على سقالة منخفضة يراجع واجهة فيلا مكتملة في المدينة المنورة مكسوة بحجر طبيعي متعدد الدرجات، يشرح بيده استواء الصفوف وعامل يحمل ميزان ماء على الحائط.',
    prompt:
      'Editorial scene: an architect standing on a low scaffold reviewing the facade of a completed Medina villa clad in mixed-tone natural stone, gesturing to the stone course alignment while a worker holds a level against the wall, late afternoon light, no text',
    topics: [
      'واجهات منازل',
      'المدينة المنورة',
      'حجر طبيعي',
      'تصميم واجهات',
      'تشطيب خارجي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facades-complete-selection-guide',
    file: '/images/blog-ai/stone-facades-complete-selection-guide.jpg',
    scene:
      'واجهة فيلا حديثة مغشاة بألواح ترافرتينو فاتحة تحت شمس المدينة المنورة',
    prompt:
      'Modern villa facade clad in large light beige travertine stone panels, bright direct sunlight, clear joints between stone slabs, architectural editorial photography',
    topics: [
      'واجهات حجر',
      'ترافرتينو',
      'فيلا',
      'المدينة المنورة',
      'تصميم واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-vessel-sinks',
    file: '/images/blog-ai/stone-vessel-sinks.jpg',
    scene:
      'مصمم يثبّت حوضاً حجرياً فوق سطح طاولة في معرض حجر مضاء بالمدينة المنورة',
    prompt:
      'A designer gently lowering a heavy natural stone vessel sink onto a bathroom counter in a bright stone showroom, hands steadying the basin, morning sunlight from the side, editorial photography',
    topics: [
      'أحواض حمام',
      'مغاسل حجر',
      'رخام الحمام',
      'المدينة المنورة',
      'تصميم حمام',
      'تشطيب الحجر',
    ],
    usedBy: [''],
  },
  {
    slug: 'granite-exterior-facades',
    file: '/images/blog-ai/granite-exterior-facades.jpg',
    scene:
      'عاملان يثبّتان ألواح جرانيت داكنة على واجهة فيلا حديثة بالمدينة المنورة، مع ضبط كلب معدني بميزان ماء وإضاءة عصر دافئة.',
    prompt:
      'Editorial scene: two workers in workwear installing large dark granite cladding panels on a modern villa exterior wall in Medina, adjusting a stainless steel angle bracket with a spirit level, warm afternoon daylight, construction dust in the air, close-up facade detail, no text',
    topics: [
      'واجهات جرانيت',
      'تثبيت الألواح',
      'واجهات فلل',
      'جرانيت مطفأ',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'marble-basins-buying-guide',
    file: '/images/blog-ai/marble-basins-buying-guide.jpg',
    scene:
      'يد تختار بين مغسلتي رخام في معرض حجر بإضاءة نهارية دافئة',
    prompt:
      'A customer\'s hands choosing between two marble vessel sinks in a stone showroom, warm daylight, editorial photography',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 'travertine-facades-design-installation-maintenance',
    file: '/images/blog-ai/travertine-facades-design-installation-maintenance.jpg',
    scene:
      'تفصيل قريب لألواح ترافرتينو مثبتة على واجهة مبنى تحت شمس المدينة المنورة',
    prompt:
      'A close view of a travertine stone facade on a modern house, warm beige tones, sunlight casting soft shadows on the stone texture, architectural photography, no people, no text',
    topics: [
      'واجهات ترافرتينو',
      'تركيب',
      'مدن',
      'حجر طبيعي',
      'فواصل',
    ],
    usedBy: [''],
  },
  {
    slug: 'granite-kitchen-countertops',
    file: '/images/blog-ai/granite-kitchen-countertops.jpg',
    scene:
      'يدان تقيسان سماكة لوح جرانيت رمادي داكن لسطح مطبخ باستخدام فراقة رقمية في ورشة إضاءتها دافئة.',
    prompt:
      'Editorial photograph inside a stone fabrication workshop: two pairs of hands measuring the thickness of a dark grey granite kitchen countertop slab with a digital caliper, slab resting on wooden trestles, warm workshop lighting, shallow depth of field, documentary style, no text or lettering.',
    topics: [
      'أسطح عمل الجرانيت',
      'مطابخ الحجر',
      'سماكة اللوح',
      'ورشة قص الحجر',
      'أسطح مطبخ',
    ],
    usedBy: [''],
  },
  {
    slug: 'interior-stone-floors',
    file: '/images/blog-ai/interior-stone-floors.jpg',
    scene:
      'يدان بقفازات تثبتان بلاطة ترافرتينو كبيرة في ملاط لاصق فوق قاعدة إسمنتية باستخدام مجرفة مسنونة ومسافات بلاستيكية.',
    prompt:
      'Editorial photograph: gloved hands setting a large travertine floor tile into fresh mortar on a concrete slab, notched trowel and plastic spacers beside the tile, low working light in a quiet interior space, documentary detail shot, sharp focus, high detail, professional photography, crisp, clear.',
    topics: [
      'أرضيات الحجر',
      'تركيب البلاط',
      'تثبيت الحجر',
      'فواصل الأرضيات',
      'عزل الرطوبة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facade-waterproofing',
    file: '/images/blog-ai/stone-facade-waterproofing.jpg',
    scene:
      'عامل يرش عازلًا شفافًا على صف من الحجر الجيري في واجهة حديثة، وشمس تنعكس على سطح الحجر الرطب، وعامل آخر يفحص قاعدة الواجهة بأداة تسوية.',
    prompt:
      'Editorial scene: a worker applying a transparent stone sealer with a low-pressure sprayer across a freshly installed limestone facade course, sunlight reflecting off the wet stone surface, second worker inspecting the base course with a trowel, no text',
    topics: [
      'عزل الحجر',
      'عزل مائي',
      'معالجة الواجهات',
      'أملاح بيضاء',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'surface-vs-undermount-basins',
    file: '/images/blog-ai/surface-vs-undermount-basins.jpg',
    scene:
      'طاولة حمام بمغسلة مدمجة بجانب عيّنة مغسى سطحية أثناء المقارنة',
    prompt:
      'A bathroom counter with an undermount stone basin next to a vessel sink sample, a designer comparing the two, editorial photography',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 'facade-fixing-clips-mortar-joints',
    file: '/images/blog-ai/facade-fixing-clips-mortar-joints.jpg',
    scene:
      'تثبيت قضبان معدنية وتعليق لوح حجر بالكلالات على واجهة مبنى',
    prompt:
      'A construction worker installing a vertical stainless steel fixing bar on a building facade wall, then hanging a beige travertine stone cladding panel with metal fixing clips, light scaffolding, natural daylight, documentary photography',
    topics: [
      'كلاليس',
      'تثبيت',
      'واجهات',
      'قضبان',
      'تركيب حجر',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-scratch-repair',
    file: '/images/blog-ai/stone-scratch-repair.jpg',
    scene:
      'يدان تعملان في ترميم الحجر تصقلان لوحا رخاميا بآلة صقل كهربائية مع رش ماء داخل فراغ داخلي مضاء.',
    prompt:
      'Editorial photograph: a stone restorer\'s hands polishing a marble floor slab with an electric polishing machine and water spray in a bright interior space, protective gloves, close-up documentary style, no text or lettering.',
    topics: [
      'ترميم الحجر',
      'صقل الرخام',
      'خدوش الرخام',
      'حشو الحجر',
      'عزل بعد الصقل',
    ],
    usedBy: [''],
  },
  {
    slug: 'madinah-stone-installation',
    file: '/images/blog-ai/madinah-stone-installation.jpg',
    scene:
      'عمالة ماهرة تركّب ألواح حجر جيري طبيعي بلون بيج/كريمي على واجهة مبنى حديث في المدينة المنورة',
    prompt:
      'Professional construction photograph: skilled stone masons installing natural beige/cream limestone cladding tiles on a modern building exterior wall in Madinah, Saudi Arabia, trowel and level, visible stone veining, bright daylight, precise grout lines, workers in white uniforms and hard hats, authentic construction site, 4k photo style',
    topics: [
      'تركيب حجر',
      'المدينة المنورة',
      'واجهات',
      'حجر جيري',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-21-stone-crema-marfil-classic',
    file: '/images/blog-ai/s1-2026-10-21-stone-crema-marfil-classic.jpg',
    scene:
      'رخام كريما مارفيل كلاسيك مصقول بسطح كريمي مصفر وعروق طبيعية خفيفة',
    prompt:
      'Crema Marfil Classic Marble slab, polished cream beige surface with subtle natural veining, professional architectural photography, soft daylight, high detail',
    topics: [
      'رخام',
      'حجر طبيعي',
      'كريما مارفيل',
      'واجهات',
      'أرضيات',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-21-equip-01',
    file: '/images/blog-ai/s2-2026-10-21-equip-01.jpg',
    scene:
      'رافعة شوكية صفراء ترفع منصة داخل مستودع',
    prompt:
      'A yellow forklift truck inside a warehouse aisle lifting a pallet, professional industrial photography, real logistics warehouse, warm daylight, high detail',
    topics: [
      'رافعة شوكية',
      'معدات ثقيلة',
      'مستودع',
      'تأجير معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-21-stone-bianco-carrara-marble',
    file: '/images/blog-ai/s3-2026-10-21-stone-bianco-carrara-marble.jpg',
    scene:
      'مشهد تصويري لواجهة فيلا بكسل رخام بيانكو كرارة قبل وبعد التجديد بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Bianco Carrara Marble villa facade cladding, before and after comparison of a building exterior, worn plain concrete wall transforming into an elegant white marble-clad facade, professional architectural photography, soft daylight, high detail',
    topics: [
      'رخام_بيانكو_كرارة',
      'واجهات_حجرية',
      'واجهات_رخام',
      'حجر_طبيعي',
      'تشطيب_واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-22-stone-arabescato-marble',
    file: '/images/blog-ai/s1-2026-10-22-stone-arabescato-marble.jpg',
    scene:
      'مشهد تصويري لـرخام أرابيسكاتو بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Arabescato Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'أرابيسكاتو',
      'واجهات',
      'أرضيات',
      'حجر طبيعي',
      'مصقول',
    ],
    usedBy: [''],
  },
  {
    slug: 'basin-materials-carrara-travertine',
    file: '/images/blog-ai/basin-materials-carrara-travertine.jpg',
    scene:
      'أربع عيّنات مغاسل من خامات مختلفة: رخام كرارة وترافرتينو وجرانيت وحجر جيري',
    prompt:
      'Four stone basin samples of different materials, Carrara marble travertine granite and limestone, arranged on a table, editorial photography',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-22-equip-03',
    file: '/images/blog-ai/s2-2026-10-22-equip-03.jpg',
    scene:
      'مشهد تصويري لـمان لفت في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A heavy forklift moving an industrial machine in a port, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'مان لفت',
      'heavy forklift',
      'معدات ثقيلة',
      'موقع عمل',
      'port',
      'construction site',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facade-cost-per-meter',
    file: '/images/blog-ai/stone-facade-cost-per-meter.jpg',
    scene:
      'مخطط واجهة وعيّنتا حجر على طاولة عمل قبل تسعير المشروع',
    prompt:
      'An architect and a homeowner reviewing natural stone facade samples and a printed building elevation drawing on a site office desk, calculator, pencil, two cut stone sample blocks, warm daylight from a window, editorial documentary photography, no text',
    topics: [
      'تكلفة',
      'عرض سعر',
      'واجهات حجر',
      'عينات',
      'مقاسات',
    ],
    usedBy: ['stone-shop-facade-cost'],
  },
  {
    slug: 's3-2026-10-22-stone-giallo-siena-marble',
    file: '/images/blog-ai/s3-2026-10-22-stone-giallo-siena-marble.jpg',
    scene:
      'واجهة مبنى تجاري قبل وبعد التجديد بكسوة رخام جيلو سيينا الذهبي - ديارنا الحديثة',
    prompt:
      'Modern commercial building exterior facade after renovation, newly clad in polished Giallo Siena yellow-gold Italian marble slabs with crisp clean joints, bright daylight, completed premium project',
    topics: [
      'رخام جيلو سيينا',
      'واجهات حجرية',
      'كسوة رخام',
      'تجديد واجهات',
      'رخام أصفر',
      'ديارنا الحديثة',
      'حجر طبيعي',
      'تشطيب مباني',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-22-stone-giallo-siena-ig',
    file: '/images/blog-ai/s3-2026-10-22-stone-giallo-siena-ig.jpg',
    scene:
      'واجهة مبنى تجاري قبل وبعد التجديد بكسوة رخام جيلو سيينا الذهبي - ديارنا الحديثة',
    prompt:
      'Modern commercial building exterior facade after renovation, newly clad in polished Giallo Siena yellow-gold Italian marble slabs with crisp clean joints, bright daylight, completed premium project',
    topics: [
      'رخام جيلو سيينا',
      'واجهات حجرية',
      'كسوة رخام',
      'تجديد واجهات',
      'رخام أصفر',
      'ديارنا الحديثة',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-10-22-equip-04',
    file: '/images/blog-ai/s4-2026-10-22-equip-04.jpg',
    scene:
      'مشهد تصويري لـسيزر لفت في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A scissor lift platform raised beside a building facade, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'سيزر لفت',
      'معدات ثقيلة',
      'تأجير معدات',
      'الرياض',
      'السعودية',
    ],
    usedBy: [''],
  },
  {
    slug: 'interior-staircase-marble',
    file: '/images/blog-ai/interior-staircase-marble.jpg',
    scene:
      'تفصيل قريب لدرج داخلي من الرخام يظهر درجة مصقولة بحافة مستديرة ورقاقة جانبية مطابقة، مع ضوء دافئ يلقي ظلالا ناعمة على الدرجات.',
    prompt:
      'Editorial photograph: close-up detail of an interior stone staircase showing a polished marble tread, rounded nosing edge and matching side cladding, warm sunlight casting soft shadows across the steps, architectural interior photography, no text or lettering.',
    topics: [
      'رخام الدرج',
      'درج داخلي',
      'حواف الدرج',
      'تركيب الدرج',
      'صقل الدرج',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-10-22-stone-dark-emperador-classic',
    file: '/images/blog-ai/s5-2026-10-22-stone-dark-emperador-classic.jpg',
    scene:
      'مشهد تصويري لـرخام إمبرادور الداكن بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Dark Emperador Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام إمبرادور الداكن',
      'رخام بني',
      'تأجير معدات الرياض',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 'cleaning-stone-sinks',
    file: '/images/blog-ai/cleaning-stone-sinks.jpg',
    scene:
      'عاملة نظافة تمسح حوض رخام مصقول بقطعة قماش ناعمة في حمام مشرق بإضاءة جانبية',
    prompt:
      'A housekeeper wiping a polished marble washbasin with a soft cloth in a bright bathroom, water droplets on the stone edge, daylight from the side, editorial photography',
    topics: [
      'تنظيف الحجر',
      'عناية المغاسل',
      'رخام الحمام',
      'المدينة المنورة',
      'صيانة الحجر',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-10-22-stone-silver-travertine-classic',
    file: '/images/blog-ai/s6-2026-10-22-stone-silver-travertine-classic.jpg',
    scene:
      'مشهد تصويري لـSilver Travertine Travertine بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Silver Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'Silver Travertine',
      'ترافيرتين',
      'حجر طبيعي',
      'المدينة المنورة',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-23-stone-emperador-light-marble',
    file: '/images/blog-ai/s1-2026-10-23-stone-emperador-light-marble.jpg',
    scene:
      'مشهد تصويري لـرخام إمبرادور فاتح بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Emperador Light Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام إمبرادور',
      'حجر طبيعي',
      'واجهات',
      'أرضيات',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 'basin-sizes-heights',
    file: '/images/blog-ai/basin-sizes-heights.jpg',
    scene:
      'شريط قياس بجانب مغسلة حجرية على طاولة حمام يظهر الارتفاع والقطر',
    prompt:
      'A tape measure beside a stone basin on a bathroom counter showing height and diameter, editorial photography',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-23-stone-roman-travertine-classic',
    file: '/images/blog-ai/s2-2026-10-23-stone-roman-travertine-classic.jpg',
    scene:
      'مشهد تصويري لـRoman Travertine بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Roman Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'Roman Travertine',
      'travertine',
      'natural stone',
      'beige',
      'polished',
      'honed',
      'Madinah',
      'Medina',
      'حجر طبيعي',
      'ترافرتين',
      'واجهات',
      'أرضيات',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-23-stone-granite-silver-grey-1',
    file: '/images/blog-ai/s3-2026-10-23-stone-granite-silver-grey-1.jpg',
    scene:
      'مشهد تصويري لـجرانيت فضي رمادي بتصميم معماري أنيق',
    prompt:
      'Silver Grey Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت فضي',
      'رخام',
      'واجهات',
      'مغاسل',
      'مطابخ',
      'تشطيبات',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'three-stones-comparison-table',
    file: '/images/blog-ai/three-stones-comparison-table.jpg',
    scene:
      'ثلاث عيّنات حجر في صف على طاولة ورشة: رخام وجرانيت وترافرتينو، وفني يقارن بينها',
    prompt:
      'Three stone sample tiles arranged in a row on a workshop table, marble granite and travertine, a technician comparing them, editorial photography',
    topics: [
      'مقارنة أحجار',
      'رخام',
      'جرانيت',
      'ترافرتينو',
      'أسطح مطبخ',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-10-23-stone-carrara-vessel-sink',
    file: '/images/blog-ai/s4-2026-10-23-stone-carrara-vessel-sink.jpg',
    scene:
      'مشهد تصويري لمغسلة حوض كارارا المستديرة بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Carrara Round Vessel Sink stone washbasin, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'مغاسل',
      'مغسلة رخام',
      'حوض كارارا',
      'مغسلة مستديرة',
      'رخام',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 'undermount-marble-sinks',
    file: '/images/blog-ai/undermount-marble-sinks.jpg',
    scene:
      'فنّي يثبّت مغسلاً رخامياً تحت سطح كونسول حجري سميك في حمام مضاء بإضاءة جانبية',
    prompt:
      'A fitter securing an undermount marble sink under a thick stone countertop in a bright bathroom, hands tightening a metal clamp, side daylight, editorial photography',
    topics: [
      'مغسل تحت السطح',
      'تركيب المغاسل',
      'رخام الكونسول',
      'المدينة المنورة',
      'حوض مدمج',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-10-23-stone-stone-finishes-guide',
    file: '/images/blog-ai/s5-2026-10-23-stone-stone-finishes-guide.jpg',
    scene:
      'ثلاث عيّنات حجر جنباً إلى جنب تُظهر تشطيباً مصقولاً وآخر مطفأً وثالثاً مجروشاً على طاولة ورشة',
    prompt:
      'Three stone sample tiles side by side showing polished, honed and textured finishes on a workshop table, soft daylight, editorial photography, macro detail',
    topics: [
      'تشطيبات_الحجر',
      'حجر_طبيعي',
      'رخام',
      'جرانيت',
      'تشطيب_مصقول',
      'تشطيب_مطفأ',
      'المدينة_المنورة',
      'ديارنا_الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-10-23-stone-granite-exterior-facades',
    file: '/images/blog-ai/s6-2026-10-23-stone-granite-exterior-facades.jpg',
    scene:
      'عاملان يثبّتان ألواح جرانيت داكنة على واجهة فيلا حديثة بالمدينة المنورة، مع ضبط كلب معدني بميزان ماء وإضاءة عصر دافئة.',
    prompt:
      'Close-up of large natural dark granite stone cladding slabs being mounted on a modern villa exterior facade, dark grey granite panels with visible crystalline speckled stone texture, a construction worker in a safety helmet positioning a slab, stainless steel mechanical anchor brackets and metal frame, construction site, warm afternoon light, no text, no watermark',
    topics: [
      'واجهات',
      'جرانيت',
      'حجر طبيعي',
      'تشطيبات',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-10-23-stone-granite-exterior-facades-ig',
    file: '/images/blog-ai/s6-2026-10-23-stone-granite-exterior-facades-ig.jpg',
    scene:
      'ألواح جرانيت طبيعي داكن تُثبَّت على واجهة فيلا حديثة بالمدينة المنورة مع كلاليب معدنية وميزان ماء',
    prompt:
      'Close-up of large natural dark granite stone cladding slabs being mounted on a modern villa exterior facade, dark grey granite panels with visible crystalline speckled stone texture, a construction worker in a safety helmet positioning a slab, stainless steel mechanical anchor brackets and metal frame, construction site, warm afternoon light, no text, no watermark',
    topics: [
      'واجهات',
      'جرانيت',
      'حجر طبيعي',
      'تشطيبات',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-24-stone-portoro-classic',
    file: '/images/blog-ai/s1-2026-10-24-stone-portoro-classic.jpg',
    scene:
      'مشهد تصويري لـرخام بورتورو بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Portoro Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام بورتورو',
      'رخام أسود',
      'حجر طبيعي',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-24-stone-portoro-classic-v2',
    file: '/images/blog-ai/s1-2026-10-24-stone-portoro-classic-v2.jpg',
    scene:
      'مشهد تصويري لـرخام بورتورو الأسود بعروقه الذهبية المميزة، سطح مصقول لامع، بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Portoro Marble, black marble slab with distinctive gold and white veins, polished glossy surface, dark background stone, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام بورتورو',
      'رخام أسود',
      'حجر طبيعي',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-24-stone-portoro-classic-ig',
    file: '/images/blog-ai/s1-2026-10-24-stone-portoro-classic-ig.jpg',
    scene:
      'مشهد تصويري لـرخام بورتورو الأسود بعروقه الذهبية المميزة، سطح مصقول لامع، بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Portoro Marble, black marble with distinctive gold and white veins, polished surface, high contrast dark background, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام بورتورو',
      'رخام أسود',
      'حجر طبيعي',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'narrow-bathroom-basins',
    file: '/images/blog-ai/narrow-bathroom-basins.jpg',
    scene:
      'حمام ضيق بمغسلة حجرية صغيرة وخلاط جداري',
    prompt:
      'Editorial photograph of a very narrow small bathroom, a compact natural stone washbasin fixed to the wall with an exposed chrome wall-mounted faucet mounted directly on the tiled wall above the basin, daylight from a small window, neutral cream and white tones, no people',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-24-stone-silver-travertine-veined',
    file: '/images/blog-ai/s2-2026-10-24-stone-silver-travertine-veined.jpg',
    scene:
      'مشهد تصويري لحجر الترافنتينو الفضي المعرّق بتشطيب مصقول بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Veined Silver Travertine natural travertine stone slab, polished surface finish, soft grey base with clear white and pale grey linear veins running through the stone, visible natural pores and subtle crystalline texture, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر ترافنتينو',
      'ترافنتينو فضي',
      'حجر طبيعي',
      'واجهات حجر',
      'ديارنا الحديثة',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'basin-installation-steps',
    file: '/images/blog-ai/basin-installation-steps.jpg',
    scene:
      'يد تركّب مغسلة حجرية ثقيلة على الطاولة بمساند وسيليكون',
    prompt:
      'A plumber\'s hands fixing a heavy stone basin onto a bathroom counter with metal brackets and a bead of clear silicone sealant, level tool and tape measure nearby, daylight',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-24-stone-granite-silver-grey-2',
    file: '/images/blog-ai/s3-2026-10-24-stone-granite-silver-grey-2.jpg',
    scene:
      'مشهد تصويري لـSilver Grey Granite 2 بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Silver Grey Granite 2 granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت فضي',
      'حجر طبيعي',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-10-24-stone-calacatta-vessel-sink',
    file: '/images/blog-ai/s4-2026-10-24-stone-calacatta-vessel-sink.jpg',
    scene:
      'مغسلة مدمجة منحوتة في كتلة رخام كالاكاتا واحدة',
    prompt:
      'Bathroom vanity carved from one massive Calacatta marble block, integrated oval basin carved directly into the solid stone, gold and grey marble veins visible everywhere on the same continuous stone surface, polished marble, wall-mounted brushed gold faucet, soft daylight, architectural interior photography, sharp focus, high detail, no text, no watermark',
    topics: [
      'مغاسل',
      'رخام كالاكاتا',
      'مغسلة رخام',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 'basin-price-factors',
    file: '/images/blog-ai/basin-price-factors.jpg',
    scene:
      'عرض سعر مكتوب لمغاسل حجرية على مكتب بجانب عيّنات',
    prompt:
      'A written quotation for stone basins on a desk next to basin samples, editorial photography',
    topics: [
      'مغاسل حجر',
      'أحواض حمام',
      'رخام',
      'المدينة المنورة',
      'الحمامات',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-10-24-stone-sandstone-facades-cladding',
    file: '/images/blog-ai/s5-2026-10-24-stone-sandstone-facades-cladding.jpg',
    scene:
      'نجار حجر يثبّت لوح حجر رملي مشطوف على واجهة فيلا بيديه ومطرقة مطاطية، وعامل آخر يفحص الاستواء بخيط، وغبار القطع في الضوء.',
    prompt:
      'Editorial scene: a mason carefully setting a rough-hewn sandstone panel onto a villa facade with a rubber mallet, a second worker checking alignment with a string line, dust from cutting visible in daylight, close-up of stone texture and shadow, no text',
    topics: [
      'حجر رملي',
      'واجهات',
      'واجهات حجر رملي',
      'تكسية حجر',
      'واجهات فلل',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-sealing',
    file: '/images/blog-ai/natural-stone-sealing.jpg',
    scene:
      'فني يطبّق مادة عازلة على أرضية رخام داخل فيلا مضاءة بنهار ناعم',
    prompt:
      'A technician applying penetrating stone sealer to a honed marble floor with a microfiber cloth inside a bright villa, soft daylight, sharp focus, high detail, 8k, professional photography, crisp, clear, well-defined, ultra realistic',
    topics: [
      'ختم الحجر',
      'عزل الرخام',
      'صيانة الحجر الطبيعي',
      'حماية الأسطح',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'outdoor-stone-flooring',
    file: '/images/blog-ai/outdoor-stone-flooring.jpg',
    scene:
      'بلاطات حجر جيري بيج حديثة الرصف في فناء خارجي بفواصل رملية ظاهرة، ويد عامل بقفاز تمسك مطرقة مطاطية على بلاطة، وجزء من ميزان مستوٍ على الحجر',
    prompt:
      'Close-up detail of newly laid beige natural limestone paving slabs in an outdoor courtyard, visible sand joints between slabs, a worker\'s gloved hand holding a rubber mallet tapping one slab into place, part of a spirit level resting on the stone, hard shadows in warm late afternoon sunlight, shallow depth of field, macro editorial style, sharp focus, high detail, professional photography, crisp, clear',
    topics: [
      'أرضيات خارجية',
      'حجر ممشى',
      'فناء حجري',
      'حجر حدائق',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'marble-countertops-buying-guide',
    file: '/images/blog-ai/marble-countertops-buying-guide.jpg',
    scene:
      'مطبخ بسطح عمل من الرخام ورب منزل يختار شكل الحافة من عيّنات',
    prompt:
      'A kitchen with a marble countertop and a homeowner choosing edge profile from samples, warm daylight, editorial photography',
    topics: [
      'مقارنة أحجار',
      'رخام',
      'جرانيت',
      'ترافرتينو',
      'أسطح مطبخ',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-25-stone-statuario-marble',
    file: '/images/blog-ai/s1-2026-10-25-stone-statuario-marble.jpg',
    scene:
      'مشهد تصويري لـرخام ستاتيواريو بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Statuario Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام ستاتيواريو',
      'رخام إيطالي',
      'رخام أبيض',
      'واجهات رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-25-stone-roman-travertine-veincut',
    file: '/images/blog-ai/s2-2026-10-25-stone-roman-travertine-veincut.jpg',
    scene:
      'مشهد تصويري لـVein Cut Roman Travertine بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Vein Cut Roman Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark, sharp focus, high detail, 4K resolution, ultra realistic, crisp, clear, professional photography, 2048x1024',
    topics: [
      'ترافينتين، حجر طبيعي، واجهات، تركيب، رصف',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-grout-joints-filling',
    file: '/images/blog-ai/stone-grout-joints-filling.jpg',
    scene:
      'يد فني بقفاز تملأ الفواصل بين ألواح حجر طبيعي كبيرة بمونة بيضاء باستخدام مسطرين مطاطي، وبجانبه دلو مونة وجاروف',
    prompt:
      'Photorealistic documentary photo of gloved hands holding a rubber grout float, pushing white cement grout into the joint between two large beige limestone tiles on a wall, fresh white grout line, construction site daylight',
    topics: [
      'ترويبات الحجر',
      'مونة فواصل',
      'شق الحجر',
      'ألواح حجر طبيعي',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-25-stone-granite-silver-cloud',
    file: '/images/blog-ai/s3-2026-10-25-stone-granite-silver-cloud.jpg',
    scene:
      'مشهد تصويري لـجرانيت فضي سحابي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Silver Cloud Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'حجر طبيعي',
      'واجهات',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 'facade-leveling-flatness-guide',
    file: '/images/blog-ai/facade-leveling-flatness-guide.jpg',
    scene:
      'ميزان مياه معدني موضوع على لوح حجر جيري طبيعي بيج فوق طاولة عمل في ورشة، مع خلفية خشبية',
    prompt:
      'Macro photograph of a spirit level tool lying flat on a beige natural limestone slab on a workbench, workshop background, daylight, realistic, sharp focus',
    topics: [
      'استواء الواجهات',
      'تسوية الحجر',
      'ميزان مياه',
      'تثبيت الحجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-10-25-stone-nero-assalto-sink',
    file: '/images/blog-ai/s4-2026-10-25-stone-nero-assalto-sink.jpg',
    scene:
      'مشهد تصويري لـNero Assoluto Undermount Sink بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Nero Assoluto Undermount Sink stone washbasin, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark, sharp focus, high detail, 4K, professional photography',
    topics: [
      'رخام',
      'مغاسل',
      'نيرو أسسوتو',
      'حجر طبيعي',
      'واجهات',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-crack-repair-assessment',
    file: '/images/blog-ai/stone-crack-repair-assessment.jpg',
    scene:
      'مجرفة معدنية مسطّحة ملقاة على لوح حجر جيري بيج طبيعي فوق طاولة عمل في ورشة، بإضاءة نهارية وتركيز حاد',
    prompt:
      'Macro photograph of a metal trowel lying flat on a beige natural limestone slab on a workbench, workshop background, daylight, sharp focus, high detail, professional photography',
    topics: [
      'إصلاح تشققات الحجر',
      'ترميم الرخام',
      'تشقق الحجر الطبيعي',
      'صيانة الحجر',
      'معجون ترميم الحجر',
    ],
    usedBy: [''],
  },
  {
    slug: 'marble-vs-quartz-countertops',
    file: '/images/blog-ai/marble-vs-quartz-countertops.jpg',
    scene:
      'سطح مطبخ حجري أبيض بعروق رمادية مع ظهر حجري مطابق وخزائن داكنة وفتحة حوض فارغة',
    prompt:
      'Editorial photograph of a kitchen countertop with white veined natural marble backsplash and matching stone worktop, dark matte cabinets, empty sink cutout, daylight, sharp focus, no people',
    topics: [
      'أسطح المطبخ',
      'رخام',
      'كوارتز',
      'المقارنات',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'limestone-facades-medina',
    file: '/images/blog-ai/limestone-facades-medina.jpg',
    scene:
      'إزميل معدني بطرف مسطح ملقى بشكل مائل على لوح حجر جيري بيج اللون فوق طاولة عمل، وخلفية ورشة عمل ضبابية',
    prompt:
      'Macro photograph of a small steel chisel lying diagonally on a beige natural limestone slab on a workbench, workshop background, daylight, sharp focus, high detail, professional photography, crisp, clear',
    topics: [
      'حجر جيري',
      'واجهات حجرية',
      'تشطيبات واجهات',
      'عزل الحجر',
      'أدوات تركيب الحجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-26-stone-negro-black-classic',
    file: '/images/blog-ai/s3-2026-10-26-stone-negro-black-classic.jpg',
    scene:
      'مشهد تصويري لـNegro Black Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Negro Black Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'negro-black-granite',
      'granite',
      'رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-compound-mortar-materials',
    file: '/images/blog-ai/stone-compound-mortar-materials.jpg',
    scene:
      'مسطرين معدني بمقبض معدني ملقى بشكل مائل على لوح حجر طبيعي رمادي مرقط فوق طاولة عمل، وخلفية ورشة عمل ضبابية',
    prompt:
      'Macro photograph of a metal trowel with a metal handle lying diagonally on a grey speckled natural stone slab on a workbench, workshop background, daylight, sharp focus, high detail, professional photography, crisp, clear',
    topics: [
      'مونة تركيب الحجر',
      'تركيب الواجهات',
      'لصق الحجر الطبيعي',
      'مواد البناء',
      'أدوات التركيب',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-curing-moisture',
    file: '/images/blog-ai/natural-stone-curing-moisture.jpg',
    scene:
      'فرشاة مسطّحة بمقبض خشبي ملقاة على لوح حجر طبيعي بيج فوق طاولة عمل، وخلفية ورشة عمل ضبابية',
    prompt:
      'Macro photograph of a stiff flat bristle brush with a wooden handle lying on a beige natural stone slab on a workbench, workshop background, daylight, sharp focus, high detail, professional photography, crisp, clear',
    topics: [
      'معالجة الحجر',
      'مونة تركيب الحجر',
      'رش الحجر بالماء',
      'تركيب الواجهات',
      'العناية بالحجر الطبيعي',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'pool-stone-coping-guide',
    file: '/images/blog-ai/pool-stone-coping-guide.jpg',
    scene:
      'لوح جرانيت رمادي داكن مرقط بحافة أمامية مستديرة قطاعاً نصف دائرياً ملقى على طاولة عمل، وخلفية ورشة عمل ضبابية',
    prompt:
      'Macro photograph of a natural grey granite slab with a rounded bullnose edge lying on a workbench, workshop background, daylight, sharp focus, high detail, professional photography, crisp, clear',
    topics: [
      'حجر المسبح',
      'حواف المسبح',
      'جرانيت',
      'حافة مستديرة',
      'أرضيات خارجية',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-27-stone-kashmir-white-classic',
    file: '/images/blog-ai/s3-2026-10-27-stone-kashmir-white-classic.jpg',
    scene:
      'مشهد تصويري لـKashmir White Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Kashmir White Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'حجر طبيعي',
      'واجهات',
      'مطابخ',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-10-29-stone-stone-facades-complete-selection-guide',
    file: '/images/blog-ai/s5-2026-10-29-stone-stone-facades-complete-selection-guide.jpg',
    scene:
      'واجهة فيلا حديثة مغشاة بألواح ترافرتينو فاتحة تحت شمس المدينة المنورة',
    prompt:
      'A row of modern villa exteriors with different natural stone cladding styles, granite travertine and limestone facades, soft morning sunlight, wide architectural photography, no people, no text',
    topics: [
      'واجهات',
      'حجر طبيعي',
      'جرانيت',
      'ترافرتينو',
    ],
    usedBy: [''],
  },
  {
    slug: 'interior-stone-wall-cladding-medina',
    file: '/images/blog-ai/interior-stone-wall-cladding-medina.jpg',
    scene:
      'أيدي عامل تركيب تكسية جدران حجرية داخلية بألوان ب، ألوان حجر جيري بيج، ملاط رقيق، إضاءة ورشة',
    prompt:
      'Editorial photograph of a stone cladding installation in progress on an interior wall, beige limestone slabs being fitted with stainless steel anchors, craftsman hands with trowel applying thin-set mortar, workshop lighting, sharp focus, high detail, professional photography',
    topics: [
      'تكسية جدران',
      'حجر طبيعي',
      'تكسية داخلية',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-10-29-stone-basin-sizes-heights',
    file: '/images/blog-ai/s6-2026-10-29-stone-basin-sizes-heights.jpg',
    scene:
      'شريط قياس بجانب مغسلة حجرية على طاولة حمام يظهر الارتفاع والقطر',
    prompt:
      'A tape measure beside a stone basin on a bathroom counter showing height and diameter, editorial photography',
    topics: [
      'مغاسل حجرية',
      'مقاسات مغسلة',
      'ارتفاعات',
      'حجر طبيعي',
      'رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-polishing-grinding-guide',
    file: '/images/blog-ai/stone-polishing-grinding-guide.jpg',
    scene:
      'فانوس تلميع على لوح حجر جيري بيج على طاولة عمل',
    prompt:
      'Macro photograph of a polishing pad on a beige natural limestone slab, workshop background, daylight, sharp focus',
    topics: [
      'تلميع، تغطية، جلي، حجر طبيعي، المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'outdoor-patio-terrace-stone-medina',
    file: '/images/blog-ai/outdoor-patio-terrace-stone-medina.jpg',
    scene:
      'ميزان مياه على لوح حجر بيج على طاولة عمل في ورشة',
    prompt:
      'Macro photograph of a beige natural limestone slab on a workbench with a spirit level tool lying flat on it, workshop background, daylight, sharp focus',
    topics: [
      'أحجار، فناء، تراس، المدينة المنورة، جرانيت، ترافرتينو',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-30-stone-cream-limestone-classic',
    file: '/images/blog-ai/s2-2026-10-30-stone-cream-limestone-classic.jpg',
    scene:
      'مشهد تصويري لـCream Limestone بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Cream Limestone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'limestone',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-30-stone-granite-nero-silver-veins',
    file: '/images/blog-ai/s3-2026-10-30-stone-granite-nero-silver-veins.jpg',
    scene:
      'مشهد تصويري مقسم لـNero Silver Veins Granite بتشطيب مصقول ومطفأ',
    prompt:
      'Nero Silver Veins Granite polished and honed finish split screen, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'granite',
      'nero silver veins',
      'architectural stone',
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-sinks-selection',
    file: '/images/blog-ai/natural-stone-sinks-selection.jpg',
    scene:
      'مغسلة جرانيت مصقول على سطح ترافرتينو مصقول في حمام حديث، إضاءة طبيعية ناعمة، تركيز واضح على نسيج الحجر وقطرات الماء',
    prompt:
      'Macro photograph of a polished granite vessel sink on a honed travertine countertop in a modern bathroom, soft natural light, sharp focus on stone texture and water droplets, professional interior photography',
    topics: [
      'مغاسل حجر، جرانيت، ترافرتينو، حمام، Medina',
    ],
    usedBy: [''],
  },
  {
    slug: 'bathroom-stone-flooring-medina',
    file: '/images/blog-ai/bathroom-stone-flooring-medina.jpg',
    scene:
      'أرضية حمام حديثة ببلاط ترافرتين بيج مصقول',
    prompt:
      'Editorial photograph of a modern bathroom floor with honed beige travertine tiles',
    topics: [
      'أرضيات حجر',
      'حمام',
      'ترافرتين',
      'رخام',
      'جرانيت',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-10-30-stone-facade-slab-thickness-20-30-50mm',
    file: '/images/blog-ai/s5-2026-10-30-stone-facade-slab-thickness-20-30-50mm.jpg',
    scene:
      'قياس سماكة لوح حجر بفركار على طاولة عمل قبل تجهيز واجهة',
    prompt:
      'Three natural stone wall panels of different thicknesses standing side by side in a stone workshop, a caliper measuring the panel edge, diffused daylight, editorial photography, no text',
    topics: [
      'سماكة ألواح',
      'واجهات',
      'حجر طبيعي',
      'تركيب واجهات',
      'دليل هندسي',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-10-30-stone-undermount-marble-sinks',
    file: '/images/blog-ai/s4-2026-10-30-stone-undermount-marble-sinks.jpg',
    scene:
      'مغسل رخام تحت السطح بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Professional product photography of marble undermount sink, sharp focus, high detail, 8k',
    topics: [
      'مغاسل',
      'رخام',
      'تحت السطح',
      'حمام',
      'تركيب مغاسل',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-polishing-restoration',
    file: '/images/blog-ai/stone-polishing-restoration.jpg',
    scene:
      '',
    prompt:
      'Macro photograph of a diamond polishing pad spinning on a white marble floor in a workshop, water spray, reflective surface, professional stone restoration, daylight, sharp focus',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-gardens-walkways-medina',
    file: '/images/blog-ai/natural-stone-gardens-walkways-medina.jpg',
    scene:
      'ممر حجري من ترافرتينو على طاولة عمل في ورشة',
    prompt:
      'Macro photograph of a natural stone garden pathway with travertine pavers on a workbench, workshop background, daylight, sharp focus',
    topics: [
      'حجر طبيعي',
      'حدائق',
      'ممرات',
      'ترافرتينو',
      'جرانيت',
      'ليمنستون',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-10-31-stone-calacatta-gold-marble',
    file: '/images/blog-ai/s1-2026-10-31-stone-calacatta-gold-marble.jpg',
    scene:
      'مشهد تصويري لـCalacatta Gold Marble بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Calacatta Gold Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'marble',
      'calacatta',
      'gold',
      'polished',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-31-stone-veined-travertine',
    file: '/images/blog-ai/s2-2026-10-31-stone-veined-travertine.jpg',
    scene:
      'مشهد تصويري لـBeige Veined Travertine بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Beige Veined Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'stone',
      'travertine',
      'veined',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-10-31-stone-veined-travertine-ig',
    file: '/images/blog-ai/s2-2026-10-31-stone-veined-travertine-ig.jpg',
    scene:
      'مشهد تصويري لـBeige Veined Travertine بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Beige Veined Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'stone',
      'travertine',
      'veined',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-surface-finishes-guide',
    file: '/images/blog-ai/stone-surface-finishes-guide.jpg',
    scene:
      'يد حرفى تحمل لوح حجر صغير يُظهر تشطيبين متباينين (مصقول لامع مقابل مطفي) على طاولة عمل مع أقراص صقل ماسية ورذاذ ماء، إضاءة ورشة دافئة',
    prompt:
      'Editorial close-up of a stone fabricator\'s hand holding a small sample slab showing two contrasting finishes side by side, polished glossy versus honed matte, on a workbench with diamond polishing pads and a water spray, warm workshop light, sharp focus, professional photography',
    topics: [
      'تشطيبات الحجر، مصقول، مطفي، مطرقة، مغاسل، واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-10-31-stone-granite-silver-pearl',
    file: '/images/blog-ai/s3-2026-10-31-stone-granite-silver-pearl.jpg',
    scene:
      'مشهد تصويري لـSilver Pearl Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Silver Pearl Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'granite',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-10-31-stone-facade-fixing-clips-mortar-joints',
    file: '/images/blog-ai/s4-2026-10-31-stone-facade-fixing-clips-mortar-joints.jpg',
    scene:
      'تثبيت قضبان معدنية وتعليق لوح حجر بالكلالات على واجهة مبنى',
    prompt:
      'A worker installing a stone facade panel with metal clips and anchors on a building wall, close-up of the fixing system and the joint, daylight, editorial photography, no text',
    topics: [
      'stone',
      'facade',
      'clips',
      'mortar',
      'joints',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-01-stone-thassos-classic',
    file: '/images/blog-ai/s1-2026-11-01-stone-thassos-classic.jpg',
    scene:
      'مشهد تصويري لـThassos Marble بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Thassos Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'Thassos',
      'marble',
      'رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-01-stone-textured-limestone-tile',
    file: '/images/blog-ai/s2-2026-11-01-stone-textured-limestone-tile.jpg',
    scene:
      'مشهد تصويري لـبلاط حجري مزخرف بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Textured Stone Tile limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-01-stone-rosso-brazilian-classic',
    file: '/images/blog-ai/s3-2026-11-01-stone-rosso-brazilian-classic.jpg',
    scene:
      'مشهد تصويري لـRosso Brazilian Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Rosso Brazilian Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'granite',
      'Rosso Brazilian Granite',
      'architectural stone',
      'polished granite',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-01-stone-stone-facade-annual-maintenance-cleaning',
    file: '/images/blog-ai/s4-2026-11-01-stone-stone-facade-annual-maintenance-cleaning.jpg',
    scene:
      'تنظيف واجهة حجرية بفرشاة ناعمة وماء في الشمس',
    prompt:
      'A worker gently washing a natural stone facade with a soft brush and water from ground level, daylight, editorial photography, no text',
    topics: [
      'صيانة واجهات',
      'حجر طبيعي',
      'تنظيف الحجر',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-01-equip-06',
    file: '/images/blog-ai/s5-2026-11-01-equip-06.jpg',
    scene:
      'مشهد تصويري لـشيول في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A wheel loader moving sand on a construction site, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'معدات',
      'شيول',
      'أوناش',
      'مشاريع تعمير',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-01-stone-pietra-grey-classic',
    file: '/images/blog-ai/s6-2026-11-01-stone-pietra-grey-classic.jpg',
    scene:
      'مشهد تصويري لـرخام بيترا رمادي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Pietra Grey Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'stone',
      'pietra-grey',
      'marble',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-02-stone-crema-marfil-extra',
    file: '/images/blog-ai/s1-2026-11-02-stone-crema-marfil-extra.jpg',
    scene:
      'مشهد تصويري لـرخام كريما مارفيل إكسترا بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Crema Marfil Extra Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'كريما مارفيل',
      'إكسترا',
      'رخام كريمي',
      'تشطيب مصقول',
      'رخام إسباني',
      'دهانات داخلية',
      'واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-bathroom-sinks',
    file: '/images/blog-ai/natural-stone-bathroom-sinks.jpg',
    scene:
      '',
    prompt:
      'A designer gently lowering a heavy natural stone sink onto a bathroom counter in a bright stone showroom, hands steadying the basin, morning sunlight from the side, editorial photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-02-stone-limestone-beige-jali',
    file: '/images/blog-ai/s2-2026-11-02-stone-limestone-beige-jali.jpg',
    scene:
      'مشهد تصويري لـBeige Jali Limestone بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Beige Jali Limestone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'medina-stone-driveway-paving',
    file: '/images/blog-ai/medina-stone-driveway-paving.jpg',
    scene:
      'تبليط ساحة مركبات بألواح جرانيت، عمال يضغطون القاعدة، فيلا خارجية',
    prompt:
      'Editorial photograph of a stone driveway being laid with granite slabs, workers compacting base, outdoor Medina villa, daylight',
    topics: [
      'أرضيات ممرات، ساحات مركبات، تبليط خارجي، جرانيت',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-02-stone-granite-salt-pepper',
    file: '/images/blog-ai/s3-2026-11-02-stone-granite-salt-pepper.jpg',
    scene:
      'مشهد تصويري لـSalt and Pepper Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Salt and Pepper Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'granite',
      'stone',
      'salt-and-pepper',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-02-stone-granite-vs-travertine-vs-limestone-facades',
    file: '/images/blog-ai/s4-2026-11-02-stone-granite-vs-travertine-vs-limestone-facades.jpg',
    scene:
      'ثلاث عيّنات حجر للواجهات معروضة تحت الشمس للمقارنة بينها',
    prompt:
      'Three large facade stone slabs leaning against a wall in a stone yard, grey granite beige travertine and pale limestone, soft daylight, editorial photography, no people, no text',
    topics: [
      'واجهات',
      'رخام',
      'جرانيت',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-finishes-matte-polished',
    file: '/images/blog-ai/stone-finishes-matte-polished.jpg',
    scene:
      'يد حرفية تحمل لوح حجر مصقول بجوار لوح مطفي على طاولة عمل',
    prompt:
      'Editorial workshop scene: a craftsman\'s hand holding a polished natural stone tile next to a honed slab on a workbench, soft daylight, sharp focus, professional photography',
    topics: [
      'تشطيبات الحجر، رخام لامع، حجر مطفي، تشطيب متعدد، تشطب مصقول',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-finish-guide-natural',
    file: '/images/blog-ai/stone-finish-guide-natural.jpg',
    scene:
      'يد حرفية تحمل لوح حجر مصقول بجوار لوح مطفي على طاولة عمل',
    prompt:
      'Editorial workshop scene: a craftsman\'s hand holding a polished natural stone tile next to a honed slab on a workbench, soft daylight, sharp focus, professional photography',
    topics: [
      'تشطيبات الحجر، رخام لامع، حجر مطفي، تشطيب متعدد، تشطب مصقول',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-finish-selection-guide',
    file: '/images/blog-ai/stone-finish-selection-guide.jpg',
    scene:
      'يد حرفية تحمل لوح حجر مصقول بجوار لوح مطفي على طاولة عمل',
    prompt:
      'Editorial workshop scene: a craftsman\'s hand holding a polished natural stone tile next to a honed slab on a workbench, soft daylight, sharp focus, professional photography',
    topics: [
      'تشطيبات الحجر، رخام لامع، حجر مطفي، تشطيب متعدد، تشطيب مصقول',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-02-equip-07',
    file: '/images/blog-ai/s5-2026-11-02-equip-07.jpg',
    scene:
      'مشهد تصويري لـمولد كهرباء في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A diesel generator set on a residential construction site, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'مولد كهرباء',
      'معدات',
      'تأجير معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-02-stone-mugla-bianco-veined',
    file: '/images/blog-ai/s6-2026-11-02-stone-mugla-bianco-veined.jpg',
    scene:
      'مشهد تصويري لـرخام موغلا المعزّق بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Veined Mugla Bianco Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'موغلا',
      'رخام معزق',
      'رخام موغلا',
      'حجر طبيعي',
      'رخام أبيض',
      'رخام رمادي',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-03-stone-nero-marquina-veined',
    file: '/images/blog-ai/s1-2026-11-03-stone-nero-marquina-veined.jpg',
    scene:
      'مشهد تصويري لـVeined Nero Marquina Marble بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Veined Nero Marquina Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'marble',
      'nero-marquina',
      'polished',
      'honed',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-slip-resistance-flooring',
    file: '/images/blog-ai/stone-slip-resistance-flooring.jpg',
    scene:
      '',
    prompt:
      'Macro photograph of a slip resistance test on a honed beige limestone floor tile, a pendulum tester resting on the wet surface, water droplets visible, workshop background, daylight, sharp focus, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-03-stone-golden-sandstone-classic',
    file: '/images/blog-ai/s2-2026-11-03-stone-golden-sandstone-classic.jpg',
    scene:
      'مشهد تصويري لـحجر رملي ذهبي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Golden Sandstone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-03-stone-granite-black-white',
    file: '/images/blog-ai/s3-2026-11-03-stone-granite-black-white.jpg',
    scene:
      'مشهد تصويري لـجرانيت أسود أبيض بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Black White Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'granite',
      'black-white',
      'marble',
      'stone',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-03-stone-granite-black-white-ig',
    file: '/images/blog-ai/s3-2026-11-03-stone-granite-black-white-ig.jpg',
    scene:
      'مشهد تصويري لـجرانيت أسود أبيض مصقول على خلفية بيضاء',
    prompt:
      'Black White Granite polished slab on a white background, minimalist architectural product photography, soft shadow, high detail, no text, no watermark',
    topics: [
      'granite',
      'black-white',
      'marble',
      'stone',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-joint-width-facade-medina',
    file: '/images/blog-ai/stone-joint-width-facade-medina.jpg',
    scene:
      '',
    prompt:
      'Macro photograph of a stone facade corner showing horizontal and vertical mortar joints of different widths, beige limestone slabs, a measuring tape resting across a joint, daylight, sharp focus, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-thermal-expansion-medina',
    file: '/images/blog-ai/stone-thermal-expansion-medina.jpg',
    scene:
      '',
    prompt:
      'Macro photograph of a stone facade with visible expansion joints, beige limestone slabs, a thermometer resting on the surface, daylight, sharp focus, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-04-stone-portoro-gold',
    file: '/images/blog-ai/s1-2026-11-04-stone-portoro-gold.jpg',
    scene:
      'مشهد تصويري لـرخام بورتورو الذهبي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Golden Portoro Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'بورتورو',
      'ذهب',
      'رخام أسود',
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-sink-installation-madina',
    file: '/images/blog-ai/natural-stone-sink-installation-madina.jpg',
    scene:
      'مغسلة حجر natural being installed on a wooden workbench, hands holding a silicone gun, workshop background, daylight',
    prompt:
      'Macro photograph of a stone washbasin being installed on a wooden workbench, hands holding a silicone gun, workshop background, daylight, sharp focus',
    topics: [
      'مغاسل حجر، تركيب، Medina، تثبيت، سيليكون، حمام',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-04-stone-red-sandstone',
    file: '/images/blog-ai/s2-2026-11-04-stone-red-sandstone.jpg',
    scene:
      'مشهد تصويري لـحجر رملي أحمر بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Red Sandstone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر رملي',
      'Red Sandstone',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-04-stone-red-sandstone-ig',
    file: '/images/blog-ai/s2-2026-11-04-stone-red-sandstone-ig.jpg',
    scene:
      'مشهد تصويري لـحجر رملي أحمر بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Red Sandstone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر رملي',
      'Red Sandstone',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-shower-walls-bathrooms-medina',
    file: '/images/blog-ai/stone-shower-walls-bathrooms-medina.jpg',
    scene:
      '',
    prompt:
      'Editorial photograph of a bathroom shower wall clad in filled travertine stone, warm beige tones, matte finish, brushed nickel fixtures, soft natural light from a window, clean modern design, professional interior photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-04-stone-granite-brown-dark',
    file: '/images/blog-ai/s3-2026-11-04-stone-granite-brown-dark.jpg',
    scene:
      'مشهد تصويري لـDark Brown Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Dark Brown Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'حجر طبيعي',
      'واجهات',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-bathroom-walls-medina',
    file: '/images/blog-ai/stone-bathroom-walls-medina.jpg',
    scene:
      '',
    prompt:
      'Editorial photograph of a bathroom shower wall clad in filled travertine stone, warm beige tones, matte finish, brushed nickel fixtures, soft natural light from a window, clean modern design, professional interior photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-04-stone-medina-stone-facade-home-designs',
    file: '/images/blog-ai/s4-2026-11-04-stone-medina-stone-facade-home-designs.jpg',
    scene:
      'منظر لواجهات منازل مغشاة بالحجر الطبيعي في حي سكني',
    prompt:
      'A quiet residential street with villas clad in natural stone, a different facade design per house, warm morning sunlight, wide architectural photography, no people, no text',
    topics: [
      'natural stone',
      'facade design',
      'villa',
      'residential architecture',
      'stone cladding',
      'warm sunlight',
      'Medina',
      'home exterior',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-cladding-maintenance-medina',
    file: '/images/blog-ai/stone-cladding-maintenance-medina.jpg',
    scene:
      '',
    prompt:
      'Professional stone facade cleaning in Medina, worker with soft brush and water, warm morning light, no text',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-10-24-stone-marble-kitchen-acids',
    file: '/images/blog-ai/s6-2026-10-24-stone-marble-kitchen-acids.jpg',
    scene:
      'يد تمسح عصير حماض مسكوبا على سطح رخامي كريمي داخل مطبخ بإضاءة نافذة طبيعية، مع إظهار نسيج السطح ولمعته.',
    prompt:
      'Editorial photograph in a kitchen: a hand wiping spilled citrus juice from a creamy marble countertop with a soft cloth, close-up on surface texture and matte finish, natural window light, documentary style, no text or lettering.',
    topics: [
      'رخام المطبخ',
      'حمض الليمون على الرخام',
      'تأثير الحموض على الرخام',
      'صيانة رخام المطبخ',
      'حجر طبيعي',
      'تنظيف الرخام',
    ],
    usedBy: [''],
  },  {
    slug: 's6-2026-10-24-stone-marble-kitchen-acids-ig',
    file: '/images/blog-ai/s6-2026-10-24-stone-marble-kitchen-acids-ig.jpg',
    scene:
      'يد تمسح عصير حماض مسكوبا على سطح رخامي كريمي داخل مطبخ بإضاءة نافذة طبيعية، مع إظهار نسيج السطح ولمعته.',
    prompt:
      'Editorial photograph in a kitchen: a hand wiping spilled citrus juice from a creamy marble countertop with a soft cloth, close-up on surface texture and matte finish, natural window light, documentary style, no text or lettering.',
    topics: [
      'رخام المطبخ',
      'حمض الليمون على الرخام',
      'تأثير الحموض على الرخام',
      'صيانة رخام المطبخ',
      'حجر طبيعي',
      'تنظيف الرخام',
    ],
    usedBy: [''],
  },  {
    slug: 's4-2026-11-03-stone-stone-facade-cost-per-meter',
    file: '/images/blog-ai/s4-2026-11-03-stone-stone-facade-cost-per-meter.jpg',
    scene: 'واجهة حجرية بتكلفة محسوبة، صورة توضيحية',
  },
  {
    slug: 's6-2026-10-30-stone-basin-installation-steps',
    file: '/images/blog-ai/s6-2026-10-30-stone-basin-installation-steps.jpg',
    scene: 'خطوات تركيب مغسلة حجر، صورة توضيحية',
  },
  {
    slug: 'stone-polishing-grinding-guide',
    file: '/images/blog-ai/stone-polishing-grinding-guide.png',
    scene: 'تلميع وطحن حجر، صورة توضيحية',
  },
  {
    slug: 's6-2026-11-04-stone-cream-marble',
    file: '/images/blog-ai/s6-2026-11-04-stone-cream-marble.jpg',
    scene:
      'مشهد تصويري لـرخام كريمي معرّق ذهبي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Golden Veined Cream Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'كريمي',
      'معرّق',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-05-stone-super-white-quartzite',
    file: '/images/blog-ai/s1-2026-11-05-stone-super-white-quartzite.jpg',
    scene:
      'مشهد تصويري لـكوارتزيت سوبر وايت بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Super White Quartzite marble, polished surface finish, professional architectural photography, soft daylight, high detail',
    topics: [
      'كوارتزيت',
      'سوبر وايت',
      'رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-05-stone-slate-grey',
    file: '/images/blog-ai/s2-2026-11-05-stone-slate-grey.jpg',
    scene:
      'مشهد تصويري لـأردواز رمادي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Grey Slate limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر طبيعي',
      'أردواز',
      'slate',
    ],
    usedBy: [''],
  },
  {
    slug: 'granite-kitchen-islands-medina',
    file: '/images/blog-ai/granite-kitchen-islands-medina.jpg',
    scene:
      'جزيرة مطبخ بأسطح جرانيت في تصميم حديث بالمدينة المنورة',
    prompt:
      'Modern kitchen island with dark granite countertop, Medina style interior, warm lighting, clean lines, no text',
    topics: [
      'مطابخ جرانيت',
      'جزيرة',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-05-equip-10',
    file: '/images/blog-ai/s4-2026-11-05-equip-10.jpg',
    scene:
      'مشهد تصويري لـرافعة تلسكوبية لودر في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A telescopic handler lifting pallets on a site, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'رافعة تلسكوبية',
      'لودر',
      'معدات',
      'تأجير',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-terrace-maintenance-medina',
    file: '/images/blog-ai/stone-terrace-maintenance-medina.jpg',
    scene:
      '',
    prompt:
      'Editorial photo of a stone terrace being maintained, worker with soft brush, warm Medina sunlight, no text',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-05-stone-crema-marfil-select',
    file: '/images/blog-ai/s5-2026-11-05-stone-crema-marfil-select.jpg',
    scene:
      'مشهد تصويري لـرخام كريما مارفيل سيليكت بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Crema Marfil Select Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'كريما مارفيل',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-cutting-tools-guide-medina',
    file: '/images/blog-ai/stone-cutting-tools-guide-medina.jpg',
    scene:
      '',
    prompt:
      'Diamond blade stone cutting saw in workshop, marble slab being cut, water cooling, safety gear, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-05-stone-basalt-dark',
    file: '/images/blog-ai/s6-2026-11-05-stone-basalt-dark.jpg',
    scene:
      'مشهد تصويري لـبازلت داكن بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Dark Basalt limestone, polished surface finish, professional architectural photography, soft daylight, high detail',
    topics: [
      'بازلت',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-06-stone-perlato-grey-marble',
    file: '/images/blog-ai/s1-2026-11-06-stone-perlato-grey-marble.jpg',
    scene:
      'مشهد تصويري لـرخام بيرلاتو رمادي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Perlato Grey Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail',
    topics: [
      'marble',
      'perlato',
      'grey',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-outdoor-stairs-medina',
    file: '/images/blog-ai/stone-outdoor-stairs-medina.jpg',
    scene:
      'سلم حجر خارجي لمنزل في المدينة المنورة عند الغروب',
    prompt:
      'Outdoor stone staircase leading to a villa entrance, warm sunset light, clean lines, safety texture, no people',
    topics: [
      'سلالم حجر',
      'واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-06-stone-black-basalt',
    file: '/images/blog-ai/s2-2026-11-06-stone-black-basalt.jpg',
    scene:
      'مشهد تصويري لـبازلت أسود بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Black Basalt limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'بازلت أسود',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-06-stone-granite-brown-grey',
    file: '/images/blog-ai/s3-2026-11-06-stone-granite-brown-grey.jpg',
    scene:
      'مشهد تصويري لـجرانيت رمادي بني بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Grey Brown Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'granite',
    ],
    usedBy: [''],
  },
  {
    slug: 'marble-bathroom-floors-medina',
    file: '/images/blog-ai/marble-bathroom-floors-medina.jpg',
    scene:
      'أرضية حمام ببلاط رخام بيج بتشطيب غير لامع، ومنشفة مطوية وفرشاة خشبية على الحافة، وإضاءة نهارية ناعمة',
    prompt:
      'Editorial photograph of a bathroom floor in warm beige honed marble tiles with a subtle non-slip texture, a folded cotton towel and a wooden bath brush placed near the edge, soft daylight from a side window, Medina home interior, no people, no text, professional photography, sharp focus',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-06-equip-11',
    file: '/images/blog-ai/s4-2026-11-06-equip-11.jpg',
    scene:
      'مشهد تصويري لـلوبد في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A hydraulic lowbed trailer transporting heavy equipment, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'لوبد، معدات ثقيلة، نقل',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-countertop-sealing-guide-medina',
    file: '/images/blog-ai/stone-countertop-sealing-guide-medina.jpg',
    scene:
      '',
    prompt:
      'Close-up of applying stone sealer to marble countertop with brush, warm indoor light, clean surface, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-06-stone-carrara-vessel-sink',
    file: '/images/blog-ai/s5-2026-11-06-stone-carrara-vessel-sink.jpg',
    scene:
      'مشهد تصويري لـCarrara Round Vessel Sink بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Carrara Round Vessel Sink stone washbasin, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'مغاسل',
      'رخام',
      'كارارا',
      'مغسلة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-veneer-installation-medina',
    file: '/images/blog-ai/stone-veneer-installation-medina.jpg',
    scene:
      'مسطرين معجون ومطرقة مطاطية على ألواح تكسية حجرية مكدسة فوق طاولة عمل، ودلو مونة وميزان مياه بجانبها',
    prompt:
      'Editorial photo of a notched trowel and a rubber mallet resting on stacked natural stone veneer panels on a workbench, bucket of thin-set mortar and a spirit level nearby, workshop background, daylight, no people, no text, professional photography, sharp focus',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-06-stone-stone-finishes-guide',
    file: '/images/blog-ai/s6-2026-11-06-stone-stone-finishes-guide.jpg',
    scene:
      'ثلاث عيّنات حجر جنباً إلى جنب تُظهر تشطيباً مصقولاً وآخر مطفأً وثالثاً مجروشاً على طاولة ورشة',
    prompt:
      'Three stone sample tiles side by side showing polished, honed and textured finishes on a workshop table, soft daylight, editorial photography, macro detail',
    topics: [
      'تشطيبات',
      'حجر طبيعي',
      'رخام',
      'جرانيت',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-07-stone-thassos-white-veined',
    file: '/images/blog-ai/s1-2026-11-07-stone-thassos-white-veined.jpg',
    scene:
      'مشهد تصويري لـVeined Thassos Marble بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Veined Thassos Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'ثاسوس',
      'أبيض',
      'مخطط',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-fireplace-design-medina',
    file: '/images/blog-ai/stone-fireplace-design-medina.jpg',
    scene:
      '',
    prompt:
      'Stone fireplace in living room, Medina villa, natural limestone surround, warm fire glow, cozy interior, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-07-stone-limestone-white-compact',
    file: '/images/blog-ai/s2-2026-11-07-stone-limestone-white-compact.jpg',
    scene:
      'مشهد تصويري لـCompact White Limestone بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Compact White Limestone limestone, polished surface finish, professional architectural photography, soft daylight, high detail',
    topics: [
      'حجر طبيعي',
      'حجر جيري',
      'Compact White Limestone',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-07-stone-rosso-brazilian-extra',
    file: '/images/blog-ai/s3-2026-11-07-stone-rosso-brazilian-extra.jpg',
    scene:
      'مشهد تصويري لـExtra Rosso Brazilian Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Extra Rosso Brazilian Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'رخام',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-floor-polishing-medina',
    file: '/images/blog-ai/stone-floor-polishing-medina.jpg',
    scene:
      'تلميع أرضية رخام في فيلا بالمدينة المنورة',
    prompt:
      'Stone floor polishing in Medina villa, marble floor being polished, professional equipment, clean interior, warm lighting, no people, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-07-equip-12',
    file: '/images/blog-ai/s4-2026-11-07-equip-12.jpg',
    scene:
      'مشهد تصويري لـوايت ماء في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A water tanker truck filling a site tank, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-07-equip-12-ig',
    file: '/images/blog-ai/s4-2026-11-07-equip-12-ig.jpg',
    scene:
      'مشهد تصويري لـوايت ماء في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Water tanker truck at construction site filling water tank, industrial photography, warm sunlight, dust particles, sharp focus, high detail, professional, no text, no watermark',
    topics: [
      'معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-staircase-medina',
    file: '/images/blog-ai/stone-staircase-medina.jpg',
    scene:
      '',
    prompt:
      'Stone staircase in Medina villa, natural marble steps, warm interior lighting, clean design, no people, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-flooring-insulation-medina',
    file: '/images/blog-ai/stone-flooring-insulation-medina.jpg',
    scene:
      'مقطع عرضي لأرضية حجرية مع طبقات العزل',
    prompt:
      'Cross section diagram of natural stone flooring with waterproofing and thermal insulation layers, technical illustration, clean white background',
    topics: [
      'عزل حجر',
      'أرضيات',
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-07-stone-calacatta-vessel-sink',
    file: '/images/blog-ai/s6-2026-11-07-stone-calacatta-vessel-sink.jpg',
    scene:
      'مشهد تصويري لـCalacatta Oval Vessel Sink بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Calacatta Oval Vessel Sink stone washbasin, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'مغاسل',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-08-stone-rosso-levanto-rosso',
    file: '/images/blog-ai/s1-2026-11-08-stone-rosso-levanto-rosso.jpg',
    scene:
      'مشهد تصويري لـرخام ليفانتو الأحمر بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Rosso Levanto marble, polished surface finish',
    topics: [
      'رخام',
      'رخام ليفانتو',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-countertop-kitchen-medina',
    file: '/images/blog-ai/stone-countertop-kitchen-medina.jpg',
    scene:
      '',
    prompt:
      'Stone kitchen countertop in Medina villa, granite surface, clean kitchen, warm lighting, no people, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-08-stone-limestone-cream-compact',
    file: '/images/blog-ai/s2-2026-11-08-stone-limestone-cream-compact.jpg',
    scene:
      'مشهد تصويري لـحجر جيري كريمي مصمت بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Compact Cream Limestone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'limestone',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-garden-paving-medina',
    file: '/images/blog-ai/stone-garden-paving-medina.jpg',
    scene:
      '',
    prompt:
      'Stone garden path in Medina villa, natural limestone pavers, green plants, warm sunlight, clean design, no people',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-08-equip-13',
    file: '/images/blog-ai/s4-2026-11-08-equip-13.jpg',
    scene:
      'مشهد تصويري لـجي سي بي في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A JCB backhoe loader working on a site, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'جي سي بي',
      'حفارات',
      'معدات ثقيلة',
      'ديارنا الحديثة',
    ],
    usedBy: [''],
  },
  {
    slug: 'limestone-paving-medina-outdoor',
    file: '/images/blog-ai/limestone-paving-medina-outdoor.jpg',
    scene:
      'ممر حديقة مرصوف ببلاط حجر جيري بيج بنسق متداخل، وأشعة شمس دافئة وظلال ناعمة بين الفواصل، وأصيص حجري بنباتات خضراء',
    prompt:
      'Editorial photo of an outdoor garden path paved with beige limestone tiles in a running bond pattern, warm sunlight casting soft shadows between joints, a stone planter with green plants at the edge, Medina villa garden, no people, no text, professional photography, sharp focus',
    topics: [
      'تبليط حجر جيري',
      'أرضيات خارجية',
      'حجر جيري',
      'أرضيات حديقة',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-08-stone-sandstone-facades-cladding',
    file: '/images/blog-ai/s5-2026-11-08-stone-sandstone-facades-cladding.jpg',
    scene:
      'نجار حجر يثبّت لوح حجر رملي مشطوف على واجهة فيلا بيديه ومطرقة مطاطية، وعامل آخر يفحص الاستواء بخيط، وغبار القطع في الضوء.',
    prompt:
      'Editorial scene: a mason carefully setting a rough-hewn sandstone panel onto a villa facade with a rubber mallet, a second worker checking alignment with a string line, dust from cutting visible in daylight, close-up of stone texture and shadow, no text',
    topics: [
      'واجهات',
      'حجر رملي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-wall-cladding-outdoor-medina',
    file: '/images/blog-ai/stone-wall-cladding-outdoor-medina.jpg',
    scene:
      '',
    prompt:
      'Stone wall cladding exterior in Medina, natural limestone facade, warm sunlight, clean design, no people, professional photography',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-08-stone-marble-kitchen-acids',
    file: '/images/blog-ai/s6-2026-11-08-stone-marble-kitchen-acids.jpg',
    scene:
      'يد تمسح عصير حموض مسكوبا على سطح رخامي كريمي داخل مطبخ بإضاءة نافذة طبيعية، مع إظهار نسيج السطح ولمعته.',
    prompt:
      'Editorial photograph in a kitchen: a hand wiping spilled citrus juice from a creamy marble countertop with a soft cloth, close-up on surface texture and matte finish, natural window light, documentary style, no text or lettering.',
    topics: [
      'رخام',
      'مطبخ',
      'أحماض',
      'صيانة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-09-stone-buccino-italian-marble',
    file: '/images/blog-ai/s1-2026-11-09-stone-buccino-italian-marble.jpg',
    scene:
      'مشهد تصويري لـرخام بوتشينو بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Bianco Buccino Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'بوتشينو',
      'مغاسل',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-garden-path-medina',
    file: '/images/blog-ai/stone-garden-path-medina.jpg',
    scene:
      'مسار حديقة ببلاط حجر جيري في فيلا بالمدينة المنورة',
    prompt:
      'Stone garden path in Medina villa, natural limestone pavers, green plants, warm sunlight, clean design, no people, professional photography',
    topics: [
      'تبليط حدائق',
      'stone paving',
      'حديقة',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-09-stone-golden-sandstone-layered',
    file: '/images/blog-ai/s2-2026-11-09-stone-golden-sandstone-layered.jpg',
    scene:
      'مشهد تصويري لـحجر رملي ذهبي طبقي بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Layered Golden Sandstone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر رملي',
    ],
    usedBy: [''],
  },
  {
    slug: 'basalt-stone-medina-facades',
    file: '/images/blog-ai/basalt-stone-medina-facades.jpg',
    scene:
      'واجهة فيلا حديثة بألواح بازلت داكنة بفواصل ظاهرة، وباب خشبي وإضاءة مسائية دافئة تمسح سطح الحجر',
    prompt:
      'Editorial photo of a modern villa facade clad in dark basalt stone panels with visible joint lines, a wooden entrance door, warm evening light grazing the stone surface, Medina residential street, no people, no text, professional photography, sharp focus',
    topics: [
      'حجر بازلت',
      'واجهات بازلت',
      'بازلت أسود',
      'واجهات خارجية',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-09-stone-granite-walnut-brown',
    file: '/images/blog-ai/s3-2026-11-09-stone-granite-walnut-brown.jpg',
    scene:
      'مشهد تصويري لـWalnut Brown Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'split-screen before/after Walnut Brown Granite facade',
    topics: [
      'جرانيت',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-09-equip-14',
    file: '/images/blog-ai/s4-2026-11-09-equip-14.jpg',
    scene:
      'مشهد تصويري لـرصاصة في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A Bomag road roller compacting asphalt, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'equipments',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-09-stone-nero-assoluto-sink',
    file: '/images/blog-ai/s5-2026-11-09-stone-nero-assoluto-sink.jpg',
    scene:
      'مشهد تصويري لـNero Assoluto Undermount Sink بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Nero Assoluto Undermount Sink stone washbasin, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'مغاسل، حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-terrace-roof-installation-medina',
    file: '/images/blog-ai/stone-terrace-roof-installation-medina.jpg',
    scene:
      'عاملان يركّبان بلاطات حجر طبيعي على سطح شرفة في المدينة المنورة باستخدام مجرفة مسننة وميزان تسوية، مع مطرقة مطاطية ودلو لاصق في ضوء النهار',
    prompt:
      'Editorial photo of two installers laying natural stone pavers on a rooftop terrace in Medina, notched trowel and spirit level on the deck, rubber mallet and bucket of adhesive nearby, bright daylight, no text',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 's6-2026-11-09-stone-stone-facade-cost-factors',
    file: '/images/blog-ai/s6-2026-11-09-stone-stone-facade-cost-factors.jpg',
    scene:
      'مهندس ومقاول يراجعان نماذج حجر لواجهة على طاولة في مكتب موقع بناء',
    prompt:
      'Editorial scene: an architect and a contractor reviewing stone cladding samples on a table at a construction site office',
    topics: [
      'واجهات',
      'حجر',
      'تكلفة',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-10-stone-dark-emperador-deep',
    file: '/images/blog-ai/s1-2026-11-10-stone-dark-emperador-deep.jpg',
    scene:
      'مشهد تصويري لـرخام إمبرادور العميق بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Deep Emperador Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'حجر طبيعي',
      'ديارنا',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-edge-profiles-medina',
    file: '/images/blog-ai/stone-edge-profiles-medina.jpg',
    scene:
      'لقطة مقربة لبروفيلات حافة جرانيت (bullnose, ogee, beveled) مقارنة في إضاءة ورشة',
    prompt:
      'Close-up of granite countertop edge profiles bullnose ogee beveled comparison, workshop lighting, professional photography',
    topics: [
      'edge profiles',
      'بروفيلات',
      'جرانيت',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-10-stone-sandstone-beige',
    file: '/images/blog-ai/s2-2026-11-10-stone-sandstone-beige.jpg',
    scene:
      'مشهد تصويري لـحجر رملي بيج بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Beige Sandstone limestone, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'stone',
      'sandstone',
      'limestone',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-10-stone-granite-tan-brown',
    file: '/images/blog-ai/s3-2026-11-10-stone-granite-tan-brown.jpg',
    scene:
      'مشهد تصويري لـTan Brown Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Tan Brown Granite split before/after polished facade',
    topics: [
      'جرانيت',
      'واجهات',
      'تشطيبات',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-10-equip-15',
    file: '/images/blog-ai/s4-2026-11-10-equip-15.jpg',
    scene:
      'مشهد تصويري لـجريدر في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A motor grader levelling a road, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'machinery',
      'heavy-equipment',
      'road',
    ],
    usedBy: [''],
  },
  {
    slug: 's5-2026-11-10-stone-interior-stone-floors',
    file: '/images/blog-ai/s5-2026-11-10-stone-interior-stone-floors.jpg',
    scene:
      'يدان بقفازات تثبتان بلاطة ترافرتينو كبيرة في ملاط لاصق فوق قاعدة إسمنتية باستخدام مجرفة مسنونة ومسافات بلاستيكية.',
    prompt:
      'Editorial photograph: gloved hands setting a large travertine floor tile into fresh mortar on a concrete slab, notched trowel and plastic spacers beside the tile, low working light in a quiet interior space, documentary detail shot, no text or lettering.',
    topics: [
      'حجر طبيعي',
      'رخام',
      'جرانيت',
      'مغاسل',
      'مطابخ',
      'واجهات',
      'تشطيبات',
      'معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-14-stone-mugla-bianco-select',
    file: '/images/blog-ai/s1-2026-11-14-stone-mugla-bianco-select.jpg',
    scene:
      'مشهد تصويري لـرخام موغلا السيليكت بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Mugla Bianco Select Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'حجر طبيعي',
      'موغلا بيانكو',
      'رخام موغلا',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-14-stone-golden-travertine',
    file: '/images/blog-ai/s2-2026-11-14-stone-golden-travertine.jpg',
    scene:
      'مشهد تصويري لحجر الترافنتين الذهبي الفاتح المصقول في واجهة بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Light Golden Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'حجر طبيعي',
      'ترافينتين',
      'ترافنتين ذهبي',
      'واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-14-stone-kashmir-white-fine',
    file: '/images/blog-ai/s3-2026-11-14-stone-kashmir-white-fine.jpg',
    scene:
      'صورة توضيحية مقارنة قبل وبعد لواجهة فيلا تحولت من أسطح إسمنتية عادية إلى كسوة جرانيت أبيض ناعم مصقول',
    prompt:
      'Before and after facade transformation split screen: plain grey stucco villa exterior transformed with polished white granite cladding panels, architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'واجهات',
      'تشطيبات',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-14-equip-17',
    file: '/images/blog-ai/s4-2026-11-14-equip-17.jpg',
    scene:
      'مشهد تصويري لجرافة كات مجنزرة تدفع التربة في موقع أعمال مغبر بإضاءة طبيعية',
    prompt:
      'A CAT D8 bulldozer pushing soil on a site, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'معدات',
      'بلدوزر',
      'تأجير_معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-15-stone-bardiglio-veined',
    file: '/images/blog-ai/s1-2026-11-15-stone-bardiglio-veined.jpg',
    scene:
      'رخام مصقول بعروق رمادية على هيكل حجري بإضاءة طبيعية',
    prompt:
      'Veined Bardiglio Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'marble',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-restoration-cleaning-medina',
    file: '/images/blog-ai/stone-restoration-cleaning-medina.jpg',
    scene:
      'ماكينة تلميع ثابتة فوق لوح رخام في ورشة عمل',
    prompt:
      'Macro photograph of a rotary polishing buffing machine head resting on a beige natural marble slab surface on a workbench, foam cleaning residue on the stone, workshop background, daylight, sharp focus, no people, no hands, static tool on surface, professional photography, high detail',
    topics: [
      'ترميم حجر',
      'stone restoration',
      'تنظيف',
    ],
    usedBy: [''],
  },
  {
    slug: 's2-2026-11-15-stone-travertine-vein-cut',
    file: '/images/blog-ai/s2-2026-11-15-stone-travertine-vein-cut.jpg',
    scene:
      'واجهة داخلية مكسوة بحجر الترافنتين الطبيعي بعروق بنية على خلفية بيج كريمي، تشطيب مطفي، إضاءة نهارية ناعمة',
    prompt:
      'Vein Cut Travertine travertine, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark, sharp focus, crisp, clear, well-defined, ultra realistic',
    topics: [
      'travertine',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-15-stone-indian-galaxy-black',
    file: '/images/blog-ai/s3-2026-11-15-stone-indian-galaxy-black.jpg',
    scene:
      'مشهد مقارنة قبل وبعد لواجهة فيلا: جدار خرساني خام قبل الكسوة، ثم واجهة مكسوة بجرانيت جالاكسي أسود مصقول ببقع ذهبية وفضية',
    prompt:
      'Modern luxury villa facade fully clad in polished Indian Black Galaxy Granite, black natural stone slabs with golden and silver speckled crystals, before and after split with bare concrete wall, architectural photography, soft daylight, high detail, no people, no text, no watermark',
    topics: [
      'granite',
    ],
    usedBy: [''],
  },
  {
    slug: 'travertine-polishing-maintenance-medina',
    file: '/images/blog-ai/travertine-polishing-maintenance-medina.jpg',
    scene:
      'ماكينة تلميع بقرص صوف على أرضية ترافرتينو بجانب دلو صغير بمسحوق تلميع وقطعة قماش نظيفة',
    prompt:
      'Editorial photo of a polishing machine with a buffing pad resting on a travertine floor beside a small bucket of polishing powder, a clean cloth nearby, warm workshop light, Medina home interior, no people, no text, professional photography, sharp focus',
    topics: [
      'تلميع ترافرتينو',
      'صيانة ترافرتينو',
      'تلميع حجر',
      'المدينة المنورة',
      'ترافرتينو',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-05-stone-granite-gabbro-dark',
    file: '/images/blog-ai/s3-2026-11-05-stone-granite-gabbro-dark.jpg',
    scene:
      'مشهد تصويري لـDark Gabbro Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Dark Gabbro Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'جابرو',
      'حجر طبيعي',
      'واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 's3-2026-11-08-stone-granite-silver-wave',
    file: '/images/blog-ai/s3-2026-11-08-stone-granite-silver-wave.jpg',
    scene:
      'مشهد تصويري لـSilver Wave Granite بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Silver Wave Granite granite, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'جرانيت',
      'حجر طبيعي',
      'واجهات',
    ],
    usedBy: [''],
  },
  {
    slug: 's4-2026-11-15-equip-18',
    file: '/images/blog-ai/s4-2026-11-15-equip-18.jpg',
    scene:
      'مشهد تصويري لقلاب هيدروليكي في موقع عمل بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'A hydraulic tipper dump truck on a construction site, professional industrial photography, real construction site, warm daylight, dust in the air, sharp focus, high detail, no text, no watermark',
    topics: [
      'معدات',
      'قلاب',
      'تأجير_معدات',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-maintenance-medina',
    file: '/images/blog-ai/stone-maintenance-medina.jpg',
    scene:
      'فني بقفازات يمسح سطحاً حجرياً بقماشة ناعمة وزجاجة منظف متعادل على طاولة عمل',
    prompt:
      'Editorial scene: a technician\'s gloved hands wiping a natural stone countertop with a soft cloth and a small bottle of neutral cleaner on a workbench, workshop background, daylight',
    topics: [
      'صيانة الحجر',
      'تنظيف متعادل',
      'عزل الأسطح',
      'منظف حجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'granite-kitchen-countertop-medina',
    file: '/images/blog-ai/granite-kitchen-countertop-medina.jpg',
    scene:
      'سطح مطبخ جرانيت مصقول عليه لوح تقطيع خشبي وسكين وصحن ليمون، وخلفية حجرية بإضاءة مطبخ ناعمة',
    prompt:
      'Editorial photo of a polished granite kitchen countertop with a wooden cutting board, a knife and a bowl of lemons resting on it, a stone backsplash behind, soft kitchen light, Medina home interior, no people, no text, professional photography, sharp focus',
    topics: [
      'أسطح مطبخ جرانيت',
      'جرانيت مطبخ',
      'سطح مطبخ حجر',
      'المدينة المنورة',
      'أسطح حجرية',
    ],
    usedBy: [''],
  },
  {
    slug: 'bathroom-floor-drain-slope-stone-medina',
    file: '/images/blog-ai/bathroom-floor-drain-slope-stone-medina.jpg',
    scene:
      'أرضية دش ببلاط حجري بيج مطفي تميل بلطف نحو مصرف أرضي مربع من الفولاذ، مع قطرات ماء على السطح وجدار مبلط في الخلفية',
    prompt:
      'Editorial photograph of a shower floor in honed beige stone tiles sloping gently toward a square stainless steel floor drain, water droplets on the surface, tiled wall in the background, Medina home bathroom, no people, no text, professional photography, sharp focus',
    topics: [
      'ميل أرضية الحمام، صرف أرضية الحمام، أرضية حمام حجرية، مقاومة الانزلاق، المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-washbasin-care-medina',
    file: '/images/blog-ai/stone-washbasin-care-medina.jpg',
    scene:
      '',
    prompt:
      'Editorial photo of hands polishing a natural stone washbasin in a Medina bathroom, soft microfiber cloth and a small bowl of mild solution on the counter, warm neutral tones, close-up, no text',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-vs-artificial-stone-medina',
    file: '/images/blog-ai/natural-vs-artificial-stone-medina.jpg',
    scene:
      'عيّنتان مربعتان من الحجر فوق طاولة عمل، واحدة بعروق طبيعية غير منتظمة والأخرى بنقشة موحدة متكررة، وبجانبهما عدسة مكبرة ومسطرة معدنية',
    prompt:
      'Editorial photo of two square stone tile samples side by side on a workbench, one with natural irregular veining and the other with a uniform printed pattern, a small magnifying glass and a metal ruler resting beside them, workshop background, daylight, no people, no text, professional photography, sharp focus',
    topics: [
      'الحجر الطبيعي',
      'الحجر الصناعي',
      'مقارنة الأحجار',
      'المدينة المنورة',
      'عيّنات حجر',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-heritage-restoration-medina',
    file: '/images/blog-ai/stone-heritage-restoration-medina.jpg',
    scene:
      'واجهة مبنى تراثي قديم من الحجر الجيري البيج متآكلة السطح، مع رقع إصلاح ظاهرة وتنظيف جزئي، في شارع مدينة قديمة، إضاءة نهارية، بلا أشخاص',
    prompt:
      'Photograph of a heritage stone building facade after restoration, close view of weathered beige limestone blocks with patched repairs and partial cleaning, old town street, daylight, sharp focus, professional photography, no people, no text',
    topics: [
      'ترميم الحجر، المباني التراثية، المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-staircase-design-villas-medina',
    file: '/images/blog-ai/stone-staircase-design-villas-medina.jpg',
    scene:
      'درجتا سلم من الجرانيت بكافة أمامية مستديرة متراصتان على طاولة ورشة مغبرة وبجانبهما قرص تلميع',
    prompt:
      'Editorial workshop photograph of a thick granite stair tread with a rounded nosing edge lying on a dusty stone-mason workbench, a diamond polishing pad beside it, fine stone dust in the air, daylight from a window, no people, no hands, no text, professional photography, sharp focus',
    topics: [
      'سلالم حجر',
      'درجات جرانيت',
      'حافة درجة',
      'ورشة حجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-sink-installation-medina',
    file: '/images/blog-ai/stone-sink-installation-medina.jpg',
    scene:
      'مغسلة حوض حجرية منحوتة على خزانة خشبية، وخلاط نحاسي ومنشفة مطوية بجانبها، وإضاءة حمام ناعمة',
    prompt:
      'Editorial photo of a carved natural stone vessel sink on a wooden vanity, a brass faucet and a folded towel beside it, a small bowl of soap, soft bathroom light, Medina home interior, no people, no text, professional photography, sharp focus, high detail, 8k',
    topics: [
      'مغاسل حجر',
      'حوض حجر',
      'تركيب مغاسل',
      'المدينة المنورة',
      'رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-wall-cladding-medina',
    file: '/images/blog-ai/stone-wall-cladding-medina.jpg',
    scene:
      'جدار رئيسي بكسوة حجر طبيعي بنقشة متراصة بدرجات البيج الدافئ، وأريكة منخفضة أمامه وإضاءة مخفية تبرز نسيج الحجر',
    prompt:
      'Editorial interior photo of a living room feature wall in stacked natural stone cladding in warm beige tones, a low sofa with neutral cushions in front, recessed warm lighting grazing the stone texture, Medina home interior, no people, no text, professional photography, sharp focus',
    topics: [
      'تكسية جدران',
      'جدار حجري',
      'ديكور داخلي',
      'المدينة المنورة',
      'حجر طبيعي',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-garden-benches-medina',
    file: '/images/blog-ai/stone-garden-benches-medina.jpg',
    scene:
      'عامل يركّب مقعداً حجرياً في فناء منزل بالمدينة المنورة مع ألواح حجر وأدوات حوله',
    prompt:
      'Editorial photograph of a craftsman setting a polished granite garden bench into a compacted mortar bed in a Medina courtyard, warm late afternoon light, fine dust in the air, tools and stone slabs arranged around, no text, no watermark',
    topics: [
      'مقاعد حجرية، فناء، تركيب، جرانيت، حديقة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-quality-tests-medina',
    file: '/images/blog-ai/stone-quality-tests-medina.jpg',
    scene:
      'عيّنة حجر جيري بيج على طاولة مختبر وعلى سطحها قدمة رقمية (digital caliper) لقياس السماكة، وميزان صغير وكوب ماء بجانبها',
    prompt:
      'Macro photograph of a natural stone sample being tested, a digital caliper measuring thickness on a beige limestone slab, a small digital scale and a glass of water nearby, laboratory bench, daylight, sharp focus, professional photography, no people, no text',
    topics: [
      'فحص جودة الحجر',
      'اختبار امتصاص الماء',
      'تفاوت السماكة',
      'استلام الحجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-garden-planters-raised-beds-medina',
    file: '/images/blog-ai/stone-garden-planters-raised-beds-medina.jpg',
    scene:
      'حوض زرع مرتفع مبني من بلوكات حجر جيري بيج متراصة ومليء بالتربة والشجيرات الصغيرة بجوار ممر حديقة',
    prompt:
      'Editorial photograph of a raised garden planter built from stacked beige natural limestone blocks filled with soil and small shrubs, garden path beside it, warm afternoon light, Medina residential garden, no people, no text, professional photography, sharp focus',
    topics: [
      'احواض زرع حجرية',
      'حجر جيري',
      'حدائق المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'natural-stone-pool-surround-medina',
    file: '/images/blog-ai/natural-stone-pool-surround-medina.jpg',
    scene:
      'عامل يركّب حجر جرانيت داكن على حافة مسبح خاص بالمدينة المنورة وسطح مبلل وخرطوم حديقة',
    prompt:
      'Editorial scene: worker installing dark granite coping stones around a private swimming pool edge in Medina, wet surface, garden hose coiled nearby, bright daylight',
    topics: [
      'تبطين مسبح',
      'حافة مسبح',
      'جرانيت داكن',
      'أرضية مبللة',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-kitchen-backsplash-medina',
    file: '/images/blog-ai/stone-kitchen-backsplash-medina.jpg',
    scene:
      'تكسية جدار خلف موقد مطبخ ببلاط حجر طبيعي، وقدرة معدنية على الموقد وملعقة خشبية على سطح حجري',
    prompt:
      'Editorial photo of a kitchen backsplash in natural stone tiles behind a cooktop, a stainless steel pot on the burner and a wooden spatula resting on a stone countertop, warm kitchen light, Medina home interior, no people, no text, professional photography, sharp focus',
    topics: [
      'تكسية مطبخ',
      'حجر مطبخ',
      'تشطيب المطبخ',
      'المدينة المنورة',
      'رخام',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-countertop-chip-repair-medina',
    file: '/images/blog-ai/stone-countertop-chip-repair-medina.jpg',
    scene:
      'سطح جرانيت مصقول به شرخ ممتلئ بمادة إيبوكسية، وبجانبه زجاجة تطبيق وسكين معجون على طاولة عمل',
    prompt:
      'Macro photograph of a hairline crack on a polished beige granite kitchen countertop filled with tinted epoxy resin, a small flexible spatula and a resin applicator bottle lying on the stone surface, soft daylight, sharp focus, professional photography, no text, no watermark',
    topics: [
      'إصلاح شرخ',
      'سطح جرانيت',
      'إيبوكسي',
      'مطبخ',
    ],
    usedBy: [''],
  },
  {
    slug: 'travertine-filled-vs-untreated-medina',
    file: '/images/blog-ai/travertine-filled-vs-untreated-medina.jpg',
    scene:
      'بلاطتا ترافرتينو مائلتان جنباً إلى جنب في حامل خشبي، إحداهما مملوءة ومصقولة ناعمة والأخرى بفراغاتها الطبيعية الظاهرة',
    prompt:
      'Editorial photograph of two travertine stone tiles leaning side by side on a wooden rack in a Medina stone yard, one surface filled and polished smooth, the other unfilled with visible natural holes and channels, warm daylight, no people, no text, professional photography, sharp focus',
    topics: [
      'ترافرتينو مملوء',
      'ترافرتينو غير مملوء',
      'بلاط ترافرتينو',
      'واجهات ترافرتينو',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-flooring-commercial-medina',
    file: '/images/blog-ai/stone-flooring-commercial-medina.jpg',
    scene:
      'أرضية مقهى ببلاطات جرانيت محروق داكنة كبيرة مع صف من الطاولات والكراسي، وإضاءة نهارية دافئة من واجهة المحل، بلا أشخاص',
    prompt:
      'Wide interior photograph of a busy cafe floor paved with large dark flamed granite tiles, a row of tables and chairs on top, warm daylight from shop windows, no people, sharp focus, professional photography',
    topics: [
      'أرضيات المحلات التجارية',
      'جرانيت محروق',
      'أرضيات مطاعم',
      'صيانة الحجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-fire-resistance-medina',
    file: '/images/blog-ai/stone-fire-resistance-medina.jpg',
    scene:
      'إطار مدفأة حجري من الجرانيت الداكن الكثيف ونار صغيرة متوهجة داخل التجويف وإضاءة دافئة على سطح الحجر، بلا أشخاص',
    prompt:
      'Photograph of a stone fireplace surround made of dense dark granite, a small fire glowing inside the hearth, warm light on the stone surface, living room setting, no people, sharp focus, professional photography',
    topics: [
      'مقاومة الحجر للحرارة',
      'حجر المدافئ',
      'شوايات حجرية',
      'التمدد الحراري',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-outdoor-patio-medina',
    file: '/images/blog-ai/stone-outdoor-patio-medina.jpg',
    scene:
      'رصيف حجر فاتح حول مدخل فيلا بالمدينة المنورة وعامل يكنس الرمل الناعم داخل الفواصل',
    prompt:
      'Editorial scene: an outdoor stone patio around a villa entrance in Medina with light travertine pavers, a worker sweeping fine sand into the joints, harsh midday sun, sharp focus, high detail, 8k, professional photography, crisp, clear',
    topics: [
      'أرضيات خارجية',
      'ترافرتينو',
      'فواصل حجر',
      'رصيف فيلا',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-frost-freeze-damage-medina',
    file: '/images/blog-ai/stone-frost-freeze-damage-medina.jpg',
    scene:
      'بلورات أملاح بيضاء تتفتح على سطح جدار حجري طبيعي مع بقع رطوبة قرب قاعدة الجدار في ضوء نهار بارد ملبد',
    prompt:
      'Editorial photograph of white salt efflorescence crystals blooming on a natural stone wall surface, damp patches near the base of the wall, cold overcast daylight, no people, no text, professional photography, sharp focus',
    topics: [
      'تلف الحجر بالصقيع',
      'أملاح الحجر',
      'مسامية الحجر',
      'عزل الحجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-water-absorption-test-medina',
    file: '/images/blog-ai/stone-water-absorption-test-medina.jpg',
    scene:
      'عيّنة حجر طبيعي صغيرة على ميزان رقمي بجانب وعاء ماء على طاولة مختبر، وبجانبها لوح بيانات',
    prompt:
      'Editorial close-up photograph of a small natural stone sample on a digital scale beside a water container on a laboratory bench in Medina, a clipboard with data sheets beside, soft daylight, no people, no text, professional photography, sharp focus',
    topics: [
      'امتصاص الماء',
      'اختبار الحجر',
      'كثافة الحجر',
      'مختبر حجر',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-pergola-cladding-medina',
    file: '/images/blog-ai/stone-pergola-cladding-medina.jpg',
    scene:
      'عريش حديقة بأعمدة مربعة مكسوة بألواح حجر جيري بيج، وسقف خشبي يلقي ظلالاً مخططة على الأرض وحديقة خضراء في الخلفية',
    prompt:
      'Editorial photograph of a stone-clad garden pergola with thick square columns covered in beige natural limestone panels, wooden slat roof casting striped shadows on the ground, green garden behind, warm afternoon light, Medina residential garden, no people, no text, professional photography, sharp focus',
    topics: [
      'تكسية عريش',
      'مظلة حجرية',
      'أعمدة حجرية',
      'حديقة',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-staircase-design-medina',
    file: '/images/blog-ai/stone-staircase-design-medina.jpg',
    scene:
      'سلم داخلي بدرجات رخامية بتشطيب غير لامع وحافة درجة داكنة، ودرابزين معدني رفيع وإضاءة جانبية ناعمة',
    prompt:
      'Editorial photo of an indoor stone staircase with honed marble steps and a dark stone nosing edge, soft light from a side window, a slim metal handrail, Medina villa interior, no people, no text, professional photography, sharp focus',
    topics: [
      'تصميم سلالم',
      'سلالم رخام',
      'درجات حجر',
      'المدينة المنورة',
      'تشطيب سلالم',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-pool-jacuzzi-surround-medina',
    file: '/images/blog-ai/stone-pool-jacuzzi-surround-medina.jpg',
    scene:
      'عامل يفحص ميل حافة حوض سباحة بحجر طبيعي في حديقة منزل بالمدينة المنورة',
    prompt:
      'Editorial photo of a swimming pool edge in a Medina home garden finished with textured natural stone coping and anti-slip pavers, a worker checking the slope with a straightedge, water glistening, late afternoon light, no text, no watermark, sharp focus, high detail, professional photography',
    topics: [
      'حوض سباحة',
      'حجر طبيعي',
      'انزلاق',
      'حافة حوض',
      'حديقة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-vs-porcelain-patio-medina',
    file: '/images/blog-ai/stone-vs-porcelain-patio-medina.jpg',
    scene:
      'فناء فيلا مرصوف بألواح حجر طبيعي بيج كبيرة، ومقعد حجري منخفض على الحافة، وضوء عصر دافئ يرسم ظلالاً ناعمة على السطح',
    prompt:
      'Editorial photograph of an outdoor villa patio paved with large beige natural stone slabs, a low stone bench along the edge, warm afternoon sunlight casting soft shadows, dry garden planting, Medina residential setting, no people, no text, professional photography, sharp focus',
    topics: [
      'الحجر الطبيعي',
      'البورسلان',
      'أفنية',
      'أرضيات خارجية',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-facade-lighting-medina',
    file: '/images/blog-ai/stone-facade-lighting-medina.jpg',
    scene:
      '',
    prompt:
      'Editorial night scene: a stone villa facade in Medina lit by warm ground uplights and a soft wall washer on carved stone columns, deep shadows between joints, dark blue sky',
    topics: [
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-balustrade-medina',
    file: '/images/blog-ai/stone-balustrade-medina.jpg',
    scene:
      'سلم خارجي حجري بدرابزين حجري متين بحواجز منحوتة ويد علوية ملساء مدورة، من الحجر الجيري البيج، عند مدخل فيلا، إضاءة نهارية، بلا أشخاص',
    prompt:
      'Photograph of an outdoor stone staircase with a solid stone balustrade, smooth rounded handrail and carved balusters, beige limestone, villa entrance, daylight, sharp focus, professional photography, no people, no text',
    topics: [
      'درابزين حجري',
      'درابزين سلالم',
      'حواجز سلالم حجر',
      'تثبيت الدرابزين',
      'درابزين حجر جيري',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-floor-heating-medina',
    file: '/images/blog-ai/stone-floor-heating-medina.jpg',
    scene:
      'فني يفحص أرضية عليها حصائر وكوابل تدفئة أرضية مكشوفة فوق طبقة أساس في فيلا بالمدينة المنورة، وأدوات عمل موضوعة بجواره',
    prompt:
      'Editorial scene: technician inspecting a stone floor with exposed underfloor heating mats and cables on a subfloor in a Medina villa, tools laid out, daylight',
    topics: [
      'تدفئة أرضية',
      'كوابل تدفئة',
      'أرضية حجرية',
      'عزل حراري',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-uv-sun-fading-medina',
    file: '/images/blog-ai/stone-uv-sun-fading-medina.jpg',
    scene:
      'جدار واجهة حجر طبيعي مضاء بالشمس مع فرق لون واضح بين لوحين، أحدهما باهت فاتح والآخر أغمق، وضوء ظهيرة قاسٍ يلقي ظلالاً حادة',
    prompt:
      'Editorial photograph of a sunlit natural stone facade wall with a visible colour difference between two stone panels, one faded pale and one darker, harsh midday sunlight casting sharp shadows, no people, no text, professional photography, sharp focus',
    topics: [
      'بهتان لون الحجر',
      'أشعة الشمس على الحجر',
      'واجهات حجرية',
      'ثبات اللون',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-wudu-area-flooring-medina',
    file: '/images/blog-ai/stone-wudu-area-flooring-medina.jpg',
    scene:
      'أرضية منطقة وضوء مرصوصة بألواح حجر طبيعي رمادي فاتح مع قناة صرف خطية على أحد الحواف وتشطيب مطفي مانع للانزلاق',
    prompt:
      'Editorial photograph of an ablution area floor paved with light grey natural stone slabs with a linear drain channel along one edge and a matte non-slip finish, soft daylight, sharp focus, no people, no text',
    topics: [
      'أرضيات وضوء',
      'حجر غير زلق',
      'مساجد',
      'ميل صرف',
      'المدينة المنورة',
    ],
    usedBy: [''],
  },
  {
    slug: 'stone-service-penetrations-cladding-medina',
    file: '/images/blog-ai/stone-service-penetrations-cladding-medina.jpg',
    scene:
      'لوح كسوة حجرية فيه فتحة دائرية مقصوصة بدقة لماسورة تكييف مع حلقة مطاطية ومادة سدّ حول الحافة',
    prompt:
      'Editorial photograph of a rectangular natural stone cladding panel standing on a workbench, with one neatly cut circular opening fitted with a black rubber gasket ring around a grey plastic pipe, white sealant around the opening edge, stone dust and small offcuts on the workbench, no people, no text, professional photography, sharp focus',
    topics: [
      'كسوة حجرية',
      'فتحات تكييف',
      'صرف',
      'حفر الحجر',
      'تمديدات',
    ],
    usedBy: [''],
  },
  {
    slug: 's1-2026-11-25-stone-plain-white-superwhite',
    file: '/images/blog-ai/s1-2026-11-25-stone-plain-white-superwhite.jpg',
    scene:
      'مشهد تصويري لـرخام أبيض سوبر وايت بإضاءة طبيعية وتفاصيل واضحة',
    prompt:
      'Super White Plain Marble marble, polished surface finish, professional architectural photography, soft daylight, high detail, no text, no watermark',
    topics: [
      'رخام',
      'أبيض',
      'سوبر وايت',
      'Super White',
      'marble',
    ],
    usedBy: [''],
  },
];

// Fallback only. A generated cover is always preferred; this exists so a
// post can never ship with no image at all.
export const BLOG_AI_FALLBACK = '/images/blog-ai/choosing-stone-countertop.jpg';
