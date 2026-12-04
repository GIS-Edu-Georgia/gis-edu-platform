import type { Localized } from '../i18n/config';
import { courseById } from './courses';

export interface PathStep {
  course: string;
  optional?: boolean;
  note: Localized;
}

export interface LearningPath {
  id: string;
  title: Localized;
  summary: Localized;
  audience: Localized;
  outcome: Localized;
  prerequisites: Localized;
  steps: PathStep[];
  /** Resource ids from resources.ts that can be used while courses are being prepared. */
  meanwhile: string[];
}

export const learningPaths: LearningPath[] = [
  {
    id: 'gis-beginner',
    title: { ka: 'GIS დამწყებთათვის', en: 'GIS Beginner' },
    summary: { ka: 'პირველი რუკიდან სივრცულ მონაცემთა ბაზამდე.', en: 'From your first map to a spatial database.' },
    audience: { ka: 'სტუდენტები და სპეციალისტები, რომლებიც GIS-ს პირველად ეცნობიან', en: 'Students and professionals who are new to GIS' },
    outcome: { ka: 'QGIS-ში დამოუკიდებლად მუშაობა და გასაგები რუკის მომზადება', en: 'Working independently in QGIS and producing a clear map' },
    prerequisites: { ka: 'კომპიუტერთან მუშაობის საბაზისო უნარები', en: 'Basic computer skills' },
    steps: [
      { course: 'gis-fundamentals', note: { ka: 'თეორია და პირველი პრაქტიკა', en: 'Theory and first practice' } },
      { course: 'qgis-fundamentals', note: { ka: 'ინსტრუმენტი და ძირითადი ცნებები', en: 'The tool and the core concepts' } },
      { course: 'cartography', note: { ka: 'შედეგის წარმოდგენა რუკაზე', en: 'Presenting results on a map' } },
      { course: 'sql-postgis', optional: true, note: { ka: 'მონაცემების ორგანიზება ბაზაში', en: 'Organizing data in a database' } },
    ],
    meanwhile: ['osdoc', 'gtu-gis', 'qgis-training', 'learnosm'],
  },
  {
    id: 'geospatial-developer',
    title: { ka: 'გეოსივრცული დეველოპერი', en: 'Geospatial Developer' },
    summary: { ka: 'პროგრამირების საფუძვლებიდან გეოსივრცულ ბიბლიოთეკებამდე.', en: 'From programming basics to geospatial libraries.' },
    audience: { ka: 'ისინი, ვისაც სურს გეოსივრცული პროგრამების წერა', en: 'People who want to write geospatial software' },
    outcome: { ka: 'მონაცემთა დამუშავების ავტომატიზაცია და საკუთარი ხელსაწყოები', en: 'Automated data processing and your own tools' },
    prerequisites: { ka: 'GIS-ის საბაზისო ცნებები', en: 'Basic GIS concepts' },
    steps: [
      { course: 'python-fundamentals', note: { ka: 'პროგრამირების საფუძველი', en: 'The programming foundation' } },
      { course: 'sql-postgis', note: { ka: 'სივრცული მონაცემთა ბაზები', en: 'Spatial databases' } },
      { course: 'python-geospatial', note: { ka: 'ანალიზი Python-ით', en: 'Analysis with Python' } },
      { course: 'gdal-ogr', note: { ka: 'ფორმატები და დაბალი დონის დამუშავება', en: 'Formats and low-level processing' } },
      { course: 'cpp-qgis', optional: true, note: { ka: 'QGIS-ის ბირთვის გაგება', en: 'Understanding the QGIS core' } },
    ],
    meanwhile: ['python-tutorial', 'geopandas', 'geocompx-py', 'gdal'],
  },
  {
    id: 'web-gis-developer',
    title: { ka: 'ვებ-GIS დეველოპერი', en: 'Web GIS Developer' },
    summary: { ka: 'ინტერაქტიული რუკები და რუკის სერვისები ინტერნეტში.', en: 'Interactive maps and map services on the web.' },
    audience: { ka: 'ვებ-დეველოპერები და GIS სპეციალისტები', en: 'Web developers and GIS specialists' },
    outcome: { ka: 'ვებ-რუკის შექმნა, მონაცემების მიწოდება და გამოქვეყნება', en: 'Building a web map, serving its data and publishing it' },
    prerequisites: { ka: 'GIS-ის საბაზისო ცნებები', en: 'Basic GIS concepts' },
    steps: [
      { course: 'python-fundamentals', note: { ka: 'პროგრამული აზროვნება', en: 'Programming thinking' } },
      { course: 'sql-postgis', note: { ka: 'მონაცემების შენახვა და მოთხოვნა', en: 'Storing and querying data' } },
      { course: 'web-gis', note: { ka: 'რუკა ბრაუზერში და სერვერზე', en: 'Maps in the browser and on the server' } },
    ],
    meanwhile: ['leaflet', 'maplibre', 'openlayers', 'geoserver'],
  },
  {
    id: 'spatial-data-specialist',
    title: { ka: 'სივრცული მონაცემების სპეციალისტი', en: 'Spatial Data Specialist' },
    summary: { ka: 'მონაცემთა ბაზები, რასტრი და ანალიზი.', en: 'Databases, rasters and analysis.' },
    audience: { ka: 'ანალიტიკოსები, გარემოსდამცველები, დამგეგმავები', en: 'Analysts, environmental scientists and planners' },
    outcome: { ka: 'დიდი სივრცული მონაცემების მართვა და ანალიზი', en: 'Managing and analyzing large spatial datasets' },
    prerequisites: { ka: 'GIS-ის საბაზისო ცნებები', en: 'Basic GIS concepts' },
    steps: [
      { course: 'qgis-fundamentals', note: { ka: 'სამუშაო გარემო', en: 'The working environment' } },
      { course: 'sql-postgis', note: { ka: 'მონაცემთა მართვა', en: 'Data management' } },
      { course: 'remote-sensing', note: { ka: 'რასტრი და თანამგზავრული მონაცემები', en: 'Rasters and satellite data' } },
      { course: 'python-fundamentals', note: { ka: 'საფუძველი ავტომატიზაციისთვის', en: 'Groundwork for automation' } },
      { course: 'python-geospatial', note: { ka: 'რეპროდუცირებადი ანალიზი', en: 'Reproducible analysis' } },
    ],
    meanwhile: ['postgis-workshop', 'copernicus', 'qgis-manual', 'geofabrik'],
  },
  {
    id: 'qgis-plugin-developer',
    title: { ka: 'QGIS პლაგინების დეველოპერი', en: 'QGIS Plugin Developer' },
    summary: { ka: 'საკუთარი პლაგინი Python-ში, შემდეგ კი QGIS-ის C++ API.', en: 'Your own plugin in Python, then the QGIS C++ API.' },
    audience: { ka: 'QGIS მომხმარებლები, რომლებსაც სურთ მისი გაფართოება', en: 'QGIS users who want to extend it' },
    outcome: { ka: 'პლაგინის შექმნა, ტესტირება და გამოქვეყნება', en: 'Building, testing and publishing a plugin' },
    prerequisites: { ka: 'GIS-ის საბაზისო ცნებები', en: 'Basic GIS concepts' },
    steps: [
      { course: 'python-fundamentals', note: { ka: 'Python ენა', en: 'The Python language' } },
      { course: 'qgis-fundamentals', note: { ka: 'რას აკეთებს QGIS მომხმარებლისთვის', en: 'What QGIS does for its users' } },
      { course: 'pyqgis', note: { ka: 'API და პლაგინები', en: 'The API and plugins' } },
      { course: 'cpp-qgis', optional: true, note: { ka: 'C++ API და ბირთვი', en: 'The C++ API and the core' } },
    ],
    meanwhile: ['pyqgis-cookbook', 'qgis-api', 'plugins-georgia', 'devbridge'],
  },
];

export const availability = (path: LearningPath) => ({
  available: path.steps.filter((s) => courseById(s.course).status === 'available').length,
  total: path.steps.length,
});
