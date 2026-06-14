const endpoints = [
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/SidewalkMon/FeatureServer/0?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/LIMS/FeatureServer/1?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/LIMS/FeatureServer/3?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/MainLeaksSP/FeatureServer/0?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/26?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/28?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/48?f=json",
  "https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/55?f=json"
];

for (const endpoint of endpoints) {
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`${endpoint} returned ${response.status}`);
  }
}

console.log(`Checked ${endpoints.length} public GIS endpoints.`);
