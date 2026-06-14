# Data Sources

v0.1.0 uses public City of Santa Cruz GIS services only.

| Layer | Endpoint | Handling |
| --- | --- | --- |
| Sidewalk hazards | https://vwgisportal.cityofsantacruz.com/server/rest/services/SidewalkMon/FeatureServer/0 | Generalized |
| Sharps pickup locations | https://vwgisportal.cityofsantacruz.com/server/rest/services/LIMS/FeatureServer/1 | Generalized |
| Sharps pickup data table | https://vwgisportal.cityofsantacruz.com/server/rest/services/LIMS/FeatureServer/3 | Metadata only |
| Water main leaks | https://vwgisportal.cityofsantacruz.com/server/rest/services/MainLeaksSP/FeatureServer/0 | Exact public asset |
| Pavement condition | https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/26 | Exact public asset |
| Residential refuse routes | https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/28 | Exact public asset |
| City-maintained streetlights | https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/48 | Exact public asset |
| Active/complaint code cases | https://vwgisportal.cityofsantacruz.com/server/rest/services/Data/FeatureServer/55 | Aggregated only |

The app does not label these public GIS layers as CRSP service requests.
