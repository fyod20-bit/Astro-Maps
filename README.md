# AstroWindow 3

Static, installable astrophotography weather and session planner. No API keys or server are required.

## GitHub Pages

1. Upload everything in this folder to the root of a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, `main`, `/ (root)`.
4. Open the generated HTTPS address. On mobile, use **Add to Home Screen** to install it.

Do not open `index.html` directly from the file system: location, offline caching, and installation require HTTPS or localhost.

Weather data: Open-Meteo. Astronomy calculations: SunCalc plus local coordinate transforms.

## Measuring an available sky window

Open **Rig → Available Sky Window → Start guided measurement** on your phone. Capture the left and right compass edges, then the bottom and top altitude edges. Enable the window and save it. Target ranking and generated plans will count only times when the target centre is inside the measured opening.

Phone compass accuracy can be degraded near a metal mount, tripod, car or reinforced wall. Calibrate the compass first and measure a few steps away from the rig.

Target cards distinguish the geometric window from weather usability. A target can be inside the measured opening but have zero weather-usable hours. Its rank remains a meaningful best-hours score, and the card explains which condition prevented an hour from reaching the usable threshold.

The main page shows the active window, selected-target entry and exit times, and a quick enable/disable switch. Select a legend item to hide or restore the layer. Open Conditions for gusts, dew margin and Moon separation.

Each target detail includes an astronomical survey image and the exact active-rig sensor field of view. Drag the cyan sensor frame, rotate it with the position-angle control, switch between visible-light and infrared surveys, and save a separate composition for each target and rig profile.

To add an observing site visually, open **Sites → Choose exact point on map**. Search for an area, tap anywhere on the map, drag the marker for precision, or centre on phone GPS. Name the point, optionally add Bortle/SQM, and save it as the active site. Map tiles use OpenStreetMap.

Every saved site owns its own sky-window calibration and modeled/measured light-pollution fields. Use **LP estimate** to open that coordinate on LightPollutionMap.app, then store the displayed decimal Bortle and SQM through **Edit / map**. AstroWindow applies a filter-aware light-pollution penalty: broadband galaxies, reflection nebulae and dark nebulae are affected more strongly than Ha/OIII or SII/OIII imaging.

The minimum target altitude is a global scoring limit under **Rig → Scoring Limits** and is drawn as the red dashed line on the main session chart.

## Night planning

The date is the evening at the observing site. Before 06:00 the default is the preceding evening. The planner checks the ends of 30-minute slots during astronomical darkness. Approximate peak times use the sampled positions. This version assumes an ordinary dusk and dawn and does not handle polar nights. For new sites outside Israel without a resolved forecast timezone, times default to UTC.

Visibility scores are comparative estimates, not probabilities. The planner uses visibility alone when hourly data is missing or more than six hours old. Check Conditions for the forecast status. The optimizer favors bookmarks and longer contiguous sessions. It does not reserve slew, autofocus or meridian flip time. Edit the sequence and save before leaving. All plans and logs are local to the browser and origin. Export CSV for portable records.

The banner is decorative. All 46 previews are 640 × 640 DSS2 color fields from STScI via CDS HiPS2FITS. See previews/sources.json for coordinates, field widths and source URLs. The catalogue and preview use the same target coordinates. Faint emission may be difficult to see in broadband images. The framing dialog uses Aladin Lite for real survey imagery when online. The offline ellipse represents catalog dimensions only. Frame offsets assume a centered north-up view. Keep the survey at the initial zoom and center while moving the frame.

Open-Meteo receives the active site coordinates for forecasts. Online maps, geocoding and sky surveys use external services. Bundled third-party licenses are in vendor/. The service worker is enabled on GitHub Pages.

## Calendar and outlook

Select the date in the toolbar or Full calendar in the seven-night outlook. Pick a night to see the current target's interval and the Moon phase at the midpoint of astronomical darkness. Plan this night moves the dashboard to that evening. With Auto pick active the top target may change.

Open-Meteo provides up to 16 forecast days. Low temperature, maximum sustained wind speed, average relative humidity and average cloud cover use the available half-hour slots in astronomical darkness. Asterisks indicate incomplete overnight coverage. Only full weather data is used for weather-based scheduling. Later dates use geometry alone. Primary phase names mark a crossing within 12 hours of the midpoint. The percentage shows illumination at that midpoint.
