/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT — all page copy in Arabic & English.
 *  Everything marked TODO(client) is placeholder data that must be
 *  replaced with real information before launch.
 * ─────────────────────────────────────────────────────────────
 */
import type { L10n } from "@/i18n/config";
import type { IconName } from "@/components/ui/Icon";
import type { VideoSource } from "./site";

export { site, whatsappLink } from "./site";
export { services, featuredServices, getService } from "./services";
export { articles, getArticle, articleCategories } from "./articles";

/* ───────── Page meta + heroes ───────── */
export type PageKey = "home" | "about" | "services" | "reviews" | "beforeAfter" | "videos" | "articles" | "contact";

export const pages: Record<PageKey, { seoTitle: L10n; seoDescription: L10n; eyebrow: L10n; title: L10n; subtitle: L10n }> = {
  home: {
    seoTitle: {
      ar: "د. أدهم أحمد سيد | استشاري جراحة الوجه والفكين",
      en: "Dr. Adham Ahmed Sayed | Consultant Oral & Maxillofacial Surgeon",
    },
    seoDescription: {
      ar: "د. أدهم أحمد سيد، استشاري جراحة الوجه والفكين: جراحة تقويم الفكين، زراعة الأسنان والزيجوما، كسور الوجه، خلع ضرس العقل. احجز استشارتك الآن.",
      en: "Dr. Adham Ahmed Sayed, consultant oral & maxillofacial surgeon: corrective jaw surgery, dental & zygomatic implants, facial trauma and wisdom teeth. Book your consultation.",
    },
    eyebrow: { ar: "استشاري جراحة الوجه والفكين", en: "Consultant Oral & Maxillofacial Surgeon" },
    title: { ar: "د. أدهم أحمد سيد", en: "Dr. Adham Ahmed Sayed" },
    subtitle: {
      ar: "دقّة جراحية تُعيد للوجه توازنه، وللابتسامة ثقتها. خبرة متخصصة في جراحات الفكين وزراعة الأسنان وإصابات الوجه، بتخطيط رقمي ثلاثي الأبعاد ورعاية تبدأ من أول استشارة حتى التعافي الكامل.",
      en: "Surgical precision that restores facial balance and the confidence of your smile. Specialised in jaw surgery, dental implants and facial trauma — with 3D digital planning and care from your first consultation to full recovery.",
    },
  },
  about: {
    seoTitle: { ar: "عن د. أدهم أحمد سيد | المسيرة والخبرات", en: "About Dr. Adham Ahmed Sayed | Career & Expertise" },
    seoDescription: {
      ar: "تعرّف على د. أدهم أحمد سيد، استشاري جراحة الوجه والفكين: رسالته، مسيرته العلمية والمهنية، مجالات خبرته وشهاداته.",
      en: "Meet Dr. Adham Ahmed Sayed, consultant oral & maxillofacial surgeon: his message, academic and professional journey, expertise and certificates.",
    },
    eyebrow: { ar: "عن الدكتور", en: "About the doctor" },
    title: { ar: "خبرة تُبنى على الدقة، ورعاية تبدأ بالإنصات", en: "Expertise built on precision, care that starts with listening" },
    subtitle: {
      ar: "رحلة من الدراسة والتدريب والعمل الجراحي المتخصص، هدفها واحد: أن يحصل كل مريض على أدق تشخيص وأأمن علاج.",
      en: "A journey of study, training and specialised surgery with one goal: every patient deserves the most accurate diagnosis and the safest treatment.",
    },
  },
  services: {
    seoTitle: { ar: "خدمات جراحة الوجه والفكين | د. أدهم أحمد سيد", en: "Oral & Maxillofacial Surgery Services | Dr. Adham" },
    seoDescription: {
      ar: "جراحة تقويم الفكين، زراعة الأسنان والفك الكامل، زراعة الزيجوما، ترقيع العظام، كسور الوجه، ضرس العقل، أكياس الفك، المفصل الفكي وتجميل الذقن.",
      en: "Corrective jaw surgery, dental & full-arch implants, zygomatic implants, bone grafting, facial trauma, wisdom teeth, jaw cysts, TMJ and genioplasty.",
    },
    eyebrow: { ar: "الخدمات والجراحات", en: "Services & surgeries" },
    title: { ar: "جراحات دقيقة بخطة مصممة لك وحدك", en: "Precise surgery, planned around you" },
    subtitle: {
      ar: "من خلع ضرس العقل إلى جراحات الفكين المعقدة: كل إجراء يبدأ بتشخيص ثلاثي الأبعاد وينتهي بمتابعة حتى استقرار النتيجة.",
      en: "From wisdom teeth to complex jaw surgery — every procedure starts with 3D diagnosis and ends with follow-up until the result is stable.",
    },
  },
  reviews: {
    seoTitle: { ar: "آراء المرضى | د. أدهم أحمد سيد", en: "Patient Reviews | Dr. Adham Ahmed Sayed" },
    seoDescription: {
      ar: "اقرأ تجارب مرضى د. أدهم أحمد سيد في جراحات الفكين وزراعة الأسنان وخلع ضرس العقل وعلاج إصابات الوجه.",
      en: "Read patients' experiences with Dr. Adham Ahmed Sayed in jaw surgery, dental implants, wisdom teeth and facial trauma care.",
    },
    eyebrow: { ar: "آراء المرضى", en: "Patient stories" },
    title: { ar: "قصص حقيقية وابتسامات استعادت ثقتها", en: "Real stories, smiles that found their confidence again" },
    subtitle: {
      ar: "أصدق ما يُقال عنا هو ما يرويه مرضانا عن تجربتهم، من أول استشارة حتى آخر متابعة.",
      en: "The truest words about us come from our patients — from the first consultation to the last follow-up.",
    },
  },
  beforeAfter: {
    seoTitle: { ar: "قبل وبعد | نتائج جراحات الفكين والزراعة — د. أدهم أحمد سيد", en: "Before & After | Jaw Surgery & Implant Results — Dr. Adham Ahmed Sayed" },
    seoDescription: {
      ar: "قارن بين حالات قبل وبعد جراحات الفكين وزراعة الأسنان وتجميل الذقن وعلاج كسور الوجه مع د. أدهم أحمد سيد.",
      en: "Compare before and after cases of jaw surgery, dental implants, chin contouring and facial fracture care with Dr. Adham Ahmed Sayed.",
    },
    eyebrow: { ar: "قبل وبعد", en: "Before & after" },
    title: { ar: "نتائج تتحدث عن نفسها", en: "Results that speak for themselves" },
    subtitle: {
      ar: "اسحب الخط لتقارن الحالة قبل الجراحة وبعدها. كل حالة تختلف، والنتيجة تُحدَّد بعد الفحص والتخطيط الرقمي.",
      en: "Drag the line to compare each case before and after surgery. Every case is different — the outcome is set after examination and digital planning.",
    },
  },
  videos: {
    seoTitle: { ar: "فيديوهات توعوية | د. أدهم أحمد سيد", en: "Educational Videos | Dr. Adham Ahmed Sayed" },
    seoDescription: {
      ar: "فيديوهات توعوية من د. أدهم أحمد سيد عن جراحات الفكين وزراعة الأسنان وضرس العقل والتعافي بعد الجراحة.",
      en: "Educational videos by Dr. Adham Ahmed Sayed about jaw surgery, implants, wisdom teeth and recovery after surgery.",
    },
    eyebrow: { ar: "الفيديوهات", en: "Videos" },
    title: { ar: "شاهد، وافهم حالتك بوضوح", en: "Watch, and understand your case clearly" },
    subtitle: {
      ar: "شرح مبسّط لأهم الجراحات والأسئلة التي تشغلك، ونصائح عملية قبل الجراحة وبعدها.",
      en: "Simple explanations of key procedures and common questions, plus practical tips before and after surgery.",
    },
  },
  articles: {
    seoTitle: { ar: "مقالات طبية | د. أدهم أحمد سيد", en: "Medical Articles | Dr. Adham Ahmed Sayed" },
    seoDescription: {
      ar: "مقالات طبية موثوقة بلغة بسيطة عن جراحة الوجه والفكين وزراعة الأسنان والتعافي بعد الجراحة.",
      en: "Trustworthy medical articles in plain language about maxillofacial surgery, implants and recovery.",
    },
    eyebrow: { ar: "المقالات", en: "Articles" },
    title: { ar: "معرفة طبية موثوقة بلغة بسيطة", en: "Trustworthy medical knowledge, in plain language" },
    subtitle: {
      ar: "اقرأ، افهم، واتخذ قرارك بثقة. مقالات يكتبها جرّاح متخصص لتجيب عن أسئلتك الحقيقية.",
      en: "Read, understand and decide with confidence — articles written by a specialist surgeon to answer your real questions.",
    },
  },
  contact: {
    seoTitle: { ar: "احجز استشارة | د. أدهم أحمد سيد", en: "Book a Consultation | Dr. Adham Ahmed Sayed" },
    seoDescription: {
      ar: "احجز استشارتك مع د. أدهم أحمد سيد، استشاري جراحة الوجه والفكين، عبر واتساب أو الهاتف. العناوين ومواعيد العيادات.",
      en: "Book your consultation with Dr. Adham Ahmed Sayed, consultant oral & maxillofacial surgeon, via WhatsApp or phone. Clinic addresses and hours.",
    },
    eyebrow: { ar: "تواصل معنا", en: "Contact us" },
    title: { ar: "خطوتك الأولى تبدأ برسالة", en: "Your first step starts with a message" },
    subtitle: {
      ar: "املأ نموذج الحجز وسيصلنا طلبك مباشرة على واتساب، أو اتصل بنا وسنساعدك في اختيار أنسب موعد.",
      en: "Fill in the booking form and your request reaches us directly on WhatsApp — or call us and we'll help you find the best time.",
    },
  },
};

/* ───────── Home: intro ───────── */
export const intro = {
  eyebrow: { ar: "تعرّف على الدكتور", en: "Meet the doctor" },
  title: { ar: "جرّاح يرى في كل حالة قصة تستحق الأفضل", en: "A surgeon who sees every case as a story that deserves the best" },
  text: {
    ar: "د. أدهم أحمد سيد استشاري جراحة الوجه والفكين، يجمع بين الخبرة الجراحية الدقيقة وأحدث تقنيات التشخيص والتخطيط الرقمي. يؤمن بأن نجاح الجراحة يبدأ قبل غرفة العمليات: بتشخيص دقيق، وشرح واضح، وخطة علاج مصممة خصيصاً لكل مريض.",
    en: "Dr. Adham Ahmed Sayed is a consultant oral & maxillofacial surgeon who combines precise surgical skill with the latest diagnostic and digital planning technology. He believes surgical success starts before the operating room — with an accurate diagnosis, a clear explanation and a treatment plan designed for each patient.",
  } as L10n,
  more: { ar: "اقرأ المزيد عن الدكتور", en: "More about the doctor" },
  pillars: [
    { ar: "تشخيص ثلاثي الأبعاد", en: "3D diagnosis" },
    { ar: "تخطيط رقمي", en: "Digital planning" },
    { ar: "متابعة شخصية", en: "Personal follow-up" },
  ] as L10n[],
};

/* ───────── Stats (TODO(client): real numbers) ───────── */
export const stats: { value: number; suffix: string; label: L10n }[] = [
  { value: 15, suffix: "+", label: { ar: "سنة خبرة", en: "Years of experience" } },
  { value: 8000, suffix: "+", label: { ar: "مريض تم علاجهم بنجاح", en: "Patients treated successfully" } },
  { value: 3500, suffix: "+", label: { ar: "عملية جراحية ناجحة", en: "Successful surgeries" } },
  { value: 98, suffix: "%", label: { ar: "نسبة رضا المرضى", en: "Patient satisfaction" } },
];

export const marqueeWords: L10n[] = [
  { ar: "جراحة تقويم الفكين", en: "Orthognathic surgery" },
  { ar: "زراعة الأسنان", en: "Dental implants" },
  { ar: "زراعة الزيجوما", en: "Zygomatic implants" },
  { ar: "كسور الوجه", en: "Facial trauma" },
  { ar: "ترقيع العظام", en: "Bone grafting" },
  { ar: "ضرس العقل", en: "Wisdom teeth" },
  { ar: "المفصل الفكي", en: "TMJ" },
  { ar: "تجميل الذقن", en: "Genioplasty" },
];

/* ───────── Section headings ───────── */
export const headings = {
  featured: {
    eyebrow: { ar: "أهم الجراحات", en: "Key surgeries" },
    title: { ar: "جراحات دقيقة تصنع الفرق", en: "Precision procedures that make the difference" },
    text: { ar: "ثلاثة من أكثر الإجراءات التي نجريها، بخبرة متخصصة وتخطيط رقمي دقيق.", en: "Three of our most performed procedures, delivered with specialist expertise and precise digital planning." },
  },
  why: {
    eyebrow: { ar: "لماذا د. أدهم؟", en: "Why Dr. Adham?" },
    title: { ar: "أربعة أسباب تجعل قرارك أسهل", en: "Four reasons that make your decision easier" },
    text: { ar: "لأن جراحة الوجه والفكين تحتاج أكثر من مهارة: تحتاج دقة وأماناً ومتابعة حقيقية.", en: "Because maxillofacial surgery takes more than skill — it takes precision, safety and real follow-up." },
  },
  journey: {
    eyebrow: { ar: "رحلة المريض", en: "Patient journey" },
    title: { ar: "من أول رسالة حتى ابتسامتك الجديدة", en: "From your first message to your new smile" },
    text: { ar: "رحلة واضحة بخطوات محددة، لتعرف دائماً أين أنت وما الخطوة التالية.", en: "A clear journey with defined steps — so you always know where you are and what comes next." },
  },
  reviews: {
    eyebrow: { ar: "آراء المرضى", en: "Patient reviews" },
    title: { ar: "ثقة مرضانا هي شهادتنا الحقيقية", en: "Our patients' trust is our real credential" },
    text: { ar: "تجارب من مرضى مرّوا بالرحلة نفسها التي تفكر فيها الآن.", en: "Experiences from patients who went through the same journey you're considering." },
  },
  beforeAfter: {
    eyebrow: { ar: "قبل وبعد", en: "Before & after" },
    title: { ar: "الفرق يُرى بالعين", en: "The difference, side by side" },
    text: { ar: "اسحب الخط لتقارن حالات قبل الجراحة وبعدها.", en: "Drag the line to compare cases before and after surgery." },
  },
  videos: {
    eyebrow: { ar: "أهم الفيديوهات", en: "Featured videos" },
    title: { ar: "دقائق تشرح لك الكثير", en: "A few minutes that explain a lot" },
    text: { ar: "فيديوهات قصيرة يشرح فيها الدكتور أهم الجراحات ويجيب عن أكثر الأسئلة شيوعاً.", en: "Short videos where the doctor explains key procedures and answers the most common questions." },
  },
  articles: {
    eyebrow: { ar: "أحدث المقالات", en: "Latest articles" },
    title: { ar: "اقرأ قبل أن تقرر", en: "Read before you decide" },
    text: { ar: "معلومات طبية دقيقة بلغة بسيطة تساعدك على فهم حالتك.", en: "Accurate medical information in plain language to help you understand your case." },
  },
  faq: {
    eyebrow: { ar: "الأسئلة الشائعة", en: "FAQ" },
    title: { ar: "إجابات واضحة لأسئلتك", en: "Clear answers to your questions" },
    text: { ar: "لم تجد إجابتك؟ راسلنا مباشرة على واتساب وسنرد عليك.", en: "Didn't find your answer? Message us on WhatsApp and we'll get back to you." },
  },
  message: {
    eyebrow: { ar: "كلمة من الدكتور", en: "A word from the doctor" },
  },
  timeline: {
    eyebrow: { ar: "المسيرة العلمية والمهنية", en: "Academic & career path" },
    title: { ar: "رحلة صنعتها الدراسة والخبرة", en: "A journey shaped by study and experience" },
  },
  fullVideo: {
    eyebrow: { ar: "الفيديو التعريفي", en: "Intro film" },
    title: { ar: "تعرّف على فلسفتنا في العلاج", en: "Discover our philosophy of care" },
  },
  expertise: {
    eyebrow: { ar: "مجالات الخبرة", en: "Areas of expertise" },
    title: { ar: "تخصص دقيق في كل ما يخص الوجه والفكين", en: "Focused expertise in everything face & jaw" },
  },
  certificates: {
    eyebrow: { ar: "الشهادات والاعتمادات", en: "Certificates & accreditations" },
    title: { ar: "تعلّم مستمر واعتماد علمي", en: "Continuous learning, academic accreditation" },
  },
  achievements: {
    eyebrow: { ar: "الإنجازات", en: "Achievements" },
    title: { ar: "أرقام تحكي سنوات من العمل", en: "Numbers that tell years of work" },
  },
  specialties: {
    eyebrow: { ar: "التخصصات الدقيقة", en: "Precise specialties" },
    title: { ar: "اختر الجراحة لتعرف كل التفاصيل", en: "Choose a procedure to see every detail" },
  },
  protocol: {
    eyebrow: { ar: "كيف نحدد العلاج المناسب؟", en: "How we choose the right treatment" },
    title: { ar: "قرار علاجي مبني على الدليل لا على التخمين", en: "Treatment decisions built on evidence, not guesswork" },
    text: {
      ar: "لا نبدأ أي علاج قبل أن نفهم حالتك بالكامل. هذه هي الخطوات التي نمر بها معك قبل أي قرار.",
      en: "We never start treatment before fully understanding your case. These are the steps we take with you before any decision.",
    },
  },
  serviceDetail: {
    overview: { ar: "نظرة عامة", en: "Overview" },
    facts: { ar: "معلومات سريعة", en: "Quick facts" },
    duration: { ar: "مدة الإجراء", en: "Duration" },
    anesthesia: { ar: "التخدير", en: "Anesthesia" },
    recoveryTime: { ar: "فترة التعافي", en: "Recovery" },
    indications: { ar: "متى تحتاج هذا الإجراء؟", en: "When do you need it?" },
    steps: { ar: "خطوات الإجراء", en: "How it's done" },
    recovery: { ar: "رحلة التعافي", en: "Recovery timeline" },
    benefits: { ar: "ماذا ستكسب؟", en: "What you gain" },
    faqs: { ar: "أسئلة عن هذا الإجراء", en: "Questions about this procedure" },
    related: { ar: "إجراءات ذات صلة", en: "Related procedures" },
    procedures: { ar: "الإجراءات داخل هذا التخصص", en: "Procedures within this specialty" },
    note: {
      ar: "المعلومات هنا عامة وتختلف من حالة لأخرى؛ تحدد الاستشارة والفحص الخطة المناسبة لك.",
      en: "This information is general and varies between cases; your consultation and examination determine the right plan for you.",
    },
  },
  article: {
    toc: { ar: "محتوى المقال", en: "In this article" },
    author: { ar: "كتبه", en: "Written by" },
    related: { ar: "مقالات قد تهمك", en: "You may also like" },
    share: { ar: "شارك المقال", en: "Share" },
    featured: { ar: "مقال مميز", en: "Featured" },
  },
};

/* ───────── Why choose (4 points) ───────── */
export const whyPoints: { icon: IconName; title: L10n; text: L10n }[] = [
  {
    icon: "scanFace",
    title: { ar: "تخصص دقيق في الوجه والفكين", en: "A focused maxillofacial specialty" },
    text: { ar: "كل حالة يتولاها استشاري متخصص في جراحة الوجه والفكين، من التشخيص وحتى آخر متابعة.", en: "Every case is handled by a consultant maxillofacial surgeon — from diagnosis to the final follow-up." },
  },
  {
    icon: "scan",
    title: { ar: "تشخيص وتخطيط ثلاثي الأبعاد", en: "3D diagnosis & digital planning" },
    text: { ar: "نعتمد على الأشعة المقطعية CBCT والتخطيط الرقمي لتحديد أدق خطة قبل أي تدخل.", en: "We use CBCT imaging and digital planning to define the most precise plan before any intervention." },
  },
  {
    icon: "shield",
    title: { ar: "معايير أمان وتعقيم صارمة", en: "Strict safety & sterilisation" },
    text: { ar: "بروتوكولات تعقيم ومكافحة عدوى معتمدة، وتخدير آمن يناسب كل حالة.", en: "Certified sterilisation and infection-control protocols, and safe anesthesia tailored to each case." },
  },
  {
    icon: "heart",
    title: { ar: "متابعة شخصية حتى التعافي", en: "Personal follow-up until recovery" },
    text: { ar: "تواصل مباشر بعد الجراحة ومواعيد متابعة منتظمة لتعافٍ مريح ونتائج مستقرة.", en: "Direct contact after surgery and regular follow-ups for a comfortable recovery and stable results." },
  },
];

/* ───────── Patient journey ───────── */
export const journey: { icon: IconName; title: L10n; text: L10n }[] = [
  { icon: "message", title: { ar: "تواصل واحجز", en: "Reach out & book" }, text: { ar: "احجز موعدك عبر واتساب أو الهاتف في دقائق.", en: "Book your visit on WhatsApp or by phone in minutes." } },
  { icon: "stethoscope", title: { ar: "الاستشارة والفحص", en: "Consultation & exam" }, text: { ar: "فحص سريري شامل والاستماع لشكواك وتوقعاتك.", en: "A thorough clinical exam and listening to your concerns and goals." } },
  { icon: "scan", title: { ar: "أشعة وتشخيص 3D", en: "3D imaging & diagnosis" }, text: { ar: "أشعة مقطعية CBCT لرؤية العظام والأعصاب بدقة.", en: "CBCT imaging to see bone and nerves precisely." } },
  { icon: "clipboard", title: { ar: "خطة علاج واضحة", en: "A clear treatment plan" }, text: { ar: "شرح الخيارات والمدة والتكلفة قبل اتخاذ القرار.", en: "Options, timeline and cost explained before you decide." } },
  { icon: "scalpel", title: { ar: "الجراحة", en: "The surgery" }, text: { ar: "إجراء دقيق بأعلى معايير الأمان والتعقيم.", en: "A precise procedure with the highest safety standards." } },
  { icon: "sparkles", title: { ar: "التعافي والنتيجة", en: "Recovery & result" }, text: { ar: "متابعة منتظمة حتى استقرار النتيجة النهائية.", en: "Regular follow-up until the final result is stable." } },
];

/* ───────── FAQs (first 4 appear on Home) ───────── */
export const faqs: { q: L10n; a: L10n; home?: boolean }[] = [
  {
    home: true,
    q: { ar: "هل جراحات الوجه والفكين مؤلمة؟", en: "Are maxillofacial surgeries painful?" },
    a: {
      ar: "تُجرى الجراحة تحت التخدير المناسب لحالتك، موضعياً أو كلياً، فلا تشعر بألم أثناءها. بعد الجراحة يكون الانزعاج متوقعاً ومؤقتاً ويمكن التحكم فيه بالمسكنات وتعليمات العناية التي نشرحها لك بالتفصيل.",
      en: "Surgery is performed under the right anesthesia for your case — local or general — so you feel no pain during it. Afterwards, discomfort is expected, temporary and well controlled with painkillers and the aftercare instructions we explain in detail.",
    },
  },
  {
    home: true,
    q: { ar: "كم تستغرق فترة التعافي؟", en: "How long is the recovery?" },
    a: {
      ar: "تختلف حسب الإجراء: من 3 إلى 7 أيام لخلع ضرس العقل وزراعة الأسنان، ومن 4 إلى 6 أسابيع للتعافي الأولي بعد جراحات الفكين. نعطيك جدولاً واضحاً للتعافي قبل الجراحة.",
      en: "It depends on the procedure: 3–7 days for wisdom teeth and implants, and 4–6 weeks of initial recovery after jaw surgery. You'll get a clear recovery timeline before surgery.",
    },
  },
  {
    home: true,
    q: { ar: "هل أحتاج إلى أشعة قبل الاستشارة؟", en: "Do I need X-rays before the consultation?" },
    a: {
      ar: "إذا كانت لديك أشعة حديثة أحضرها معك، وإن لم تكن لديك فسنحدد في الاستشارة نوع الأشعة المطلوبة، وغالباً ما تكون أشعة مقطعية CBCT للحصول على صورة ثلاثية الأبعاد دقيقة.",
      en: "If you have recent X-rays, bring them along. If not, we'll decide during the consultation which imaging you need — usually a CBCT scan for an accurate 3D picture.",
    },
  },
  {
    home: true,
    q: { ar: "كيف أحجز موعداً؟", en: "How do I book an appointment?" },
    a: {
      ar: "يمكنك الحجز بملء نموذج الحجز في صفحة التواصل وسيفتح واتساب برسالة جاهزة، أو بالضغط على زر واتساب أو الاتصال الموجود في كل صفحات الموقع.",
      en: "Fill in the booking form on the contact page and WhatsApp will open with your request ready, or tap the WhatsApp or call button available on every page.",
    },
  },
  {
    q: { ar: "ما نوع التخدير المستخدم؟", en: "What type of anesthesia is used?" },
    a: {
      ar: "أغلب الإجراءات البسيطة مثل خلع ضرس العقل وزراعة الأسنان تتم بتخدير موضعي مع إمكانية التهدئة، أما الجراحات الكبيرة مثل تقويم الفكين فتتم تحت تخدير كلي في المستشفى بإشراف طبيب تخدير.",
      en: "Most minor procedures like wisdom teeth and implants are done under local anesthesia with optional sedation, while major surgeries like jaw correction are performed under general anesthesia in hospital with an anesthesiologist.",
    },
  },
  {
    q: { ar: "هل زراعة الأسنان مناسبة للجميع؟", en: "Are dental implants suitable for everyone?" },
    a: {
      ar: "معظم البالغين الأصحاء مرشحون للزراعة. نقص العظم لا يمنع الزراعة غالباً بفضل الترقيع أو زراعة الزيجوما، لكن بعض الحالات الصحية تحتاج إلى تقييم وتجهيز خاص.",
      en: "Most healthy adults are candidates. Bone loss rarely rules implants out thanks to grafting or zygomatic implants, but some medical conditions need special evaluation and preparation.",
    },
  },
  {
    q: { ar: "هل تترك جراحات الوجه ندبات ظاهرة؟", en: "Do facial surgeries leave visible scars?" },
    a: {
      ar: "معظم جراحات الفكين والذقن تتم من داخل الفم فلا تترك ندبات ظاهرة، وفي الحالات التي تحتاج فتحات خارجية نختار أماكن مخفية ونستخدم تقنيات تجميلية في الإغلاق.",
      en: "Most jaw and chin surgeries are done from inside the mouth, so there are no visible scars. When external access is needed, we choose hidden locations and use cosmetic closure techniques.",
    },
  },
  {
    q: { ar: "متى أعود للعمل أو الدراسة؟", en: "When can I return to work or study?" },
    a: {
      ar: "بعد خلع ضرس العقل أو الزراعة غالباً خلال 2 – 3 أيام، وبعد جراحات الفكين خلال 3 – 6 أسابيع حسب طبيعة عملك ومدى التعافي.",
      en: "After wisdom teeth or implants, usually within 2–3 days; after jaw surgery, within 3–6 weeks depending on your job and recovery.",
    },
  },
  {
    q: { ar: "هل تتعاملون مع شركات التأمين؟", en: "Do you work with insurance companies?" },
    a: {
      ar: "تواصل معنا لمعرفة شركات التأمين والجهات المتعاقد معها، وسنساعدك في معرفة ما تغطيه وثيقتك.",
      en: "Contact us to find out which insurance companies and organisations we work with, and we'll help you check what your policy covers.",
    },
  },
  {
    q: { ar: "ماذا أفعل في حالة الطوارئ بعد الجراحة؟", en: "What if I have an emergency after surgery?" },
    a: {
      ar: "ستحصل على رقم تواصل مباشر بعد الجراحة. في حالة النزيف المستمر أو الحرارة المرتفعة أو التورم المتزايد تواصل معنا فوراً، وفي الحالات الطارئة الشديدة توجّه لأقرب طوارئ.",
      en: "You'll receive a direct contact number after surgery. For persistent bleeding, high fever or increasing swelling, contact us immediately; in severe emergencies go to the nearest ER.",
    },
  },
];

/* ───────── Reviews (TODO(client): replace ALL with real patient reviews before launch) ───────── */
export const reviews: { name: L10n; service: string; rating: number; text: L10n }[] = [
  {
    name: { ar: "أحمد م.", en: "Ahmed M." },
    service: "orthognathic-surgery",
    rating: 5,
    text: {
      ar: "كنت متردد جداً من جراحة الفك، لكن الدكتور شرح لي كل خطوة على شاشة التخطيط ثلاثي الأبعاد قبل العملية. النتيجة غيرت شكل وجهي وطريقة أكلي، والمتابعة بعدها كانت ممتازة.",
      en: "I was very hesitant about jaw surgery, but the doctor walked me through every step on the 3D plan beforehand. The result changed my face and how I eat, and the follow-up was excellent.",
    },
  },
  {
    name: { ar: "منى س.", en: "Mona S." },
    service: "wisdom-teeth",
    rating: 5,
    text: {
      ar: "خلعت ضرسين عقل مدفونين في جلسة واحدة، والتورم كان أقل بكثير مما توقعت. شكراً على الهدوء والاهتمام بالتفاصيل.",
      en: "I had two impacted wisdom teeth removed in one visit and the swelling was far less than I expected. Thank you for the calm and the attention to detail.",
    },
  },
  {
    name: { ar: "خالد ع.", en: "Khaled A." },
    service: "dental-implants",
    rating: 5,
    text: {
      ar: "عملت زراعة فك كامل بعد سنين من الطقم المتحرك. أخيراً أقدر آكل وأضحك بثقة. التخطيط كان دقيق جداً والتركيبات طبيعية.",
      en: "I got a full-arch implant restoration after years of removable dentures. I can finally eat and laugh with confidence. The planning was very precise and the teeth look natural.",
    },
  },
  {
    name: { ar: "يوسف ح.", en: "Youssef H." },
    service: "facial-trauma",
    rating: 5,
    text: {
      ar: "اتعرضت لحادث وكان عندي كسر في الفك. الدكتور تعامل مع الحالة بسرعة واحترافية، ورجعت عضتي طبيعية بدون أي أثر ظاهر.",
      en: "I had an accident that fractured my jaw. The doctor handled it quickly and professionally, and my bite returned to normal with no visible marks.",
    },
  },
  {
    name: { ar: "سارة ن.", en: "Sara N." },
    service: "tmj-disorders",
    rating: 5,
    text: {
      ar: "عانيت سنين من ألم وطقطقة في الفك. الخطة بدأت بجبيرة وتمارين بدون جراحة، والفرق كان واضح خلال أسابيع.",
      en: "I suffered for years from jaw pain and clicking. The plan started with a splint and exercises, no surgery, and the difference was clear within weeks.",
    },
  },
  {
    name: { ar: "محمود ر.", en: "Mahmoud R." },
    service: "bone-grafting-sinus-lift",
    rating: 5,
    text: {
      ar: "قالولي قبل كده إن العظم مش كفاية للزراعة. هنا عملت ترقيع ورفع جيب أنفي ثم زراعة، والحمد لله النتيجة ممتازة.",
      en: "I was told before that my bone wasn't enough for implants. Here I had grafting and a sinus lift, then implants, and the result is excellent.",
    },
  },
  {
    name: { ar: "نورهان ك.", en: "Nourhan K." },
    service: "genioplasty",
    rating: 5,
    text: {
      ar: "كنت عايزة ملامحي الجانبية تبقى متناسقة أكتر. الدكتور كان صريح في التوقعات، والنتيجة طبيعية جداً ومفيش أي ندبة.",
      en: "I wanted a more balanced profile. The doctor was honest about expectations, and the result looks very natural with no scar at all.",
    },
  },
  {
    name: { ar: "عمر ف.", en: "Omar F." },
    service: "cysts-tumors",
    rating: 5,
    text: {
      ar: "اكتشفت كيس في الفك صدفة في الأشعة. الشرح كان واضح والعملية تمت بسهولة، والمتابعة بالأشعة طمأنتني تماماً.",
      en: "A jaw cyst was found by chance on an X-ray. Everything was clearly explained, the surgery went smoothly, and the imaging follow-up fully reassured me.",
    },
  },
  {
    name: { ar: "هالة ج.", en: "Hala G." },
    service: "zygomatic-implants",
    rating: 5,
    text: {
      ar: "بعد رفض أكثر من طبيب لحالتي بسبب ذوبان العظم، عملت زراعة الزيجوما وركبت أسنان ثابتة. تجربة غيرت حياتي.",
      en: "After several doctors turned my case down because of bone loss, I had zygomatic implants and fixed teeth. A life-changing experience.",
    },
  },
];

/* ───────── Videos (TODO(client): add youtubeId / facebookUrl / src for each) ───────── */
export const videoCategories = {
  awareness: { ar: "توعية", en: "Awareness" },
  cases: { ar: "حالات", en: "Cases" },
  tips: { ar: "نصائح", en: "Tips" },
} satisfies Record<string, L10n>;
export type VideoCategory = keyof typeof videoCategories;

export const videos: { id: string; category: VideoCategory; duration: string; title: L10n; source: VideoSource }[] = [
  { id: "v1", category: "awareness", duration: "1:12", title: { ar: "متى تحتاج جراحة تقويم الفكين؟", en: "When do you need jaw surgery?" }, source: {} },
  { id: "v2", category: "tips", duration: "0:58", title: { ar: "5 نصائح بعد خلع ضرس العقل", en: "5 tips after wisdom tooth removal" }, source: {} },
  { id: "v3", category: "cases", duration: "1:30", title: { ar: "رحلة مريض زراعة فك كامل", en: "A full-arch implant journey" }, source: {} },
  { id: "v4", category: "awareness", duration: "1:05", title: { ar: "ما هي زراعة الزيجوما؟", en: "What are zygomatic implants?" }, source: {} },
  { id: "v5", category: "cases", duration: "1:18", title: { ar: "قبل وبعد جراحة الفكين", en: "Before & after jaw surgery" }, source: {} },
  { id: "v6", category: "tips", duration: "0:47", title: { ar: "أكل إيه بعد جراحة الفم؟", en: "What to eat after oral surgery" }, source: {} },
  { id: "v7", category: "awareness", duration: "1:22", title: { ar: "طقطقة الفك: متى تقلق؟", en: "Jaw clicking: when to worry" }, source: {} },
  { id: "v8", category: "awareness", duration: "1:09", title: { ar: "أهمية الأشعة المقطعية CBCT", en: "Why CBCT imaging matters" }, source: {} },
  { id: "v9", category: "tips", duration: "0:52", title: { ar: "إسعافات أولية لإصابات الوجه", en: "First aid for facial injuries" }, source: {} },
];

/* ───────── About: message from the doctor (TODO(client): doctor to review / rewrite) ───────── */
export const doctorMessage = {
  title: { ar: "أهلاً بك، أنا د. أدهم", en: "Welcome — I'm Dr. Adham" } as L10n,
  paragraphs: [
    {
      ar: "منذ بداياتي في جراحة الوجه والفكين أدركت أن كل مريض يأتيني لا يبحث عن عملية فقط، بل عن طمأنينة ونتيجة يثق بها. لذلك أحرص على أن أشرح لك حالتك بوضوح، وأن نختار معاً الحل الأنسب لك، حتى لو كان أبسط من الجراحة.",
      en: "From the very beginning of my career in maxillofacial surgery, I realised that every patient who comes to me is looking not just for an operation, but for reassurance and a result they can trust. That is why I make sure to explain your case clearly and choose the right solution together — even if it's simpler than surgery.",
    },
    {
      ar: "أؤمن بأن الدقة ليست رفاهية في تخصصنا؛ فكل مليمتر في الفك والوجه يصنع فرقاً في الوظيفة والملامح والثقة. ولهذا أعتمد على التخطيط الرقمي ثلاثي الأبعاد وأعلى معايير الأمان في كل خطوة.",
      en: "I believe precision is not a luxury in our field — every millimetre in the jaw and face makes a difference to function, appearance and confidence. That's why I rely on 3D digital planning and the highest safety standards at every step.",
    },
    {
      ar: "رسالتي بسيطة: أن تخرج من عندي بابتسامة أكثر صحة، ووجه أكثر توازناً، وتجربة علاج تشعر فيها بالأمان من أول يوم حتى آخر متابعة.",
      en: "My message is simple: that you leave with a healthier smile, a more balanced face and a treatment experience in which you feel safe from the first day to the last follow-up.",
    },
  ] as L10n[],
  signature: { ar: "د. أدهم أحمد سيد", en: "Dr. Adham Ahmed Sayed" } as L10n,
};

/* ───────── About: career timeline (TODO(client): real years, institutions & milestones) ───────── */
export const timeline: { year: string; title: L10n; place: L10n; text: L10n }[] = [
  {
    year: "",
    title: { ar: "بكالوريوس طب وجراحة الفم والأسنان", en: "Bachelor of Oral & Dental Medicine and Surgery" },
    place: { ar: "كلية طب الأسنان", en: "Faculty of Dentistry" },
    text: { ar: "بداية الرحلة الأكاديمية وأساس الشغف بجراحة الفم.", en: "The start of the academic journey and a passion for oral surgery." },
  },
  {
    year: "",
    title: { ar: "التدريب والإقامة في جراحة الوجه والفكين", en: "Residency in Oral & Maxillofacial Surgery" },
    place: { ar: "قسم جراحة الوجه والفكين", en: "Department of OMFS" },
    text: { ar: "سنوات من التدريب الجراحي المكثف في حالات الطوارئ والكسور والجراحات المتقدمة.", en: "Years of intensive surgical training in emergencies, fractures and advanced surgery." },
  },
  {
    year: "",
    title: { ar: "درجة الماجستير في جراحة الوجه والفكين", en: "Master's degree in Oral & Maxillofacial Surgery" },
    place: { ar: "الجامعة", en: "University" },
    text: { ar: "بحث ودراسة متعمقة في مجال جراحة الفكين.", en: "In-depth research and study in jaw surgery." },
  },
  {
    year: "",
    title: { ar: "الدكتوراه / الزمالة", en: "Doctorate / Fellowship" },
    place: { ar: "الجهة المانحة", en: "Awarding body" },
    text: { ar: "تأهيل علمي متقدم في التخصص.", en: "Advanced academic qualification in the specialty." },
  },
  {
    year: "",
    title: { ar: "تدريب متقدم في الزراعة وجراحات الفكين", en: "Advanced training in implantology & orthognathic surgery" },
    place: { ar: "دورات وورش عمل دولية", en: "International courses & workshops" },
    text: { ar: "مواكبة أحدث تقنيات التخطيط الرقمي وزراعة الزيجوما.", en: "Keeping up with the latest digital planning and zygomatic implant techniques." },
  },
  {
    year: "",
    title: { ar: "استشاري جراحة الوجه والفكين", en: "Consultant Oral & Maxillofacial Surgeon" },
    place: { ar: "العيادات الخاصة والمستشفيات", en: "Private clinics & hospitals" },
    text: { ar: "قيادة فريق علاجي متكامل وخدمة آلاف المرضى.", en: "Leading an integrated care team and serving thousands of patients." },
  },
];

/* ───────── About: expertise ───────── */
/** `image` (optional): path under /public, e.g. "/images/expertise/orthognathic.webp". Empty = branded artwork. */
export const expertise: { icon: IconName; slug: string; title: L10n; text: L10n; image?: string }[] = [
  { icon: "scanFace", slug: "orthognathic-surgery", title: { ar: "تشوهات الفكين والوجه", en: "Jaw & facial deformities" }, text: { ar: "جراحات تقويم الفكين وتصحيح عدم التناسق.", en: "Orthognathic surgery and asymmetry correction." } },
  { icon: "implant", slug: "dental-implants", title: { ar: "زراعة الأسنان المتقدمة", en: "Advanced implantology" }, text: { ar: "زراعة الفك الكامل والزيجوما وترقيع العظام.", en: "Full-arch, zygomatic implants and bone grafting." } },
  { icon: "bandage", slug: "facial-trauma", title: { ar: "إصابات الوجه", en: "Facial trauma" }, text: { ar: "علاج كسور الفكين وعظام الوجه.", en: "Treating jaw and facial bone fractures." } },
  { icon: "microscope", slug: "cysts-tumors", title: { ar: "أمراض الفم والفكين", en: "Oral & jaw pathology" }, text: { ar: "تشخيص واستئصال الأكياس والأورام.", en: "Diagnosing and removing cysts and tumours." } },
  { icon: "activity", slug: "tmj-disorders", title: { ar: "المفصل الفكي الصدغي", en: "TMJ disorders" }, text: { ar: "علاج تحفظي وتداخلي لآلام المفصل.", en: "Conservative and interventional joint care." } },
  { icon: "tooth", slug: "wisdom-teeth", title: { ar: "جراحات الفم", en: "Dentoalveolar surgery" }, text: { ar: "خلع ضرس العقل المدفون والجراحات الدقيقة.", en: "Impacted wisdom teeth and minor oral surgery." } },
];

/* ───────── Before & After (TODO(client): replace the placeholders with real, consented case photos) ─────────
 * `before` / `after`: image paths under /public (e.g. "/images/cases/ortho-1-before.webp"). Same framing and size for both.
 * `image`: a single standalone showcase image (e.g. a 3D scan) shown instead of the before/after slider.
 * Empty = branded artwork. The first 3 appear on the Home page; the first one is the featured case on /before-after. */
export const beforeAfter: { id: string; service: string; title: L10n; text: L10n; before?: string; after?: string; image?: string }[] = [
  { id: "ortho", service: "orthognathic-surgery", title: { ar: "تصحيح عدم تناسق الفكين", en: "Correcting jaw asymmetry" }, text: { ar: "جراحة تقويم الفكين لتحسين الإطباق وتوازن ملامح الوجه.", en: "Orthognathic surgery to improve the bite and balance the face." } },
  { id: "implants", service: "dental-implants", title: { ar: "زراعة فك كامل", en: "Full-arch implants" }, text: { ar: "استعادة الأسنان والوظيفة بزراعة ثابتة بتخطيط رقمي دقيق.", en: "Restoring teeth and function with fixed implants and precise digital planning." } },
  { id: "chin", service: "genioplasty", title: { ar: "تجميل الذقن", en: "Chin contouring" }, text: { ar: "إعادة تشكيل الذقن لتناسق أفضل مع باقي ملامح الوجه.", en: "Reshaping the chin for better harmony with the rest of the face." } },
  { id: "trauma", service: "facial-trauma", title: { ar: "علاج كسور الوجه", en: "Facial fracture repair" }, text: { ar: "إعادة تثبيت عظام الوجه لاستعادة الشكل والوظيفة.", en: "Re-fixing facial bones to restore shape and function." } },
  { id: "zygoma", service: "zygomatic-implants", title: { ar: "زراعة الزيجوما", en: "Zygomatic implants" }, text: { ar: "حل للفك العلوي الضعيف دون الحاجة لترقيع عظام واسع.", en: "A solution for a weak upper jaw without extensive bone grafting." } },
  { id: "ct-scan", service: "orthognathic-surgery", title: { ar: "تخطيط رقمي ثلاثي الأبعاد قبل الجراحة", en: "3D digital planning before surgery" }, text: { ar: "إعادة بناء مجسم ثلاثي الأبعاد للعظام من الأشعة المقطعية، لتخطيط دقيق للجراحة قبل البدء بها.", en: "A 3D reconstruction of the bone from CT imaging, for precise surgical planning before the procedure begins." }, image: "/images/cases/3d-ct-planning.png" },
];

/* ───────── About: certificates (TODO(client): real certificate titles & scans) ───────── */
export const certificates: { title: L10n; issuer: L10n; year: string; image?: string }[] = [
  { title: { ar: "بكالوريوس طب وجراحة الفم والأسنان", en: "BDS — Oral & Dental Surgery" }, issuer: { ar: "كلية طب الأسنان", en: "Faculty of Dentistry" }, year: "" },
  { title: { ar: "ماجستير جراحة الوجه والفكين", en: "MSc Oral & Maxillofacial Surgery" }, issuer: { ar: "الجامعة", en: "University" }, year: "" },
  { title: { ar: "الدكتوراه / الزمالة", en: "PhD / Fellowship" }, issuer: { ar: "الجهة المانحة", en: "Awarding body" }, year: "" },
  { title: { ar: "شهادة زراعة الزيجوما", en: "Zygomatic Implants Certificate" }, issuer: { ar: "برنامج تدريبي دولي", en: "International training programme" }, year: "" },
  { title: { ar: "التخطيط الرقمي لجراحات الفكين", en: "Digital Orthognathic Planning" }, issuer: { ar: "ورشة عمل متخصصة", en: "Specialised workshop" }, year: "" },
  { title: { ar: "عضوية جمعية جراحة الوجه والفكين", en: "Maxillofacial Surgery Society Membership" }, issuer: { ar: "جمعية علمية", en: "Scientific society" }, year: "" },
];

/* ───────── Services: how treatment is determined ───────── */
export const protocol: { icon: IconName; title: L10n; text: L10n }[] = [
  { icon: "ear", title: { ar: "الإنصات والتاريخ المرضي", en: "Listening & medical history" }, text: { ar: "نبدأ بفهم شكواك وتوقعاتك وتاريخك الصحي والأدوية التي تتناولها، فكل تفصيلة تؤثر في القرار.", en: "We start by understanding your concerns, expectations, health history and medication — every detail matters." } },
  { icon: "stethoscope", title: { ar: "فحص سريري شامل", en: "Comprehensive clinical exam" }, text: { ar: "فحص الفكين والعضّة والمفصل والأنسجة الرخوة وتحليل ملامح الوجه.", en: "Examining the jaws, bite, joint, soft tissues and facial proportions." } },
  { icon: "scan", title: { ar: "تصوير ثلاثي الأبعاد", en: "3D imaging" }, text: { ar: "أشعة مقطعية CBCT تكشف العظام والأعصاب والجيوب الأنفية بدقة لا توفرها الأشعة العادية.", en: "CBCT reveals bone, nerves and sinuses with a precision regular X-rays can't offer." } },
  { icon: "target", title: { ar: "تشخيص دقيق وتقييم المخاطر", en: "Precise diagnosis & risk assessment" }, text: { ar: "نربط نتائج الفحص والأشعة لتحديد التشخيص وتقييم أي مخاطر خاصة بحالتك.", en: "We combine exam and imaging findings to confirm the diagnosis and assess any case-specific risks." } },
  { icon: "scale", title: { ar: "تحفظي أم جراحي؟", en: "Conservative or surgical?" }, text: { ar: "نقارن بصدق بين الحلول التحفظية والجراحية، ونختار الأبسط الذي يحقق أفضل نتيجة.", en: "We honestly compare conservative and surgical options and choose the simplest that achieves the best result." } },
  { icon: "layers", title: { ar: "تخطيط رقمي للجراحة", en: "Digital surgical planning" }, text: { ar: "محاكاة الجراحة رقمياً وتصميم أدلة وجبائر مخصصة عند الحاجة.", en: "Simulating the surgery digitally and designing custom guides and splints when needed." } },
  { icon: "handshake", title: { ar: "قرار مشترك وموافقة واعية", en: "Shared decision & informed consent" }, text: { ar: "نشرح الخطة والمدة والتكلفة والبدائل، ولا نبدأ إلا عندما تكون مقتنعاً تماماً.", en: "We explain the plan, timeline, cost and alternatives — and only begin when you're fully confident." } },
];
