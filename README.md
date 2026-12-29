# AstroWindow 5.0

[Open AstroWindow](https://astrowindow.app/) · English and Hebrew · Mobile and desktop

Static, installable astrophotography weather and session planner. No API keys or server are required.

## GitHub Pages

1. Keep the app shell, service worker, manifest, icons and complete dss2/ directory together. Preserve CNAME for the existing domain.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, `main`, `/ (root)`.
4. Open the generated HTTPS address. On mobile, use **Add to Home Screen** to install it.

Do not open `index.html` directly from the file system: location, offline caching, and installation require HTTPS or localhost.

Weather data: Open-Meteo. Astronomy calculations: SunCalc plus local coordinate transforms.

## My observatory

Open **My observatory → All tools** on Overview. The weather panel shows remaining exposure opportunities after setup. GO, MAYBE and NO-GO reflect target visibility, session limits and forecast conditions. Estimated seeing, transparency, confidence and condensation risk are qualitative. The weather dialog explains the inputs. Cloud layers and high-altitude wind come from Open-Meteo. CAMS via Open-Meteo supplies dust and aerosol information when available.

**Sky atlas** supports DSS2 and 2MASS, coordinate entry, pan and zoom, camera rotation and mosaic layouts up to 6 × 6. Save each layout for a target and rig. Panel overlap is nominal. Check the outer edges on large or high-declination fields. The ASIAIR clipboard export provides J2000 centres for compatible versions of Plan. Verify the positions and set rotation, exposure, filter and mount parameters in ASIAIR. Use the separate CSV for timeline or panel details.

**PHD2 guiding** reads text logs locally, separates sessions and charts guide errors with an adjustable time range. Guide log files are neither uploaded nor included in backups.

**Light pollution** displays [David Lorenz's 2025 Light Pollution Atlas](https://djlorenz.github.io/astronomy/lp/) over OpenStreetMap. A higher modeled zenith magnitude per square arcsecond indicates a darker sky. You can apply the estimate to a site. Enter an observed Bortle rating separately.

**Offline & backup** downloads all 46 DSS2 photos on request. After the first online visit the service worker caches the app and local thumbnails. Live weather, the moving atlas and geographic maps require a connection. Backups contain saved locations, equipment, outlines, layouts, settings, logbook and plans. Keep the JSON file private. Restore previews the file and asks before replacing local data. Browser storage is separate for each device and domain.

## Measuring an available sky window

Open **Overview → Map my sky**. Aim the fixed reticle at each boundary point and save the outline on the mini-map. You can record several openings. Use **Planner → Capture settings** to choose between whole-frame clearance and target-centre filtering. Visibility uses minute samples and imaging sequences use complete half-hour slots.

Phone compass accuracy can be degraded near a metal mount, tripod, car or reinforced wall. Calibrate the compass first and measure a few steps away from the rig.

Target cards distinguish the geometric window from weather usability. A target can be inside the measured opening but have zero weather-usable hours. Its rank remains a meaningful best-hours score, and the card explains which condition prevented an hour from reaching the usable threshold.

The main page shows the active window, selected-target entry and exit times, and a quick enable/disable switch. Select a legend item to hide or restore the layer. Open Conditions for gusts, dew margin and Moon separation.

Each target detail includes an astronomical survey image and the exact active-rig sensor field of view. Drag the cyan sensor frame, rotate it with the position-angle control, switch between visible-light and infrared surveys, and save a separate composition for each target and rig profile.

To add an observing site visually, open **Sites → Choose exact point on map**. Search for an area, tap anywhere on the map, drag the marker for precision, or centre on phone GPS. Name the point, optionally add Bortle/SQM, and save it as the active site. Map tiles use OpenStreetMap.

Every saved site owns its own sky-window calibration and modeled/measured light-pollution fields. Use **LP estimate** to open that coordinate on LightPollutionMap.app, then store the displayed decimal Bortle and SQM through **Edit / map**. AstroWindow applies a filter-aware light-pollution penalty: broadband galaxies, reflection nebulae and dark nebulae are affected more strongly than Ha/OIII or SII/OIII imaging.

The minimum target altitude is a global scoring limit under **Rig → Scoring Limits**.

## Night planning

The date is the evening at the observing site. Before 06:00 the default is the preceding evening. The planner uses astronomical darkness and samples your viewing window. It handles continuous darkness or daylight. For new sites outside Israel without a resolved forecast timezone, times default to UTC.

Visibility scores are comparative estimates. The planner uses visibility alone when hourly data is missing or more than six hours old. Check Conditions for the forecast status. The optimizer favors bookmarks and longer contiguous sessions. Capture settings reserve time for setup, target changes, autofocus, dithering, settling and meridian flips. Edit the sequence and save before leaving. All plans and logs are local to the browser and origin. Export CSV for portable records.

The banner is decorative. All 46 previews are 640 × 640 DSS2 color fields from STScI via CDS HiPS2FITS. The catalogue and preview use the same target coordinates. Faint emission may be difficult to see in broadband images. The framing dialog uses Aladin Lite for real survey imagery when online. The offline ellipse represents catalog dimensions only. Frame offsets assume a centered north-up view. Keep the survey at the initial zoom and center while moving the frame.

Open-Meteo receives the active site coordinates for forecasts and a rounded location for air quality. Online maps, geocoding and sky surveys use external services. Bundled third-party licenses are in vendor/. The service worker is enabled on GitHub Pages.

## Calendar and outlook

Select the date in the toolbar or Full calendar in the seven-night outlook. Pick a night to see the current target's interval and the Moon phase at the midpoint of astronomical darkness. Plan this night moves the dashboard to that evening. With Auto pick active the top target may change.

Open-Meteo provides up to 16 forecast days. Low temperature, maximum sustained wind speed, average relative humidity and average cloud cover use the available half-hour slots in astronomical darkness. Asterisks indicate incomplete overnight coverage. Only full weather data is used for weather-based scheduling. Later dates use geometry alone. Primary phase names mark a crossing within 12 hours of the midpoint. The percentage shows illumination at that midpoint.
