import type { Localized } from '../i18n/config';

export type EcosystemGroup = 'primary' | 'education' | 'tools';
export type EcosystemIcon = 'globe' | 'plugin' | 'cap' | 'code' | 'book' | 'tool';

export interface EcosystemLink {
  id: string;
  group: EcosystemGroup;
  icon: EcosystemIcon;
  title: Localized;
  description: Localized;
  url: string;
}

const same = (name: string): Localized => ({ ka: name, en: name });

export const ecosystem: EcosystemLink[] = [
  { id: 'qgis-ge', group: 'primary', icon: 'globe', url: 'https://qgis.ge',
    title: { ka: 'QGIS საქართველო', en: 'QGIS Georgia' },
    description: { ka: 'QGIS-ის მომხმარებელთა ღია, მოხალისეობრივი საზოგადოება საქართველოში: ინფორმაცია, პროექტები და თანამშრომლობა.', en: 'The open, volunteer-run community of QGIS users in Georgia: information, projects and collaboration.' } },
  { id: 'qgis-plugins', group: 'primary', icon: 'plugin', url: 'https://plugins.qgis.ge',
    title: { ka: 'QGIS პლაგინები საქართველო', en: 'QGIS Plugins Georgia' },
    description: { ka: 'GIS-GEORGIA-ს ღია QGIS პლაგინების რეპოზიტორია. ერთი ბმულის დამატებით პლაგინები პირდაპირ QGIS-იდან ინსტალირდება.', en: 'The repository of open QGIS plugins by GIS GEORGIA. Add one URL and install them directly from QGIS.' } },
  { id: 'edu-org', group: 'primary', icon: 'cap', url: 'https://github.com/GIS-Edu-Georgia',
    title: { ka: 'GIS-Edu-Georgia GitHub-ზე', en: 'GIS-Edu-Georgia on GitHub' },
    description: { ka: 'საგანმანათლებლო ორგანიზაცია: კურსები, პრეზენტაციები, დოკუმენტაცია და ამ პლატფორმის კოდი.', en: 'The educational organization: courses, slides, documentation and the code of this platform.' } },
  { id: 'gis-ge-org', group: 'primary', icon: 'code', url: 'https://github.com/GIS-GEORGIA',
    title: { ka: 'GIS-GEORGIA GitHub-ზე', en: 'GIS-GEORGIA on GitHub' },
    description: { ka: 'ღია კოდის GIS საზოგადოების ორგანიზაცია: ვებ-რუკები, QGIS პლაგინები, მონაცემები და სკრიპტები.', en: 'The open-source GIS community organization: web maps, QGIS plugins, data and scripts.' } },

  { id: 'osdoc', group: 'education', icon: 'book', url: 'https://osdoc.qgis.ge/',
    title: { ka: 'ღია კოდის GIS დოკუმენტაცია', en: 'Open-source GIS documentation' },
    description: { ka: 'ქართულენოვანი დოკუმენტაცია GIS-ის, QGIS-ის, PostGIS-ის და GeoServer-ის შესახებ.', en: 'Georgian-language documentation on GIS, QGIS, PostGIS and GeoServer.' } },
  { id: 'gtu', group: 'education', icon: 'cap', url: 'https://gtu.qgis.ge/',
    title: { ka: 'სტუ-ის GIS', en: 'GTU GIS' },
    description: { ka: 'საქართველოს ტექნიკური უნივერსიტეტის GIS სასწავლო მასალები.', en: 'GIS course materials of the Georgian Technical University.' } },
  { id: 'gisday', group: 'education', icon: 'globe', url: 'https://gisday.qgis.ge/',
    title: same('GIS Day'),
    description: { ka: 'GIS Day-ის ონლაინ პრეზენტაციები და მასალები.', en: 'Online presentations and materials for GIS Day.' } },
  { id: 'geoclass', group: 'education', icon: 'globe', url: 'https://geoclass.qgis.ge/',
    title: same('GeoClass'),
    description: { ka: 'გეოგრაფიის 18 უფასო საკლასო თამაში VI–IX კლასისთვის: მასწავლებელი აჩვენებს QR კოდს, მოსწავლეები ტელეფონიდან პასუხობენ, პასუხები რუკაზე ჩნდება.', en: '18 free classroom geography games for grades 6–9: the teacher shows a QR code, students answer on their phones, and the answers appear on a map.' } },

  { id: 'file-inspector', group: 'tools', icon: 'tool', url: 'https://github.com/GIS-GEORGIA/file-inspector',
    title: same('File Inspector'),
    description: { ka: 'ფაილის ტიპის დადგენა შიგთავსით: QGIS პლაგინი და ცალკე აპლიკაცია.', en: 'Identifies a file by its contents: a QGIS plugin and a standalone app.' } },
  { id: 'postgis-manager', group: 'tools', icon: 'tool', url: 'https://github.com/GIS-GEORGIA/postgis-manager',
    title: same('PostGIS Manager'),
    description: { ka: 'ჰიბრიდული QGIS პლაგინი და აპლიკაცია PostGIS-ის სამართავად.', en: 'A hybrid QGIS plugin and standalone app for managing PostGIS.' } },
  { id: 'qgis-geogit', group: 'tools', icon: 'tool', url: 'https://github.com/GIS-GEORGIA/qgis-geogit',
    title: same('QGIS GeoGit'),
    description: { ka: 'QGIS პროექტების ვერსიების კონტროლი რუკაზე ცვლილებების ჩვენებით.', en: 'Version control for QGIS project folders with map diffs.' } },
];

export const ecosystemGroup = (group: EcosystemGroup) => ecosystem.filter((item) => item.group === group);
