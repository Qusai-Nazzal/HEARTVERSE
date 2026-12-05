export const VALVE_LABELS = {
  'mitral-valve': { ar: 'الصمام التاجي', en: 'Mitral', type: 'AV' },
  'tricuspid-valve': { ar: 'الصمام ثلاثي الشرفات', en: 'Tricuspid', type: 'AV' },
  'aortic-valve': { ar: 'الصمام الأبهري', en: 'Aortic', type: 'Semilunar' },
  'pulmonary-valve': { ar: 'الصمام الرئوي', en: 'Pulmonary', type: 'Semilunar' },
};

export const CARDIAC_PHASES = [
  {
    id: 'complete-diastole',
    ar: 'الانبساط العام',
    en: 'Complete Cardiac Diastole',
    weight: 0.42,
    color: '#4D91B8',
    summary: 'يرتاح الأذينان والبطينان، ويعود الدم من الأوردة إلى الأذينين ثم يمرّ معظمه سلبًا إلى البطينين.',
    detail:
      'في الانبساط العام تكون الغرف الأربع في حالة ارتخاء. يعود الدم من الوريدين الأجوفين إلى الأذين الأيمن، ومن الأوردة الرئوية إلى الأذين الأيسر، ثم يمرّ معظمه عبر الصمامين الأذينيين البطينيين المفتوحين إلى البطينين. الصمامان الهلاليان (الأبهري والرئوي) مغلقان.',
    valves: {
      'mitral-valve': 'open',
      'tricuspid-valve': 'open',
      'aortic-valve': 'closed',
      'pulmonary-valve': 'closed',
    },
    chambers: { atria: 'relaxed', ventricles: 'relaxed' },
    flow: 'أوردة ← أذينان ← صمامات AV مفتوحة ← بطينان (امتلاء سلبي)',
    marker: 'بداية الامتلاء البطيني',
  },
  {
    id: 'atrial-systole',
    ar: 'الانقباض الأذيني',
    en: 'Atrial Systole',
    weight: 0.12,
    color: '#2F9E74',
    summary: 'ينقبض الأذينان فيدفعان ما تبقّى من الدم إلى البطينين، مع بقاء الصمامين الأذينيين البطينيين مفتوحين.',
    detail:
      'ينقبض الأذينان معًا ويزيد الضغط داخلهما، فيُدفع الدم المتبقي إلى البطينين عبر الصمامين الأذينيين البطينيين اللذين يبقيان مفتوحين. تساعد هذه المرحلة على إكمال امتلاء البطينين قبل انقباضهما.',
    valves: {
      'mitral-valve': 'open',
      'tricuspid-valve': 'open',
      'aortic-valve': 'closed',
      'pulmonary-valve': 'closed',
    },
    chambers: { atria: 'contracting', ventricles: 'relaxed' },
    flow: 'أذينان منقبضان ← صمامات AV مفتوحة ← بطينان (امتلاء إضافي)',
    marker: 'اكتمال الامتلاء البطيني',
  },
  {
    id: 'ventricular-systole',
    ar: 'الانقباض البطيني',
    en: 'Ventricular Systole',
    weight: 0.3,
    color: '#E45D68',
    summary: 'ترتفع ضغوط البطينين، فتُغلق الصمامات الأذينية البطينية، ثم يُفتح الصمامان الهلاليان ويُقذف الدم إلى الشريانين.',
    detail:
      'يبدأ البطينان بالانقباض وترتفع الضغوط داخلهما، فتُغلق الصمامات الأذينية البطينية (التاجي وثلاثي الشرفات) لمنع رجوع الدم إلى الأذينين. وعندما يتجاوز ضغط البطين الضغط في الشريان المتصل به، ينفتح الصمام الأبهري أو الرئوي ويُقذف الدم إلى الشريان الأبهر أو الرئوي. إغلاق الصمامات AV في بداية هذه المرحلة يرتبط بالصوت الأول S1.',
    valves: {
      'mitral-valve': 'closed',
      'tricuspid-valve': 'closed',
      'aortic-valve': 'open',
      'pulmonary-valve': 'open',
    },
    chambers: { atria: 'relaxed', ventricles: 'contracting' },
    flow: 'بطينان منقبضان ← صمامات AV مغلقة · صمامات هلالية مفتوحة ← شريانان',
    marker: 'إغلاق AV ← S1',
  },
  {
    id: 'ventricular-diastole',
    ar: 'الانبساط البطيني',
    en: 'Ventricular Diastole',
    weight: 0.16,
    color: '#42C8E8',
    summary: 'يرتخي البطينان فيهبط الضغط، فتُغلق الصمامات الهلالية، ثم يُفتح الصمامان الأذينيان البطينيان ويبدأ الامتلاء من جديد.',
    detail:
      'يرتخي البطينان بعد القذف ويهبط الضغط داخلهما، فتُغلق الصمامات الهلالية (الأبهري والرئوي) لمنع رجوع الدم من الشرايين. وعندما ينخفض ضغط البطين تحت ضغط الأذين، ينفتح الصمامان الأذينيان البطينيان ويبدأ الدم بالدخول إلى البطينين من جديد. إغلاق الصمامات الهلالية يرتبط بالصوت الثاني S2.',
    valves: {
      'mitral-valve': 'open',
      'tricuspid-valve': 'open',
      'aortic-valve': 'closed',
      'pulmonary-valve': 'closed',
    },
    chambers: { atria: 'relaxed', ventricles: 'relaxing' },
    flow: 'صمامات هلالية مغلقة ← هبوط الضغط ← صمامات AV مفتوحة ← بدء الامتلاء',
    marker: 'إغلاق هلالي ← S2',
  },
];

export const CARDIAC_CYCLE_TOTAL_WEIGHT = CARDIAC_PHASES.reduce(
  (sum, phase) => sum + phase.weight,
  0,
);

export function getPhaseStarts() {
  let acc = 0;
  return CARDIAC_PHASES.map((phase) => {
    const start = acc;
    acc += phase.weight / CARDIAC_CYCLE_TOTAL_WEIGHT;
    return { ...phase, start, end: acc };
  });
}

export const PHASE_STARTS = getPhaseStarts();

export function phaseAtProgress(progress) {
  const t = ((progress % 1) + 1) % 1;
  const index = PHASE_STARTS.findIndex((phase) => t >= phase.start && t < phase.end);
  const resolved = index === -1 ? PHASE_STARTS.length - 1 : index;
  const phase = PHASE_STARTS[resolved];
  const local = (t - phase.start) / (phase.end - phase.start);
  return { phase, index: resolved, local, progress: t };
}
