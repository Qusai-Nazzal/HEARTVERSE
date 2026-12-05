export const REFERENCE_GROUPS = [
  {
    id: 'anatomy',
    ar: 'التشريح',
    en: 'Anatomy',
    items: [
      {
        title: 'Anatomy and Physiology 2e — The Heart',
        org: 'OpenStax',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-introduction',
        note: 'بنية القلب والغرف والصمامات والدورتان الرئوية والجهازية.',
      },
      {
        title: 'How the Heart Works',
        org: 'National Heart, Lung, and Blood Institute (NHLBI)',
        url: 'https://www.nhlbi.nih.gov/health/heart',
        note: 'نبذة عامة عن وظائف القلب والأوعية.',
      },
      {
        title: 'Heart Anatomy',
        org: 'TeachMeAnatomy',
        url: 'https://teachmeanatomy.info/thorax/organs/heart/',
        note: 'مرجع مساعد لوصف مواضع التراكيب.',
      },
    ],
  },
  {
    id: 'cycle',
    ar: 'دورة القلب',
    en: 'Cardiac Cycle',
    items: [
      {
        title: 'The Cardiac Cycle',
        org: 'OpenStax Anatomy and Physiology 2e',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle',
        note: 'أطوار الانبساط والانقباض وحالات الصمامات.',
      },
      {
        title: 'Cardiac Cycle',
        org: 'NCBI Bookshelf / StatPearls',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK459327/',
        note: 'تسلسل الأحداث الميكانيكية والضغوط.',
      },
    ],
  },
  {
    id: 'electrical',
    ar: 'التوصيل الكهربائي وتخطيط القلب',
    en: 'Conduction & ECG',
    items: [
      {
        title: 'Conduction System of the Heart',
        org: 'OpenStax Anatomy and Physiology 2e',
        url: 'https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity',
        note: 'العقدة الجيبية والعقدة AV وحزمة هِس وألياف بوركنجي.',
      },
      {
        title: 'Electrocardiogram (ECG)',
        org: 'NCBI Bookshelf / StatPearls',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK470553/',
        note: 'موجات P وQRS وT ومعانيها الكهربائية.',
      },
      {
        title: 'Electrocardiogram',
        org: 'American Heart Association',
        url: 'https://www.heart.org/en/health-topics/heart-attack/diagnosing-a-heart-attack/electrocardiogram-ecg',
        note: 'تعريف عام بأن ECG تسجيل كهربائي.',
      },
    ],
  },
  {
    id: 'hemodynamics',
    ar: 'الديناميكا الدموية',
    en: 'Hemodynamics',
    items: [
      {
        title: 'Guyton and Hall Textbook of Medical Physiology',
        org: 'John E. Hall, Michael E. Hall — Elsevier',
        url: 'https://www.elsevier.com/books/guyton-and-hall-textbook-of-medical-physiology/hall/978-0-323-59712-8',
        note: 'النتاج القلبي وحجم الضربة والعلاقة بين التدفق والضغط والمقاومة.',
      },
      {
        title: 'Cardiac Output',
        org: 'NCBI Bookshelf / StatPearls',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK470455/',
        note: 'CO = HR × SV ووحدات القياس.',
      },
    ],
  },
  {
    id: 'sounds',
    ar: 'أصوات القلب',
    en: 'Heart Sounds',
    items: [
      {
        title: 'Heart Murmurs and Sounds',
        org: 'American Heart Association',
        url: 'https://www.heart.org/en/health-topics/heart-valve-problems-and-disease/heart-valve-problems-and-disease',
        note: 'S1 وS2 واللغط القلبي كوصف تعليمي.',
      },
      {
        title: 'Cardiac Auscultation',
        org: 'NCBI Bookshelf / StatPearls',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK536960/',
        note: 'علاقة S1 بإغلاق الصمامات AV وS2 بإغلاق الصمامات الهلالية.',
      },
    ],
  },
  {
    id: 'conditions',
    ar: 'حالات القلب',
    en: 'Heart Conditions',
    items: [
      {
        title: 'Heart Valve Diseases',
        org: 'National Heart, Lung, and Blood Institute (NHLBI)',
        url: 'https://www.nhlbi.nih.gov/health/heart-valve-diseases',
        note: 'التضيق والقصور.',
      },
      {
        title: 'Arrhythmia',
        org: 'National Heart, Lung, and Blood Institute (NHLBI)',
        url: 'https://www.nhlbi.nih.gov/health/arrhythmias',
        note: 'تغيّر النظم والمعدل.',
      },
      {
        title: 'Atherosclerosis',
        org: 'National Heart, Lung, and Blood Institute (NHLBI)',
        url: 'https://www.nhlbi.nih.gov/health/atherosclerosis',
        note: 'لويحات الجدار وتضيّق اللمعة.',
      },
    ],
  },
  {
    id: 'assets',
    ar: 'النماذج والوسائط',
    en: '3D Models & Media',
    items: [
      {
        title: 'النماذج ثلاثية الأبعاد',
        org: 'HEARTVERSE',
        url: '',
        note: 'نموذج تعليمي مبسّط تم بناؤه إجرائيًا بـ Three.js. ليس نموذجًا تشريحيًا دقيقًا ولا يصلح للاستخدام السريري.',
        license: 'أُنشئ خصيصًا لهذا المشروع',
      },
      {
        title: 'أصوات القلب التعليمية',
        org: 'HEARTVERSE',
        url: '',
        note: 'أصوات اصطناعية تُولَّد داخل التطبيق باستخدام Web Audio API، وليست تسجيلات سريرية حقيقية.',
        license: 'مولّدة داخل التطبيق',
      },
      {
        title: 'الأيقونات والرموز',
        org: 'رموز يونيكود قياسية',
        url: '',
        note: 'استُخدمت رموز نصية/إيموجي قياسية داخل الواجهة، دون تنزيل حزم أيقونات خارجية.',
        license: 'رموز يونيكود',
      },
    ],
  },
  {
    id: 'software',
    ar: 'مكتبات البرمجيات',
    en: 'Software Libraries',
    items: [
      {
        title: 'Three.js',
        org: 'three.js authors',
        url: 'https://threejs.org/',
        note: 'مكتبة WebGL لبناء المشاهد ثلاثية الأبعاد.',
        license: 'MIT License',
      },
      {
        title: 'Chart.js',
        org: 'Chart.js contributors',
        url: 'https://www.chartjs.org/',
        note: 'مكتبة الرسوم البيانية التفاعلية.',
        license: 'MIT License',
      },
      {
        title: 'Vite',
        org: 'Vite contributors',
        url: 'https://vitejs.dev/',
        note: 'أداة البناء وخادم التطوير.',
        license: 'MIT License',
      },
    ],
  },
];

export const DISCLAIMER =
  'HEARTVERSE مشروع تعليمي مدرسي. جميع النماذج والأصوات والقيم المعروضة تعليمية ومبسّطة، وليست أداة تشخيص أو علاج أو تقييم شخصي.';
