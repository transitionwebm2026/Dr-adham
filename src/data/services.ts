/**
 * SERVICES / SURGERIES — each item generates a detail page at /[locale]/services/[slug]/
 * TODO(client): review the medical wording, add real images (image: "/images/services/<slug>.webp").
 */
import type { L10n } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";

export type Service = {
  slug: string;
  icon: IconName;
  featured?: boolean;
  image?: string;
  title: L10n;
  short: L10n;
  overview: L10n;
  facts: { duration: L10n; anesthesia: L10n; recovery: L10n };
  indications: L10n[];
  steps: { title: L10n; text: L10n }[];
  recovery: { time: L10n; text: L10n }[];
  benefits: L10n[];
  faqs: { q: L10n; a: L10n }[];
};

export const services: Service[] = [
  {
    slug: "orthognathic-surgery",
    icon: "scanFace",
    featured: true,
    title: { ar: "جراحة تقويم الفكين", en: "Orthognathic (Corrective Jaw) Surgery" },
    short: {
      ar: "تصحيح عدم تناسق الفكين ومشاكل العضّة لتحسين الوظيفة وتوازن ملامح الوجه.",
      en: "Correcting jaw discrepancies and bite problems to restore function and facial balance.",
    },
    overview: {
      ar: "جراحة تقويم الفكين تعيد وضع الفك العلوي أو السفلي أو كليهما في مكانهما الصحيح، لعلاج مشاكل العضّة وصعوبات المضغ والكلام وعدم تناسق الوجه. تُجرى عادةً بالتنسيق مع طبيب تقويم الأسنان، وتعتمد على تخطيط رقمي ثلاثي الأبعاد يحدد حركة الفك بدقة المليمتر قبل دخول غرفة العمليات.",
      en: "Orthognathic surgery repositions the upper jaw, lower jaw or both to treat bite problems, chewing and speech difficulties and facial asymmetry. It is usually planned together with the orthodontist and relies on 3D digital planning that defines every jaw movement to the millimetre before the operation.",
    },
    facts: {
      duration: { ar: "2 – 4 ساعات", en: "2 – 4 hours" },
      anesthesia: { ar: "تخدير كلي", en: "General anesthesia" },
      recovery: { ar: "4 – 6 أسابيع", en: "4 – 6 weeks" },
    },
    indications: [
      { ar: "بروز أو تراجع الفك العلوي أو السفلي", en: "A protruding or receding upper or lower jaw" },
      { ar: "العضّة المفتوحة أو المعكوسة", en: "Open bite or crossbite" },
      { ar: "عدم تناسق واضح في ملامح الوجه", en: "Noticeable facial asymmetry" },
      { ar: "صعوبة المضغ أو الكلام المرتبطة بوضع الفكين", en: "Chewing or speech difficulties caused by jaw position" },
    ],
    steps: [
      {
        title: { ar: "تقييم مشترك", en: "Joint assessment" },
        text: { ar: "فحص شامل بالتعاون مع طبيب التقويم لتحديد الحاجة للجراحة وتوقيتها.", en: "A full assessment with the orthodontist to confirm the need for surgery and its timing." },
      },
      {
        title: { ar: "تخطيط رقمي 3D", en: "3D digital planning" },
        text: { ar: "محاكاة حركة الفكين على الكمبيوتر وتصميم جبائر جراحية مخصصة.", en: "Simulating the jaw movements on the computer and designing custom surgical splints." },
      },
      {
        title: { ar: "الجراحة", en: "The surgery" },
        text: { ar: "تُجرى غالباً من داخل الفم، ويتم تثبيت العظام بشرائح ومسامير دقيقة.", en: "Usually performed from inside the mouth, with the bones fixed using micro-plates and screws." },
      },
      {
        title: { ar: "استكمال التقويم", en: "Finishing orthodontics" },
        text: { ar: "متابعة التقويم بعد الجراحة لضبط العضّة النهائية بدقة.", en: "Post-surgical orthodontics to fine-tune the final bite." },
      },
    ],
    recovery: [
      { time: { ar: "الأيام 1 – 3", en: "Days 1 – 3" }, text: { ar: "تورم طبيعي ونظام غذائي سائل مع مسكنات.", en: "Expected swelling, liquid diet and pain control." } },
      { time: { ar: "الأسبوع 1 – 2", en: "Weeks 1 – 2" }, text: { ar: "انحسار التورم تدريجياً والعودة للأنشطة الخفيفة.", en: "Swelling gradually settles; light activities resume." } },
      { time: { ar: "الأسبوع 4 – 6", en: "Weeks 4 – 6" }, text: { ar: "طعام لين وعودة تدريجية للعمل والدراسة.", en: "Soft diet and a gradual return to work or study." } },
      { time: { ar: "3 – 6 أشهر", en: "3 – 6 months" }, text: { ar: "التئام العظام واستقرار النتيجة النهائية.", en: "Bone healing completes and the final result stabilises." } },
    ],
    benefits: [
      { ar: "عضّة متوازنة ومضغ أفضل", en: "A balanced bite and better chewing" },
      { ar: "ملامح وجه أكثر تناسقاً", en: "A more harmonious facial profile" },
      { ar: "تحسن الكلام والتنفس في بعض الحالات", en: "Improved speech and breathing in some cases" },
      { ar: "نتائج مستقرة على المدى الطويل", en: "Stable long-term results" },
    ],
    faqs: [
      {
        q: { ar: "هل تترك الجراحة ندبات ظاهرة؟", en: "Does the surgery leave visible scars?" },
        a: { ar: "في أغلب الحالات تُجرى الجراحة من داخل الفم، لذلك لا تترك ندبات ظاهرة على الوجه.", en: "In most cases the surgery is done from inside the mouth, so there are no visible scars on the face." },
      },
      {
        q: { ar: "هل يجب تركيب تقويم قبل الجراحة؟", en: "Do I need braces before surgery?" },
        a: { ar: "غالباً نعم؛ يُجهّز التقويم الأسنان قبل الجراحة ثم يُستكمل بعدها لضبط العضّة، ويحدد ذلك الفحص المشترك.", en: "Usually yes — braces prepare the teeth before surgery and finish the bite afterwards. The joint assessment decides this." },
      },
    ],
  },
  {
    slug: "dental-implants",
    icon: "implant",
    featured: true,
    title: { ar: "زراعة الأسنان والفك الكامل", en: "Dental Implants & Full-Arch Restoration" },
    short: {
      ar: "تعويض الأسنان المفقودة بزرعات ثابتة، من سنّ واحدة حتى الفك الكامل بتقنيات All-on-4/6.",
      en: "Replacing missing teeth with fixed implants — from a single tooth to a full arch with All-on-4/6.",
    },
    overview: {
      ar: "زراعة الأسنان هي الحل الأقرب للأسنان الطبيعية في الشكل والوظيفة. تُثبّت دعامة من التيتانيوم داخل عظم الفك لتحمل تاجاً أو جسراً أو طقماً ثابتاً كاملاً. بفضل التخطيط الرقمي والأدلة الجراحية الموجّهة، نحدد موضع كل زرعة بدقة لحماية الأعصاب والجيوب الأنفية والحصول على أفضل نتيجة تجميلية.",
      en: "Dental implants are the closest solution to natural teeth in look and function. A titanium post is placed in the jawbone to support a crown, a bridge or a complete fixed arch. With digital planning and guided surgery, each implant is positioned precisely to protect nerves and sinuses and achieve the best aesthetic outcome.",
    },
    facts: {
      duration: { ar: "30 – 90 دقيقة للزرعة", en: "30 – 90 min per implant" },
      anesthesia: { ar: "تخدير موضعي أو تهدئة", en: "Local anesthesia or sedation" },
      recovery: { ar: "3 – 7 أيام", en: "3 – 7 days" },
    },
    indications: [
      { ar: "فقدان سنّ واحدة أو عدة أسنان", en: "One or several missing teeth" },
      { ar: "عدم الارتياح للأطقم المتحركة", en: "Discomfort with removable dentures" },
      { ar: "فقدان جميع أسنان الفك", en: "Loss of all teeth in a jaw" },
      { ar: "الرغبة في حل ثابت وطويل الأمد", en: "Wanting a fixed, long-lasting solution" },
    ],
    steps: [
      { title: { ar: "أشعة مقطعية وتخطيط", en: "CBCT & planning" }, text: { ar: "تقييم كمية العظم وجودته وتحديد مواضع الزرعات رقمياً.", en: "Assessing bone volume and quality and planning implant positions digitally." } },
      { title: { ar: "وضع الزرعات", en: "Implant placement" }, text: { ar: "إجراء دقيق تحت تخدير موضعي، وأحياناً بدليل جراحي موجّه.", en: "A precise procedure under local anesthesia, often with a surgical guide." } },
      { title: { ar: "فترة الالتحام", en: "Osseointegration" }, text: { ar: "التحام الزرعة بالعظم خلال أسابيع، مع إمكانية التحميل الفوري في حالات مختارة.", en: "The implant fuses with the bone over weeks; immediate loading is possible in selected cases." } },
      { title: { ar: "التركيبات النهائية", en: "Final restoration" }, text: { ar: "تركيب التيجان أو الجسر أو الطقم الثابت بشكل طبيعي.", en: "Fitting natural-looking crowns, bridges or a fixed full arch." } },
    ],
    recovery: [
      { time: { ar: "اليوم الأول", en: "Day 1" }, text: { ar: "تورم بسيط يمكن التحكم فيه بالكمادات الباردة والمسكنات.", en: "Mild swelling managed with cold compresses and painkillers." } },
      { time: { ar: "الأيام 3 – 7", en: "Days 3 – 7" }, text: { ar: "عودة للحياة الطبيعية مع طعام لين.", en: "Back to normal life with a soft diet." } },
      { time: { ar: "6 – 12 أسبوعاً", en: "6 – 12 weeks" }, text: { ar: "اكتمال التحام الزرعة بالعظم.", en: "The implant fully integrates with the bone." } },
      { time: { ar: "بعد التركيب", en: "After fitting" }, text: { ar: "متابعة دورية وتنظيف منتظم للحفاظ على الزرعات لسنوات طويلة.", en: "Regular check-ups and hygiene keep implants healthy for many years." } },
    ],
    benefits: [
      { ar: "مظهر وإحساس طبيعيان", en: "Natural look and feel" },
      { ar: "مضغ قوي وثقة في الكلام", en: "Strong chewing and confident speech" },
      { ar: "الحفاظ على عظم الفك من الذوبان", en: "Helps preserve the jawbone" },
      { ar: "لا حاجة لبرد الأسنان المجاورة", en: "No need to grind neighbouring teeth" },
    ],
    faqs: [
      { q: { ar: "هل زراعة الأسنان مؤلمة؟", en: "Is getting an implant painful?" }, a: { ar: "تُجرى تحت تخدير موضعي فلا تشعر بألم أثناءها، والانزعاج بعدها بسيط ويُدار بالمسكنات العادية.", en: "It is done under local anesthesia so you feel no pain during it, and any discomfort afterwards is mild and managed with regular painkillers." } },
      { q: { ar: "هل يمكن تركيب أسنان في نفس اليوم؟", en: "Can I get teeth on the same day?" }, a: { ar: "في حالات مختارة ومع ثبات أولي جيد للزرعات يمكن تركيب أسنان مؤقتة في نفس اليوم، ويحدد ذلك الفحص والأشعة.", en: "In selected cases with good primary stability, temporary teeth can be fitted the same day. The exam and CBCT decide this." } },
    ],
  },
  {
    slug: "facial-trauma",
    icon: "bandage",
    featured: true,
    title: { ar: "كسور وإصابات الوجه والفكين", en: "Facial & Jaw Fractures (Trauma)" },
    short: {
      ar: "علاج دقيق لكسور الفكين وعظام الوجه لاستعادة الوظيفة والشكل الطبيعي بأقل أثر.",
      en: "Precise treatment of jaw and facial bone fractures to restore function and natural appearance.",
    },
    overview: {
      ar: "إصابات الوجه الناتجة عن الحوادث أو السقوط أو الرياضة تحتاج إلى تدخل متخصص وسريع. نعالج كسور الفك السفلي والعلوي وعظام الوجنة ومحجر العين والأنف، مع إعادة العظام إلى وضعها الصحيح وتثبيتها بشرائح دقيقة، وغالباً من خلال فتحات داخل الفم أو في أماكن مخفية للحفاظ على ملامح الوجه.",
      en: "Facial injuries from accidents, falls or sports need fast, specialised care. We treat fractures of the lower and upper jaw, cheekbones, eye socket and nose — repositioning the bones and fixing them with micro-plates, usually through incisions inside the mouth or in hidden areas to protect facial appearance.",
    },
    facts: {
      duration: { ar: "1 – 4 ساعات حسب الإصابة", en: "1 – 4 hours depending on injury" },
      anesthesia: { ar: "تخدير كلي غالباً", en: "Usually general anesthesia" },
      recovery: { ar: "4 – 8 أسابيع", en: "4 – 8 weeks" },
    },
    indications: [
      { ar: "كسور الفك السفلي أو العلوي", en: "Lower or upper jaw fractures" },
      { ar: "كسور عظمة الوجنة ومحجر العين", en: "Cheekbone and eye-socket fractures" },
      { ar: "تغيّر في العضّة بعد إصابة", en: "A change in your bite after an injury" },
      { ar: "جروح الوجه والأنسجة الرخوة", en: "Facial soft-tissue lacerations" },
    ],
    steps: [
      { title: { ar: "تقييم عاجل", en: "Urgent assessment" }, text: { ar: "فحص سريري وأشعة مقطعية لتحديد مكان الكسور ومدى الإصابة.", en: "Clinical exam and CT scan to map the fractures and extent of injury." } },
      { title: { ar: "تخطيط الإصلاح", en: "Repair planning" }, text: { ar: "تحديد طريقة رد العظام والتثبيت المناسبة لكل كسر.", en: "Choosing the right reduction and fixation method for each fracture." } },
      { title: { ar: "الرد والتثبيت", en: "Reduction & fixation" }, text: { ar: "إعادة العظام لوضعها الصحيح وتثبيتها بشرائح ومسامير دقيقة.", en: "Restoring the bones to their correct position and fixing them with micro-plates." } },
      { title: { ar: "متابعة الالتئام", en: "Healing follow-up" }, text: { ar: "متابعة العضّة والالتئام والوظيفة حتى الشفاء الكامل.", en: "Monitoring bite, healing and function until full recovery." } },
    ],
    recovery: [
      { time: { ar: "الأسبوع الأول", en: "Week 1" }, text: { ar: "تورم وكدمات متوقعة، ونظام غذائي سائل أو مهروس.", en: "Expected swelling and bruising, with a liquid or puréed diet." } },
      { time: { ar: "الأسبوع 2 – 4", en: "Weeks 2 – 4" }, text: { ar: "تحسن ملحوظ وطعام لين وعودة للأنشطة الخفيفة.", en: "Clear improvement, soft diet and light activities." } },
      { time: { ar: "الأسبوع 6 – 8", en: "Weeks 6 – 8" }, text: { ar: "التئام العظام وعودة تدريجية للطعام العادي.", en: "Bone healing and a gradual return to normal food." } },
      { time: { ar: "المتابعة", en: "Follow-up" }, text: { ar: "زيارات دورية للتأكد من استقرار النتيجة.", en: "Periodic visits to confirm a stable result." } },
    ],
    benefits: [
      { ar: "استعادة العضّة والمضغ الطبيعي", en: "Restored bite and normal chewing" },
      { ar: "الحفاظ على تناسق ملامح الوجه", en: "Preserved facial symmetry" },
      { ar: "فتحات جراحية مخفية قدر الإمكان", en: "Hidden incisions wherever possible" },
      { ar: "تقليل المضاعفات على المدى الطويل", en: "Fewer long-term complications" },
    ],
    faqs: [
      { q: { ar: "متى يجب التوجه للطبيب بعد إصابة الوجه؟", en: "When should I see a doctor after a facial injury?" }, a: { ar: "فوراً، خاصة مع وجود ألم شديد أو تغير في العضّة أو تنميل أو صعوبة في فتح الفم أو مشاكل في الرؤية.", en: "Immediately — especially with severe pain, a change in bite, numbness, difficulty opening the mouth or vision problems." } },
      { q: { ar: "هل سيُربط الفك بالأسلاك؟", en: "Will my jaw be wired shut?" }, a: { ar: "في معظم الحالات الحديثة يُستخدم التثبيت بالشرائح مما يقلل الحاجة لربط الفك لفترات طويلة.", en: "Most modern cases use plate fixation, which greatly reduces the need for prolonged jaw wiring." } },
    ],
  },
  {
    slug: "wisdom-teeth",
    icon: "tooth",
    title: { ar: "خلع ضرس العقل المدفون جراحياً", en: "Impacted Wisdom Tooth Surgery" },
    short: {
      ar: "إزالة آمنة لضرس العقل المدفون أو المائل مع حماية العصب وتعافٍ مريح.",
      en: "Safe removal of impacted or tilted wisdom teeth, protecting the nerve for a comfortable recovery.",
    },
    overview: {
      ar: "ضرس العقل المدفون قد يسبب ألماً والتهابات متكررة وتسوساً في الضرس المجاور أو أكياساً حول الضرس. نعتمد على الأشعة المقطعية لتحديد علاقة الضرس بعصب الفك قبل الجراحة، ونستخدم تقنيات دقيقة تقلل التورم وتسرّع التعافي.",
      en: "An impacted wisdom tooth can cause pain, recurrent infections, decay in the neighbouring molar or cysts. We use CBCT to map the tooth's relation to the jaw nerve before surgery, and minimally traumatic techniques that reduce swelling and speed up recovery.",
    },
    facts: {
      duration: { ar: "20 – 60 دقيقة", en: "20 – 60 minutes" },
      anesthesia: { ar: "تخدير موضعي أو تهدئة", en: "Local anesthesia or sedation" },
      recovery: { ar: "3 – 7 أيام", en: "3 – 7 days" },
    },
    indications: [
      { ar: "ألم أو التهاب متكرر في اللثة خلف الأضراس", en: "Recurrent pain or gum infection behind the molars" },
      { ar: "ضرس مائل يضغط على الضرس المجاور", en: "A tilted tooth pushing on the neighbouring molar" },
      { ar: "تسوس يصعب علاجه", en: "Decay that can't be treated" },
      { ar: "أكياس أو تغيرات حول الضرس في الأشعة", en: "Cysts or changes around the tooth on X-ray" },
    ],
    steps: [
      { title: { ar: "أشعة دقيقة", en: "Precise imaging" }, text: { ar: "أشعة بانوراما أو مقطعية لتحديد وضع الضرس وعلاقته بالعصب.", en: "Panoramic or CBCT imaging to locate the tooth and its relation to the nerve." } },
      { title: { ar: "التخدير", en: "Anesthesia" }, text: { ar: "تخدير موضعي فعّال، مع إمكانية التهدئة للمرضى القلقين.", en: "Effective local anesthesia, with sedation available for anxious patients." } },
      { title: { ar: "الخلع الجراحي", en: "Surgical removal" }, text: { ar: "إزالة الضرس بأقل تدخل ممكن، وأحياناً بتقسيمه لأجزاء.", en: "Removing the tooth with minimal trauma, sometimes in sections." } },
      { title: { ar: "الغرز والتعليمات", en: "Sutures & aftercare" }, text: { ar: "إغلاق الجرح وتعليمات مكتوبة للعناية بعد الخلع.", en: "Closing the site and giving clear written aftercare instructions." } },
    ],
    recovery: [
      { time: { ar: "أول 24 ساعة", en: "First 24 hours" }, text: { ar: "كمادات باردة وراحة وتجنب المضمضة القوية.", en: "Cold compresses, rest and no vigorous rinsing." } },
      { time: { ar: "الأيام 2 – 3", en: "Days 2 – 3" }, text: { ar: "ذروة التورم ثم يبدأ في التحسن.", en: "Swelling peaks, then starts to improve." } },
      { time: { ar: "الأيام 5 – 7", en: "Days 5 – 7" }, text: { ar: "عودة شبه كاملة للحياة الطبيعية وفك الغرز إن لزم.", en: "Near-normal routine; sutures removed if needed." } },
      { time: { ar: "أسبوعان", en: "2 weeks" }, text: { ar: "التئام اللثة وعودة الطعام المعتاد.", en: "Gum healing and back to your usual diet." } },
    ],
    benefits: [
      { ar: "التخلص من الألم والالتهابات المتكررة", en: "Relief from pain and recurrent infections" },
      { ar: "حماية الضرس المجاور", en: "Protecting the neighbouring molar" },
      { ar: "تقليل خطر الأكياس", en: "Lower risk of cysts" },
      { ar: "تعافٍ أسرع بتقنيات دقيقة", en: "Faster recovery with precise techniques" },
    ],
    faqs: [
      { q: { ar: "متى أعود للعمل بعد الخلع؟", en: "When can I return to work?" }, a: { ar: "يعود أغلب المرضى لأعمالهم المكتبية خلال يومين إلى ثلاثة أيام.", en: "Most patients return to office work within two to three days." } },
      { q: { ar: "هل يجب خلع كل أضراس العقل؟", en: "Must all wisdom teeth be removed?" }, a: { ar: "لا، فقط الأضراس التي تسبب مشاكل أو يُتوقع أن تسببها، ويحدد ذلك الفحص والأشعة.", en: "No — only the ones causing or likely to cause problems, as determined by examination and imaging." } },
    ],
  },
  {
    slug: "bone-grafting-sinus-lift",
    icon: "layers",
    title: { ar: "ترقيع العظام ورفع الجيب الأنفي", en: "Bone Grafting & Sinus Lift" },
    short: {
      ar: "إعادة بناء عظم الفك المفقود لتهيئة مكان آمن وثابت لزراعة الأسنان.",
      en: "Rebuilding lost jawbone to create a solid, safe foundation for dental implants.",
    },
    overview: {
      ar: "عند فقدان الأسنان لفترة طويلة يقل حجم عظم الفك، وقد يقترب الجيب الأنفي من موضع الزرعة في الفك العلوي. يعيد ترقيع العظام ورفع الجيب الأنفي بناء الحجم المطلوب باستخدام عظم طبيعي أو بدائل حيوية آمنة، ليصبح الفك جاهزاً لاستقبال زرعات ثابتة وطويلة العمر.",
      en: "After long-term tooth loss the jawbone shrinks, and in the upper jaw the sinus may drop toward the implant site. Bone grafting and sinus lifting rebuild the required volume using natural bone or safe biomaterials, preparing the jaw for stable, long-lasting implants.",
    },
    facts: {
      duration: { ar: "45 – 120 دقيقة", en: "45 – 120 minutes" },
      anesthesia: { ar: "تخدير موضعي أو تهدئة", en: "Local anesthesia or sedation" },
      recovery: { ar: "1 – 2 أسبوع", en: "1 – 2 weeks" },
    },
    indications: [
      { ar: "نقص ارتفاع أو عرض عظم الفك", en: "Insufficient bone height or width" },
      { ar: "اقتراب الجيب الأنفي من موضع الزرعة", en: "The sinus too close to the implant site" },
      { ar: "فقدان عظم بعد خلع أو التهاب", en: "Bone loss after extraction or infection" },
      { ar: "التحضير لزراعة الفك الكامل", en: "Preparing for full-arch implants" },
    ],
    steps: [
      { title: { ar: "قياس العظم", en: "Measuring the bone" }, text: { ar: "أشعة مقطعية لقياس الحجم المطلوب بدقة.", en: "CBCT to measure the exact volume needed." } },
      { title: { ar: "اختيار نوع الترقيع", en: "Choosing the graft" }, text: { ar: "عظم ذاتي أو بدائل حيوية وأغشية حسب كل حالة.", en: "Autogenous bone or biomaterials and membranes, case by case." } },
      { title: { ar: "الترقيع أو رفع الجيب", en: "Grafting or sinus lift" }, text: { ar: "إضافة العظم في مكانه بدقة مع حماية الغشاء الأنفي.", en: "Placing the graft precisely while protecting the sinus membrane." } },
      { title: { ar: "الزراعة", en: "Implant placement" }, text: { ar: "وضع الزرعات بعد نضج العظم، أو في نفس الجلسة في حالات مختارة.", en: "Placing implants once the bone matures, or in the same visit in selected cases." } },
    ],
    recovery: [
      { time: { ar: "الأيام 1 – 3", en: "Days 1 – 3" }, text: { ar: "تورم بسيط وتجنب النفخ والعطس بقوة بعد رفع الجيب.", en: "Mild swelling; avoid blowing your nose or forceful sneezing after a sinus lift." } },
      { time: { ar: "الأسبوع 1 – 2", en: "Weeks 1 – 2" }, text: { ar: "التئام اللثة وفك الغرز.", en: "Gum healing and suture removal." } },
      { time: { ar: "3 – 6 أشهر", en: "3 – 6 months" }, text: { ar: "نضج العظم الجديد واندماجه.", en: "The new bone matures and integrates." } },
      { time: { ar: "بعدها", en: "Then" }, text: { ar: "الانتقال لمرحلة الزراعة والتركيب.", en: "Moving on to implants and restoration." } },
    ],
    benefits: [
      { ar: "إمكانية الزراعة في حالات كانت مستحيلة", en: "Makes implants possible in difficult cases" },
      { ar: "ثبات أعلى وعمر أطول للزرعات", en: "Better stability and implant longevity" },
      { ar: "دعم أفضل لملامح الوجه والشفاه", en: "Better support for facial contours and lips" },
      { ar: "نتائج تجميلية أكثر طبيعية", en: "More natural aesthetic results" },
    ],
    faqs: [
      { q: { ar: "هل الترقيع آمن؟", en: "Is bone grafting safe?" }, a: { ar: "نعم، هو إجراء روتيني في جراحة الفم، ونستخدم مواد معتمدة ومعقمة بالكامل.", en: "Yes — it is a routine oral surgery procedure using certified, fully sterile materials." } },
      { q: { ar: "هل يمكن الزراعة في نفس الجلسة؟", en: "Can implants be placed in the same visit?" }, a: { ar: "أحياناً، إذا كان العظم المتبقي يسمح بثبات أولي كافٍ للزرعة.", en: "Sometimes — when the remaining bone allows enough primary stability." } },
    ],
  },
  {
    slug: "zygomatic-implants",
    icon: "orbit",
    title: { ar: "زراعة الزيجوما", en: "Zygomatic Implants" },
    short: {
      ar: "حل متقدم لحالات ذوبان عظم الفك العلوي الشديد، دون الحاجة لترقيع عظمي كبير.",
      en: "An advanced solution for severe upper-jaw bone loss, often without major bone grafting.",
    },
    overview: {
      ar: "في حالات الذوبان الشديد لعظم الفك العلوي، تُثبّت زرعات الزيجوما الطويلة في عظمة الوجنة القوية بدلاً من عظم الفك. هذا يتيح في كثير من الحالات تركيب أسنان ثابتة خلال فترة قصيرة، ويقلل الحاجة إلى عمليات ترقيع كبيرة ومدد انتظار طويلة. تتطلب هذه الجراحة خبرة متقدمة في جراحة الوجه والفكين وتخطيطاً رقمياً دقيقاً.",
      en: "When the upper jaw has severe bone loss, long zygomatic implants are anchored in the strong cheekbone instead of the jaw. In many cases this allows fixed teeth within a short time and avoids large grafting procedures and long waiting periods. It requires advanced maxillofacial expertise and meticulous digital planning.",
    },
    facts: {
      duration: { ar: "2 – 3 ساعات", en: "2 – 3 hours" },
      anesthesia: { ar: "تخدير كلي أو تهدئة عميقة", en: "General anesthesia or deep sedation" },
      recovery: { ar: "1 – 2 أسبوع", en: "1 – 2 weeks" },
    },
    indications: [
      { ar: "ذوبان شديد في عظم الفك العلوي", en: "Severe upper-jaw bone loss" },
      { ar: "فشل ترقيع أو زراعة سابقة", en: "Failed previous grafts or implants" },
      { ar: "الرغبة في أسنان ثابتة بدون ترقيع كبير", en: "Wanting fixed teeth without major grafting" },
      { ar: "حالات بعد استئصال أورام الفك العلوي", en: "Cases after upper-jaw tumour resection" },
    ],
    steps: [
      { title: { ar: "تقييم ثلاثي الأبعاد", en: "3D assessment" }, text: { ar: "أشعة مقطعية وتخطيط رقمي لمسار الزرعة نحو عظمة الوجنة.", en: "CBCT and digital planning of the implant path into the cheekbone." } },
      { title: { ar: "تجهيز الحالة", en: "Preparation" }, text: { ar: "فحوصات عامة وتجهيز التخدير المناسب.", en: "General check-ups and preparing the right anesthesia." } },
      { title: { ar: "وضع الزرعات", en: "Implant placement" }, text: { ar: "تثبيت زرعات الزيجوما مع زرعات تقليدية حسب الحاجة.", en: "Placing zygomatic implants, combined with conventional ones as needed." } },
      { title: { ar: "أسنان ثابتة", en: "Fixed teeth" }, text: { ar: "تركيب أسنان ثابتة مؤقتة ثم نهائية.", en: "Fitting a fixed temporary arch, then the final one." } },
    ],
    recovery: [
      { time: { ar: "الأيام 1 – 3", en: "Days 1 – 3" }, text: { ar: "تورم في منطقة الوجنة ونظام غذائي لين.", en: "Swelling around the cheeks and a soft diet." } },
      { time: { ar: "الأسبوع الأول", en: "Week 1" }, text: { ar: "تحسن تدريجي وعودة للأنشطة اليومية.", en: "Gradual improvement and return to daily activities." } },
      { time: { ar: "3 – 6 أشهر", en: "3 – 6 months" }, text: { ar: "اكتمال الالتحام وتركيب الأسنان النهائية.", en: "Integration completes and the final teeth are fitted." } },
      { time: { ar: "على المدى الطويل", en: "Long term" }, text: { ar: "متابعة دورية وعناية منتظمة.", en: "Regular follow-up and maintenance." } },
    ],
    benefits: [
      { ar: "تجنب الترقيع الكبير في كثير من الحالات", en: "Avoids major grafting in many cases" },
      { ar: "أسنان ثابتة في وقت أقصر", en: "Fixed teeth in a shorter time" },
      { ar: "حل لحالات رُفضت سابقاً للزراعة", en: "A solution for cases previously refused implants" },
      { ar: "ثبات قوي بالاعتماد على عظمة الوجنة", en: "Strong anchorage in the cheekbone" },
    ],
    faqs: [
      { q: { ar: "هل زراعة الزيجوما مناسبة للجميع؟", en: "Are zygomatic implants for everyone?" }, a: { ar: "لا، هي مخصصة لحالات الذوبان الشديد، ويحدد التقييم ثلاثي الأبعاد مدى ملاءمتها.", en: "No — they are for severe bone loss, and the 3D assessment decides suitability." } },
      { q: { ar: "هل يظهر أي أثر على الوجه؟", en: "Will anything show on my face?" }, a: { ar: "لا، تتم الجراحة من داخل الفم ولا تترك أثراً خارجياً.", en: "No — the surgery is done from inside the mouth with no external marks." } },
    ],
  },
  {
    slug: "cysts-tumors",
    icon: "microscope",
    title: { ar: "استئصال أكياس وأورام الفكين", en: "Jaw Cysts & Tumour Removal" },
    short: {
      ar: "تشخيص واستئصال آمن للأكياس والأورام مع الحفاظ على وظيفة الفك وشكله.",
      en: "Safe diagnosis and removal of cysts and tumours while preserving jaw function and form.",
    },
    overview: {
      ar: "قد تُكتشف أكياس أو أورام الفكين صدفةً في الأشعة أو تظهر كتورم أو ألم أو حركة في الأسنان. يبدأ العلاج بتشخيص دقيق يشمل الأشعة المقطعية والعينة النسيجية عند الحاجة، ثم الاستئصال بالطريقة الأنسب مع إعادة البناء إن لزم للحفاظ على شكل الوجه ووظيفة الفك.",
      en: "Jaw cysts or tumours may be found incidentally on X-rays or present as swelling, pain or loose teeth. Treatment starts with an accurate diagnosis — CBCT and a biopsy when needed — followed by the most appropriate removal and reconstruction if required, to preserve facial form and jaw function.",
    },
    facts: {
      duration: { ar: "حسب الحالة", en: "Depends on the case" },
      anesthesia: { ar: "موضعي أو كلي", en: "Local or general" },
      recovery: { ar: "1 – 4 أسابيع", en: "1 – 4 weeks" },
    },
    indications: [
      { ar: "تورم في الفك أو اللثة", en: "Swelling in the jaw or gums" },
      { ar: "منطقة غير طبيعية في الأشعة", en: "An abnormal area on X-ray" },
      { ar: "حركة غير مبررة في الأسنان", en: "Unexplained tooth mobility" },
      { ar: "تنميل أو ألم مستمر في الفك", en: "Persistent numbness or jaw pain" },
    ],
    steps: [
      { title: { ar: "التشخيص", en: "Diagnosis" }, text: { ar: "فحص وأشعة مقطعية لتحديد حجم الآفة وحدودها.", en: "Examination and CBCT to define the lesion's size and borders." } },
      { title: { ar: "العينة", en: "Biopsy" }, text: { ar: "أخذ عينة نسيجية عند الحاجة لتحديد النوع بدقة.", en: "A tissue biopsy when needed to confirm the exact type." } },
      { title: { ar: "الاستئصال", en: "Removal" }, text: { ar: "إزالة الآفة بالكامل مع الحفاظ على الأسنان والأعصاب قدر الإمكان.", en: "Complete removal while preserving teeth and nerves where possible." } },
      { title: { ar: "إعادة البناء والمتابعة", en: "Reconstruction & follow-up" }, text: { ar: "ترقيع أو إعادة بناء إن لزم، ومتابعة بالأشعة.", en: "Grafting or reconstruction if needed, with imaging follow-up." } },
    ],
    recovery: [
      { time: { ar: "الأيام الأولى", en: "First days" }, text: { ar: "تورم بسيط إلى متوسط حسب حجم الجراحة.", en: "Mild to moderate swelling depending on the surgery." } },
      { time: { ar: "الأسبوع 1 – 2", en: "Weeks 1 – 2" }, text: { ar: "التئام الجرح وفك الغرز.", en: "Wound healing and suture removal." } },
      { time: { ar: "أشهر", en: "Months" }, text: { ar: "امتلاء التجويف بالعظم تدريجياً.", en: "The cavity gradually fills with bone." } },
      { time: { ar: "المتابعة", en: "Follow-up" }, text: { ar: "أشعة دورية للتأكد من عدم الرجوع.", en: "Periodic imaging to check for recurrence." } },
    ],
    benefits: [
      { ar: "تشخيص نهائي وطمأنينة", en: "A definitive diagnosis and peace of mind" },
      { ar: "منع تضخم الآفة وتأثيرها على العظم", en: "Prevents growth and bone damage" },
      { ar: "الحفاظ على الأسنان والأعصاب", en: "Preserves teeth and nerves" },
      { ar: "متابعة منظمة طويلة المدى", en: "Structured long-term follow-up" },
    ],
    faqs: [
      { q: { ar: "هل كل أكياس الفك خطيرة؟", en: "Are all jaw cysts dangerous?" }, a: { ar: "معظمها حميد، لكن تركها قد يؤدي لتضخمها وإضعاف العظم، لذلك يُنصح بعلاجها مبكراً.", en: "Most are benign, but leaving them can let them grow and weaken the bone, so early treatment is advised." } },
      { q: { ar: "هل سأفقد أسناني؟", en: "Will I lose my teeth?" }, a: { ar: "نحرص دائماً على الحفاظ على الأسنان السليمة، ويعتمد ذلك على موقع الآفة وحجمها.", en: "We always aim to preserve healthy teeth; it depends on the lesion's location and size." } },
    ],
  },
  {
    slug: "tmj-disorders",
    icon: "activity",
    title: { ar: "علاج اضطرابات المفصل الفكي الصدغي", en: "TMJ Disorder Treatment" },
    short: {
      ar: "تخفيف آلام المفصل وطقطقته وصعوبة فتح الفم بخطة تبدأ بالحلول التحفظية.",
      en: "Relieving joint pain, clicking and limited mouth opening — starting with conservative care.",
    },
    overview: {
      ar: "اضطرابات المفصل الفكي الصدغي تسبب ألماً أمام الأذن وطقطقة وصداعاً وصعوبة في فتح الفم أو المضغ. نبدأ دائماً بالتشخيص الدقيق والحلول التحفظية مثل الجبائر الليلية والعلاج الدوائي والتمارين، وننتقل للإجراءات التداخلية البسيطة كغسيل المفصل أو الحقن فقط عند الحاجة.",
      en: "TMJ disorders cause pain in front of the ear, clicking, headaches and difficulty opening the mouth or chewing. We always start with a precise diagnosis and conservative care — night splints, medication and exercises — and move to minimally invasive procedures such as joint lavage or injections only when needed.",
    },
    facts: {
      duration: { ar: "جلسات حسب الخطة", en: "Sessions per plan" },
      anesthesia: { ar: "غالباً بدون تخدير كلي", en: "Usually no general anesthesia" },
      recovery: { ar: "تدريجي", en: "Gradual" },
    },
    indications: [
      { ar: "ألم أمام الأذن أو في عضلات الفك", en: "Pain in front of the ear or jaw muscles" },
      { ar: "طقطقة أو صوت عند فتح الفم", en: "Clicking or popping on opening" },
      { ar: "صعوبة أو قفل في فتح الفم", en: "Limited opening or jaw locking" },
      { ar: "صداع متكرر وصرير الأسنان", en: "Frequent headaches and teeth grinding" },
    ],
    steps: [
      { title: { ar: "تشخيص السبب", en: "Finding the cause" }, text: { ar: "فحص المفصل والعضلات والعضّة، وأشعة أو رنين عند الحاجة.", en: "Examining the joint, muscles and bite, with imaging or MRI when needed." } },
      { title: { ar: "علاج تحفظي", en: "Conservative care" }, text: { ar: "جبيرة ليلية وتمارين وأدوية وتعديل العادات.", en: "Night splint, exercises, medication and habit changes." } },
      { title: { ar: "إجراءات بسيطة", en: "Minimally invasive care" }, text: { ar: "غسيل المفصل أو الحقن في الحالات التي لم تستجب.", en: "Joint lavage or injections for cases that don't respond." } },
      { title: { ar: "متابعة", en: "Follow-up" }, text: { ar: "تقييم التحسن وتعديل الخطة حتى الاستقرار.", en: "Assessing progress and adjusting the plan until stable." } },
    ],
    recovery: [
      { time: { ar: "الأسابيع الأولى", en: "First weeks" }, text: { ar: "تحسن تدريجي في الألم مع الالتزام بالخطة.", en: "Pain gradually improves with the plan." } },
      { time: { ar: "1 – 3 أشهر", en: "1 – 3 months" }, text: { ar: "تحسن ملحوظ في الحركة وتقليل الطقطقة.", en: "Clear improvement in movement and less clicking." } },
      { time: { ar: "بعد الإجراء", en: "After a procedure" }, text: { ar: "راحة قصيرة وتمارين موجهة.", en: "Brief rest and guided exercises." } },
      { time: { ar: "على المدى الطويل", en: "Long term" }, text: { ar: "الحفاظ على العادات الصحية لمنع الانتكاس.", en: "Healthy habits to prevent relapse." } },
    ],
    benefits: [
      { ar: "تخفيف الألم والصداع", en: "Less pain and fewer headaches" },
      { ar: "فتح فم ومضغ أسهل", en: "Easier opening and chewing" },
      { ar: "تجنب الجراحة الكبيرة غالباً", en: "Major surgery usually avoided" },
      { ar: "خطة مخصصة لسبب المشكلة", en: "A plan tailored to the cause" },
    ],
    faqs: [
      { q: { ar: "هل تحتاج مشاكل المفصل دائماً إلى جراحة؟", en: "Do TMJ problems always need surgery?" }, a: { ar: "لا، أغلب الحالات تتحسن بالعلاج التحفظي، والجراحة مخصصة لحالات محدودة.", en: "No — most cases improve with conservative treatment; surgery is for a limited number of cases." } },
      { q: { ar: "هل الضغط النفسي يؤثر على المفصل؟", en: "Does stress affect the jaw joint?" }, a: { ar: "نعم، التوتر يزيد الضغط على الأسنان وصريرها مما يفاقم الأعراض.", en: "Yes — stress increases clenching and grinding, which worsens symptoms." } },
    ],
  },
  {
    slug: "genioplasty",
    icon: "smile",
    title: { ar: "تجميل الذقن وتحديد الفك", en: "Genioplasty & Jaw Contouring" },
    short: {
      ar: "تحسين بروز الذقن وتناسقه مع باقي الوجه لملامح أكثر توازناً وجاذبية.",
      en: "Refining chin projection and harmony for a more balanced, attractive profile.",
    },
    overview: {
      ar: "جراحة تجميل الذقن تعدّل وضع عظمة الذقن للأمام أو الخلف أو لأعلى أو لأسفل، أو تصحح عدم تماثلها، لتحقيق تناسق أفضل بين الأنف والشفاه والفك. يمكن إجراؤها منفردة أو مع جراحة تقويم الفكين، وتتم من داخل الفم بدون ندبات ظاهرة.",
      en: "Genioplasty repositions the chin bone forward, backward, up or down, or corrects asymmetry, to create better harmony between the nose, lips and jaw. It can be done alone or with corrective jaw surgery, and is performed from inside the mouth with no visible scars.",
    },
    facts: {
      duration: { ar: "1 – 2 ساعة", en: "1 – 2 hours" },
      anesthesia: { ar: "تخدير كلي", en: "General anesthesia" },
      recovery: { ar: "1 – 2 أسبوع", en: "1 – 2 weeks" },
    },
    indications: [
      { ar: "ذقن متراجع أو بارز", en: "A receding or protruding chin" },
      { ar: "عدم تماثل الذقن", en: "Chin asymmetry" },
      { ar: "عدم تناسق الذقن مع الأنف والشفاه", en: "Imbalance between chin, nose and lips" },
      { ar: "تحسين خط الفك والملامح الجانبية", en: "Improving the jawline and side profile" },
    ],
    steps: [
      { title: { ar: "تحليل الملامح", en: "Facial analysis" }, text: { ar: "صور وقياسات وتحليل رقمي لتحديد الحركة المثالية.", en: "Photos, measurements and digital analysis to define the ideal movement." } },
      { title: { ar: "محاكاة النتيجة", en: "Result simulation" }, text: { ar: "مناقشة النتيجة المتوقعة قبل الجراحة.", en: "Discussing the expected result before surgery." } },
      { title: { ar: "الجراحة", en: "The surgery" }, text: { ar: "تعديل عظمة الذقن وتثبيتها بشريحة دقيقة من داخل الفم.", en: "Repositioning the chin bone and fixing it with a micro-plate from inside the mouth." } },
      { title: { ar: "المتابعة", en: "Follow-up" }, text: { ar: "متابعة التورم حتى ظهور النتيجة النهائية.", en: "Monitoring swelling until the final result appears." } },
    ],
    recovery: [
      { time: { ar: "الأيام 1 – 3", en: "Days 1 – 3" }, text: { ar: "تورم في الذقن وطعام لين.", en: "Chin swelling and a soft diet." } },
      { time: { ar: "الأسبوع 1 – 2", en: "Weeks 1 – 2" }, text: { ar: "عودة للعمل والأنشطة اليومية.", en: "Back to work and daily activities." } },
      { time: { ar: "1 – 3 أشهر", en: "1 – 3 months" }, text: { ar: "زوال معظم التورم.", en: "Most of the swelling resolves." } },
      { time: { ar: "6 أشهر", en: "6 months" }, text: { ar: "النتيجة النهائية للملامح.", en: "The final profile result." } },
    ],
    benefits: [
      { ar: "ملامح جانبية أكثر توازناً", en: "A more balanced side profile" },
      { ar: "نتيجة دائمة لأنها تعتمد على العظم", en: "Permanent, bone-based results" },
      { ar: "بدون ندبات ظاهرة", en: "No visible scars" },
      { ar: "يمكن دمجها مع جراحة الفكين", en: "Can be combined with jaw surgery" },
    ],
    faqs: [
      { q: { ar: "ما الفرق بينها وبين حشو الذقن؟", en: "How is it different from chin fillers?" }, a: { ar: "الحشو مؤقت ويضيف حجماً فقط، أما الجراحة فتعدل وضع العظم نفسه بنتيجة دائمة.", en: "Fillers are temporary and only add volume; surgery repositions the bone itself for a permanent result." } },
      { q: { ar: "متى تظهر النتيجة النهائية؟", en: "When will I see the final result?" }, a: { ar: "تظهر النتيجة بوضوح بعد زوال التورم خلال 3 إلى 6 أشهر.", en: "The result becomes clear once swelling resolves, within 3 to 6 months." } },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const featuredServices = services.filter((s) => s.featured);
