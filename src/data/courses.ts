import type { Localized } from '../i18n/config';

export type CourseStatus = 'available' | 'planned';
export type Level = 'beginner' | 'intermediate' | 'advanced';
export type TopicArea = 'gis' | 'programming' | 'data' | 'web' | 'analysis' | 'cartography';

interface CourseBase {
  /** Also the URL slug: /courses/<id>/ */
  id: string;
  title: Localized;
  description: Localized;
  level: Level;
  areas: TopicArea[];
  topics: Localized<string[]>;
  prerequisites: Localized<string[]>;
  /** Ids of courses that are worth taking first. */
  requires?: string[];
  featured?: boolean;
}

export interface AvailableCourse extends CourseBase {
  status: 'available';
  repository: string;
  website: string;
  /** English edition of the learning website, when it has its own address. */
  websiteEn?: string;
  book?: string;
  /** Additional downloadable files, such as several PDF editions. */
  downloads?: { label: Localized; url: string }[];
  /** Self-check quiz address for each language. */
  quiz?: Localized;
  format: Localized;
  materialsLanguage: Localized;
  license?: Localized;
}

// Planned courses deliberately have no link fields, so a link cannot be added
// without also changing the status.
export interface PlannedCourse extends CourseBase {
  status: 'planned';
}

export type Course = AvailableCourse | PlannedCourse;

export const courses: Course[] = [
  {
    id: 'gis-fundamentals',
    status: 'available',
    featured: true,
    title: { ka: 'GIS-ის საფუძვლები', en: 'GIS Fundamentals' },
    description: {
      ka: 'GIS-ის საფუძვლების საბაზისო კურსი მოიცავს გეოსაინფორმაციო სისტემების თეორიულ და პრაქტიკულ საფუძვლებს: სივრცულ მონაცემებს, კოორდინატულ სისტემებს, კარტოგრაფიას, გეოდეზიურ საფუძვლებს, რასტრულ და ვექტორულ მონაცემებს, სივრცულ ანალიზსა და QGIS-ში მუშაობის საწყისებს.',
      en: 'An introductory course covering the theoretical and practical foundations of Geographic Information Systems, including spatial data, coordinate reference systems, cartography, geodesy, raster and vector data, spatial analysis, and the fundamentals of working with QGIS.',
    },
    level: 'beginner',
    areas: ['gis', 'cartography', 'data'],
    topics: {
      ka: ['GIS და QGIS-ში მუშაობის დაწყება', 'სივრცული, ვექტორული და რასტრული მონაცემები', 'გეოიდი, ელიფსოიდი და დათუმები', 'პროექციები და EPSG კოდები', 'ფორმატები და მონაცემთა შეგროვება', 'გეორეფერენცირება, დიგიტალიზაცია, ტოპოლოგია', 'ატრიბუტები და სივრცული ანალიზი', 'რელიეფი და კარტოგრაფია', 'ვებ-GIS და პროექტები'],
      en: ['GIS and getting started with QGIS', 'Spatial, vector and raster data', 'Geoid, ellipsoid and datums', 'Projections and EPSG codes', 'Formats and data acquisition', 'Georeferencing, digitizing and topology', 'Attributes and spatial analysis', 'Terrain and cartography', 'Web GIS and projects'],
    },
    prerequisites: { ka: ['კომპიუტერთან მუშაობის საბაზისო უნარები'], en: ['Basic computer skills'] },
    repository: 'https://github.com/GIS-Edu-Georgia/gis-basic-course',
    website: 'https://gis-edu-georgia.github.io/gis-basic-course/',
    websiteEn: 'https://gis-edu-georgia.github.io/gis-basic-course/en/',
    downloads: [
      { label: { ka: 'PDF წიგნი (ქართული)', en: 'PDF textbook (Georgian)' }, url: 'https://gis-edu-georgia.github.io/gis-basic-course/pdf/GIS_Basic_KA.pdf' },
      { label: { ka: 'PDF წიგნი (ინგლისური)', en: 'PDF textbook (English)' }, url: 'https://gis-edu-georgia.github.io/gis-basic-course/pdf/GIS_Basic_EN.pdf' },
      { label: { ka: 'საბეჭდი ვერსია (ქართული)', en: 'Print edition (Georgian)' }, url: 'https://gis-edu-georgia.github.io/gis-basic-course/pdf/GIS_Basic_KA_Print.pdf' },
      { label: { ka: 'საბეჭდი ვერსია (ინგლისური)', en: 'Print edition (English)' }, url: 'https://gis-edu-georgia.github.io/gis-basic-course/pdf/GIS_Basic_EN_Print.pdf' },
    ],
    format: { ka: 'სამუშაო (draft) ვერსია: ონლაინ პრეზენტაციები, PDF წიგნი და სავარჯიშოები; რეცენზირება მიმდინარეობს', en: 'Draft edition: online slides, PDF textbook and exercises; awaiting review' },
    materialsLanguage: { ka: 'ქართული და ინგლისური', en: 'Georgian and English' },
    license: { ka: 'AGPL-3.0; სავარჯიშო მონაცემები ODbL და CC0', en: 'AGPL-3.0; training data ODbL and CC0' },
  },
  {
    id: 'python-fundamentals',
    status: 'available',
    featured: true,
    title: { ka: 'პროგრამირების საწყისები (Python)', en: 'Python Programming Fundamentals' },
    description: {
      ka: '15-კვირიანი შესავალი კურსი პროგრამირებაში: 16 სალექციო პრეზენტაცია, ხუთი პრაქტიკული დავალება და სანიმუშო Python ბიბლიოთეკა. პრეზენტაციები ბრაუზერში იხსნება, ინტერნეტის გარეშეც.',
      en: 'A 15-week introduction to programming: 16 lecture slide decks, five practical assignments and a sample Python library. The slides run in any browser, even offline.',
    },
    level: 'beginner',
    areas: ['programming'],
    topics: {
      ka: ['სამუშაო გარემო: Python და VS Code', 'ტიპები და ცვლადები', 'პირობები და ციკლები', 'ფუნქციები', 'სტრიქონები და ფაილები', 'სიები, tuple, set, dict', 'შეცდომების დამუშავება', 'იტერატორები', 'PEP 8 და PyPI', 'მოდულები და git'],
      en: ['Setup: Python and VS Code', 'Types and variables', 'Conditions and loops', 'Functions', 'Strings and files', 'Lists, tuples, sets, dicts', 'Exception handling', 'Iterators', 'PEP 8 and PyPI', 'Modules and git'],
    },
    prerequisites: { ka: ['პროგრამირების გამოცდილება საჭირო არ არის'], en: ['No programming experience needed'] },
    repository: 'https://github.com/GIS-Edu-Georgia/python-course',
    website: 'https://gis-edu-georgia.github.io/python-course/',
    format: { ka: 'HTML სალექციო პრეზენტაციები და დავალებები', en: 'HTML lecture decks and assignments' },
    materialsLanguage: { ka: 'ქართული და ინგლისური', en: 'Georgian and English' },
    license: { ka: 'შიგთავსი CC BY 4.0, პრეზენტაციის ძრავი MIT', en: 'Content CC BY 4.0, slide engine MIT' },
  },
  {
    id: 'cpp-qgis',
    status: 'available',
    featured: true,
    title: { ka: 'C++: PyQGIS-იდან QGIS Core-მდე', en: 'C++: From PyQGIS to QGIS Core' },
    description: {
      ka: '12-თავიანი კურსი C++-ის საფუძვლებიდან QGIS-ის C++ API-ს კითხვამდე და საკუთარ ინსტრუმენტამდე. მოიცავს PDF წიგნს, ონლაინ სლაიდებსა და სავარჯიშოებს OpenStreetMap-ის მონაცემებზე.',
      en: 'A 12-chapter course from C++ basics to reading the QGIS C++ API and building your own tool. It includes a PDF book, online slides and exercises based on OpenStreetMap data.',
    },
    level: 'intermediate',
    areas: ['programming', 'gis'],
    topics: {
      ka: ['QGIS-ის არქიტექტურა', 'ტიპები და ფუნქციები', 'მაჩვენებლები და მითითებები', 'კლასები და მემკვიდრეობა', 'მეხსიერების მართვა', 'STL', 'Qt-ის საფუძვლები', 'api.qgis.org-ის კითხვა', 'საბოლოო პროექტი და CMake'],
      en: ['QGIS architecture', 'Types and functions', 'Pointers and references', 'Classes and inheritance', 'Memory management', 'The STL', 'Qt essentials', 'Reading api.qgis.org', 'Capstone project and CMake'],
    },
    prerequisites: {
      ka: ['GIS-ის საბაზისო ცოდნა: ფენა, ობიექტი, კოორდინატი', 'Python-ისა და PyQGIS-ის ცოდნა სასარგებლოა, მაგრამ სავალდებულო არ არის'],
      en: ['Basic GIS knowledge: layers, features, coordinates', 'Python and PyQGIS are helpful but not required'],
    },
    repository: 'https://github.com/GIS-Edu-Georgia/cpp-qgis-course',
    website: 'https://gis-edu-georgia.github.io/cpp-qgis-course/',
    book: 'https://gis-edu-georgia.github.io/cpp-qgis-course/book.pdf',
    format: { ka: 'PDF წიგნი და ონლაინ სლაიდები', en: 'PDF book and online slides' },
    materialsLanguage: { ka: 'ქართული', en: 'Georgian' },
  },
  {
    id: 'qgis-fundamentals',
    status: 'planned',
    featured: true,
    title: { ka: 'QGIS-ის საფუძვლები', en: 'QGIS Fundamentals' },
    description: {
      ka: 'QGIS-ში მუშაობის საწყისი კურსი: მონაცემების ჩატვირთვა, პროექციები, რედაქტირება, ანალიზი და რუკის გაფორმება.',
      en: 'A starting course for working in QGIS: loading data, projections, editing, analysis and map layouts.',
    },
    level: 'beginner',
    areas: ['gis', 'cartography'],
    topics: {
      ka: ['ინტერფეისი და პროექტები', 'ვექტორული და რასტრული მონაცემები', 'კოორდინატთა სისტემები', 'ატრიბუტები და რედაქტირება', 'გეოდამუშავება', 'რუკის კომპოზიცია'],
      en: ['Interface and projects', 'Vector and raster data', 'Coordinate reference systems', 'Attributes and editing', 'Geoprocessing', 'Print layouts'],
    },
    prerequisites: { ka: ['კომპიუტერთან მუშაობის საბაზისო უნარები'], en: ['Basic computer skills'] },
  },
  {
    id: 'sql-postgis',
    status: 'available',
    title: { ka: 'SQL და PostGIS', en: 'SQL and PostGIS' },
    description: {
      ka: 'რელაციური მონაცემთა ბაზები და სივრცული SQL: მოდელირება, მოთხოვნები, ინდექსები და QGIS-თან კავშირი.',
      en: 'Relational databases and spatial SQL: modelling, queries, indexes and working with QGIS.',
    },
    level: 'intermediate',
    areas: ['data'],
    topics: {
      ka: ['მონაცემთა ბაზები, მონაცემების ჩატვირთვა და SQL-ის საფუძვლები', 'გეომეტრია, სივრცული კავშირები და ფუნქციები', 'ინდექსები, პროექციები და QGIS', 'ისტორია და ტრიგერები, რასტრი, 3D', 'უსაფრთხოება, სარეზერვო ასლი და რეპლიკაცია'],
      en: ['Databases, loading data and SQL basics', 'Geometry, spatial relationships and functions', 'Indexes, projections and QGIS', 'History and triggers, raster, 3D', 'Security, backup and replication'],
    },
    prerequisites: { ka: ['GIS-ის საბაზისო ცნებები'], en: ['Basic GIS concepts'] },
    repository: 'https://github.com/GIS-Edu-Georgia/sql-postgis-course',
    website: 'https://gis-edu-georgia.github.io/sql-postgis-course/',
    websiteEn: 'https://gis-edu-georgia.github.io/sql-postgis-course/en/',
    quiz: { ka: 'https://osdoc.qgis.ge/Quiz/#sql-postgis', en: 'https://osdoc.qgis.ge/en/Quiz/#sql-postgis' },
    downloads: [
      { label: { ka: 'PDF წიგნი (ქართული)', en: 'PDF textbook (Georgian)' }, url: 'https://gis-edu-georgia.github.io/sql-postgis-course/pdf/SQL_PostGIS_KA.pdf' },
      { label: { ka: 'PDF წიგნი (ინგლისური)', en: 'PDF textbook (English)' }, url: 'https://gis-edu-georgia.github.io/sql-postgis-course/pdf/SQL_PostGIS_EN.pdf' },
      { label: { ka: 'საბეჭდი ვერსია (ქართული)', en: 'Print edition (Georgian)' }, url: 'https://gis-edu-georgia.github.io/sql-postgis-course/pdf/SQL_PostGIS_KA_Print.pdf' },
      { label: { ka: 'საბეჭდი ვერსია (ინგლისური)', en: 'Print edition (English)' }, url: 'https://gis-edu-georgia.github.io/sql-postgis-course/pdf/SQL_PostGIS_EN_Print.pdf' },
    ],
    format: { ka: 'სამუშაო (draft) ვერსია, 14 თავი: ონლაინ პრეზენტაციები, PDF წიგნი და სავარჯიშოები', en: 'Draft edition, 14 chapters: online slides, PDF textbook and exercises' },
    materialsLanguage: { ka: 'ქართული და ინგლისური', en: 'Georgian and English' },
    license: { ka: 'ტექსტი CC BY 4.0, კოდი MIT, მონაცემები ODbL', en: 'Text CC BY 4.0, code MIT, data ODbL' },
    requires: ['qgis-fundamentals'],
  },
  {
    id: 'nsdi-inspire',
    status: 'available',
    title: { ka: 'NSDI და INSPIRE', en: 'NSDI and INSPIRE' },
    description: {
      ka: 'სივრცითი მონაცემების ინფრასტრუქტურა: საქართველოს კანონი და INSPIRE დირექტივა, მეტამონაცემები, ქსელური სერვისები და პრაქტიკა.',
      en: 'Spatial data infrastructure: the Georgian law and the INSPIRE Directive, metadata, network services and practice.',
    },
    level: 'intermediate',
    areas: ['gis', 'data'],
    topics: {
      ka: ['SDI, ტერმინები და მონაწილეები', 'საქართველოს კანონი, კანონქვემდებარე აქტები და INSPIRE', 'მონაცემთა თემები და მეტამონაცემები', 'ქსელური სერვისები, წვდომა და ლიცენზია', 'პრაქტიკა: მეტამონაცემი, გეოპორტალი, ჰარმონიზაცია'],
      en: ['SDI, terms and participants', 'The Georgian law, by-laws and INSPIRE', 'Data themes and metadata', 'Network services, access and licensing', 'Practice: metadata, geoportal, harmonisation'],
    },
    prerequisites: { ka: ['GIS-ისა და QGIS-ის საბაზისო ცოდნა'], en: ['Basic knowledge of GIS and QGIS'] },
    repository: 'https://github.com/GIS-Edu-Georgia/nsdi-inspire-course',
    website: 'https://gis-edu-georgia.github.io/nsdi-inspire-course/',
    websiteEn: 'https://gis-edu-georgia.github.io/nsdi-inspire-course/en/',
    quiz: { ka: 'https://osdoc.qgis.ge/Quiz/#nsdi', en: 'https://osdoc.qgis.ge/en/Quiz/#nsdi' },
    downloads: [
      { label: { ka: 'PDF წიგნი (ქართული)', en: 'PDF textbook (Georgian)' }, url: 'https://gis-edu-georgia.github.io/nsdi-inspire-course/pdf/NSDI_INSPIRE_KA.pdf' },
      { label: { ka: 'PDF წიგნი (ინგლისური)', en: 'PDF textbook (English)' }, url: 'https://gis-edu-georgia.github.io/nsdi-inspire-course/pdf/NSDI_INSPIRE_EN.pdf' },
      { label: { ka: 'საბეჭდი ვერსია (ქართული)', en: 'Print edition (Georgian)' }, url: 'https://gis-edu-georgia.github.io/nsdi-inspire-course/pdf/NSDI_INSPIRE_KA_Print.pdf' },
      { label: { ka: 'საბეჭდი ვერსია (ინგლისური)', en: 'Print edition (English)' }, url: 'https://gis-edu-georgia.github.io/nsdi-inspire-course/pdf/NSDI_INSPIRE_EN_Print.pdf' },
    ],
    format: { ka: 'სამუშაო (draft) ვერსია, 15 თავი: ონლაინ პრეზენტაციები, PDF წიგნი და სავარჯიშოები', en: 'Draft edition, 15 chapters: online slides, PDF textbook and exercises' },
    materialsLanguage: { ka: 'ქართული და ინგლისური', en: 'Georgian and English' },
    license: { ka: 'ტექსტი CC BY 4.0, კოდი MIT, მონაცემები ODbL', en: 'Text CC BY 4.0, code MIT, data ODbL' },
    requires: ['qgis-fundamentals'],
  },
  {
    id: 'python-geospatial',
    status: 'planned',
    featured: true,
    title: { ka: 'Python გეოსივრცული ანალიზისთვის', en: 'Python for Geospatial Analysis' },
    description: {
      ka: 'გეოსივრცული მონაცემების დამუშავება Python-ით: GeoPandas, Shapely, rasterio და რეპროდუცირებადი ანალიზი.',
      en: 'Processing geospatial data with Python: GeoPandas, Shapely, rasterio and reproducible analysis.',
    },
    level: 'intermediate',
    areas: ['programming', 'analysis'],
    topics: {
      ka: ['GeoPandas', 'Shapely და გეომეტრიული ოპერაციები', 'პროექციები pyproj-ით', 'რასტრი rasterio-თი', 'ვიზუალიზაცია', 'Jupyter'],
      en: ['GeoPandas', 'Shapely and geometry operations', 'Projections with pyproj', 'Rasters with rasterio', 'Visualization', 'Jupyter'],
    },
    prerequisites: { ka: ['Python-ის საფუძვლები', 'GIS-ის საბაზისო ცნებები'], en: ['Python fundamentals', 'Basic GIS concepts'] },
    requires: ['python-fundamentals'],
  },
  {
    id: 'web-gis',
    status: 'planned',
    title: { ka: 'ვებ-GIS დეველოპმენტი', en: 'Web GIS Development' },
    description: {
      ka: 'ინტერაქტიული ვებ-რუკები და რუკის სერვისები: JavaScript ბიბლიოთეკები, OGC სტანდარტები და გამოქვეყნება.',
      en: 'Interactive web maps and map services: JavaScript libraries, OGC standards and publishing.',
    },
    level: 'intermediate',
    areas: ['web', 'programming'],
    topics: {
      ka: ['HTML, CSS და JavaScript რუკებისთვის', 'Leaflet და MapLibre', 'GeoJSON და ვექტორული ფილები', 'WMS და WFS', 'GeoServer', 'საიტის გამოქვეყნება'],
      en: ['HTML, CSS and JavaScript for maps', 'Leaflet and MapLibre', 'GeoJSON and vector tiles', 'WMS and WFS', 'GeoServer', 'Deployment'],
    },
    prerequisites: { ka: ['პროგრამირების საფუძვლები', 'GIS-ის საბაზისო ცნებები'], en: ['Programming fundamentals', 'Basic GIS concepts'] },
    requires: ['python-fundamentals', 'sql-postgis'],
  },
  {
    id: 'pyqgis',
    status: 'planned',
    title: { ka: 'PyQGIS დეველოპმენტი', en: 'PyQGIS Development' },
    description: {
      ka: 'QGIS-ის ავტომატიზაცია და პლაგინების შექმნა Python-ში: API, Processing, PyQt ინტერფეისი და გამოქვეყნება.',
      en: 'Automating QGIS and writing plugins in Python: the API, Processing, PyQt interfaces and publishing.',
    },
    level: 'intermediate',
    areas: ['programming', 'gis'],
    topics: {
      ka: ['Python კონსოლი და სკრიპტები', 'ფენები და ობიექტები API-ში', 'Processing ალგორითმები', 'PyQt ინტერფეისი', 'პლაგინის სტრუქტურა', 'ტესტირება და გამოქვეყნება'],
      en: ['Python console and scripts', 'Layers and features in the API', 'Processing algorithms', 'PyQt interfaces', 'Plugin structure', 'Testing and publishing'],
    },
    prerequisites: { ka: ['Python-ის საფუძვლები', 'QGIS-ში მუშაობის გამოცდილება'], en: ['Python fundamentals', 'Experience using QGIS'] },
    requires: ['python-fundamentals', 'qgis-fundamentals'],
  },
  {
    id: 'remote-sensing',
    status: 'planned',
    title: { ka: 'დისტანციური ზონდირება და რასტრული GIS', en: 'Remote Sensing and Raster GIS' },
    description: {
      ka: 'თანამგზავრული გამოსახულებები და რასტრული ანალიზი: სპექტრული ინდექსები, კლასიფიკაცია და რელიეფი.',
      en: 'Satellite imagery and raster analysis: spectral indices, classification and terrain.',
    },
    level: 'intermediate',
    areas: ['analysis', 'data'],
    topics: {
      ka: ['სენსორები და გარჩევადობა', 'Copernicus და Landsat მონაცემები', 'სპექტრული ინდექსები', 'კლასიფიკაცია', 'რელიეფის ანალიზი', 'შედეგის შეფასება'],
      en: ['Sensors and resolution', 'Copernicus and Landsat data', 'Spectral indices', 'Classification', 'Terrain analysis', 'Accuracy assessment'],
    },
    prerequisites: { ka: ['QGIS-ში მუშაობის საბაზისო გამოცდილება'], en: ['Basic experience with QGIS'] },
    requires: ['qgis-fundamentals'],
  },
  {
    id: 'cartography',
    status: 'planned',
    title: { ka: 'კარტოგრაფია და რუკის დიზაინი', en: 'Cartography and Map Design' },
    description: {
      ka: 'როგორ შევქმნათ გასაგები და ზუსტი რუკა: პროექციები, სიმბოლიზაცია, ფერი, ტიპოგრაფიკა და კომპოზიცია.',
      en: 'Making clear and accurate maps: projections, symbology, color, typography and layout.',
    },
    level: 'beginner',
    areas: ['cartography'],
    topics: {
      ka: ['რუკის დანიშნულება', 'პროექციის არჩევა', 'სიმბოლიზაცია და კლასიფიკაცია', 'ფერი და კონტრასტი', 'წარწერები', 'კომპოზიცია'],
      en: ['Purpose of a map', 'Choosing a projection', 'Symbology and classification', 'Color and contrast', 'Labelling', 'Layout'],
    },
    prerequisites: { ka: ['QGIS-ში მუშაობის საბაზისო გამოცდილება'], en: ['Basic experience with QGIS'] },
    requires: ['qgis-fundamentals'],
  },
  {
    id: 'gdal-ogr',
    status: 'planned',
    title: { ka: 'GDAL/OGR დეველოპმენტი', en: 'GDAL/OGR Development' },
    description: {
      ka: 'გეოსივრცული ფორმატების კონვერტაცია და დამუშავება GDAL/OGR-ით: ბრძანების ხაზი, Python API და ავტომატიზაცია.',
      en: 'Converting and processing geospatial formats with GDAL/OGR: command line, Python API and automation.',
    },
    level: 'advanced',
    areas: ['programming', 'data'],
    topics: {
      ka: ['gdalinfo, gdalwarp, ogr2ogr', 'რასტრისა და ვექტორის მოდელი', 'ვირტუალური რასტრები', 'ღრუბელზე ოპტიმიზებული ფორმატები', 'Python bindings', 'პაკეტური დამუშავება'],
      en: ['gdalinfo, gdalwarp, ogr2ogr', 'Raster and vector data models', 'Virtual rasters', 'Cloud-optimized formats', 'Python bindings', 'Batch processing'],
    },
    prerequisites: { ka: ['Python-ის საფუძვლები', 'ბრძანების ხაზის საბაზისო ცოდნა'], en: ['Python fundamentals', 'Basic command-line skills'] },
    requires: ['python-fundamentals'],
  },
];

export const courseById = (id: string): Course => {
  const course = courses.find((c) => c.id === id);
  if (!course) throw new Error(`Unknown course id: ${id}`);
  return course;
};
