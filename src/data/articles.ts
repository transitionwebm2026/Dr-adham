/**
 * ARTICLES — each item generates /[locale]/articles/[slug]/
 * TODO(client): review / replace with the doctor's own articles and add cover images.
 */
import type { L10n } from "@/i18n/config";

export type ArticleSection = { heading: L10n; paragraphs: L10n[]; list?: L10n[] };

export type Article = {
  slug: string;
  category: L10n;
  date: string; // ISO date
  readMinutes: number;
  image?: string;
  featured?: boolean;
  title: L10n;
  excerpt: L10n;
  body: ArticleSection[];
};

const cat = {
  jaw: { ar: "جراحة الفكين", en: "Jaw surgery" },
  implants: { ar: "زراعة الأسنان", en: "Implants" },
  oral: { ar: "جراحة الفم", en: "Oral surgery" },
  trauma: { ar: "إصابات الوجه", en: "Facial trauma" },
  care: { ar: "نصائح ورعاية", en: "Care & tips" },
};

export const articles: Article[] = [
  {
    slug: "when-do-you-need-jaw-surgery",
    category: cat.jaw,
    date: "2026-10-12",
    readMinutes: 6,
    featured: true,
    title: { ar: "متى تحتاج إلى جراحة تقويم الفكين؟", en: "When Do You Need Corrective Jaw Surgery?" },
    excerpt: {
      ar: "ليست كل مشاكل العضّة تُحل بالتقويم وحده. تعرّف على العلامات التي تشير إلى أن السبب في العظم نفسه، وكيف يتم التخطيط للجراحة خطوة بخطوة.",
      en: "Not every bite problem can be fixed with braces alone. Learn the signs that the cause lies in the bone itself, and how surgery is planned step by step.",
    },
    body: [
      {
        heading: { ar: "عندما تكون المشكلة في العظم لا في الأسنان", en: "When the problem is the bone, not the teeth" },
        paragraphs: [
          {
            ar: "يعالج تقويم الأسنان وضع الأسنان داخل الفك، لكن عندما يكون الفك العلوي أو السفلي نفسه أكبر أو أصغر أو منحرفاً عن مكانه، يصل التقويم وحده إلى حدود لا يستطيع تجاوزها. هنا يأتي دور جراحة تقويم الفكين التي تعيد وضع العظام في مكانها الصحيح.",
            en: "Braces move teeth within the jaw, but when the upper or lower jaw itself is too large, too small or shifted, orthodontics alone reaches a limit. That is where corrective jaw surgery comes in — repositioning the bones themselves.",
          },
        ],
      },
      {
        heading: { ar: "علامات تستحق التقييم", en: "Signs worth an assessment" },
        paragraphs: [
          { ar: "قد تحتاج إلى تقييم متخصص إذا لاحظت واحدة أو أكثر من العلامات التالية:", en: "You may need a specialist assessment if you notice one or more of the following:" },
        ],
        list: [
          { ar: "صعوبة في قضم الطعام أو مضغه", en: "Difficulty biting or chewing food" },
          { ar: "بروز واضح أو تراجع في الفك السفلي", en: "A clearly protruding or receding lower jaw" },
          { ar: "عدم تلامس الأسنان الأمامية عند الإطباق (عضّة مفتوحة)", en: "Front teeth that don't meet when you bite (open bite)" },
          { ar: "عدم تماثل ملحوظ في الوجه", en: "Noticeable facial asymmetry" },
          { ar: "ألم مزمن في المفصل الفكي أو صداع متكرر", en: "Chronic jaw-joint pain or frequent headaches" },
        ],
      },
      {
        heading: { ar: "كيف يتم التخطيط؟", en: "How is it planned?" },
        paragraphs: [
          {
            ar: "يبدأ التخطيط بفحص مشترك بين جرّاح الوجه والفكين وطبيب التقويم، ثم أشعة مقطعية وصور وقياسات دقيقة. باستخدام برامج التخطيط الرقمي ثلاثي الأبعاد نحاكي حركة الفكين على الكمبيوتر ونصمم جبائر جراحية مخصصة، فيدخل الجرّاح غرفة العمليات وكل حركة محسوبة مسبقاً بدقة المليمتر.",
            en: "Planning starts with a joint exam by the maxillofacial surgeon and orthodontist, followed by CBCT, photos and precise measurements. Using 3D planning software we simulate the jaw movements and design custom surgical splints, so the surgeon enters the operating room with every movement calculated to the millimetre.",
          },
        ],
      },
      {
        heading: { ar: "ماذا تتوقع بعد الجراحة؟", en: "What to expect after surgery" },
        paragraphs: [
          {
            ar: "التورم أمر طبيعي في الأيام الأولى ويبدأ في التراجع خلال أسبوعين. يعود معظم المرضى إلى أعمالهم خلال 4 إلى 6 أسابيع، وتستقر النتيجة النهائية مع اكتمال التئام العظام خلال أشهر. الأهم هو الالتزام بالتعليمات والمتابعة المنتظمة.",
            en: "Swelling is normal in the first days and begins to settle within two weeks. Most patients return to work in 4 to 6 weeks, and the final result stabilises as the bone fully heals over the following months. Following instructions and attending follow-ups is key.",
          },
        ],
      },
    ],
  },
  {
    slug: "impacted-wisdom-teeth",
    category: cat.oral,
    date: "2026-09-28",
    readMinutes: 5,
    title: { ar: "ضرس العقل المدفون: متى يجب خلعه جراحياً؟", en: "Impacted Wisdom Teeth: When Should They Come Out?" },
    excerpt: {
      ar: "ألم خلف الأضراس والتهاب متكرر في اللثة؟ قد يكون ضرس العقل هو السبب. إليك متى ننصح بالخلع ومتى يمكن تركه.",
      en: "Pain behind your molars and recurrent gum infection? Your wisdom tooth may be the cause. Here's when we recommend removal and when it can stay.",
    },
    body: [
      {
        heading: { ar: "لماذا يُدفن ضرس العقل؟", en: "Why do wisdom teeth get impacted?" },
        paragraphs: [
          { ar: "ضرس العقل هو آخر الأضراس ظهوراً، وغالباً لا يجد مساحة كافية في الفك فيبقى مدفوناً كلياً أو جزئياً، أو يخرج مائلاً نحو الضرس المجاور.", en: "Wisdom teeth are the last to erupt and often don't find enough room, so they stay fully or partly buried, or come in tilted toward the neighbouring molar." },
        ],
      },
      {
        heading: { ar: "متى ننصح بالخلع؟", en: "When do we recommend removal?" },
        paragraphs: [{ ar: "ننصح بالخلع الجراحي عادةً في الحالات التالية:", en: "We usually recommend surgical removal when there is:" }],
        list: [
          { ar: "التهاب متكرر في اللثة المحيطة بالضرس", en: "Recurrent infection of the surrounding gum" },
          { ar: "تسوس في ضرس العقل أو الضرس المجاور", en: "Decay in the wisdom tooth or the neighbouring molar" },
          { ar: "ظهور كيس أو تغيرات حول الضرس في الأشعة", en: "A cyst or changes around the tooth on X-ray" },
          { ar: "ألم متكرر يؤثر على حياتك اليومية", en: "Recurring pain affecting daily life" },
        ],
      },
      {
        heading: { ar: "أهمية الأشعة المقطعية", en: "Why CBCT matters" },
        paragraphs: [
          { ar: "تقترب جذور ضرس العقل السفلي أحياناً من العصب المسؤول عن إحساس الشفة والذقن. لذلك نعتمد على الأشعة المقطعية في الحالات القريبة من العصب لتحديد أكثر الطرق أماناً للخلع.", en: "Lower wisdom tooth roots can sit close to the nerve that supplies sensation to the lip and chin. In such cases we rely on CBCT to choose the safest way to remove the tooth." },
        ],
      },
      {
        heading: { ar: "التعافي ببساطة", en: "Recovery, simply" },
        paragraphs: [
          { ar: "مع التقنيات الدقيقة والتعليمات الصحيحة، يعود معظم المرضى لحياتهم الطبيعية خلال أيام قليلة. استخدم الكمادات الباردة في اليوم الأول، وتناول طعاماً ليناً، وتجنب التدخين والمضمضة القوية.", en: "With precise techniques and the right instructions, most patients are back to normal within a few days. Use cold compresses on day one, eat soft food, and avoid smoking and vigorous rinsing." },
        ],
      },
    ],
  },
  {
    slug: "dental-implants-guide",
    category: cat.implants,
    date: "2026-09-10",
    readMinutes: 7,
    title: { ar: "زراعة الأسنان: دليلك الكامل من الاستشارة حتى التركيب", en: "Dental Implants: Your Complete Guide From Consultation to Final Teeth" },
    excerpt: {
      ar: "كل ما تحتاج معرفته عن زراعة الأسنان: هل أنت مرشح مناسب؟ كم تستغرق؟ وكيف تحافظ على زرعاتك لسنوات طويلة؟",
      en: "Everything you need to know about implants: are you a good candidate, how long it takes, and how to keep your implants healthy for years.",
    },
    body: [
      {
        heading: { ar: "هل أنت مرشح للزراعة؟", en: "Are you a candidate?" },
        paragraphs: [
          { ar: "أغلب البالغين الأصحاء يمكنهم الزراعة. العوامل الأهم هي كمية العظم وجودته، وصحة اللثة، والتحكم في الأمراض المزمنة مثل السكري، والتوقف عن التدخين أو تقليله.", en: "Most healthy adults can have implants. The key factors are bone volume and quality, gum health, control of chronic conditions such as diabetes, and stopping or reducing smoking." },
        ],
      },
      {
        heading: { ar: "مراحل الزراعة", en: "The stages" },
        paragraphs: [{ ar: "تمر الزراعة عادةً بالمراحل التالية:", en: "Implant treatment usually follows these stages:" }],
        list: [
          { ar: "الفحص والأشعة المقطعية والتخطيط الرقمي", en: "Examination, CBCT and digital planning" },
          { ar: "وضع الزرعة تحت تخدير موضعي", en: "Placing the implant under local anesthesia" },
          { ar: "فترة التحام مع العظم من 6 إلى 12 أسبوعاً", en: "Healing and integration over 6 to 12 weeks" },
          { ar: "تركيب التاج أو الجسر أو الطقم الثابت", en: "Fitting the crown, bridge or fixed arch" },
        ],
      },
      {
        heading: { ar: "ماذا لو كان العظم غير كافٍ؟", en: "What if there isn't enough bone?" },
        paragraphs: [
          { ar: "لا يعني نقص العظم أن الزراعة مستحيلة. يمكن ترقيع العظام أو رفع الجيب الأنفي، وفي حالات الذوبان الشديد للفك العلوي قد تكون زراعة الزيجوما حلاً مناسباً.", en: "Insufficient bone doesn't make implants impossible. Bone grafting or a sinus lift can rebuild it, and for severe upper-jaw bone loss, zygomatic implants may be the right option." },
        ],
      },
      {
        heading: { ar: "كيف تحافظ على زرعاتك؟", en: "Looking after your implants" },
        paragraphs: [
          { ar: "الزرعة لا تتسوس، لكن اللثة حولها قد تلتهب. التنظيف اليومي الجيد، واستخدام الخيط أو الفرشاة بين الأسنان، والمتابعة الدورية كل ستة أشهر هي سر عمر طويل لزرعاتك.", en: "Implants can't decay, but the gum around them can become inflamed. Good daily cleaning, floss or interdental brushes and check-ups every six months are the secret to long-lasting implants." },
        ],
      },
    ],
  },
  {
    slug: "facial-injury-first-steps",
    category: cat.trauma,
    date: "2026-08-22",
    readMinutes: 4,
    title: { ar: "ماذا تفعل عند التعرض لإصابة في الوجه أو الفك؟", en: "What to Do After a Facial or Jaw Injury" },
    excerpt: {
      ar: "الدقائق الأولى بعد إصابة الوجه تصنع فرقاً. خطوات بسيطة تحمي المصاب، وعلامات تستدعي التوجه للطوارئ فوراً.",
      en: "The first minutes after a facial injury matter. Simple steps to protect the injured person, and signs that need emergency care right away.",
    },
    body: [
      {
        heading: { ar: "الإسعافات الأولية", en: "First aid" },
        paragraphs: [{ ar: "حافظ على هدوء المصاب، ثم اتبع الخطوات التالية:", en: "Keep the injured person calm, then:" }],
        list: [
          { ar: "اضغط بقطعة قماش نظيفة على أي نزيف", en: "Apply pressure with a clean cloth to any bleeding" },
          { ar: "ضع كمادات باردة لتقليل التورم", en: "Use cold compresses to reduce swelling" },
          { ar: "احتفظ بأي سن مكسورة أو مخلوعة في الحليب أو اللعاب", en: "Keep any knocked-out tooth in milk or saliva" },
          { ar: "تجنب تحريك الفك إذا كان هناك ألم شديد", en: "Avoid moving the jaw if there is severe pain" },
        ],
      },
      {
        heading: { ar: "علامات تستدعي الطوارئ", en: "Emergency warning signs" },
        paragraphs: [
          { ar: "توجه للطوارئ فوراً عند وجود صعوبة في التنفس، أو نزيف لا يتوقف، أو تغير في الرؤية، أو تنميل في الوجه، أو عدم القدرة على إطباق الأسنان بشكل طبيعي.", en: "Go to the emergency room immediately if there is difficulty breathing, bleeding that won't stop, changes in vision, facial numbness, or the teeth can't close together normally." },
        ],
      },
      {
        heading: { ar: "لماذا جرّاح الوجه والفكين؟", en: "Why a maxillofacial surgeon?" },
        paragraphs: [
          { ar: "كسور الوجه تؤثر على العضّة والملامح معاً. جرّاح الوجه والفكين مدرّب على إعادة العظام لوضعها الدقيق وتثبيتها بطريقة تحافظ على الوظيفة والشكل، وغالباً من خلال فتحات مخفية.", en: "Facial fractures affect both bite and appearance. A maxillofacial surgeon is trained to restore bones to their exact position and fix them in a way that preserves function and form, usually through hidden incisions." },
        ],
      },
    ],
  },
  {
    slug: "recovery-after-oral-surgery",
    category: cat.care,
    date: "2026-08-05",
    readMinutes: 5,
    title: { ar: "التعافي بعد جراحات الفم: 8 نصائح لشفاء أسرع", en: "Recovering After Oral Surgery: 8 Tips for Faster Healing" },
    excerpt: {
      ar: "التعافي يبدأ من لحظة خروجك من العيادة. نصائح عملية تقلل التورم والألم وتساعدك على العودة لحياتك بسرعة.",
      en: "Recovery starts the moment you leave the clinic. Practical tips to reduce swelling and pain and get back to life sooner.",
    },
    body: [
      {
        heading: { ar: "أول 24 ساعة", en: "The first 24 hours" },
        paragraphs: [{ ar: "هذه الساعات هي الأهم لتكوين الجلطة الدموية وبدء الالتئام:", en: "These hours are the most important for clot formation and healing:" }],
        list: [
          { ar: "اعضض على الشاش لمدة 30 – 45 دقيقة", en: "Bite on the gauze for 30–45 minutes" },
          { ar: "كمادات باردة 20 دقيقة كل ساعة", en: "Cold compresses for 20 minutes every hour" },
          { ar: "لا مضمضة ولا بصق بقوة", en: "No rinsing or forceful spitting" },
          { ar: "ارفع رأسك بوسادة إضافية أثناء النوم", en: "Sleep with your head raised on an extra pillow" },
        ],
      },
      {
        heading: { ar: "الطعام والشراب", en: "Food and drink" },
        paragraphs: [
          { ar: "ابدأ بالسوائل الباردة والأطعمة اللينة مثل الزبادي والشوربة الدافئة، وتجنب الأطعمة الساخنة جداً والحارة والمقرمشة. لا تستخدم الشفاطة في الأيام الأولى.", en: "Start with cool liquids and soft foods like yoghurt and warm soup, and avoid very hot, spicy or crunchy foods. Don't use a straw in the first days." },
        ],
      },
      {
        heading: { ar: "النظافة والأدوية", en: "Hygiene and medication" },
        paragraphs: [
          { ar: "التزم بمواعيد الأدوية الموصوفة، وابدأ المضمضة بالماء والملح برفق بعد اليوم الأول، واستمر في تنظيف باقي الأسنان بالفرشاة مع تجنب منطقة الجراحة.", en: "Take prescribed medication on time, start gentle salt-water rinses after day one, and keep brushing the rest of your teeth while avoiding the surgical site." },
        ],
      },
      {
        heading: { ar: "متى تتواصل معنا؟", en: "When to contact us" },
        paragraphs: [
          { ar: "تواصل معنا فوراً عند وجود نزيف مستمر، أو ألم يزداد بعد اليوم الثالث، أو حرارة مرتفعة، أو تورم يزداد بدلاً من أن يقل.", en: "Contact us right away for persistent bleeding, pain that increases after day three, a high temperature, or swelling that grows instead of shrinking." },
        ],
      },
    ],
  },
  {
    slug: "tmj-pain-causes-treatment",
    category: cat.jaw,
    date: "2026-07-18",
    readMinutes: 5,
    title: { ar: "آلام المفصل الفكي الصدغي: الأسباب وطرق العلاج", en: "TMJ Pain: Causes and Treatment Options" },
    excerpt: {
      ar: "طقطقة عند فتح الفم وألم أمام الأذن؟ تعرّف على أسباب اضطرابات المفصل الفكي ولماذا تبدأ رحلة العلاج غالباً بدون جراحة.",
      en: "Clicking when you open your mouth and pain in front of the ear? Learn what causes TMJ disorders and why treatment usually starts without surgery.",
    },
    body: [
      {
        heading: { ar: "ما هو المفصل الفكي الصدغي؟", en: "What is the TMJ?" },
        paragraphs: [
          { ar: "هو المفصل الذي يربط الفك السفلي بالجمجمة أمام الأذن مباشرة، ويعمل مع كل كلمة وكل لقمة. أي خلل في المفصل أو العضلات المحيطة به قد يسبب ألماً وصعوبة في الحركة.", en: "It is the joint connecting the lower jaw to the skull just in front of the ear, working with every word and every bite. Any problem in the joint or surrounding muscles can cause pain and limited movement." },
        ],
      },
      {
        heading: { ar: "الأسباب الشائعة", en: "Common causes" },
        paragraphs: [{ ar: "من أبرز الأسباب:", en: "Common causes include:" }],
        list: [
          { ar: "صرير الأسنان والضغط عليها خاصة أثناء النوم", en: "Grinding and clenching, especially during sleep" },
          { ar: "التوتر والضغط النفسي", en: "Stress and anxiety" },
          { ar: "إصابة سابقة في الفك", en: "A previous jaw injury" },
          { ar: "خلل في العضّة أو حركة القرص داخل المفصل", en: "Bite problems or displacement of the joint disc" },
        ],
      },
      {
        heading: { ar: "العلاج خطوة بخطوة", en: "Treatment, step by step" },
        paragraphs: [
          { ar: "تتحسن أغلب الحالات بالعلاج التحفظي: جبيرة ليلية مخصصة، وتمارين للفك، وأدوية مضادة للالتهاب، وتعديل العادات اليومية. وفي الحالات التي لا تستجيب، قد نلجأ لإجراءات بسيطة مثل غسيل المفصل أو الحقن.", en: "Most cases improve with conservative care: a custom night splint, jaw exercises, anti-inflammatory medication and daily habit changes. For cases that don't respond, simple procedures like joint lavage or injections may help." },
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const articleCategories = Object.values(cat);
