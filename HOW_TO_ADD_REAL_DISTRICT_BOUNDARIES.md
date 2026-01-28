# How to Add Real Nepal District Boundaries

The current `client/public/nepal-districts.json` file has simplified boundaries. To add actual administrative district boundaries:

## Option 1: Download from GADM
1. Go to https://gadm.org/download_country.html
2. Select "Nepal" from the country list
3. Choose "GeoJSON" format
4. Download ADM2 level (districts)
5. Replace `client/public/nepal-districts.json` with the downloaded file

## Option 2: Use Natural Earth Data
1. Go to https://www.naturalearthdata.com/downloads/10m-cultural-vectors/
2. Download "Admin 1 – States, Provinces"
3. Filter for Nepal districts
4. Convert to GeoJSON if needed
5. Replace `client/public/nepal-districts.json`

## Option 3: OpenStreetMap Export
1. Go to https://overpass-turbo.eu/
2. Use this query:
```
[out:json][timeout:25];
area["name"="Nepal"]["admin_level"="2"]->.a;
(
  relation["admin_level"="6"](area.a);
);
out geom;
```
3. Export as GeoJSON
4. Replace `client/public/nepal-districts.json`

## Format Required

The GeoJSON file must have `properties.name` matching your city names:
- Kathmandu
- Pokhara  
- Lalitpur
- Bhaktapur
- Biratnagar
- Janakpur
- Dharan
- Itahari
- Birgunj
- Nepalgunj

The map component will automatically match these names to apply AQI colors.

## Current Workaround

The current file has simplified polygons with ~30 points each to approximate district shapes. Replace it with real data for accurate boundaries.
