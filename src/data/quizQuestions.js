export const CHALLENGE_CATEGORIES = [
  { id: 'ordering', ar: 'ترتيب مسار الدم', en: 'Route Ordering', icon: '↕', level: 1 },
  { id: 'anatomy', ar: 'التعرّف على التشريح', en: 'Anatomy ID', icon: '🫀', level: 1 },
  { id: 'phase', ar: 'أطوار دورة القلب', en: 'Cardiac Phases', icon: '🔁', level: 2 },
  { id: 'ecg', ar: 'قراءة ECG', en: 'ECG Reading', icon: '⚡', level: 2 },
  { id: 'valves', ar: 'حالات الصمامات', en: 'Valve States', icon: '⊚', level: 2 },
  { id: 'circulation', ar: 'الدورتان الرئوية والجهازية', en: 'Circulations', icon: '🔄', level: 3 },
  { id: 'ions', ar: 'الأيونات والنشاط الكهربائي', en: 'Ions & Electrical', icon: '⚛', level: 3 },
];

export const CHALLENGE_QUESTIONS = [
  {
    id: 'order-1',
    type: 'ordering',
    category: 'ordering',
    level: 1,
    prompt: 'رتّب مسار خلية الدم الحمراء من الجسم إلى الرئتين ثم عودتها إلى القلب.',
    items: [
      { id: 'lung-capillaries', text: 'الشعيرات الدموية في الرئتين' },
      { id: 'right-ventricle', text: 'البطين الأيمن' },
      { id: 'vena-cava', text: 'الوريدان الأجوفان' },
      { id: 'pulmonary-artery', text: 'الشريان الرئوي' },
      { id: 'right-atrium', text: 'الأذين الأيمن' },
      { id: 'pulmonary-veins', text: 'الأوردة الرئوية' },
    ],
    correctOrder: [
      'vena-cava',
      'right-atrium',
      'right-ventricle',
      'pulmonary-artery',
      'lung-capillaries',
      'pulmonary-veins',
    ],
    explanation:
      'يعود الدم من الجسم عبر الوريدين الأجوفين إلى الأذين الأيمن، ثم إلى البطين الأيمن، فالشريان الرئوي، ثم شعيرات الرئتين حيث تتم الأكسجة، وأخيرًا الأوردة الرئوية إلى الأذين الأيسر.',
  },
  {
    id: 'anatomy-1',
    type: 'anatomy-3d',
    category: 'anatomy',
    level: 1,
    prompt: 'حدّد البطين الأيسر على النموذج ثلاثي الأبعاد.',
    target: 'left-ventricle',
    options: ['right-ventricle', 'left-ventricle', 'right-atrium', 'left-atrium'],
    explanation:
      'البطين الأيسر هو الغرفة التي تضخ الدم المؤكسج إلى الجسم عبر الصمام الأبهري، وله أسمك جدار عضلي.',
  },
  {
    id: 'anatomy-2',
    type: 'anatomy-3d',
    category: 'anatomy',
    level: 2,
    prompt: 'حدّد الصمام التاجي على النموذج.',
    target: 'mitral-valve',
    options: ['tricuspid-valve', 'mitral-valve', 'aortic-valve', 'pulmonary-valve'],
    explanation:
      'الصمام التاجي يقع بين الأذين الأيسر والبطين الأيسر، وينغلق عند بداية الانقباض البطيني.',
  },
  {
    id: 'anatomy-3',
    type: 'anatomy-3d',
    category: 'anatomy',
    level: 2,
    prompt: 'حدّد الأذين الأيمن على النموذج.',
    target: 'right-atrium',
    options: ['left-atrium', 'right-atrium', 'right-ventricle', 'aorta'],
    explanation: 'الأذين الأيمن يستقبل الدم من الوريدين الأجوفين قبل دفعه إلى البطين الأيمن.',
  },
  {
    id: 'phase-1',
    type: 'mcq',
    category: 'phase',
    level: 2,
    prompt: 'في أي طور تكون الصمامات الأذينية البطينية مفتوحة والصمامات الهلالية مغلقة مع ارتخاء الغرف الأربع؟',
    options: [
      { text: 'الانبساط العام', correct: true },
      { text: 'الانقباض الأذيني', correct: false },
      { text: 'الانقباض البطيني', correct: false },
      { text: 'الانبساط البطيني', correct: false },
    ],
    explanation:
      'في الانبساط العام ترتخي الغرف الأربع، وتكون الصمامات AV مفتوحة والهلالية مغلقة، ويمتلئ البطينان سلبًا بمعظم الدم.',
  },
  {
    id: 'phase-2',
    type: 'mcq',
    category: 'phase',
    level: 2,
    prompt: 'ما الذي يحدث مباشرة عند بداية الانقباض البطيني؟',
    options: [
      { text: 'تُغلق الصمامات AV ثم تُفتح الصمامات الهلالية', correct: true },
      { text: 'تُفتح الصمامات AV وتُغلق الهلالية', correct: false },
      { text: 'تنفتح جميع الصمامات معًا', correct: false },
      { text: 'تنغلق جميع الصمامات طوال الطور', correct: false },
    ],
    explanation:
      'مع ارتفاع ضغط البطينين تُغلق الصمامات AV لمنع الرجوع، وعندما يتجاوز الضغط ضغط الشريان تُفتح الصمامات الهلالية ويحدث القذف.',
  },
  {
    id: 'phase-3',
    type: 'mcq',
    category: 'phase',
    level: 2,
    prompt: 'إغلاق الصمامات الهلالية (الأبهري والرئوي) يرتبط بأي حدث صوتي وأي طور؟',
    options: [
      { text: 'الصوت S2 عند بداية الانبساط البطيني', correct: true },
      { text: 'الصوت S1 عند بداية الانقباض البطيني', correct: false },
      { text: 'الصوت S2 عند بداية الانقباض الأذيني', correct: false },
      { text: 'لا يرتبط بأي صوت', correct: false },
    ],
    explanation:
      'إغلاق الصمامات الهلالية عند بداية الانبساط البطيني يرتبط بالصوت الثاني S2.',
  },
  {
    id: 'ecg-1',
    type: 'mcq',
    category: 'ecg',
    level: 2,
    prompt: 'ماذا يمثّل مركب QRS في تخطيط القلب؟',
    options: [
      { text: 'استقطاب البطينين', correct: true },
      { text: 'إعادة استقطاب البطينين', correct: false },
      { text: 'استقطاب الأذينين', correct: false },
      { text: 'انقباض البطينين الميكانيكي مباشرة', correct: false },
    ],
    explanation:
      'يمثّل مركب QRS الاستقطاب الكهربائي للبطينين. الانقباض الميكانيكي يتبع الاستقطاب بقليل، وليس هو نفسه.',
  },
  {
    id: 'ecg-2',
    type: 'mcq',
    category: 'ecg',
    level: 2,
    prompt: 'موجة P في تخطيط القلب تمثّل:',
    options: [
      { text: 'استقطاب الأذينين', correct: true },
      { text: 'إعادة استقطاب البطينين', correct: false },
      { text: 'استقطاب البطينين', correct: false },
      { text: 'إغلاق الصمام الأبهري', correct: false },
    ],
    explanation: 'موجة P تمثّل الاستقطاب الأذيني وتسبق انقباض الأذينين.',
  },
  {
    id: 'ecg-3',
    type: 'mcq',
    category: 'ecg',
    level: 3,
    prompt: 'لماذا لا تظهر إعادة الاستقطاب الأذيني عادة كموجة مستقلة على ECG؟',
    options: [
      { text: 'لأنها تتداخل زمنيًا مع مركب QRS', correct: true },
      { text: 'لأن الأذينين لا يعيدان الاستقطاب أبدًا', correct: false },
      { text: 'لأنها تحدث قبل موجة P', correct: false },
      { text: 'لأن ECG يقيس الانقباض الميكانيكي فقط', correct: false },
    ],
    explanation:
      'إعادة الاستقطاب الأذيني تحدث فعلًا، لكنها عادة تتداخل زمنيًا مع مركب QRS فلا تظهر كموجة مستقلة واضحة.',
  },
  {
    id: 'valves-1',
    type: 'mcq',
    category: 'valves',
    level: 2,
    prompt: 'أي الصمامات تكون مفتوحة أثناء الانقباض البطيني في الحالة الطبيعية المبسطة؟',
    options: [
      { text: 'الصمامان الهلاليان: الأبهري والرئوي', correct: true },
      { text: 'الصمامان الأذينيان البطينيان: التاجي وثلاثي الشرفات', correct: false },
      { text: 'جميع الصمامات الأربعة', correct: false },
      { text: 'لا يُفتح أي صمام', correct: false },
    ],
    explanation:
      'أثناء الانقباض البطيني تُغلق الصمامات AV وتُفتح الصمامات الهلالية ليُقذف الدم إلى الشريانين.',
  },
  {
    id: 'valves-2',
    type: 'mcq',
    category: 'valves',
    level: 3,
    prompt: 'أي صمام يفصل بين البطين الأيمن والشريان الرئوي؟',
    options: [
      { text: 'الصمام الرئوي', correct: true },
      { text: 'الصمام الأبهري', correct: false },
      { text: 'الصمام التاجي', correct: false },
      { text: 'الصمام ثلاثي الشرفات', correct: false },
    ],
    explanation: 'الصمام الرئوي يقع عند مخرج البطين الأيمن نحو الشريان الرئوي.',
  },
  {
    id: 'circ-1',
    type: 'mcq',
    category: 'circulation',
    level: 2,
    prompt: 'أي وعاء يحمل دمًا أقل تشبعًا بالأكسجين؟',
    options: [
      { text: 'الشريان الرئوي', correct: true },
      { text: 'الشريان الأبهر', correct: false },
      { text: 'الأوردة الرئوية', correct: false },
      { text: 'الشريان التاجي الأيسر', correct: false },
    ],
    explanation:
      'الشريان الرئوي يحمل دمًا أقل تشبعًا بالأكسجين من البطين الأيمن إلى الرئتين، رغم أنه شريان.',
  },
  {
    id: 'circ-2',
    type: 'mcq',
    category: 'circulation',
    level: 3,
    prompt: 'ما الفرق الأساسي بين الدورة الرئوية والدورة الجهازية؟',
    options: [
      {
        text: 'الرئوية تنقل الدم بين القلب والرئتين، والجهازية بين القلب وبقية الجسم',
        correct: true,
      },
      { text: 'الرئوية تبدأ من البطين الأيسر والجهازية من البطين الأيمن', correct: false },
      { text: 'الجهازية تحمل دمًا أقل أكسجينًا دائمًا', correct: false },
      { text: 'لا يوجد فرق بينهما', correct: false },
    ],
    explanation:
      'الدورة الرئوية تنقل الدم من البطين الأيمن إلى الرئتين ثم إلى الأذين الأيسر، والدورة الجهازية من البطين الأيسر إلى الجسم ثم إلى الأذين الأيمن.',
  },
  {
    id: 'ions-1',
    type: 'mcq',
    category: 'ions',
    level: 3,
    prompt: 'أي تغيّر أيوني يرتبط عادة ببداية الاستقطاب الكهربائي لخلايا القلب؟',
    options: [
      { text: 'دخول الصوديوم (Na⁺) إلى الخلية', correct: true },
      { text: 'خروج الكالسيوم من الخلية فقط', correct: false },
      { text: 'دخول الكلوريد إلى الخلية', correct: false },
      { text: 'لا تشارك الأيونات في النشاط الكهربائي', correct: false },
    ],
    explanation:
      'بداية الاستقطاب في خلايا القلب ترتبط عادة بتدفق أيونات الصوديوم إلى داخل الخلية، ثم تشارك أيونات أخرى مثل الكالسيوم في مراحل لاحقة.',
  },
  {
    id: 'ions-2',
    type: 'mcq',
    category: 'ions',
    level: 3,
    prompt: 'العقدة الجيبية الأذينية توصف بأنها:',
    options: [
      { text: 'ناظم الخطى الطبيعي الذي يولّد النبضة تلقائيًا', correct: true },
      { text: 'صمام يمنع رجوع الدم', correct: false },
      { text: 'عضلة تضخ الدم إلى الرئتين', correct: false },
      { text: 'وعاء ينقل الدم المؤكسج', correct: false },
    ],
    explanation:
      'العقدة الجيبية الأذينية تولّد النبضة الكهربائية تلقائيًا، وتُعد ناظم الخطى الطبيعي للقلب.',
  },
  {
    id: 'order-2',
    type: 'ordering',
    category: 'ordering',
    level: 2,
    prompt: 'رتّب أجزاء الدورة الجهازية من البطين الأيسر حتى العودة إلى الأذين الأيمن.',
    items: [
      { id: 'aorta', text: 'الشريان الأبهر' },
      { id: 'left-ventricle', text: 'البطين الأيسر' },
      { id: 'vena-cava', text: 'الوريدان الأجوفان' },
      { id: 'aortic-valve', text: 'الصمام الأبهري' },
      { id: 'body-tissues', text: 'أنسجة الجسم' },
      { id: 'right-atrium', text: 'الأذين الأيمن' },
    ],
    correctOrder: [
      'left-ventricle',
      'aortic-valve',
      'aorta',
      'body-tissues',
      'vena-cava',
      'right-atrium',
    ],
    explanation:
      'يخرج الدم من البطين الأيسر عبر الصمام الأبهري إلى الشريان الأبهر، ثم إلى أنسجة الجسم، ثم يعود عبر الوريدين الأجوفين إلى الأذين الأيمن.',
  },
];

export const BADGES = [
  { id: 'first-steps', icon: '🌱', name: 'البداية', desc: 'أجب عن أول سؤال بشكل صحيح.' },
  { id: 'anatomy-explorer', icon: '🫀', name: 'مستكشف التشريح', desc: 'أكمل تحديات التشريح الثلاثة.' },
  { id: 'blood-flow-master', icon: '🩸', name: 'سيد تدفق الدم', desc: 'أكمل تحدّي ترتيب المسار.' },
  { id: 'electrical-expert', icon: '⚡', name: 'خبير الكهرباء', desc: 'أجب عن أسئلة ECG والأيونات.' },
  { id: 'perfect-run', icon: '🏆', name: 'العلامة الكاملة', desc: 'أكمل جولة بالكامل دون أي خطأ.' },
];

export function questionsByCategory(categoryId) {
  return CHALLENGE_QUESTIONS.filter((question) => question.category === categoryId);
}
