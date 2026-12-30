# AstroWindow 5.2.1

[Open AstroWindow](https://astrowindow.app/) · [Pair devices](https://astrowindow.app/#sync) · [User guide](https://astrowindow.app/guide.html) · [Privacy and cookies](https://astrowindow.app/privacy.html) · [Terms](https://astrowindow.app/terms.html) · [Accessibility](https://astrowindow.app/terms.html#accessibility)

AstroWindow helps you decide **what to photograph, when to start and how much exposure time you can expect**. Trace the sky you can see from a balcony, garden or field. The planner checks when each target clears the surrounding buildings and trees, how it fits your camera and which parts of the night meet your weather limits.

The app runs in a browser on a phone or computer. It supports English and right-to-left Hebrew, a red-light display and offline planning. There are no accounts, ads or analytics. Online services are off by default. To see live forecasts, maps or interactive sky imagery, enable the services you want in [Privacy settings](https://astrowindow.app/#privacy). [Device sync](https://astrowindow.app/#sync) has its own opt-in. You can map a balcony on your phone and use the saved opening to plan on a computer.

## First visit

Choose English or Hebrew on the welcome screen. The [English guide](https://astrowindow.app/guide.html?lang=en#start) and [מדריך בעברית](https://astrowindow.app/guide.html?lang=he#start) cover the same steps.

- **Set up my sky** · **הגדרת השמיים שלי**. Name your site and type its coordinates. If you’re at the telescope, you can tap the location button to fill them in. The Bortle class is optional. Choose an equipment preset, edit the telescope and camera specifications and select your filter.
- **Connect a device** · **חיבור מכשיר**. Already mapped your sky on your phone? Use your own private pairing link on the new browser. It can load the synced records without adding example sites or rigs.
- **Try demo** · **התנסות בהדגמה**. Explore the planner with a clearly labelled, temporary example in Greenwich and generic equipment. Demo records stay out of sync. Choose **Set up my sky** before mapping your own view.
- **Restore a backup**. If you saved a JSON file, review it before restoring. A restore replaces local records and disconnects this browser from sync. Keep the pairing link separately.

**Already using AstroWindow?** Version 5.2.1 keeps saved work, including any starter settings from earlier versions. Those versions gave everyone the same initial sites and equipment. A matching preset alone does not indicate that two devices are connected. Check [Sites](https://astrowindow.app/#places) and [Rig](https://astrowindow.app/#settings) to update your settings. On a shared computer, use separate browser profiles to keep local records private.

## Plan your first night

1. **Choose a [site](https://astrowindow.app/#places).** Enter coordinates, use device location or pick a point on a map. Save the observing position under a name you will recognize. Check the active site and local time before planning.
2. **Set up your [rig](https://astrowindow.app/#settings).** Enter the effective focal length with any reducer or Barlow, aperture, sensor width and height in millimetres, and pixel size in micrometres. Select your filter and mount. Check the altitude, cloud, wind and dew limits.
3. **[Map your sky](https://astrowindow.app/#window)** if you have obstructions. Skip this step for an open horizon. The minimum altitude still applies.
4. **Pick an evening on [Overview](https://astrowindow.app/#dashboard).** The date refers to the evening the session starts. Before 06:00 the app defaults to the previous evening. Use the timeline to compare the target’s altitude, the Moon and cloud cover.
5. **Compare [Targets](https://astrowindow.app/#targets).** Open a photo to inspect the survey image. Choose a target name to check the camera frame. Bookmark promising objects or add one to your plan.
6. **Open [Planner](https://astrowindow.app/#plan).** Set your exposure and overheads in **Capture settings**, run the optimizer, review the proposed blocks and save the plan. Check the latest conditions before setting up.

For additional tools, open **My observatory → All tools** on Overview. Use **HE** or **EN** to change language. The [music player](https://astrowindow.app/#music) is available from the note icon in the header.

## Sync a phone and computer

Start on either device. You can pair two browsers that already contain plans. The app also includes a [pairing guide](https://astrowindow.app/guide.html#sync).

1. Save the plans you want to share. On each device with saved work, use **Offline & backup** to download a separate JSON backup.
2. Open **Device sync** in the top toolbar, **My observatory** or **Offline & backup**. Choose **Start sync**. Review the prompt and confirm to create the encrypted online copy.
3. Choose **Pair a device**. Scan the QR code with the other phone’s usual camera or privately transfer the pairing link. Open it on the second device or use **Connect a device** on the welcome screen to paste it. Choose **Connect**.
4. The first connection combines both sets of records. If both devices made incompatible edits, choose which side to keep for the conflicts. Independent edits survive either choice. For example, a site rename on the computer and an outline drawn on the phone can both be kept.
5. Choose the same site in **Sites** on each device to see the same opening. To find a saved plan, also select the matching rig and evening.

**Keep the QR code and pairing link private. Anyone with either can read, change or delete the shared copy.** Pair only browsers you trust. Store a private recovery link separately from backups. Keep it out of public posts, screenshots and shared clipboards.

### What follows you between devices?

| Shared records | Kept on this device |
| --- | --- |
| Sites, precise coordinates and sky outlines | Active site, rig, date, target and tab |
| Rigs, capture settings and scoring limits | Language, display, music and privacy choices |
| Bookmarks, saved plans and notes, logbook entries | Unsaved drafts, camera images and PHD2 files |
| Saved camera framing and mosaic layouts | Weather results, images and offline caches |

While the app is **online and in the foreground**, it checks for changes about every 20 seconds, shortly after edits and when you reconnect. Use **Sync now** before switching devices if you need the latest changes immediately. Leave the app open until the check finishes. A closed or backgrounded tab may have pending changes.

After pairing, deleting a shared record on one device can remove it on the others. If two devices edit the same sky outline, the app asks which complete outline to keep. Local selections remain in place as long as those profiles exist.

### Disconnect, recover or start over

- **Disconnect** stops sync in this browser. Both the local records and the hosted copy remain available. Use the saved pairing link or **Pair a device** on a connected browser to reconnect.
- **Delete synced copy** removes the shared copy for everyone. Use it while connected and wait for confirmation. Local records remain on each device. If the link was exposed, delete the shared copy, start a fresh sync and pair trusted browsers with the new link.
- **If all connected browsers and the link are lost**, the key cannot be recovered. Restore a private JSON backup or start again from a device that still has local records.
- **After 180 days without an upload**, the hosted copy expires and is scheduled for cleanup. Reading it does not extend the deadline. The service holds only the latest version. Keep dated backups for recovery.

See [Device sync privacy and retention](https://astrowindow.app/privacy.html#sync) for storage details.

## Measure the opening from your telescope

Stand near the telescope’s optical position. A small change in viewpoint matters when a nearby wall or roof blocks the sky.

- With the camera open, aim the fixed crosshair at one corner of the visible sky and add a point. Pan the phone to the next corner. Continue around the boundary in order, including bends around trees and buildings.
- Use the mini-map to check the connected outline and each point’s azimuth and altitude. The camera helps you aim. The saved opening uses angles, so it can extend well beyond a single camera view.
- Undo or correct inaccurate points before saving. Record separate openings for disconnected patches of sky. You can also enter boundaries manually if the phone lacks a suitable compass.
- Check the saved outline in the [Sky simulator](https://astrowindow.app/#sky). Leave a margin at the edges. Metalwork, reinforced walls and phone cases can disturb the compass.

Each site keeps its own opening. In **Planner → Capture settings**, choose whether the target centre alone or the entire camera frame must clear the boundary. Whole-frame checking uses the composition saved for the active target and rig.

## Read the ranking

**A high visibility score can coexist with zero usable hours.** A galaxy might clear the roof for three hours while every forecast slot exceeds your cloud limit. The visibility score tells you the opportunity is worth revisiting on a clearer night.

| What you see | How to interpret it |
| --- | --- |
| Inside your sky window | The target centre is above your minimum altitude and inside an enabled opening during astronomical darkness. |
| Visibility | A comparison of opportunities based on altitude, framing, filter suitability, light pollution, Moon glare and frame clearance. |
| Forecast | Eligible slots combine 65% sky quality with 35% weather quality. Cloud cover, wind, gusts, dew margin and precipitation can rule out a slot entirely. |
| Net integration | Estimated exposure time after accounting for capture overhead. This can be shorter than the visible interval. |

The planner samples positions every minute while the Sun is more than 18° below the horizon. It tests complete 30-minute slots starting at astronomical dusk. A target that clears an obstruction for 25 minutes can appear on the timeline without producing a schedulable block.

The score starts with 78% of the mean quality of the longest qualifying stretch. Duration adds up to 14 points and estimated integration adds up to 8. Use this as a comparison between targets. A score of 90 does not imply a 90% chance of clear skies.

With a current forecast, incomplete slots are excluded from weather-based scheduling. If no current forecast is available, including when the data is six hours old or older, the planner can work from visibility alone. During an ongoing night, the optimizer also accounts for the current time and remaining setup. The full-night ranking can therefore differ from what is still possible.

## Look ahead

- **[Target calendar](https://astrowindow.app/#calendar)** helps you find future nights when a target passes through your opening. Check the interval and how much of it falls while the Moon is below the horizon. Use Planner for the final frame and weather checks.
- **Seven-night outlook → Full calendar** lets you browse months and select a night. Moon illumination is calculated around the midpoint of astronomical darkness. Forecasts can extend up to 16 days. Later dates still have astronomical predictions. An asterisk marks incomplete overnight coverage.
- **[Imaging weather](https://astrowindow.app/#weather)** shows cloud layers, wind, gusts, humidity, dew risk and available dust data. Review the forecast age and coverage alongside the imaging recommendation. Seeing and transparency estimates are approximate. Check actual conditions at the site.
- **[Light pollution](https://astrowindow.app/#map)** overlays a model of zenith sky brightness on the map. Higher magnitudes per square arcsecond indicate darker skies. Save an estimate with a site or enter your own measurements and Bortle rating.

## Frame, capture and review

**Single field.** In **View framing**, drag and rotate the sensor rectangle, then save the composition for that rig. Use the arrow keys to move a focused frame. The local preview has an approximate scale. Enable online sky surveys for the surrounding field. The 46 catalogue previews are real DSS2 colour fields. Faint emission may be difficult to see in broadband imagery.

**Mosaic.** Open [Sky atlas](https://astrowindow.app/#atlas) to explore DSS2 or 2MASS by target or coordinates. Set camera rotation and overlap, then save a layout up to 6 × 6 panels. Inspect the outer edges of wide fields and fields near the celestial poles. The stated overlap is nominal. Atlas layouts are stored separately from single-target framing.

**Capture.** Allow for preparation, target changes, autofocus, dithering, settling and meridian flips. Export the plan timeline or mosaic panel centres as CSV. For compatible ASIAIR versions, copy the J2000 positions into **Plan → + → Import**. Verify the coordinates and set rotation, exposure, filters and mount limits in the capture software. AstroWindow does not drive the mount.

**Review.** Record accepted frames, exposure length, filter, guiding and processing notes in [Logbook](https://astrowindow.app/#journal). Use [PHD2 guiding](https://astrowindow.app/#phd) to open a text guide log, select a session and inspect RA and Dec errors over a chosen interval. Supply the guider’s pixel scale if the log lacks it and you need RMS in arcseconds.

## Privacy, offline use and backups

After the app loads you can plan locally. Choose forecasts, maps and surveys independently in [Privacy settings](https://astrowindow.app/#privacy). Starting sync leaves those choices unchanged.

| Optional service | What a request can reveal |
| --- | --- |
| Forecast and air quality | Open-Meteo receives the active site's latitude and longitude rounded to two decimal places. |
| Site maps and place search | Map providers receive the requested map area. The geocoding service receives your search text. |
| Sky surveys | CDS receives the celestial coordinates, field of view and survey requested for the displayed field. |
| Device sync | The service stores encrypted planner data. The host can see connection metadata including IP address, timing and request size. |

The browser manages location, camera and orientation permissions separately. Manual site entry and local sky calculations are available without those permissions. See [Privacy, cookies and storage](https://astrowindow.app/privacy.html) for the details.

After an online visit, a supported browser can cache the app for offline use. Open [Offline & backup](https://astrowindow.app/#offline) to save all 46 survey photos before a trip. Test by reopening the app in airplane mode. Live forecasts, map tiles and interactive surveys need a connection.

**Back up before pairing, changing devices, clearing site data or switching domains.** Each browser profile and origin has separate storage. A regular JSON backup contains readable planner data. It excludes the pairing key.

1. Export a JSON backup from **Offline & backup**. Keep it private. It can include precise locations, sky outlines, equipment, compositions, mosaics, bookmarks, plans and logbook entries.
2. On the destination device, select that file and review the displayed counts. Confirm only when ready to replace the current data. **Restoring a JSON backup disconnects this browser from sync.**
3. Verify the active site, rig and a saved plan. Privacy choices, weather caches, survey photos and raw guiding logs are excluded. Guide logs are processed locally. To resume sharing restored records, pair again and review the merge.

To clear this browser, open **Privacy settings → Manage data on this device → Clear app data** and confirm. This also clears its pairing information. To remove the hosted copy too, use **Delete synced copy** first. Turning off only weather removes cached forecasts and air quality without touching plans. Files you downloaded remain on your device until you delete them separately.

## Music under the stars

Open the **music note** in the header and press **Play** for *Night Drift*, an original 48-second loop of soft piano and ambient synth. The 385 kB stereo MP3 loads from this site only on request. The app never autoplays or pre-caches it. Set the volume in the player or on your device. Close the player to keep listening across planner tabs, or reopen it and press **Pause**. Leaving the app page stops playback.

## Troubleshooting

| Symptom | First checks |
| --- | --- |
| An unfamiliar site or rig appears | Check for the demo label, older starter presets and a shared browser profile. Check the connection status in **Device sync**. If you see unexpected personal records, avoid editing them or sharing screenshots and pairing links. |
| No targets qualify | Confirm the site, date and astronomical darkness. Temporarily disable the opening to isolate a boundary problem. Check minimum altitude, whole-frame clearance and weather limits. |
| Times look shifted | Verify the site’s time zone and evening date. A site outside Israel without a resolved time zone can fall back to UTC. |
| The camera or compass is unavailable | Use HTTPS, check browser permissions and try manual points. Recheck compass readings away from metal. |
| Weather or the atlas is blank | Check online privacy choices and connectivity. Refresh the forecast. Cached previews can still work during a provider outage. |
| A previous version still opens | Reconnect, reload the page and reopen the installed app. Export a backup before clearing any browser storage. |
| Saved plans appear missing | Match the domain, browser profile, site, rig and evening. Save the draft on the source device, then use **Sync now** on both devices. |
| The second device shows old data | Bring both apps online and into the foreground. Check **Device sync** for a pending conflict or disconnected browser. A backup restore requires pairing again. |
| A sync snapshot is too large | Download a JSON backup first. Archive older records or shorten long notes before trying again. Removing shared records also affects paired devices. |

## Run and maintain the site

The repository serves a static web app. Running the checked-in planner requires no package installation, build command or API key. The optional sync service is deployed separately.

```sh
git clone https://github.com/fyod20-bit/Astro-Maps.git
cd Astro-Maps
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/). Use HTTPS for testing on a phone. Opening the HTML directly from disk can prevent permissions and offline caching from working. On a supported phone, open the live HTTPS site and choose **Install app** or **Add to Home Screen** from the browser menu.

### Release files

| Path | Purpose |
| --- | --- |
| `index.html` | App entry point, embedded scripts and styles, catalogue and small previews. Includes the sync client, validation, merge logic and controls. |
| `qr52.js`, `qr52-license.txt` | On-demand QR encoder and licence. Generate pairing codes in the browser without a remote QR service. |
| `guide.html`, `privacy.html`, `terms.html` | User help, privacy, terms and accessibility information. Keep both languages and links in step with the app. |
| `sw.js` | Service worker for versioned offline caching. Update its cache version and expected application version together with `index.html`. |
| `manifest.webmanifest`, `icons/` | Installation metadata and icons. |
| `audio/starlight.mp3` | On-demand music. Keep it out of the shell cache and avoid preload links. |
| `dss2/` | Full survey previews. Preserve the filenames referenced by the catalogue. |
| `CNAME` | Custom domain for the production deployment. Remove or replace it in an independent fork. |

Keep site assets relative to the deployment root so project Pages URLs work too. Ship the HTML, worker and any new assets together. Preserve the previous release’s storage compatibility or provide a tested migration.

### How device sync works

The production client calls [the sync endpoint](https://astrowindow-sync.carefulflounder2.chatgpt.site/v1). A Cloudflare Worker with a D1 database runs separately on OpenAI Sites. The service accepts browser requests from `https://astrowindow.app`. A local preview or fork can run the planner independently. For integration tests on a different origin, use a separate test service configured for that origin and point the test client to it.

- **Local state.** The main planner uses `astrowindow.v2`. After pairing, `astrowindow.sync.v1` in localStorage holds a random 256-bit key and the last shared snapshot used as the merge base. Treat browser storage as private.
- **Pairing and transport.** The reusable link carries the key in the `#pair=` URL fragment. The QR code represents that link. The client uses Web Crypto to encrypt planner data with AES-GCM before upload and HKDF to derive a separate access token. The service stores a hash of the token, the latest ciphertext, a random revision and the last write time.
- **Scope and validation.** The shared snapshot contains `places`, `rigs`, `bookmarks`, `logs`, `plans`, `compositions`, `atlas5` and `limits`. The client caps planner JSON at **620,000 UTF-8 bytes** before encryption. Keep the backup validator and sync field checks aligned when adding fields.
- **Merging.** A fresh browser downloads the paired records without sending any demo data. When both browsers have saved work, first pairing combines their records. A changed name on a legacy profile may require a choice even when the other side only changed the outline. Later merges compare each device’s records with the last successful sync. Sky windows and camera layouts are treated as complete measurements. Identical log rows match by content. The service checks the expected revision on writes and deletes, so a stale client must reconcile a newer revision before replacing it.

### Deploy with GitHub Pages

1. Push the complete static site to the publishing branch. For this repository, use **Settings → Pages → Build and deployment → Deploy from a branch → main → / (root)**.
2. Check the [Pages deployment](https://github.com/fyod20-bit/Astro-Maps/actions) and verify the custom domain and HTTPS in repository settings. See [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
3. Test both a fresh browser profile and a returning installation with the previous worker. Confirm that the new version loads and existing saved data survives.

### Smoke tests before release

- [ ] Confirm a new browser starts with a language and setup choice, no old presets and no location prompt. Complete setup with manual coordinates and verify the saved site and rig on reload.
- [ ] Explore the Greenwich demo, exit to personal setup and check that no demo data enters the personal planner or sync. Pair a fresh browser and check that only the test records appear.
- [ ] Update a previous installation with a custom site, an old preset and a mapped opening. Check all three and the active pairing after reloading.
- [ ] Open Overview on a narrow phone and desktop. Switch English and Hebrew, then open the guide and privacy pages.
- [ ] With online services disabled, confirm local planning works and check the network panel for third-party requests. Confirm no music downloads before Play and no QR script download until pairing.
- [ ] Save a test opening, compare centre and full-frame visibility, then compare the same target on Overview and **View all**.
- [ ] Try a forecast night and a date beyond forecast coverage. Save a plan and check the CSV.
- [ ] Pair two disposable profiles with sample records. Check that a phone outline and computer site rename merge, that the selected rig stays local and that conflicting outlines require a choice.
- [ ] Edit offline, reconnect and check foreground sync. Delete the test copy and confirm each browser retains its local records.
- [ ] Restore a sample JSON backup in a paired test profile. Verify the records and confirm this profile disconnects.

For project contact, see the [maintainer’s GitHub profile](https://github.com/fyod20-bit). Use [GitHub Issues](https://github.com/fyod20-bit/Astro-Maps/issues) only for public bug reports. Include the browser, device, version and steps to reproduce. Remove pairing links, QR codes, access tokens, precise coordinates, private notes and identifying details from screenshots and logs.

## Data and credits

- [Open-Meteo](https://open-meteo.com/en/docs) provides forecasts and [place search](https://open-meteo.com/en/docs/geocoding-api) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). AstroWindow combines these inputs with local settings to calculate scores. Atmospheric composition data comes from the Copernicus Atmosphere Monitoring Service (CAMS) via [Open-Meteo](https://open-meteo.com/en/docs/air-quality-api).
- Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Sky brightness estimates use [David Lorenz’s 2025 Light Pollution Atlas](https://djlorenz.github.io/astronomy/lp/).
- Survey imagery includes DSS2 ([STScI](https://archive.stsci.edu/publishing/data-use)), [Pan-STARRS](https://outerspace.stsci.edu/display/PANSTARRS/) and [2MASS](https://irsa.ipac.caltech.edu/Missions/2mass.html) (University of Massachusetts and IPAC/Caltech, funded by NASA and NSF). Survey access uses [CDS HiPS2FITS](https://alasky.cds.unistra.fr/hips-image-services/hips2fits/).
- The browser generates pairing codes using Kazuhiko Arase’s [qrcode-generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator). See the [MIT licence and changes to the local build](qr52-license.txt).
- Bundled dependency notices cover [SunCalc](sun-license.txt), [Chart.js](chart.js-license.txt), [Leaflet](leaflet-license.txt), [Lucide](lucide-static-license.txt) and [Inter](inter-license.txt).

See [Sources and reuse](https://astrowindow.app/terms.html#credits) before reusing data, imagery, music or software.
