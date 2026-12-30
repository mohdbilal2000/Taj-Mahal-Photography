# Claims ledger

Every fact about the outside world that our pages and drafts repeat, with the one source it comes
from and when it was last checked. A draft that contradicts this ledger is rejected; a fact that is
not here must be verified at its primary source and added before it is published.

The business's own facts (prices, plans, contact details, delivery time, credentials) are **not**
here: they live in the files named in `site.md` and are read from there.

The monthly autopilot run re-opens each source and updates "Checked". If a value changed, every
guide that states it is fixed in the same run.

| Fact | Value | Source | Checked |
|---|---|---|---|
| Taj Mahal ticket, Indian citizen | ₹50 | https://tajmahal.gov.in/ticketing.aspx | Nov 2026 |
| Taj Mahal ticket, SAARC and BIMSTEC citizen | ₹540 | https://tajmahal.gov.in/ticketing.aspx | Nov 2026 |
| Taj Mahal ticket, other foreign visitor | ₹1,100 | https://tajmahal.gov.in/ticketing.aspx | Nov 2026 |
| Main mausoleum add-on, all visitors | ₹200 extra | https://tajmahal.gov.in/ticketing.aspx | Nov 2026 |
| Online booking discount | ₹5 Indian, ₹50 foreign | https://tajmahal.gov.in/ticketing.aspx | Nov 2026 |
| Children under 15 | free entry | https://tajmahal.gov.in/ticketing.aspx | Nov 2026 |
| Weekly closure | closed every Friday | https://tajmahal.gov.in/ | Nov 2026 |
| Opening hours | from about 30 minutes before sunrise to about 30 minutes before sunset | https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal | Nov 2026 |
| Drones | prohibited | https://tajmahal.gov.in/ | Nov 2026 |
| Tripods | need ASI permission | https://asi.nic.in/HQ/faq/ | Nov 2026 |
| Jaipur to Agra by train | about 3.5 to 4.5 hours; the Gatimaan Express does not run on this route | Indian Railways timetable (verify the specific train before naming it) | Nov 2026 |
| Photographers | visitors "advised to hire approved guides & photographers who exhibit their identity cards" | https://tajmahal.gov.in/dos-and-donts.aspx | 30 Nov 2026 |
| Mausoleum photography | prohibited inside the main mausoleum | https://tajmahal.gov.in/dos-and-donts.aspx | 30 Nov 2026 |
| Tripods (two wordings) | dos-and-donts: prohibited; tajmahal.gov.in home: not allowed without ASI permission | https://tajmahal.gov.in/dos-and-donts.aspx ; https://tajmahal.gov.in/ | 30 Nov 2026 |
| Drones | strictly prohibited, also confirmed on dos-and-donts | https://tajmahal.gov.in/dos-and-donts.aspx | 30 Nov 2026 |
| Security check time | avoid big bags and books; may increase security check time | https://tajmahal.gov.in/dos-and-donts.aspx | 30 Nov 2026 |
| Stand or extra lights | need written permission from an archaeological officer (ASI) | https://asi.nic.in/HQ/faq/ | 30 Nov 2026 |
| Public register of licensed photographers | none found on tajmahal.gov.in or asi.nic.in/HQ/faq (absence, not proof); only home, dos-and-donts and FAQ pages opened | searched 30 Nov 2026 | 30 Nov 2026 |
| Agra sunrise, Dec 2026 to Jan 2027 | 6:50 am (Dec 1), 6:59 (Dec 15), 7:07 (Dec 31), latest of the month 7:09 on Jan 12, 7:04 on Jan 31 | https://www.timeanddate.com/sun/india/agra | 30 Nov 2026 |
| Agra sunset, Dec 2026 to Jan 2027 | earliest 5:23 pm (Dec 1-6), 5:26 (Dec 15), 5:34 (Dec 31), 5:45 (Jan 15), 5:58 (Jan 31) | https://www.timeanddate.com/sun/india/agra | 30 Nov 2026 |
| Opening hours wording | "Opening time - 30 Minutes before sunrise"; "(Closed on Fridays)" | https://www.incredibleindia.gov.in/en/uttar-pradesh/agra/taj-mahal | 30 Nov 2026 |
| IMD fog | "dense to very dense fog over Delhi, Punjab, Haryana, Chandigarh and Uttar Pradesh today"; no early-morning timing and no clearing hour | https://www.newsonair.gov.in/dense-fog-to-grip-north-india-cold-wave-conditions-to-persist-says-imd | 30 Nov 2026 |
| ASI wording on stands | "One is not authorize to bring camera stand, extra lights ... with the permission granted by an archaeological officer in writing" | https://asi.nic.in/HQ/faq/ | 30 Nov 2026 |
| India e-Visa | USA, Canada and Australia listed; types 30 days, 1 year, 5 years; apply minimum 4 days before arrival; 6 months passport validity at application; designated airports only (Delhi listed, Agra not); fee is country-specific | https://indianvisaonline.gov.in/evisa/tvoa.html | 4 Dec 2026 |
| Canada advice for India | "Exercise a high degree of caution (with regional advisories)", 6 Nov 2026; avoid J&K (except Ladakh) and within 10 km of the Pakistan border; avoid non-essential travel to Manipur; Agra and Jaipur not named, Delhi named only in women's safety advice; passport valid 6 months from entry with 2 blank pages; e-Arrival Card up to 72 hours before arrival; 180-day cap | https://travel.gc.ca/destinations/india | 4 Dec 2026 |
| IST offset | UTC+5:30, no daylight saving. Winter: +10.5 h vs New York/Toronto, +13.5 h vs Los Angeles/Vancouver; with US/Canada DST 9.5 and 12.5 h. Sydney/Melbourne +5.5 h in Australian summer, +4.5 h in winter; Brisbane +4.5 h; Perth +2.5 h | arithmetic from UTC offsets | 4 Dec 2026 |
| Mexico City to Delhi | no nonstop flight | airline schedules (verify before stating) | Nov 2026 |

## Not confirmed — do not state as fact

- Delhi to Agra drive time: no primary source. Travel sites say about 2 to 2.5 hours on the expressway and 3.5 to 4 hours door to door. Say "roughly three and a half to four hours door to door", never a tighter figure. Older guides still say other figures (see lib/blog.ts) and should be reconciled.
- "October to March is the main season" and "Oct, Nov, Feb, Mar are clearer than Dec, Jan": no source.

- The hour fog clears at the Taj Mahal: no source found. Say "can take until mid-morning or later", never a fixed hour.

- "A ticket is valid for 3 hours": seen on third-party pages; not confirmed on an official page.
  Write it only as "commonly enforced" with that caveat, or leave it out, until the owner or an
  official source confirms.

- Archaeological Survey of India (ASI): Government of India body, founded 1861, protects centrally protected monuments including the Taj Mahal and Agra Fort. Verify against asi.nic.in before adding numbers.
