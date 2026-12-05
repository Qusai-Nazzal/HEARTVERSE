export const HEARTBEAT_DURATION_SECONDS = 1;

export const ELECTRICAL_EVENTS = [
  { id: 'p', ar: 'موجة P', en: 'P wave', start: 0.06, end: 0.18, color: '#2F9E74', meaning: 'استقطاب الأذينين' },
  { id: 'qrs', ar: 'مركب QRS', en: 'QRS', start: 0.2, end: 0.32, color: '#E45D68', meaning: 'استقطاب البطينين' },
  { id: 't', ar: 'موجة T', en: 'T wave', start: 0.4, end: 0.58, color: '#4D91B8', meaning: 'إعادة استقطاب البطينين' },
];

export const MECHANICAL_EVENTS = [
  { id: 'atrial', ar: 'انقباض أذيني', en: 'Atrial systole', start: 0.08, end: 0.22, color: '#2F9E74' },
  { id: 'ventricular', ar: 'انقباض بطيني', en: 'Ventricular systole', start: 0.26, end: 0.6, color: '#E45D68' },
  { id: 'filling', ar: 'امتلاء البطينين', en: 'Ventricular filling', start: 0.68, end: 1.0, color: '#4D91B8' },
];

export const HEMODYNAMIC_EVENTS = [
  { id: 'av-close', ar: 'إغلاق الصمامات AV', en: 'AV valves close', start: 0.22, end: 0.235, color: '#C9454F' },
  { id: 'ejection', ar: 'قذف الدم', en: 'Ejection', start: 0.3, end: 0.58, color: '#E45D68' },
  { id: 'av-open', ar: 'انفتاح الصمامات AV', en: 'AV valves open', start: 0.64, end: 0.655, color: '#397DB8' },
];

export const ACOUSTIC_EVENTS = [
  { id: 's1', ar: 'الصوت الأول S1', en: 'S1', start: 0.235, end: 0.25, color: '#C9454F', meaning: 'إغلاق التاجي وثلاثي الشرفات' },
  { id: 's2', ar: 'الصوت الثاني S2', en: 'S2', start: 0.6, end: 0.615, color: '#397DB8', meaning: 'إغلاق الأبهري والرئوي' },
];

export const HEARTBEAT_TRACKS = [
  { id: 'electrical', ar: 'كهربائي', en: 'Electrical', color: '#42C8E8', events: ELECTRICAL_EVENTS },
  { id: 'mechanical', ar: 'ميكانيكي', en: 'Mechanical', color: '#E45D68', events: MECHANICAL_EVENTS },
  { id: 'hemodynamic', ar: 'ديناميكي', en: 'Hemodynamic', color: '#4D91B8', events: HEMODYNAMIC_EVENTS },
  { id: 'acoustic', ar: 'صوتي', en: 'Acoustic', color: '#C98A1A', events: ACOUSTIC_EVENTS },
];

export const HEARTBEAT_EVENT_MARKERS = [
  ...ELECTRICAL_EVENTS.map((event) => ({ ...event, track: 'electrical' })),
  ...MECHANICAL_EVENTS.map((event) => ({ ...event, track: 'mechanical' })),
  ...HEMODYNAMIC_EVENTS.map((event) => ({ ...event, track: 'hemodynamic' })),
  ...ACOUSTIC_EVENTS.map((event) => ({ ...event, track: 'acoustic' })),
];

export function eventsActiveAt(progress) {
  const t = ((progress % 1) + 1) % 1;
  const active = {};
  for (const track of HEARTBEAT_TRACKS) {
    active[track.id] = track.events.filter((event) => t >= event.start && t <= event.end);
  }
  return active;
}

export function ventricularPressureAt(progress) {
  const t = ((progress % 1) + 1) % 1;
  if (t < 0.22) return 0.12 + 0.1 * (t / 0.22);
  if (t < 0.26) return 0.22 + 0.1 * ((t - 0.22) / 0.04);
  if (t < 0.32) return 0.32 + 0.5 * ((t - 0.26) / 0.06);
  if (t < 0.46) return 0.82 + 0.18 * ((t - 0.32) / 0.14);
  if (t < 0.6) return 1.0 - 0.3 * ((t - 0.46) / 0.14);
  if (t < 0.68) return 0.7 - 0.55 * ((t - 0.6) / 0.08);
  return 0.15 + 0.1 * ((t - 0.68) / 0.32);
}

export function atrialPressureAt(progress) {
  const t = ((progress % 1) + 1) % 1;
  if (t < 0.08) return 0.3;
  if (t < 0.22) return 0.3 + 0.25 * Math.sin(((t - 0.08) / 0.14) * Math.PI);
  if (t < 0.68) return 0.3 - 0.1 * Math.sin(((t - 0.22) / 0.46) * Math.PI);
  return 0.3 + 0.1 * ((t - 0.68) / 0.32);
}

export function beatDurationForHeartRate(heartRate) {
  if (!Number.isFinite(heartRate) || heartRate <= 0) return 0.8;
  return 60 / heartRate;
}

export function describeMoment(progress) {
  const t = ((progress % 1) + 1) % 1;
  if (t < 0.06) {
    return 'اكتمال الانبساط: الغرف مرتخية، والدم يمتلئ البطينين بشكل سلبي عبر الصمامات الأذينية البطينية المفتوحة.';
  }
  if (t < 0.2) {
    return 'انقباض أذيني: تظهر موجة P (استقطاب أذيني)، وينقبض الأذينان ليكملا امتلاء البطينين عبر الصمامات AV المفتوحة.';
  }
  if (t < 0.26) {
    return 'بداية الانقباض البطيني: يظهر مركب QRS (استقطاب بطيني)، ويرتفع ضغط البطين، فتُغلق الصمامات AV. هذا الإغلاق مرتبط بالصوت S1.';
  }
  if (t < 0.4) {
    return 'القذف البطيني: يتجاوز ضغط البطين ضغط الشريان، فتُفتح الصمامات الهلالية ويُقذف الدم إلى الأبهر والشريان الرئوي.';
  }
  if (t < 0.6) {
    return 'استمرار القذف البطيني: موجة T تظهر (إعادة استقطاب بطيني)، ويستمر خروج الدم عبر الصمامات الهلالية المفتوحة.';
  }
  if (t < 0.68) {
    return 'بداية الانبساط البطيني: يرتخي البطين ويهبط ضغطه، فتُغلق الصمامات الهلالية. هذا الإغلاق مرتبط بالصوت S2.';
  }
  return 'امتلاء البطينين: ينخفض ضغط البطين تحت ضغط الأذين، فتُفتح الصمامات AV ويبدأ الدم بالدخول استعدادًا للنبضة التالية.';
}

export function eventDetails(eventId) {
  const event = HEARTBEAT_EVENT_MARKERS.find((item) => item.id === eventId);
  if (!event) return null;
  const details = {
    p: 'موجة P تمثّل الاستقطاب الكهربائي للأذينين، وتسبق انقباضهما.',
    qrs: 'مركب QRS يمثّل الاستقطاب الكهربائي للبطينين. الانقباض الميكانيكي يتبعه بقليل.',
    t: 'موجة T تمثّل إعادة استقطاب البطينين بعد انتهاء الانقباض.',
    atrial: 'انقباض الأذينين يدفع الدم المتبقي إلى البطينين.',
    ventricular: 'انقباض البطينين يرفع الضغط ويؤدي إلى القذف عبر الصمامات الهلالية.',
    filling: 'امتلاء البطينين يحدث بمعظمه سلبيًا في الانبساط.',
    'av-close': 'إغلاق الصمامات AV يمنع رجوع الدم إلى الأذينين ويرتبط بالصوت S1.',
    ejection: 'قذف الدم عبر الصمامات الهلالية إلى الأبهر والشريان الرئوي.',
    'av-open': 'انفتاح الصمامات AV يسمح ببدء امتلاء البطينين من جديد.',
    s1: 'الصوت S1 يرتبط أساسًا بإغلاق الصمام التاجي وثلاثي الشرفات عند بداية الانقباض البطيني.',
    s2: 'الصوت S2 يرتبط أساسًا بإغلاق الصمام الأبهري والرئوي عند بداية الانبساط البطيني.',
  };
  return { ...event, detail: details[eventId] ?? '' };
}
