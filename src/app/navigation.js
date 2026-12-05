export const NAV_ITEMS = [
  { path: '/', key: 'home', ar: 'الرئيسية', en: 'Home', icon: '⌂' },
  { path: '/explore', key: 'explore', ar: 'استكشف القلب', en: 'Explore the Heart', icon: '❤' },
  { path: '/cardiac-cycle', key: 'cardiac-cycle', ar: 'القلب النابض', en: 'Cardiac Cycle', icon: '⟳' },
  { path: '/blood-cell-journey', key: 'blood-cell-journey', ar: 'رحلة خلية الدم', en: 'Red Blood Cell Journey', icon: '◍' },
  { path: '/electrical-heart', key: 'electrical-heart', ar: 'القلب الكهربائي', en: 'Electrical Heart', icon: '⚡' },
  { path: '/cardiolab', key: 'cardiolab', ar: 'مختبر القلب', en: 'CardioLab', icon: '⚗' },
  { path: '/heart-sounds', key: 'heart-sounds', ar: 'أصوات القلب', en: 'Heart Sounds', icon: '♬' },
  { path: '/heart-conditions', key: 'heart-conditions', ar: 'أمراض القلب', en: 'Heart Conditions', icon: '✚' },
  { path: '/challenge', key: 'challenge', ar: 'تحدي القلب', en: 'Heart Challenge', icon: '★' },
  { path: '/one-heartbeat', key: 'one-heartbeat', ar: 'نبضة واحدة', en: 'One Heartbeat', icon: '❤‍🔥' },
  { path: '/references', key: 'references', ar: 'المراجع', en: 'References', icon: '§' },
];

export const FEATURE_CARDS = [
  {
    path: '/explore',
    index: '01',
    icon: '🫀',
    ar: 'استكشف القلب',
    en: 'Explore the Heart',
    desc: 'تشريح ثلاثي الأبعاد قابل للدوران، مع الأذينين والبطينين والصمامات والأوعية.',
  },
  {
    path: '/cardiac-cycle',
    index: '02',
    icon: '🔁',
    ar: 'القلب النابض',
    en: 'Cardiac Cycle',
    desc: 'دورة القلب في أربعة أطوار مع حركة الغرف وحالات الصمامات وتدفق الدم.',
  },
  {
    path: '/blood-cell-journey',
    index: '03',
    icon: '🩸',
    ar: 'رحلة خلية الدم الحمراء',
    en: 'Red Blood Cell Journey',
    desc: 'تتبّع خلية دم حمراء عبر الدورة الرئوية والجهازية في 15 محطة.',
  },
  {
    path: '/electrical-heart',
    index: '04',
    icon: '⚡',
    ar: 'القلب الكهربائي',
    en: 'The Electrical Heart',
    desc: 'العقدة الجيبية ومسار الإشارة الكهربائية وتخطيط القلب ECG.',
  },
  {
    path: '/cardiolab',
    index: '05',
    icon: '⚗️',
    ar: 'مختبر القلب',
    en: 'CardioLab',
    desc: 'أربع تجارب فسيولوجية تفاعلية مع حسابات ورسوم بيانية حية.',
  },
  {
    path: '/heart-sounds',
    index: '06',
    icon: '🎧',
    ar: 'أصوات القلب',
    en: 'Heart Sounds',
    desc: 'الصوتان S1 و S2 وعلاقتهما بإغلاق الصمامات، مع موجة صوتية.',
  },
  {
    path: '/heart-conditions',
    index: '07',
    icon: '🩺',
    ar: 'أمراض القلب',
    en: 'Heart Conditions',
    desc: 'مقارنات تعليمية لخمس حالات: التضيق، القصور، اللانظمية، التصلب، واللغط.',
  },
  {
    path: '/challenge',
    index: '08',
    icon: '🏆',
    ar: 'تحدي القلب',
    en: 'Heart Challenge',
    desc: 'سبعة أنواع من التحديات مع نقاط ومستويات وشارات وشرح لكل إجابة.',
  },
  {
    path: '/one-heartbeat',
    index: '09',
    icon: '🫀',
    ar: 'نبضة واحدة، أجهزة متعددة',
    en: 'One Heartbeat, Many Systems',
    desc: 'خط زمني واحد يزامن الكهربائي والميكانيكي والديناميكي والصوتي.',
  },
];

export function pathTitle(path) {
  return NAV_ITEMS.find((item) => item.path === path) || NAV_ITEMS[0];
}
