/* EDIT THIS FILE, then reload. No build, API, or internet connection required.
   Prices and announcements are supplied by the user.
   isSample: false = verified event; omitted/true retains SAMPLE EVENT labeling.
   Keep titles to two short lines, descriptions under 110 characters.
   Dates: null = unrestricted; otherwise use ISO timestamps with explicit offsets.
   schedule: null OR { weekdays: [1,2,3,4,5], from: "09:00", to: "18:00" }
   Weekdays: Sunday=0. Schedule uses America/Toronto; overnight ranges supported.
   For overnight ranges, weekdays refers to the day the window STARTS.
   Validity is startsAt inclusive, endsAt exclusive.
*/
window.CSSU_CONTENT = {
  schemaVersion: 1,
  settings: {
    timezone: "America/Toronto",
    slideSeconds: 14,
    tickerPixelsPerSecond: 70,
    announcementSeconds: 10,
    // Optional HTTP/localhost cache interface. Keep false for file:// use.
    serviceWorker: false,
    // Opt-in last-good content persistence. Disabled so edits always show directly.
    persistContent: false
  },
  coffee: { name: "Coffee to go", price: "$1.25", note: "A little fuel for your next big idea." },
  shopNote: "Demo menu · prices supplied for this concept. Confirm current prices and availability at the counter.",
  menu: [
    { name: "Soda cans", detail: "The classic pick-me-up", price: "$1.00", icon: "cola" },
    { name: "Monster", detail: "For the extra-long sessions", price: "$3.00", icon: "energy" },
    { name: "Red Bull", detail: "A little lift", price: "$3.00", icon: "bolt" },
    { name: "Chips", detail: "The study-break essential", price: "$0.75", icon: "chips" },
    { name: "KitKat · large", detail: "Take a well-earned break", price: "$1.50", icon: "chocolate" },
    { name: "Ice cream sandwich", detail: "A little frozen treat", price: "$0.50", icon: "icecream" },
    { name: "Gum", detail: "A fresh little break", price: "$2.00", icon: "gum" },
    { name: "Mini chocolate", detail: "A bite-sized treat", price: "$0.50", icon: "mini-chocolate" }
  ],
  slides: [
    {
      id: "office-operators-winter-2027", category: "CSSU · WINTER 2027", theme: "code", art: "office-operators-winter-2027-qr", isSample: false,
      illustration: "build",
      title: ["Office", "Operators"], accentLine: 1,
      description: "Volunteer at the CSSU Lounge and shop in BA2285.",
      eventName: "CSSU Office Operators", shortTitle: "Office Operators", shortDetail: "Winter 2027 volunteer recruitment",
      meta: "Apply by Jan 10, 2027 · 11:59 PM EST", tag: "APPLY EARLY · ROLLING REVIEW",
      startsAt: null, endsAt: "2027-01-11T00:00:00-05:00", schedule: null
    },
    {
      id: "dcs-jacket-preorder", category: "DEPT. OF COMPUTER SCIENCE", theme: "build", art: "dcs-jacket-preorder-qr", isSample: false,
      illustration: "varsity-jacket",
      title: ["CS Jacket", "Preorders"], accentLine: 1,
      description: "Subsidy for the first 600 eligible St. George CS student orders.",
      eventName: "CS Jacket Preorders", shortTitle: "CS Jacket Preorders", shortDetail: "Check Quercus for subsidy details",
      meta: "Order by Fri Dec 18 · 5 PM EST", tag: "CHECK QUERCUS FOR SUBSIDY",
      startsAt: null, endsAt: "2026-12-18T17:00:00-05:00", schedule: null
    },
    {
      id: "fall-2026-general-meeting", category: "CSSU · FALL 2026", theme: "code", art: "fall-2026-general-meeting-qr", isSample: false,
      title: ["General", "Meeting"], accentLine: 1,
      description: "CSSU members: hear updates, preview upcoming events & share feedback.",
      eventName: "CSSU Fall 2026 General Meeting", shortTitle: "CSSU General Meeting", shortDetail: "Members welcome · Scan to RSVP",
      meta: "Sun Nov 29 · 2:30–3:30 PM · BA3200", tag: "REFRESHMENTS PROVIDED",
      startsAt: null, endsAt: "2026-11-29T15:30:00-05:00", schedule: null
    }
  ],
  announcements: [
    { text: "CSSU Office Operators · 1–2 hours per academic week in BA2285. Applications are reviewed as they come in, so apply early.", startsAt: null, endsAt: "2027-01-11T00:00:00-05:00", schedule: null },
    { text: "CS Jacket try-ons (S and L) at the CS Undergraduate Office, BA4207, Mon–Fri 10 AM–4 PM. Questions? cs.undergrad@utoronto.ca", startsAt: null, endsAt: "2026-12-18T17:00:00-05:00", schedule: null },
    { text: "CSSU General Meeting · Sun Nov 29, 2:30–3:30 PM · BA3200 · RSVP for seating priority if space is limited.", startsAt: null, endsAt: "2026-11-29T15:30:00-05:00", schedule: null },
    { text: "Sweeten the Season · Fri Nov 27, 4–6 PM · BA2159 · Gingerbread decorating supplies provided. Limited spots. RSVP at luma.com/1q55urus.", startsAt: null, endsAt: "2026-11-27T18:00:00-05:00", schedule: null },
    { text: "CSSU Study Jam · Fri Nov 20, 5–7 PM · BA2159 · Snacks provided. Drop by anytime; no need to stay the full session.", startsAt: null, endsAt: "2026-11-20T19:00:00-05:00", schedule: null },
    { text: "Worked as a TA, CI, CPO or invigilator? Healthcare Info Session · Nov 24, 2–3 PM · BA7231 · Pizza, veggie options & drinks.", startsAt: null, endsAt: "2026-11-24T15:00:00-05:00", schedule: null },
    { text: "UTMIST LLM Workshop 1 · Nov 12, 6–8 PM · GB244 · Free; RSVP: fable.social/s/oyTX4", startsAt: null, endsAt: "2026-11-12T20:00:00-05:00", schedule: null },
    { text: "LLVM / Clang Meetup · Nov 12, 6:30–9 PM · Bahen BA3200 · Free technical talks & social.", startsAt: null, endsAt: "2026-11-12T21:00:00-05:00", schedule: null },
    { text: "Fumbles & Failures · Nov 3, 1–4 PM · BA3200 · RSVP via @uoftcssu bio.", startsAt: null, endsAt: "2026-11-03T16:00:00-05:00", schedule: null },
    { text: "Bytes Around the World · Nov 6, 3–5 PM · BA3200 · Free food!", startsAt: null, endsAt: "2026-11-06T17:00:00-05:00", schedule: null },
    { text: "Demo menu · Confirm current prices and availability at the counter.", startsAt: null, endsAt: null, schedule: null },
    { text: "Your community, on display. A space for projects, people and ideas.", startsAt: null, endsAt: null, schedule: null }
  ]
};
