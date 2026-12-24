import type { Localized } from '../i18n/config';

export interface Update {
  /** ISO date. */
  date: string;
  title: Localized;
  text: Localized;
  /** Internal route (without locale) or an absolute https URL. */
  link: string;
}

export const updates: Update[] = [
  { date: '2026-12-24', link: 'courses/nsdi-inspire',
    title: { ka: 'ახალი კურსი: NSDI და INSPIRE (დრაფტი)', en: 'New course: NSDI and INSPIRE (draft)' },
    text: { ka: '15 თავი: კანონმდებლობა, მეტამონაცემები, ქსელური სერვისები და პრაქტიკული დავალებები.', en: '15 chapters: legislation, metadata, network services and practical assignments.' } },
  { date: '2026-12-24', link: 'courses/sql-postgis',
    title: { ka: 'ახალი კურსი: SQL და PostGIS (დრაფტი)', en: 'New course: SQL and PostGIS (draft)' },
    text: { ka: '14 თავი: SQL-ის საფუძვლებიდან სივრცულ მოთხოვნებამდე, QGIS და ბაზის ადმინისტრირება.', en: '14 chapters: from SQL basics to spatial queries, QGIS and database administration.' } },
  { date: '2026-12-08', link: 'https://geoclass.qgis.ge/',
    title: { ka: 'GeoClass GIS-Edu-Georgia-ში', en: 'GeoClass joins GIS-Edu-Georgia' },
    text: { ka: 'გეოგრაფიის საკლასო თამაშები QR კოდით და ცოცხალი რუკით ახლა ამ ორგანიზაციის ნაწილია.', en: 'Classroom geography games with QR codes and live maps are now part of this organization.' } },
  { date: '2026-12-04', link: 'about',
    title: { ka: 'ამოქმედდა GIS-Edu-Georgia-ს პლატფორმა', en: 'The GIS-Edu-Georgia platform is launched' },
    text: { ka: 'კურსების კატალოგი, სასწავლო გზები და რესურსები ერთ ორენოვან საიტზე.', en: 'A course catalog, learning paths and resources on one bilingual site.' } },
  { date: '2026-11-16', link: 'https://gisday.qgis.ge/',
    title: { ka: 'GIS Day-ის ონლაინ პრეზენტაციები', en: 'GIS Day presentations online' },
    text: { ka: 'საჯარო რეპოზიტორია სლაიდებითა და ჩამოსატვირთი მასალებით.', en: 'A public repository with slides and downloadable materials.' } },
  { date: '2026-10-19', link: 'courses/cpp-qgis',
    title: { ka: 'ახალი კურსი: C++ და QGIS Core', en: 'New course: C++ and QGIS Core' },
    text: { ka: '12 თავი, PDF წიგნი და ონლაინ სლაიდები.', en: '12 chapters, a PDF book and online slides.' } },
  { date: '2026-09-08', link: 'courses/python-fundamentals',
    title: { ka: 'ახალი კურსი: Python-ის საწყისები', en: 'New course: Python fundamentals' },
    text: { ka: '15-კვირიანი კურსის სალექციო პრეზენტაციები ქართულად და ინგლისურად.', en: 'Lecture decks for a 15-week course in Georgian and English.' } },
];
