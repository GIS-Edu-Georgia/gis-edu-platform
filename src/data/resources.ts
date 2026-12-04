import type { Localized } from '../i18n/config';

export type ResourceCategory = 'georgian' | 'documentation' | 'libraries' | 'web' | 'data' | 'learning';

export const resourceCategories: Record<ResourceCategory, Localized> = {
  georgian: { ka: 'ქართული მასალები', en: 'Georgian materials' },
  documentation: { ka: 'ოფიციალური დოკუმენტაცია', en: 'Official documentation' },
  libraries: { ka: 'გეოსივრცული ბიბლიოთეკები', en: 'Geospatial libraries' },
  web: { ka: 'ვებ-რუკები და სერვისები', en: 'Web mapping and services' },
  data: { ka: 'ღია მონაცემები', en: 'Open data' },
  learning: { ka: 'სასწავლო მასალები', en: 'Learning material' },
};

export interface Resource {
  id: string;
  /** Proper names stay as they are; translate only descriptive titles. */
  title: Localized;
  description: Localized;
  url: string;
  category: ResourceCategory;
  /** Language(s) of the linked content. */
  content: 'en' | 'ka' | 'both';
  featured?: boolean;
}

const same = (name: string): Localized => ({ ka: name, en: name });

export const resources: Resource[] = [
  // Georgian materials
  { id: 'osdoc', category: 'georgian', content: 'ka', featured: true, url: 'https://osdoc.qgis.ge/',
    title: { ka: 'ღია კოდის GIS დოკუმენტაცია', en: 'Open-source GIS documentation (Georgian)' },
    description: { ka: 'GIS-ის საფუძვლები, QGIS, PostGIS, GeoServer და Python ქართულ ენაზე.', en: 'GIS basics, QGIS, PostGIS, GeoServer and Python, written in Georgian.' } },
  { id: 'gtu-gis', category: 'georgian', content: 'ka', url: 'https://gtu.qgis.ge/',
    title: { ka: 'სტუ-ის GIS მასალები', en: 'GTU GIS course materials' },
    description: { ka: 'საქართველოს ტექნიკური უნივერსიტეტის GIS კურსების საიტი.', en: 'The site for GIS courses at the Georgian Technical University.' } },
  { id: 'gis-day', category: 'georgian', content: 'both', url: 'https://gisday.qgis.ge/',
    title: { ka: 'GIS Day-ის პრეზენტაციები', en: 'GIS Day presentations' },
    description: { ka: 'ონლაინ სლაიდები და მასალები GIS Day-ისთვის.', en: 'Online slides and materials prepared for GIS Day.' } },
  { id: 'devbridge', category: 'georgian', content: 'both', url: 'https://github.com/GIS-GEORGIA/pyqgis-devbridge',
    title: same('PyQGIS DevBridge'),
    description: { ka: 'PyQGIS სამუშაო გარემოს მომზადება და გამართვა VS Code-იდან ან PyCharm-იდან.', en: 'PyQGIS development environment setup and live debugging from VS Code or PyCharm.' } },

  // Documentation
  { id: 'qgis-manual', category: 'documentation', content: 'en', featured: true, url: 'https://docs.qgis.org/latest/en/docs/user_manual/index.html',
    title: { ka: 'QGIS მომხმარებლის სახელმძღვანელო', en: 'QGIS User Guide' },
    description: { ka: 'QGIS-ის ოფიციალური სახელმძღვანელო.', en: 'The official manual for QGIS.' } },
  { id: 'pyqgis-cookbook', category: 'documentation', content: 'en', url: 'https://docs.qgis.org/latest/en/docs/pyqgis_developer_cookbook/index.html',
    title: same('PyQGIS Developer Cookbook'),
    description: { ka: 'მაგალითები QGIS-ის Python API-თ სამუშაოდ.', en: 'Recipes for working with the QGIS Python API.' } },
  { id: 'qgis-api', category: 'documentation', content: 'en', url: 'https://api.qgis.org/api/',
    title: same('QGIS C++ API'),
    description: { ka: 'QGIS-ის C++ კლასების ცნობარი.', en: 'Reference for the QGIS C++ classes.' } },
  { id: 'python-docs', category: 'documentation', content: 'en', featured: true, url: 'https://docs.python.org/3/',
    title: { ka: 'Python-ის დოკუმენტაცია', en: 'Python documentation' },
    description: { ka: 'ენისა და სტანდარტული ბიბლიოთეკის ოფიციალური ცნობარი.', en: 'Official reference for the language and standard library.' } },
  { id: 'postgis-docs', category: 'documentation', content: 'en', featured: true, url: 'https://postgis.net/documentation/',
    title: { ka: 'PostGIS-ის დოკუმენტაცია', en: 'PostGIS documentation' },
    description: { ka: 'PostgreSQL-ის სივრცული გაფართოების დოკუმენტაცია.', en: 'Documentation for the spatial extension of PostgreSQL.' } },
  { id: 'postgresql-docs', category: 'documentation', content: 'en', url: 'https://www.postgresql.org/docs/current/',
    title: { ka: 'PostgreSQL-ის დოკუმენტაცია', en: 'PostgreSQL documentation' },
    description: { ka: 'მონაცემთა ბაზის ოფიციალური სახელმძღვანელო.', en: 'The official database manual.' } },
  { id: 'gdal', category: 'documentation', content: 'en', featured: true, url: 'https://gdal.org/en/stable/',
    title: { ka: 'GDAL/OGR დოკუმენტაცია', en: 'GDAL/OGR documentation' },
    description: { ka: 'რასტრული და ვექტორული ფორმატების ბიბლიოთეკა და ბრძანებები.', en: 'The library and command-line tools for raster and vector formats.' } },
  { id: 'github-docs', category: 'documentation', content: 'en', url: 'https://docs.github.com/en',
    title: { ka: 'GitHub-ის დოკუმენტაცია', en: 'GitHub documentation' },
    description: { ka: 'რეპოზიტორიები, Issues და Pull Request-ები.', en: 'Repositories, issues and pull requests.' } },

  // Libraries
  { id: 'geopandas', category: 'libraries', content: 'en', featured: true, url: 'https://geopandas.org/en/stable/',
    title: same('GeoPandas'),
    description: { ka: 'ვექტორული გეომონაცემები pandas-ის სტილში.', en: 'Vector geodata in the style of pandas.' } },
  { id: 'shapely', category: 'libraries', content: 'en', url: 'https://shapely.readthedocs.io/en/stable/',
    title: same('Shapely'),
    description: { ka: 'გეომეტრიული ობიექტები და ოპერაციები Python-ში.', en: 'Geometric objects and operations in Python.' } },
  { id: 'rasterio', category: 'libraries', content: 'en', url: 'https://rasterio.readthedocs.io/en/stable/',
    title: same('Rasterio'),
    description: { ka: 'რასტრული მონაცემების კითხვა და წერა Python-ით.', en: 'Reading and writing raster data with Python.' } },
  { id: 'pyproj', category: 'libraries', content: 'en', url: 'https://pyproj4.github.io/pyproj/stable/',
    title: same('pyproj'),
    description: { ka: 'კოორდინატთა გარდაქმნა და პროექციები.', en: 'Coordinate transformations and projections.' } },

  // Web
  { id: 'leaflet', category: 'web', content: 'en', url: 'https://leafletjs.com/',
    title: same('Leaflet'),
    description: { ka: 'მსუბუქი JavaScript ბიბლიოთეკა ინტერაქტიული რუკებისთვის.', en: 'A lightweight JavaScript library for interactive maps.' } },
  { id: 'maplibre', category: 'web', content: 'en', url: 'https://maplibre.org/',
    title: same('MapLibre'),
    description: { ka: 'ღია ბიბლიოთეკები ვექტორული რუკებისთვის.', en: 'Open libraries for vector maps.' } },
  { id: 'openlayers', category: 'web', content: 'en', url: 'https://openlayers.org/',
    title: same('OpenLayers'),
    description: { ka: 'ფართო შესაძლებლობების ვებ-რუკების ბიბლიოთეკა.', en: 'A full-featured web mapping library.' } },
  { id: 'geoserver', category: 'web', content: 'en', url: 'https://docs.geoserver.org/',
    title: same('GeoServer'),
    description: { ka: 'რუკებისა და მონაცემების გამოქვეყნება OGC სტანდარტებით.', en: 'Publishing maps and data through OGC standards.' } },
  { id: 'ogc', category: 'web', content: 'en', url: 'https://www.ogc.org/standards/',
    title: { ka: 'OGC სტანდარტები', en: 'OGC standards' },
    description: { ka: 'გეოსივრცული ურთიერთთავსებადობის საერთაშორისო სტანდარტები.', en: 'International standards for geospatial interoperability.' } },

  // Data
  { id: 'osm', category: 'data', content: 'both', featured: true, url: 'https://www.openstreetmap.org/',
    title: same('OpenStreetMap'),
    description: { ka: 'მსოფლიოს თავისუფალი რუკა, რომელსაც მოხალისეები ქმნიან.', en: 'The free map of the world, built by volunteers.' } },
  { id: 'geofabrik', category: 'data', content: 'en', url: 'https://download.geofabrik.de/',
    title: { ka: 'Geofabrik-ის ჩამოსატვირთი მონაცემები', en: 'Geofabrik downloads' },
    description: { ka: 'OpenStreetMap-ის ამონარიდები რეგიონებისა და ქვეყნების მიხედვით.', en: 'OpenStreetMap extracts by region and country.' } },
  { id: 'overpass', category: 'data', content: 'en', url: 'https://overpass-turbo.eu/',
    title: same('Overpass Turbo'),
    description: { ka: 'OpenStreetMap-ის მონაცემების ამორჩევა მოთხოვნებით.', en: 'Query and extract OpenStreetMap data.' } },
  { id: 'natural-earth', category: 'data', content: 'en', url: 'https://www.naturalearthdata.com/',
    title: same('Natural Earth'),
    description: { ka: 'საჯარო საკუთრების მცირემასშტაბიანი ვექტორული და რასტრული მონაცემები.', en: 'Public-domain vector and raster data for small-scale maps.' } },
  { id: 'copernicus', category: 'data', content: 'en', featured: true, url: 'https://dataspace.copernicus.eu/',
    title: same('Copernicus Data Space'),
    description: { ka: 'Sentinel თანამგზავრების ღია მონაცემები.', en: 'Open data from the Sentinel satellites.' } },
  { id: 'earthexplorer', category: 'data', content: 'en', url: 'https://earthexplorer.usgs.gov/',
    title: same('USGS EarthExplorer'),
    description: { ka: 'Landsat და სხვა დისტანციური ზონდირების არქივები.', en: 'Landsat and other remote sensing archives.' } },
  { id: 'opentopography', category: 'data', content: 'en', url: 'https://opentopography.org/',
    title: same('OpenTopography'),
    description: { ka: 'რელიეფის ციფრული მოდელები და ლიდარ მონაცემები.', en: 'Digital elevation models and lidar data.' } },
  { id: 'geoboundaries', category: 'data', content: 'en', url: 'https://www.geoboundaries.org/',
    title: same('geoBoundaries'),
    description: { ka: 'ადმინისტრაციული საზღვრების ღია მონაცემები.', en: 'Open data on administrative boundaries.' } },
  { id: 'nsdi', category: 'data', content: 'both', url: 'https://nsdi.gov.ge/ka',
    title: { ka: 'ეროვნული სივრცითი მონაცემების ინფრასტრუქტურა', en: 'National Spatial Data Infrastructure of Georgia' },
    description: { ka: 'საქართველოს სივრცითი მონაცემების ეროვნული პორტალი.', en: 'Georgia’s national portal for spatial data.' } },
  { id: 'epsg', category: 'data', content: 'en', url: 'https://epsg.io/',
    title: same('EPSG.io'),
    description: { ka: 'კოორდინატთა სისტემების საძიებო ცნობარი.', en: 'A searchable reference of coordinate systems.' } },

  // Learning
  { id: 'qgis-training', category: 'learning', content: 'en', url: 'https://docs.qgis.org/latest/en/docs/training_manual/index.html',
    title: same('QGIS Training Manual'),
    description: { ka: 'ოფიციალური ნაბიჯ-ნაბიჯ სასწავლო კურსი.', en: 'The official step-by-step training course.' } },
  { id: 'qgis-tutorials', category: 'learning', content: 'en', url: 'https://www.qgistutorials.com/en/',
    title: same('QGIS Tutorials and Tips'),
    description: { ka: 'პრაქტიკული სავარჯიშოები კონკრეტულ ამოცანებზე.', en: 'Hands-on tutorials for specific tasks.' } },
  { id: 'python-tutorial', category: 'learning', content: 'en', url: 'https://docs.python.org/3/tutorial/',
    title: same('The Python Tutorial'),
    description: { ka: 'ენის ოფიციალური შესავალი.', en: 'The official introduction to the language.' } },
  { id: 'postgis-workshop', category: 'learning', content: 'en', url: 'https://postgis.net/workshops/postgis-intro/',
    title: same('Introduction to PostGIS'),
    description: { ka: 'პრაქტიკული ვორქშოპი სივრცულ SQL-ში.', en: 'A practical workshop on spatial SQL.' } },
  { id: 'geocompx-py', category: 'learning', content: 'en', url: 'https://py.geocompx.org/',
    title: same('Geocomputation with Python'),
    description: { ka: 'ღია წიგნი გეოსივრცულ ანალიზზე Python-ით.', en: 'An open book on geographic analysis with Python.' } },
  { id: 'learnosm', category: 'learning', content: 'en', url: 'https://learnosm.org/',
    title: same('LearnOSM'),
    description: { ka: 'როგორ დაამატო და გამოიყენო OpenStreetMap-ის მონაცემები.', en: 'How to contribute to and use OpenStreetMap.' } },
  { id: 'colorbrewer', category: 'learning', content: 'en', url: 'https://colorbrewer2.org/',
    title: same('ColorBrewer'),
    description: { ka: 'ფერთა სქემების შერჩევა თემატური რუკებისთვის.', en: 'Choosing color schemes for thematic maps.' } },
  { id: 'plugins-georgia', category: 'georgian', content: 'both', url: 'https://plugins.qgis.ge',
    title: { ka: 'QGIS პლაგინები საქართველოში', en: 'QGIS Plugins Georgia' },
    description: { ka: 'GIS-GEORGIA-ს ღია პლაგინების რეპოზიტორია.', en: 'The repository of open plugins by GIS GEORGIA.' } },
];

export const resourceById = (id: string): Resource => {
  const resource = resources.find((r) => r.id === id);
  if (!resource) throw new Error(`Unknown resource id: ${id}`);
  return resource;
};
