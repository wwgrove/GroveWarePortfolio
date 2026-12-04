const CATEGORIES = {
  "home": {
    step: "Home",
    title: "Home",
    desc: ""
  },
  "footwear": {
    step: "01 // Footwear Portfolio",
    title: "Footwear CAD/Renders",
    desc: "A selection of work from my time at Marc Fisher Footwear, from 0.25pt Illustrator vector linework and 3D volume inflation to 2026 CMF trend boards and composite Vizcom renders. I primarily created renders for GUESS and Tommy Hilfiger. Logos are blurred for legal reasons because my employer has only permitted me to display this work without logos."
  },
  "industrial-design": {
    step: "02 // School Project Portfolio",
    title: "Industrial Design Studio",
    desc: "Human-centered hardware, ecological habitat systems, user journey research, and physical studio prototypes developed at Carleton University."
  },
  "personal": {
    step: "03 // Personal Portfolio",
    title: "Personal Design Projects",
    desc: "Self-directed CAD assemblies, FDM 3D print iterations, and rapid hardware experiments."
  },
  "lacrosse": {
    step: "04 // Lacrosse",
    title: "Lacrosse",
    desc: "Playing from middle school through the Carleton Ravens, and GroveStrings, custom lacrosse stick designs and stringing in Greenwich, Connecticut."
  },
  "about": {
    step: "05 // Designer Profile",
    title: "About & Contact",
    desc: "Industrial design study at Carleton University, experience, and contact."
  }
};

const HABITAT_BASKETS_SECTIONS = window.HABITAT_BASKETS_SECTIONS;
if (!Array.isArray(HABITAT_BASKETS_SECTIONS) || HABITAT_BASKETS_SECTIONS.length !== 10) {
  throw new Error("Habitat Baskets case study data did not load correctly.");
}

const CARLETON_LACROSSE_SITE = {
  subtitle: "Men's lacrosse team website",
  summary: [
    "carletonlacrosse.ca is the official website of the Carleton Ravens Men's Lacrosse club, which competes in the CUFLA East Division. I designed and built it as a single, fast, mobile-friendly site that gives players, recruits, families and fans one place to find everything about the team. It was prototyped in Figma Make and is published on GitHub Pages at www.carletonlacrosse.ca.",
    "The live site is embedded below. Scroll and click through it exactly as a visitor would."
  ],
  demo: {
    src: "https://www.carletonlacrosse.ca",
    title: "carletonlacrosse.ca live website",
    address: "www.carletonlacrosse.ca",
    label: "Live Website",
    hint: "this is the real, running site. Scroll and click through it to explore."
  },
  features: {
    heading: "Features",
    items: [
      ["Home page with photo slideshow", "The top of the site shows action photos from games. The pictures rotate on their own, like a slideshow, so the page always feels fresh."],
      ["Six tabs", "Overview, Roster, Stats, Schedule, Staff and Recruiting. Tapping a tab swaps the content instantly without reloading the page, like flipping between pages of a binder."],
      ["Overview", "Tells the story of the program (founded in 1986), shows quick facts like the number of games and weekly practices, and has shortcut buttons to join the team or see the season."],
      ["Roster", "A list of every player and their jersey number. It pulls from the league's official stats website (Gamesheet), so when the league changes something, the site follows."],
      ["Stats", "Team record, goals scored and allowed, and a table of every player's goals, assists and points. Tap a column heading like Goals or Points to sort the table. Goalie numbers are shown separately."],
      ["Schedule", "Every game with the date, opponent, home or away, the result or start time, and the location. Beside it is the team's Google Calendar showing practices and travel."],
      ["Staff", "Photos, roles and email addresses for the coaches and team staff, plus a general contact email."],
      ["Recruiting form", "Prospective players fill out a short form (name, position, height, highlight link and more). When they press submit, the info is sent to a Google Sheet the coaches read. The form only allows one submission per browser to prevent duplicates."],
      ["Quick-link buttons", "Icons over the photo link to the team's Instagram, the Google Calendar and the Carleton giving page for donations."],
      ["Updates itself", "A robot (a scheduled GitHub job) visits the league's stats site every 30 minutes, copies the newest roster, stats and schedule, and republishes the website. Nobody has to edit it by hand."],
      ["Works on phones and is findable", "The layout adjusts to phone, tablet or computer screens, and the site includes the extra files search engines like Google use to find and list it."]
    ]
  }
};

const CARLETON_LACROSSE_GALLERY_IMAGE = "assets/Personal/carletonlacrosse.ca/HERO.webp";

const FOOTWEAR_STYLES = [
  ["Aster", 6],
  ["Beacon", 4],
  ["Cinder", 3],
  ["Dapple", 4],
  ["Ember", 4],
  ["Fable", 7],
  ["Grove", 5],
  ["Harbor", 12],
  ["Indigo", 4],
  ["Juniper", 2],
  ["Kestrel", 5],
  ["Lantern", 8],
  ["Morrow", 1],
  ["Nimbus", 1],
  ["Orbit", 3],
  ["Pebble", 4],
  ["Quartz", 1],
  ["Raven", 1],
  ["Solstice", 1],
  ["Thistle", 1],
  ["Umber", 5]
];

const FOOTWEAR_COMPARISONS = {
  Aster: {
    realistic: "assets/Footwear/Aster/aster-01.webp",
    artwork: "assets/Footwear/Aster/aster-02.webp",
    placement: [5.3, 13.44, 89.3],
    blurRegions: [[40.8, 37.4, 14, 26.8], [38.8, 13.8, 4.5, 8], [7.8, 31.8, 5, 7]]
  },
  Juniper: {
    realistic: "assets/Footwear/Juniper/juniper-01.webp",
    artwork: "assets/Footwear/Juniper/juniper-vector.png",
    artworkBackground: "#fff",
    placement: [-0.06, 6.02, 102.2],
    blurRegions: [[45.8, 35, 13.6, 19], [42.7, 16.7, 5.6, 5.6], [9.8, 30.7, 6.8, 10.7]]
  },
  Yarrow: {
    realistic: "assets/Footwear/Yarrow/yarrow-01.jpg",
    artwork: "assets/Footwear/Yarrow/yarrow-vector.png",
    placement: [1.8, 16.7, 96.4],
    blurRegions: [[41.6, 39.2, 14, 26.2], [5.2, 24.7, 6.6, 15]]
  },
  Zephyr: {
    realistic: "assets/Footwear/Zephyr/zephyr-02.png",
    artwork: "assets/Footwear/Zephyr/zephyr-vector.png",
    placement: [4.2, 15.4, 91.6],
    blurRegions: [[43.7, 33, 12.1, 11.7], [8.4, 25.4, 7.2, 13], [36.8, 15.7, 9, 13.1]]
  },
  Aspen: {
    realistic: "assets/Footwear/Aspen/aspen-02.png",
    artwork: "assets/Footwear/Aspen/aspen-vector.png",
    placement: [1.2, 12.9, 97],
    blurRegions: [[40.8, 32.4, 13, 18.3]]
  }
};

const FOOTWEAR_PROJECTS = FOOTWEAR_STYLES.map(([codename, imageCount]) => {
  const slug = codename.toLowerCase();
  const gallery = Array.from({ length: imageCount }, (_, index) =>
    `assets/Footwear/${codename}/${slug}-${String(index + 1).padStart(2, "0")}.webp`
  ).filter((_, index) => codename !== "Harbor" || index < 6 || index >= 10);
  const thumb = gallery[0];
  const comparison = FOOTWEAR_COMPARISONS[codename];
  return {
    id: `footwear-${slug}`,
    category: "footwear",
    title: `Style ${codename}`,
    subtitle: "Footwear style gallery",
    specCode: "STYLE ARCHIVE",
    summary: [],
    boards: [],
    thumb,
    gallery: comparison ? gallery.filter(image => image !== comparison.realistic && image !== comparison.artwork) : gallery,
    comparison
  };
});

const FINAL_RENDER_PROJECTS = [
  {
    id: "footwear-vale",
    title: "Style Vale",
    gallery: [
      "assets/Footwear/Vale/vale-01.jpg",
      "assets/Footwear/Vale/vale-02.jpg"
    ]
  },
  {
    id: "footwear-wren",
    title: "Style Wren",
    gallery: [
      "assets/Footwear/Wren/wren-01.jpg",
      "assets/Footwear/Wren/wren-02.jpg"
    ]
  },
  {
    id: "footwear-yarrow",
    title: "Style Yarrow",
    thumb: "assets/Footwear/Yarrow/yarrow-01.jpg",
    gallery: [
      "assets/Footwear/Yarrow/yarrow-vector.png",
      "assets/Footwear/Yarrow/yarrow-01.jpg",
      "assets/Footwear/Yarrow/yarrow-02.jpg"
    ]
  },
  {
    id: "footwear-zephyr",
    title: "Style Zephyr",
    thumb: "assets/Footwear/Zephyr/zephyr-02.png",
    gallery: [
      "assets/Footwear/Zephyr/zephyr-vector.png",
      "assets/Footwear/Zephyr/zephyr-01.jpg",
      "assets/Footwear/Zephyr/zephyr-02.png",
      "assets/Footwear/Zephyr/zephyr-03.jpg",
      "assets/Footwear/Zephyr/zephyr-04.jpg"
    ]
  },
  {
    id: "footwear-aspen",
    title: "Style Aspen",
    thumb: "assets/Footwear/Aspen/aspen-01.jpg",
    gallery: [
      "assets/Footwear/Aspen/aspen-vector.png",
      "assets/Footwear/Aspen/aspen-02.png",
      "assets/Footwear/Aspen/aspen-01.jpg",
      "assets/Footwear/Aspen/aspen-03.jpg",
      "assets/Footwear/Aspen/aspen-04.jpg"
    ]
  }
].map(({ id, title, gallery, thumb = gallery[0] }) => {
  const comparison = FOOTWEAR_COMPARISONS[title.replace("Style ", "")];
  return {
    id,
    category: "footwear",
    title,
    subtitle: "Footwear style gallery",
    specCode: "STYLE ARCHIVE",
    summary: [],
    boards: [],
    thumb,
    gallery: comparison ? gallery.filter(image => image !== comparison.realistic && image !== comparison.artwork) : gallery,
    comparison
  };
});

const FOOTWEAR_LOGO_BLURS = {
  "assets/Footwear/Aster/aster-01.webp": [[41, 38, 13, 26], [39, 14, 4, 7], [8, 32, 4.5, 6]],
  "assets/Footwear/Aster/aster-02.webp": [[40, 33, 15, 34], [38, 3, 4, 8], [3.5, 26, 4.5, 8]],
  "assets/Footwear/Aster/aster-03.webp": [[41, 38, 13, 26], [39, 14, 4, 7], [8, 32, 4.5, 6]],
  "assets/Footwear/Aster/aster-04.webp": [[41, 38, 13, 26], [39, 14, 4, 7], [8, 32, 4.5, 6]],
  "assets/Footwear/Aster/aster-05.webp": [[41.5, 38, 13.5, 26], [39, 13, 4, 8], [8, 32, 4.5, 6]],
  "assets/Footwear/Aster/aster-06.webp": [[41, 38, 13.5, 26], [39, 14, 4, 7], [8, 32, 4.5, 6]],
  "assets/Footwear/Beacon/beacon-01.webp": [[47, 41, 12, 14], [41, 18, 5, 6], [2, 29, 7, 14]],
  "assets/Footwear/Beacon/beacon-02.webp": [[47, 41, 12, 14], [41, 18, 5, 6], [2, 29, 7, 14]],
  "assets/Footwear/Beacon/beacon-03.webp": [[47, 41, 12, 14], [41, 18, 5, 6], [2, 29, 7, 14]],
  "assets/Footwear/Beacon/beacon-04.webp": [[47, 41, 12, 14], [41, 18, 5, 6], [2, 29, 7, 14]],
  "assets/Footwear/Cinder/cinder-01.webp": [[4, 32, 5, 12]],
  "assets/Footwear/Cinder/cinder-02.webp": [[4, 32, 5, 12]],
  "assets/Footwear/Cinder/cinder-03.webp": [[4, 32, 5, 12]],
  "assets/Footwear/Dapple/dapple-01.webp": [[46, 35, 10, 11], [37, 16, 5, 7]],
  "assets/Footwear/Dapple/dapple-02.webp": [[46, 35, 10, 11], [37, 16, 5, 7]],
  "assets/Footwear/Dapple/dapple-03.webp": [[46, 35, 10, 11], [37, 16, 5, 7]],
  "assets/Footwear/Dapple/dapple-04.webp": [[46, 35, 10, 11], [37, 16, 5, 7]],
  "assets/Footwear/Ember/ember-01.webp": [[44.5, 47, 10, 9]],
  "assets/Footwear/Ember/ember-02.webp": [[44.5, 47, 10, 9]],
  "assets/Footwear/Ember/ember-03.webp": [[44.5, 47, 10, 9]],
  "assets/Footwear/Ember/ember-04.webp": [[44.5, 47, 10, 9]],
  "assets/Footwear/Fable/fable-01.webp": [[43, 74, 12, 6], [37, 15, 5, 7]],
  "assets/Footwear/Fable/fable-02.webp": [[43, 74, 12, 6], [37, 15, 5, 7]],
  "assets/Footwear/Fable/fable-03.webp": [[43, 74, 12, 6], [37, 15, 5, 7]],
  "assets/Footwear/Fable/fable-04.webp": [[43, 74, 12, 6], [37, 15, 5, 7]],
  "assets/Footwear/Fable/fable-05.webp": [[43, 74, 12, 6], [37, 15, 5, 7]],
  "assets/Footwear/Fable/fable-06.webp": [[43, 74, 12, 6], [37, 15, 5, 7]],
  "assets/Footwear/Fable/fable-07.webp": [[43, 74, 12, 6], [37, 14, 9, 10]],
  "assets/Footwear/Grove/grove-01.webp": [[43, 70, 12, 6], [35, 20, 5, 7], [5, 35, 5, 15]],
  "assets/Footwear/Grove/grove-02.webp": [[43, 70, 12, 6], [35, 20, 5, 7], [5, 35, 5, 15]],
  "assets/Footwear/Grove/grove-03.webp": [[43, 70, 12, 6], [35, 20, 5, 7], [5, 35, 5, 15]],
  "assets/Footwear/Grove/grove-04.webp": [[43, 70, 12, 6], [35, 20, 5, 7], [5, 35, 5, 15]],
  "assets/Footwear/Grove/grove-05.webp": [[43, 70, 12, 6], [35, 20, 5, 7], [5, 35, 5, 15]],
  "assets/Footwear/Harbor/harbor-01.webp": [[39, 20, 6, 11], [3, 36, 4, 7]],
  "assets/Footwear/Harbor/harbor-02.webp": [[39, 20, 6, 11], [3, 36, 4, 7]],
  "assets/Footwear/Harbor/harbor-03.webp": [[39, 20, 6, 11], [3, 36, 4, 7]],
  "assets/Footwear/Harbor/harbor-04.webp": [[39, 20, 6, 11], [3, 36, 4, 7]],
  "assets/Footwear/Harbor/harbor-05.webp": [[39, 20, 6, 11], [3, 36, 4, 7]],
  "assets/Footwear/Harbor/harbor-06.webp": [[39, 20, 6, 11], [3, 36, 4, 7]],
  "assets/Footwear/Harbor/harbor-11.webp": [],
  "assets/Footwear/Harbor/harbor-12.webp": [],
  "assets/Footwear/Indigo/indigo-01.webp": [[45, 45, 13, 22], [37, 8, 7, 10], [11, 40, 4, 11]],
  "assets/Footwear/Indigo/indigo-02.webp": [[45, 45, 13, 22], [37, 8, 7, 10], [11, 40, 4, 11]],
  "assets/Footwear/Indigo/indigo-03.webp": [[45, 45, 13, 22], [37, 8, 7, 10], [11, 40, 4, 11]],
  "assets/Footwear/Indigo/indigo-04.webp": [[45, 45, 13, 22], [11, 40, 4, 11]],
  "assets/Footwear/Juniper/juniper-vector.png": [[46, 33, 11, 13, 18], [10, 28, 6, 8]],
  "assets/Footwear/Juniper/juniper-01.webp": [[47, 38, 11, 13], [43, 17, 5, 5], [11, 31, 5, 9]],
  "assets/Footwear/Juniper/juniper-02.webp": [[47, 40, 11, 12], [43, 15, 4, 8], [11, 33, 5, 7]],
  "assets/Footwear/Kestrel/kestrel-01.webp": [[50, 29, 11, 13]],
  "assets/Footwear/Kestrel/kestrel-02.webp": [[50, 29, 11, 13]],
  "assets/Footwear/Kestrel/kestrel-03.webp": [[50, 29, 11, 13]],
  "assets/Footwear/Kestrel/kestrel-04.webp": [[50, 29, 11, 13]],
  "assets/Footwear/Kestrel/kestrel-05.webp": [[50, 29, 11, 13]],
  "assets/Footwear/Lantern/lantern-01.webp": [[39, 18, 4, 5]],
  "assets/Footwear/Lantern/lantern-02.webp": [[39, 18, 4, 5]],
  "assets/Footwear/Lantern/lantern-03.webp": [],
  "assets/Footwear/Lantern/lantern-04.webp": [],
  "assets/Footwear/Lantern/lantern-05.webp": [[39, 19, 3, 5]],
  "assets/Footwear/Lantern/lantern-06.webp": [],
  "assets/Footwear/Lantern/lantern-07.webp": [[33, 41, 5, 6, 40]],
  "assets/Footwear/Lantern/lantern-08.webp": [[33, 41, 5, 6, 40]],
  "assets/Footwear/Morrow/morrow-01.webp": [[7, 30, 4, 8], [50, 48, 8, 6]],
  "assets/Footwear/Orbit/orbit-01.webp": [[7, 19, 4, 11]],
  "assets/Footwear/Orbit/orbit-02.webp": [[8, 17, 4, 12]],
  "assets/Footwear/Orbit/orbit-03.webp": [[4, 33, 5, 10]],
  "assets/Footwear/Pebble/pebble-01.webp": [[53, 21, 8, 12]],
  "assets/Footwear/Pebble/pebble-02.webp": [[53, 19, 9, 10]],
  "assets/Footwear/Pebble/pebble-03.webp": [[53, 22, 8, 10]],
  "assets/Footwear/Pebble/pebble-04.webp": [[40, 34, 10, 10], [43, 19, 4, 7]],
  "assets/Footwear/Quartz/quartz-01.webp": [[40, 40, 11, 10]],
  "assets/Footwear/Raven/raven-01.webp": [[40, 42, 15, 27], [36, 15, 6, 9], [8, 30, 6, 9]],
  "assets/Footwear/Solstice/solstice-01.webp": [[44, 44, 9, 15], [39, 20, 5, 7], [7, 36, 4, 8]],
  "assets/Footwear/Thistle/thistle-01.webp": [[47, 41, 12, 14], [41, 18, 5, 6], [2, 29, 7, 14]],
  "assets/Footwear/Nimbus/nimbus-01.webp": [[51, 43, 4.8, 7]],
  "assets/Footwear/Vale/vale-01.jpg": [[44.15, 43.5, 4.7, 21, 30], [8, 32, 4, 8], [38, 20, 4, 7]],
  "assets/Footwear/Vale/vale-02.jpg": [[44.15, 43.5, 4.7, 21, 30], [8, 32, 4, 8], [38, 20, 4, 7]],
  "assets/Footwear/Wren/wren-01.jpg": [[44.15, 43.5, 4.7, 21, 30], [8, 32, 4, 8], [38, 19, 4.5, 8]],
  "assets/Footwear/Wren/wren-02.jpg": [[44.15, 43.5, 4.7, 21, 30], [8, 32, 4, 8], [39, 19, 4, 8]],
  "assets/Footwear/Yarrow/yarrow-vector.png": [[44, 36, 9, 29, 30], [4, 16, 6, 16]],
  "assets/Footwear/Yarrow/yarrow-01.jpg": [[45.9, 40.5, 4.7, 23, 30], [5.5, 25, 4.5, 9]],
  "assets/Footwear/Yarrow/yarrow-02.jpg": [[45.9, 40.5, 4.7, 23, 30], [5.5, 25, 4.5, 9]],
  "assets/Footwear/Zephyr/zephyr-vector.png": [[44, 26, 12, 16], [5, 15, 7, 18], [36, 1, 9, 18]],
  "assets/Footwear/Zephyr/zephyr-01.jpg": [[44.75, 37.75, 9.5, 4.5, 18], [10, 28, 3.5, 9], [40, 16, 4.5, 8]],
  "assets/Footwear/Zephyr/zephyr-02.png": [[44.25, 36.75, 9.5, 4.5, 18], [9, 27, 4, 9], [39, 16, 5, 9]],
  "assets/Footwear/Zephyr/zephyr-03.jpg": [[44.25, 36.75, 9.5, 4.5, 18], [9, 27, 4, 9], [39, 16, 5, 9]],
  "assets/Footwear/Zephyr/zephyr-04.jpg": [[44.75, 36.75, 9.5, 4.5, 18], [9, 27, 4, 9], [39, 16, 5, 9]],
  "assets/Footwear/Aspen/aspen-vector.png": [[42, 31, 11, 16, 20]],
  "assets/Footwear/Aspen/aspen-01.jpg": [[42.5, 39.5, 10, 4, 19]],
  "assets/Footwear/Aspen/aspen-02.png": [[42.5, 39.5, 10, 4, 19]],
  "assets/Footwear/Aspen/aspen-03.jpg": [[42.5, 39.5, 10, 4, 19]],
  "assets/Footwear/Aspen/aspen-04.jpg": [[42.5, 39.5, 10, 4, 19]]
};

function renderFootwearLogoBlurs(imageSrc, regions = FOOTWEAR_LOGO_BLURS[imageSrc] || []) {
  return regions.map(([left, top, width, height, angle = 0]) =>
    `<span class="shoe-logo-blur" aria-hidden="true" style="--blur-left:${left}%;--blur-top:${top}%;--blur-width:${width}%;--blur-height:${height}%;--blur-angle:${angle}deg"></span>`
  ).join("");
}

document.querySelectorAll(".home-card-footwear-frame").forEach(frame => {
  const image = frame.querySelector("img");
  frame.insertAdjacentHTML("beforeend", renderFootwearLogoBlurs(image.getAttribute("src")));
  sizeFootwearImage(frame);
  frame.classList.add("is-ready");
});

function sizeFootwearImage(frame) {
  const image = frame.querySelector("img");
  const setRatio = () => {
    if (image.naturalWidth && image.naturalHeight) {
      frame.style.setProperty("--image-ratio", image.naturalWidth / image.naturalHeight);
    }
  };
  image.addEventListener("load", setRatio, { once: true });
  if (image.complete) setRatio();
}

const ALL_FOOTWEAR_PROJECTS = [...FOOTWEAR_PROJECTS, ...FINAL_RENDER_PROJECTS];

const PROJECTS = [
  {
    id: "footwear-mff-assignment",
    category: "footwear",
    title: "MFF Assignment",
    subtitle: "Footwear assignment PDF",
    specCode: "ASSIGNMENT",
    thumb: "assets/Footwear/MFF-Assignment/mff-assignment-page-01.webp",
    summary: [],
    boards: Array.from({ length: 4 }, (_, index) =>
      `assets/Footwear/MFF-Assignment/mff-assignment-page-${String(index + 1).padStart(2, "0")}.webp`
    ),
    documents: [
      { label: "Open assignment PDF in a new tab", src: "assets/Footwear/MFF-Assignment.pdf" }
    ]
  },
  ...ALL_FOOTWEAR_PROJECTS.filter(project => project.comparison),
  ...ALL_FOOTWEAR_PROJECTS.filter(project => !project.comparison),
  {
    id: "habitat-baskets",
    category: "industrial-design",
    title: "Tiered Habitat Baskets",
    subtitle: "Community Driven Fish Habitation",
    specCode: "CAPSTONE PROJECT",
    thumb: "assets/School/Habitat-Baskets/img-01-hero-prototype.jpg",
    summary: [],
    boards: [],
    caseStudySections: HABITAT_BASKETS_SECTIONS,
    processVideo: {
      src: "assets/School/Habitat-Baskets/habitat-baskets-build-timelapse.mp4",
      title: "Timelapse of the second Habitat Baskets prototype build",
      caption: "Timelapse of the second prototype being assembled.",
      poster: "assets/School/Habitat-Baskets/img-06-s4-full-stack.jpg"
    },
    demo: {
      src: "https://wwgrove.github.io/Habitat-Maker-Prototype/",
      title: "Structure Maker, Habitat Maker Prototype live website",
      address: "wwgrove.github.io/Habitat-Maker-Prototype",
      label: "Live Tool"
    }
  },
  {
    id: "rrcrc-connection",
    category: "industrial-design",
    title: "RRCRC Connection",
    subtitle: "IDES3302B Projects IIB (STU) Winter 2026",
    specCode: "SCHOOL PROJECT",
    thumb: "assets/School/RRCRC Connection/ThumbnailPictureRRCRC.webp",
    summary: [
      "Field research at the Rideau-Rockcliffe Community Resource Centre (CRCRR) revealed that key facilities like the Multi-Use Theatre Hub (MUTH) were significantly underutilized due to low visibility, fragmented web navigation, and a high-friction booking process. Rather than building an isolated site for a single room, the project pivoted to a scalable, low-budget digital extension for the entire community center that lowers the barrier to entry and maximizes local engagement.",
      "CRCRR Connection serves as a centralized digital hub where residents can seamlessly discover spaces, join local groups, and register for community events. Featuring a persistent navigation menu and a unified directory, the platform replaces cumbersome, multi-channel registration steps with a single, intuitive interface tailored for an inclusive demographic—from older adults and newcomers to Canada to digital natives."
    ],
    video: {
      src: "https://player.vimeo.com/video/1237430161?badge=0&autopause=0&player_id=0&app_id=58479",
      title: "RRCRC Connection video"
    },
    demo: {
      src: "https://xd.adobe.com/embed/d482f135-2f08-41e9-8c1a-e0bf56cad81f-81d1/?fullscreen&hints=off",
      title: "RRCRC Connection Adobe XD live demo"
    },
    boards: ["assets/School/RRCRC Connection/rrcrc-board-1.webp"]
  },
  {
    id: "ikuyo",
    category: "industrial-design",
    title: "Ikuyo",
    subtitle: "Compact stovetop steamer",
    specCode: "SCHOOL PROJECT",
    thumb: "assets/School/IKUYO/ikuyo-board-1.webp",
    summary: [
      "New cooks in small kitchens often feel intimidated by hot cookware, steam, and multi-step setups. Cramped drawers limit what can be stored, and many steaming products leak steam, heat up unpredictably, and are awkward to handle, which leads to hesitation and unsafe habits.",
      "Ikuyo is a compact, large-capacity stovetop steamer for beginner cooks. It collapses into a single nested unit for easy storage and expands into multi-tiered baskets for steaming a full meal. Co-moulded gaskets prevent steam leakage and temperature fluctuation, heat-safe silicone grips reduce the risk of burns, and smooth interior surfaces make cleanup fast."
    ],
    tools: "PCTG co-polyester baskets, 304 stainless steel pot and lid ring, tempered borosilicate glass lid, food-grade silicone grips and gaskets",
    model: {
      src: "assets/School/IKUYO/ikuyo.glb",
      poster: "assets/School/IKUYO/ikuyo-board-1.webp",
      label: "Interactive 3D Model",
      finish: "ikuyo"
    },
    boards: Array.from({ length: 8 }, (_, i) => `assets/School/IKUYO/ikuyo-board-${i + 1}.webp`),
    documents: [
      { label: "Presentation Boards (PDF)", src: "assets/School/IKUYO/IKUYOFINALBOARDS.pdf" }
    ],
    books: [
      {
        label: "Process Booklet",
        aspect: "612 / 396",
        pdf: "assets/School/IKUYO/IKUYOPROCESSBOOKFINAL - Reduced.pdf",
        pages: Array.from({ length: 25 }, (_, i) => `assets/School/IKUYO/ikuyo-process-${String(i + 1).padStart(2, "0")}.webp`)
      }
    ]
  },
  {
    id: "armor-core",
    category: "industrial-design",
    title: "Armor-Core",
    subtitle: "Zippo ArmorCore tactical helmet",
    specCode: "SCHOOL PROJECT",
    thumb: "assets/School/Armor-Core/armor-core-board-1.webp",
    summary: [
      "ArmorCore extends the Zippo brand into a tactical helmet. The design carries the timeless, strong-edged look of the original windproof lighter, and the ear ventilation holes echo the signature holes found throughout Zippo products.",
      "The form was developed through sketching, CAD surfacing with section views, and a final clay model. The helmet is finished with the Zippo mark of authenticity as a stamped detail, reflecting the lifetime guarantee."
    ],
    tools: "UHMWPE panel shell, memory EVA foam pads, adjustable strap and chin cup, clay modelling",
    boards: Array.from({ length: 5 }, (_, i) => `assets/School/Armor-Core/armor-core-board-${i + 1}.webp`),
    documents: [
      { label: "Final Boards (PDF)", src: "assets/School/Armor-Core/Zippo Helmet Boards - Reduced.pdf" }
    ]
  },
  {
    id: "torus",
    category: "industrial-design",
    title: "Torus",
    subtitle: "Ambient table lamp",
    specCode: "SCHOOL PROJECT",
    thumb: "assets/School/Torus/RenderHero.webp",
    summary: "Project details and presentation materials will be added here.",
    model: {
      src: "assets/School/Torus/torus.glb",
      poster: "assets/School/Torus/RenderHero.webp",
      label: "Interactive 3D Model"
    },
    boards: [],
    books: [
      {
        label: "Presentation Boards",
        aspect: "792 / 612",
        pdf: "assets/School/Torus/LabP1 - Torus - PG-JR-JS-WW.pdf",
        pages: Array.from({ length: 10 }, (_, i) => `assets/School/Torus/torus-board-${String(i + 1).padStart(2, "0")}.webp`)
      }
    ]
  },
  {
    id: "school-project-2",
    category: "industrial-design",
    title: "Keystone",
    subtitle: "Sculptural wine rack",
    specCode: "SCHOOL PROJECT",
    thumb: "assets/School/Keystone/DoisedMoneyshot.webp",
    summary: "Keystone is a sculptural wine rack designed to hold up to six bottles. Intersecting arches distribute their weight to the outer edges, creating a stable structure that also serves as a visual centerpiece when not in use.",
    model: {
      src: "assets/School/Keystone/keystone.glb",
      poster: "assets/School/Keystone/DoisedMoneyshot.webp",
      label: "Interactive 3D Model",
      finish: "orange-plastic"
    },
    boards: Array.from({ length: 5 }, (_, i) => `assets/School/Keystone/keystone-board-${i + 1}.webp`),
    documents: [
      { label: "Presentation Boards (PDF)", src: "assets/School/Keystone/KeystoneBoards.pdf" }
    ]
  },
  {
    id: "school-project-3",
    category: "industrial-design",
    title: "Worm at the Disco",
    subtitle: "Hand-cranked dancing automaton",
    specCode: "SCHOOL PROJECT",
    thumb: "assets/School/Worm at the Disco/worm-gallery.webp",
    summary: [
      "Worm at the Disco is a 3D-printed and laser-cut automaton inspired by the worm dance. Turning the handle makes the figure dance while the disco ball spins, transforming a simple rotation into a playful performance.",
      "The mechanism evolved from an initial push-rod and lobe-cam prototype to circular cams and gears that drive the axles and create smoother movement."
    ],
    heroVideo: {
      src: "assets/School/Worm at the Disco/GIZMO_1_1.mp4",
      poster: "assets/School/Worm at the Disco/worm-gallery.webp",
      title: "Worm at the Disco automaton in motion"
    },
    animatedModel: {
      src: "assets/School/Worm at the Disco/gizmo.glb",
      poster: "assets/School/Worm at the Disco/worm-gallery.webp"
    },
    videoAfterBoards: true,
    boards: Array.from({ length: 2 }, (_, i) => `assets/School/Worm at the Disco/worm-board-${i + 1}.webp`),
    documents: [
      { label: "Presentation Boards (PDF)", src: "assets/School/Worm at the Disco/WormAtTheDiscoFinalBoards.pdf" }
    ]
  },
  {
    id: "school-project-4",
    category: "industrial-design",
    title: "Concepts (various concepts)",
    subtitle: "School project",
    specCode: "SCHOOL PROJECT",
    summary: "Project details and presentation materials will be added here.",
    isConcept: true,
    boards: []
  },
  {
    id: "hoode",
    category: "personal",
    title: "Hoode",
    subtitle: "Jointed fishing lure concept",
    specCode: "PERSONAL PROJECT",
    thumb: "assets/Personal/Hoode/hoode-board-1.webp",
    summary: [
      "Hoode is a self-directed jointed swimbait concept for bass fishing. Two articulated body sections let the lure swim with a lifelike side-to-side action, and the hardware is arranged to keep the hooks clear of the body.",
      "The concept was modelled in CAD and rendered in context, shown here alongside a largemouth bass in its habitat."
    ],
    boards: Array.from({ length: 4 }, (_, i) => `assets/Personal/Hoode/hoode-board-${i + 1}.webp`)
  },
  ...["carletonlacrosse.ca", "Carleton Lacrosse Helmet Decals", "Lacrosse Stick Rack"]
    .map((title, index) => ({
      id: `personal-project-${index + 2}`,
      category: "personal",
      title,
      subtitle: "Personal project",
      specCode: "PERSONAL PROJECT",
      summary: "Project details and presentation materials will be added here.",
      boards: [],
      ...(title === "carletonlacrosse.ca" && {
        ...CARLETON_LACROSSE_SITE,
        thumb: CARLETON_LACROSSE_GALLERY_IMAGE,
        boards: [CARLETON_LACROSSE_GALLERY_IMAGE]
      }),
      ...(title === "Lacrosse Stick Rack" && {
        thumb: "assets/Personal/Lacrosse Stick Rack/stick-rack-hero.jpg",
        inProgress: true
      })
    }))
    .filter(project => project.title !== "Carleton Lacrosse Helmet Decals")
];

const LACROSSE_EXPERIENCE = [
  { name: "Lax.com", logo: "assets/Lacrosse/experience-logos/lax-com.png" },
  { name: "Lacrosse Unlimited", logo: "assets/Lacrosse/experience-logos/lacrosse-unlimited.png" },
  { name: "Greenwich Youth Lacrosse", logo: "assets/Lacrosse/experience-logos/greenwich-youth.png" },
  { name: "Lax Factory", logo: "assets/Lacrosse/experience-logos/lax-factory.png" },
  { name: "Carleton Men's Lacrosse", logo: "assets/Lacrosse/experience-logos/carleton.png" },
  { name: "GCDS Varsity Lacrosse", logo: "assets/Lacrosse/experience-logos/gcds.png" }
];

const gridEl = document.getElementById("projectGrid");
const homeEl = document.getElementById("homePage");
const aboutEl = document.getElementById("aboutPage");
const lacrosseEl = document.getElementById("lacrossePage");
const schoolProjectTabs = document.getElementById("schoolProjectTabs");
const bannerEl = document.getElementById("categoryBanner");
const stepTagEl = document.getElementById("pageStepTag");
const titleEl = document.getElementById("pageTitle");
const descEl = document.getElementById("pageDescription");
const navTabs = document.querySelectorAll(".nav-tab");

const modal = document.getElementById("projectModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalIntro = document.getElementById("modalIntro");
const modalBoards = document.getElementById("modalBoards");
const closeModalBtn = document.getElementById("closeModalBtn");
const lacrosseExperience = document.getElementById("lacrosseExperience");
let activeSchoolFilter = "projects";

function scrollToPageTarget(pageKey) {
  if (pageKey === "contact") {
    const contact = document.getElementById("contact");
    if (contact) requestAnimationFrame(() => contact.scrollIntoView({ block: "start" }));
    return;
  }
  if (pageKey === "work") {
    const work = document.getElementById("work");
    if (work) requestAnimationFrame(() => work.scrollIntoView({ block: "start" }));
    return;
  }
  window.scrollTo(0, 0);
}

function renderPage(pageKey) {
  const requested = (pageKey === "contact" || pageKey === "work" || CATEGORIES[pageKey]) ? pageKey : "home";
  const activeKey = requested === "contact" ? "about" : (requested === "work" ? "home" : requested);
  const meta = CATEGORIES[activeKey];

  navTabs.forEach(tab => {
    tab.classList.toggle("active", tab.dataset.page === activeKey);
  });

  homeEl.classList.toggle("hidden", activeKey !== "home");

  if (activeKey === "home" || activeKey === "about" || activeKey === "lacrosse") {
    schoolProjectTabs.classList.add("hidden");
    bannerEl.classList.add("hidden");
    gridEl.classList.add("hidden");
    aboutEl.classList.toggle("hidden", activeKey !== "about");
    lacrosseEl.classList.toggle("hidden", activeKey !== "lacrosse");
    if (activeKey === "lacrosse") renderLacrossePage();
    scrollToPageTarget(requested);
    return;
  }

  aboutEl.classList.add("hidden");
  lacrosseEl.classList.add("hidden");
  schoolProjectTabs.classList.toggle("hidden", activeKey !== "industrial-design");
  bannerEl.classList.remove("hidden");
  gridEl.classList.remove("hidden");

  stepTagEl.textContent = meta.step;
  titleEl.textContent = meta.title;
  descEl.textContent = meta.desc;
  scrollToPageTarget(requested);

  gridEl.innerHTML = "";
  const items = PROJECTS.filter(p => p.category === activeKey &&
    (activeKey !== "industrial-design" ||
      (activeSchoolFilter === "concepts" ? p.isConcept : !p.isConcept)));

  items.forEach(project => {
    const card = document.createElement(project.inProgress ? "article" : "a");
    const interactions = [
      project.comparison && "Image reveal",
      (project.model || project.animatedModel) && "3D model",
      project.demo && "Web preview"
    ].filter(Boolean);
    card.className = "artboard-card";
    card.dataset.category = project.category;
    if (project.inProgress) {
      card.tabIndex = 0;
    } else {
      const url = new URL(window.location.href);
      url.search = "";
      url.searchParams.set("project", project.id);
      url.hash = "";
      card.href = `${url.pathname}${url.search}`;
    }
    card.innerHTML = `
      <div class="artboard-stage">
        <span class="corner-tag top-left">Will Wingrove</span>
        ${project.thumb
          ? project.category === "footwear"
            ? `<div class="footwear-card-frame"><img src="${project.thumb}" alt="${project.title}" loading="lazy" decoding="async">${renderFootwearLogoBlurs(project.thumb)}</div>`
            : `<img src="${project.thumb}" alt="${project.title}" class="artboard-img" loading="lazy" decoding="async">`
          : `<div class="project-placeholder" aria-hidden="true">${project.title}</div>`}
        <span class="corner-tag bottom-right">${project.specCode}</span>
        ${!project.inProgress && interactions.length ? `<span class="card-interaction-cue">Interactive: ${interactions.join(" + ")}</span>` : ""}
      </div>
      <div class="card-footer">
        <div>
          <h2 class="card-title">${project.title}</h2>
          <p class="card-subtitle">${project.subtitle}</p>
        </div>
        <span class="card-arrow">→</span>
      </div>
    `;

    const footwearFrame = card.querySelector(".footwear-card-frame");
    if (footwearFrame) sizeFootwearImage(footwearFrame);

    if (project.inProgress) {
      card.classList.add("in-progress");
      card.removeAttribute("tabindex");
      card.setAttribute("aria-disabled", "true");
      card.querySelector(".artboard-stage").insertAdjacentHTML("beforeend", '<span class="in-progress-overlay">In Progress</span>');
      card.querySelector(".card-arrow").remove();
      gridEl.appendChild(card);
      return;
    }

    gridEl.appendChild(card);
  });
}

let activeProject = null;

function appendCaseStudyText(target, text) {
  const linkPattern = /<a href="(https:\/\/[^"]+)">([^<]+)<\/a>/g;
  let offset = 0;
  let match;

  while ((match = linkPattern.exec(text))) {
    target.append(document.createTextNode(text.slice(offset, match.index)));
    const link = document.createElement("a");
    link.href = new URL(match[1]).href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "inline-link";
    link.textContent = match[2];
    target.append(link);
    offset = linkPattern.lastIndex;
  }

  target.append(document.createTextNode(text.slice(offset)));
}

function appendCaseStudyItem(container, item) {
  const values = Array.isArray(item.text) ? item.text : [item.text];

  if (item.role === "title" || item.role === "heading") {
    const headingTag = item.role === "title"
      ? "h1"
      : "h3";
    values.forEach(text => {
      const heading = document.createElement(headingTag);
      heading.textContent = text;
      if (item.role === "title") {
        heading.id = "habitat-case-study-title";
      } else if (item.key === "text-01-project-name") {
        heading.className = "case-study-project-name";
      }
      container.append(heading);
    });
    return;
  }

  if (item.role === "bullets" || item.role === "credits") {
    const list = document.createElement("ul");
    list.className = item.role === "credits" ? "case-study-credits" : "case-study-list";
    values.forEach(text => {
      const listItem = document.createElement("li");
      appendCaseStudyText(listItem, text);
      list.append(listItem);
    });
    container.append(list);
    return;
  }

  values.forEach(text => {
    const paragraph = document.createElement("p");
    if (item.role === "tagline") paragraph.className = "case-study-tagline";
    if (item.role === "note") paragraph.className = "case-study-note";
    appendCaseStudyText(paragraph, text);
    container.append(paragraph);
  });
}

function createCaseStudyGallery(images, modifier = "") {
  if (!images.length) return null;

  const gallery = document.createElement("div");
  gallery.className = `case-study-gallery ${modifier}`.trim();
  gallery.dataset.count = String(images.length);

  images.forEach(image => {
    const figure = document.createElement("figure");
    figure.className = "case-study-figure";
    const img = document.createElement("img");
    img.src = image.asset;
    img.alt = image.caption;
    img.width = image.width;
    img.height = image.height;
    img.decoding = "async";
    if (image.name !== "img-01-hero-prototype") img.loading = "lazy";
    const imageFrame = document.createElement("div");
    imageFrame.className = "case-study-image-frame";
    imageFrame.append(img);
    const caption = document.createElement("figcaption");
    caption.textContent = image.caption;
    figure.append(imageFrame, caption);
    gallery.append(figure);
  });

  return gallery;
}

function createHabitatMakerDemo(demo) {
  const container = document.createElement("div");
  container.className = "case-study-demo";

  const label = document.createElement("div");
  label.className = "demo-label";
  const badge = document.createElement("span");
  badge.className = "demo-badge";
  badge.textContent = demo.label;
  label.append(badge);

  const projectDemo = document.createElement("div");
  projectDemo.className = "project-demo";
  const chrome = document.createElement("div");
  chrome.className = "demo-browser-chrome";
  chrome.setAttribute("aria-hidden", "true");
  chrome.innerHTML = `
    <div class="demo-window-controls"><span></span><span></span><span></span></div>
    <div class="demo-address-bar"><span class="demo-address-icon">⌕</span><span></span></div>
    <span class="demo-browser-menu">⋮</span>`;
  chrome.querySelector(".demo-address-bar span:last-child").textContent = demo.address;

  const viewport = document.createElement("div");
  viewport.className = "project-demo-viewport";
  const iframe = document.createElement("iframe");
  iframe.src = demo.src;
  iframe.title = demo.title;
  iframe.loading = "lazy";
  iframe.allow = "fullscreen";
  iframe.allowFullscreen = true;
  viewport.append(iframe);
  projectDemo.append(chrome, viewport);

  const fallback = document.createElement("p");
  fallback.className = "case-study-demo-fallback";
  fallback.append(document.createTextNode("If the embed does not load, open "));
  const link = document.createElement("a");
  link.href = demo.src;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = demo.src;
  fallback.append(link, document.createTextNode("."));

  container.append(label, projectDemo, fallback);
  return container;
}

function createCaseStudyVideo(videoData) {
  const figure = document.createElement("figure");
  figure.className = "case-study-video";

  const video = document.createElement("video");
  video.controls = true;
  video.preload = "metadata";
  video.playsInline = true;
  video.poster = videoData.poster;
  video.setAttribute("aria-label", videoData.title);

  const source = document.createElement("source");
  source.src = videoData.src;
  source.type = "video/mp4";
  const fallback = document.createElement("p");
  fallback.append(document.createTextNode("Your browser does not support embedded video. "));
  const link = document.createElement("a");
  link.href = videoData.src;
  link.textContent = "Open the timelapse video";
  fallback.append(link);
  video.append(source, fallback);

  const caption = document.createElement("figcaption");
  caption.textContent = videoData.caption;
  figure.append(video, caption);
  return figure;
}

function createCaseStudySection(section, project) {
  const isHero = section.number === "01";
  const sectionElement = document.createElement("section");
  sectionElement.id = `section-${section.number}`;
  sectionElement.className = `case-study-section case-study-section--${section.number}`;

  if (isHero) {
    sectionElement.setAttribute("aria-labelledby", "habitat-section-heading-01");
    const layout = document.createElement("div");
    layout.className = "case-study-hero-layout";
    const copy = document.createElement("div");
    copy.className = "case-study-copy case-study-hero-copy";
    const titleItem = section.items.find(item => item.role === "title");
    if (titleItem) appendCaseStudyItem(copy, titleItem);
    const sectionHeading = document.createElement("h2");
    sectionHeading.id = "habitat-section-heading-01";
    sectionHeading.className = "case-study-hero-section-label";
    sectionHeading.textContent = section.title;
    copy.append(sectionHeading);
    const summary = document.createElement("p");
    summary.className = "case-study-summary";
    summary.textContent = section.summary;
    copy.append(summary);
    section.items
      .filter(item => item !== titleItem)
      .forEach(item => appendCaseStudyItem(copy, item));

    layout.append(copy, createCaseStudyGallery(section.images, "case-study-gallery--hero"));
    sectionElement.append(layout);
    return sectionElement;
  }

  const heading = document.createElement("h2");
  heading.id = `habitat-section-heading-${section.number}`;
  heading.textContent = section.title;
  sectionElement.setAttribute("aria-labelledby", heading.id);
  const header = document.createElement("header");
  header.className = "case-study-section-header";
  header.append(heading);
  const summary = document.createElement("p");
  summary.className = "case-study-summary";
  summary.textContent = section.summary;
  header.append(summary);
  sectionElement.append(header);

  if (section.number === "06") {
    const stages = document.createElement("div");
    stages.className = "case-study-stages";
    for (let stageNumber = 1; stageNumber <= 4; stageNumber++) {
      const stage = document.createElement("article");
      stage.className = "case-study-stage";
      section.items
        .filter(item => item.key.indexOf(`text-06-stage${stageNumber}-`) === 0)
        .forEach(item => appendCaseStudyItem(stage, item));
      const stageImages = section.images.filter(image => image.name.indexOf(`-s${stageNumber}-`) !== -1);
      const gallery = createCaseStudyGallery(stageImages, "case-study-gallery--process");
      if (gallery) stage.append(gallery);
      if (stageNumber === 4 && project.processVideo) {
        stage.append(createCaseStudyVideo(project.processVideo));
      }
      stages.append(stage);
    }
    sectionElement.append(stages);
    return sectionElement;
  }

  if (section.number === "08") {
    const websiteHeadingIndex = section.items.findIndex(item => item.key === "text-08-website-heading");
    const physicalItems = section.items.slice(0, websiteHeadingIndex);
    const websiteItems = section.items.slice(websiteHeadingIndex);
    const physicalCopy = document.createElement("div");
    physicalCopy.className = "case-study-copy";
    physicalItems.forEach(item => appendCaseStudyItem(physicalCopy, item));
    sectionElement.append(physicalCopy);

    const isWebsiteImage = image =>
      image.name === "img-08-website-main-view" ||
      image.name.startsWith("img-08-shape-") ||
      image.name === "img-08-panel-design-sketch-ui" ||
      image.name === "img-08-panel-shapes-on-basket" ||
      image.name === "img-08-cut-layout-export";
    const physicalGallery = createCaseStudyGallery(
      section.images.filter(image => !isWebsiteImage(image)),
      "case-study-gallery--physical"
    );
    if (physicalGallery) sectionElement.append(physicalGallery);

    const websiteCopy = document.createElement("div");
    websiteCopy.className = "case-study-copy";
    websiteItems.forEach(item => appendCaseStudyItem(websiteCopy, item));
    sectionElement.append(websiteCopy);

    const websiteLayout = document.createElement("div");
    websiteLayout.className = "case-study-website-layout";
    websiteLayout.append(
      createCaseStudyGallery(
        section.images.filter(isWebsiteImage),
        "case-study-gallery--website"
      ),
      createHabitatMakerDemo(project.demo)
    );
    sectionElement.append(websiteLayout);
    return sectionElement;
  }

  if (section.number === "04") {
    const copy = document.createElement("div");
    copy.className = "case-study-copy";
    section.items.forEach(item => appendCaseStudyItem(copy, item));
    sectionElement.append(
      copy,
      createCaseStudyGallery(section.images, "case-study-gallery--research-timeline")
    );
    return sectionElement;
  }

  const layout = document.createElement("div");
  layout.className = "case-study-section-layout";
  const copy = document.createElement("div");
  copy.className = "case-study-copy";
  section.items.forEach(item => appendCaseStudyItem(copy, item));
  layout.append(copy);
  const galleryModifier = section.number === "03"
    ? "case-study-gallery--problem"
    : section.number === "02"
      ? "case-study-gallery--overview"
      : section.number === "07"
        ? "case-study-gallery--insights"
        : "";
  const gallery = createCaseStudyGallery(section.images, galleryModifier);
  if (gallery) layout.append(gallery);
  sectionElement.append(layout);
  return sectionElement;
}

function createHabitatCaseStudy(project) {
  const article = document.createElement("article");
  article.className = "case-study case-study--habitat";

  const navigation = document.createElement("nav");
  navigation.className = "case-study-nav";
  navigation.setAttribute("aria-label", "Case study sections");
  const links = document.createElement("ul");
  project.caseStudySections.forEach(section => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `#section-${section.number}`;
    link.textContent = section.title;
    item.append(link);
    links.append(item);
  });
  navigation.append(links);
  article.append(navigation);

  project.caseStudySections.forEach(section => {
    article.append(createCaseStudySection(section, project));
  });
  return article;
}

function setupFootwearComparison(figure) {
  const stage = figure.querySelector(".footwear-comparison-stage");
  const slider = figure.querySelector("input");
  const dividerPaths = stage.querySelectorAll(".footwear-comparison-divider path");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let position = 50;
  let lastMovement = 0;
  let rippleFrame = 0;
  let previewFrame = 0;
  let interacted = false;

  const drawDivider = (amplitude = 0, time = 0) => {
    const width = stage.clientWidth;
    const maxOffset = width ? Math.min(amplitude / width * 100, position, 100 - position) : 0;
    const points = Array.from({ length: 41 }, (_, index) => {
      const y = index / 40;
      const wave = Math.sin((y - 0.5) * Math.PI * 4) *
        Math.sin((y - 0.5) * Math.PI * 2 - time / 200);
      return [position + maxOffset * wave, y * 100];
    });
    const clipPoints = points.map(([x, y]) => `${x}% ${y}%`).join(", ");
    const path = points.map(([x, y], index) => `${index ? "L" : "M"} ${x} ${y}`).join(" ");
    stage.style.setProperty("--comparison-left-clip", `polygon(0% 0%, ${clipPoints}, 0% 100%)`);
    stage.style.setProperty("--comparison-right-clip", `polygon(${clipPoints}, 100% 100%, 100% 0%)`);
    dividerPaths.forEach(line => line.setAttribute("d", path));
  };

  const animateRipple = time => {
    const elapsed = time - lastMovement;
    if (!stage.isConnected || reducedMotion.matches || elapsed >= 500) {
      drawDivider();
      rippleFrame = 0;
      return;
    }
    drawDivider(5 * (1 - elapsed / 500), time);
    rippleFrame = requestAnimationFrame(animateRipple);
  };

  const setPosition = value => {
    position = Math.max(0, Math.min(100, value));
    const rounded = Math.round(position);
    slider.value = String(rounded);
    slider.setAttribute("aria-valuetext", `${rounded}% color-blocked artwork, ${100 - rounded}% realistic render`);
    stage.style.setProperty("--split", `${position}%`);
    drawDivider();
  };

  const stopPreview = () => {
    interacted = true;
    if (previewFrame) cancelAnimationFrame(previewFrame);
    previewFrame = 0;
  };
  slider.addEventListener("focus", stopPreview);
  slider.addEventListener("input", () => {
    stopPreview();
    setPosition(Number(slider.value));
  });
  const setPointerPosition = event => {
    stopPreview();
    const bounds = stage.getBoundingClientRect();
    setPosition((event.clientX - bounds.left) / bounds.width * 100);
    if (!reducedMotion.matches) {
      lastMovement = performance.now();
      if (!rippleFrame) rippleFrame = requestAnimationFrame(animateRipple);
    }
  };
  stage.addEventListener("pointerenter", event => {
    if (event.pointerType !== "touch") setPointerPosition(event);
  });
  stage.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch") setPointerPosition(event);
  });
  stage.addEventListener("pointermove", event => {
    if (event.pointerType !== "touch" || event.buttons) setPointerPosition(event);
  });
  const resetAtEdge = event => {
    const bounds = stage.getBoundingClientRect();
    const position = event.clientX <= bounds.left ? 0 :
      event.clientX >= bounds.right ? 100 : Number(slider.value);
    if (position === 0) {
      setPosition(0);
      stage.classList.remove("footwear-comparison-stage--artwork-base");
    } else if (position === 100) {
      setPosition(100);
      stage.classList.add("footwear-comparison-stage--artwork-base");
    }
  };
  stage.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch") resetAtEdge(event);
  });
  stage.addEventListener("pointerup", event => {
    if (event.pointerType === "touch") resetAtEdge(event);
  });
  setPosition(50);

  Promise.all([...stage.querySelectorAll("img")].map(image => image.decode())).then(() => {
    if (interacted || reducedMotion.matches || !stage.isConnected || !modal.open || stage.matches(":hover")) return;
    let start;
    const preview = time => {
      if (!stage.isConnected || !modal.open) return;
      if (reducedMotion.matches) {
        setPosition(50);
        return;
      }
      if (start === undefined) start = time;
      const progress = Math.min((time - start) / 1800, 1);
      setPosition(50 + 11 * Math.sin(progress * Math.PI * 2) * Math.sin(progress * Math.PI));
      if (progress < 1) previewFrame = requestAnimationFrame(preview);
      else previewFrame = 0;
    };
    previewFrame = requestAnimationFrame(preview);
  }).catch(error => {
    console.error("Could not load footwear comparison images:", error);
  });
}

function openProject(project) {
  activeProject = project;
  const hasGallery = Array.isArray(project.gallery);
  const hasCaseStudy = Array.isArray(project.caseStudySections);
  modalCategory.textContent = project.tools ? `${project.specCode} // ${project.tools}` : project.specCode;
  modalTitle.textContent = project.title;

  const summaries = Array.isArray(project.summary) ? project.summary : [project.summary];
  const hasIntroContent = Boolean(project.tools) ||
    summaries.some(summary => typeof summary === "string" && summary.trim());
  const hideIntro = hasGallery || hasCaseStudy || !hasIntroContent;
  modalIntro.hidden = hideIntro;
  modalIntro.innerHTML = hideIntro ? "" : `
    <div class="project-details">
      ${summaries.map(summary => `<p>${summary}</p>`).join("")}
    </div>
    ${project.tools ? `<div>
      <span class="step-badge">Tools & Specs</span>
      <p style="font-weight:600;">${project.tools}</p>
    </div>` : ""}
  `;

  const demoHtml = project.demo ? `
    <div class="demo-label"><span class="demo-badge">${project.demo.label || "Live Demo"}</span> ${project.demo.hint ? project.demo.hint.charAt(0).toUpperCase() + project.demo.hint.slice(1) : "Interactive prototype: hover over the window and click through it to explore."}</div>
    <div class="project-demo">
      <div class="demo-browser-chrome" aria-hidden="true">
        <div class="demo-window-controls"><span></span><span></span><span></span></div>
        <div class="demo-address-bar"><span class="demo-address-icon">⌕</span><span>${project.demo.address || "Search Google or type a URL"}</span></div>
        <span class="demo-browser-menu">⋮</span>
      </div>
      <div class="project-demo-viewport">
        <iframe src="${project.demo.src}" title="${project.demo.title}" loading="lazy"
          allow="fullscreen" allowfullscreen></iframe>
      </div>
    </div>` : "";

  const featuresHtml = project.features ? `
    <section class="project-features">
      <h2>${project.features.heading}</h2>
      <ol>
        ${project.features.items.map(([name, text]) => `<li><strong>${name}</strong><span>${text}</span></li>`).join("")}
      </ol>
    </section>` : "";

  const modelHtml = project.model ? `
    <div class="model-viewer">
      <div class="flipbook-head">
        <span class="step-badge">${project.model.label}</span>
        <button type="button" class="doc-link model-reset" hidden>Reset View</button>
      </div>
      <div class="model-stage" role="group" aria-label="${project.title} interactive 3D model">
        <img class="model-poster" src="${project.model.poster}" alt="${project.title} render">
        <span class="model-status">Loading 3D model…</span>
      </div>
      <p class="model-hint">Drag to orbit · scroll or pinch to zoom</p>
    </div>` : "";

  const animatedModelHtml = project.animatedModel ? `
    <section class="model-viewer worm-hero-model" aria-label="Animated 3D preview">
      <div class="flipbook-head">
        <span class="step-badge">Animated 3D Preview</span>
      </div>
      <div class="model-stage animated-model-stage" role="group" aria-label="${project.title} animated 3D model">
        <img class="model-poster" src="${project.animatedModel.poster}" alt="${project.title} model render">
        <span class="model-status">Loading animated model…</span>
        <div class="worm-preview-heading">
          <h3>${project.title}</h3>
          <p>Interactive mechanical study</p>
        </div>
        <p class="worm-preview-hint">Drag to rotate · Scroll to zoom</p>
        <div class="worm-controls" aria-label="Animation controls">
          <button type="button" class="worm-play" data-animation-toggle aria-label="Pause animation">Ⅱ</button>
          <label class="worm-speed-control">
            <span>Speed</span>
            <input data-animation-speed type="range" min="0.4" max="1.8" step="0.1" value="1" aria-label="Animation speed">
          </label>
          <button type="button" data-animation-reset aria-label="Reset camera">↺</button>
          <button type="button" data-animation-fullscreen aria-label="Enter fullscreen">⛶</button>
        </div>
      </div>
    </section>` : "";

  const heroVideoHtml = project.heroVideo ? `
    <div class="project-hero-video">
      <video src="${project.heroVideo.src}" poster="${project.heroVideo.poster}" aria-label="${project.heroVideo.title}"
        controls muted loop playsinline preload="metadata"${matchMedia("(prefers-reduced-motion: reduce)").matches ? "" : " autoplay"}></video>
    </div>` : "";

  const docsHtml = project.documents ? `
    <div class="project-documents">
      ${project.documents.map(doc => `<a class="doc-link" href="${encodeURI(doc.src)}" target="_blank" rel="noopener">${doc.label}</a>`).join("")}
    </div>` : "";

  const comparisonHtml = project.comparison ? `
    <figure class="footwear-gallery-item footwear-comparison">
      <div class="footwear-comparison-heading">
        <span>DESIGN IN MOTION</span>
        <h3>From linework to life</h3>
      </div>
      <div class="footwear-comparison-stage">
        <div class="footwear-comparison-layer footwear-comparison-realistic">
          <div class="footwear-comparison-realistic-frame">
            <img src="${project.comparison.realistic}" alt="">
          </div>
          <span class="footwear-comparison-label footwear-comparison-label--right" aria-hidden="true">RENDER</span>
        </div>
        <div class="footwear-comparison-layer footwear-comparison-artwork"${project.comparison.artworkBackground ? ` style="background:${project.comparison.artworkBackground}"` : ""}>
          <div class="footwear-comparison-artwork-frame" style="--artwork-left:${project.comparison.placement[0]}%;--artwork-top:${project.comparison.placement[1]}%;--artwork-width:${project.comparison.placement[2]}%">
            <img src="${project.comparison.artwork}" alt="">
          </div>
          <span class="footwear-comparison-label footwear-comparison-label--left" aria-hidden="true">COLOR BLOCK</span>
        </div>
        ${renderFootwearLogoBlurs(project.comparison.realistic, project.comparison.blurRegions)}
        <svg class="footwear-comparison-divider" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path class="footwear-comparison-divider-outline" vector-effect="non-scaling-stroke"></path>
          <path class="footwear-comparison-divider-line" vector-effect="non-scaling-stroke"></path>
        </svg>
        <input type="range" min="0" max="100" value="50" aria-label="Compare color-blocked artwork and realistic render">
      </div>
      <figcaption>Move or drag across the shoe to reveal the transformation. Use the arrow keys to compare.</figcaption>
    </figure>` : "";

  const galleryHtml = hasGallery ? `
    <div class="footwear-gallery" aria-label="${project.title} images">
      ${project.gallery.map((imageSrc, index) => `
        <figure class="footwear-gallery-item">
          <div class="footwear-image-frame">
            <img src="${imageSrc}" alt="${project.title}, image ${index + 1}" loading="lazy" decoding="async">
            ${project.category === "footwear" ? renderFootwearLogoBlurs(imageSrc) : ""}
          </div>
          <figcaption>${project.title} / ${String(index + 1).padStart(2, "0")}</figcaption>
        </figure>
      `).join("")}
    </div>` : "";

  const boardsHtml = (project.boards.length ? project.boards.map((boardSrc, index) => `
    <figure class="presentation-board">
      <img src="${boardSrc}" alt="${project.title} - Board ${index + 1}" loading="lazy" decoding="async">
    </figure>
  `).join("") : "") + (project.books || []).map((_, i) => `<div data-book="${i}"></div>`).join("");
  if (hasCaseStudy) {
    modalBoards.replaceChildren(createHabitatCaseStudy(project));
  } else {
    modalBoards.innerHTML = comparisonHtml + galleryHtml + animatedModelHtml +
      (project.videoAfterBoards ? "" : heroVideoHtml) +
      modelHtml + demoHtml + featuresHtml + docsHtml + boardsHtml +
      (project.videoAfterBoards ? heroVideoHtml : "");
  }
  const comparison = modalBoards.querySelector(".footwear-comparison");
  if (comparison) setupFootwearComparison(comparison);
  modalBoards.querySelectorAll(".footwear-image-frame").forEach(sizeFootwearImage);
  if (project.animatedModel) modalBoards.querySelector(".worm-hero-model").after(modalIntro);

  (project.books || []).forEach((book, i) => createFlipbook(modalBoards.querySelector(`[data-book="${i}"]`), book, project.title));

  modal.showModal();
  document.body.style.overflow = "hidden";
  modal.scrollTop = 0;
  if (hasCaseStudy && window.location.hash) {
    const initialSection = document.getElementById(window.location.hash.slice(1));
    if (initialSection?.classList.contains("case-study-section")) {
      requestAnimationFrame(() => initialSection.scrollIntoView({ block: "start" }));
    }
  }
  if (project.model) mountWhenNear(modalBoards.querySelector(".model-stage"), () => mountModel(project.model));
  if (project.animatedModel) mountWhenNear(modalBoards.querySelector(".animated-model-stage"), () => mountAnimatedModel(project.animatedModel));
  openFloatingVideo(project.video);
}

let activeViewer = null;
let viewerToken = 0;
let viewerObserver = null;

function mountWhenNear(stage, mount) {
  viewerObserver = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    viewerObserver.disconnect();
    viewerObserver = null;
    mount();
  }, { root: modal, rootMargin: "300px" });
  viewerObserver.observe(stage);
}

async function mountModel(model) {
  const token = ++viewerToken;
  const stage = modalBoards.querySelector(".model-stage");
  const status = stage.querySelector(".model-status");
  const poster = stage.querySelector(".model-poster");
  const reset = modalBoards.querySelector(".model-reset");
  try {
    const { createModelViewer } = await import("./model-viewer.js");
    if (token !== viewerToken) return;
    activeViewer = createModelViewer(stage, {
      src: model.src,
      finish: model.finish,
      onReady: () => {
        stage.classList.add("ready");
        poster.remove();
        status.remove();
        reset.hidden = false;
        reset.addEventListener("click", () => activeViewer?.reset());
      },
      onError: err => {
        console.error("Could not load 3D preview", err);
        status.textContent = "3D preview unavailable";
      }
    });
  } catch (err) {
    if (token === viewerToken) {
      console.error("Could not initialize 3D preview", err);
      status.textContent = "3D preview unavailable";
    }
  }
}

async function mountAnimatedModel(model) {
  const token = ++viewerToken;
  const stage = modalBoards.querySelector(".animated-model-stage");
  const status = stage.querySelector(".model-status");
  const poster = stage.querySelector(".model-poster");
  const toggle = stage.querySelector("[data-animation-toggle]");
  const speed = stage.querySelector("[data-animation-speed]");
  let playing = true;

  toggle.addEventListener("click", () => {
    playing = !playing;
    activeViewer?.setPlaying(playing);
    toggle.textContent = playing ? "Ⅱ" : "▶";
    toggle.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
  });
  speed.addEventListener("input", () => activeViewer?.setSpeed(Number(speed.value)));
  stage.querySelector("[data-animation-reset]").addEventListener("click", () => activeViewer?.reset());
  stage.querySelector("[data-animation-fullscreen]").addEventListener("click", () => activeViewer?.requestFullscreen());

  try {
    const { createWormViewer } = await import("./worm-viewer.js");
    if (token !== viewerToken) return;
    activeViewer = createWormViewer(stage, {
      src: model.src,
      onReady: () => {
        if (token !== viewerToken) return;
        stage.classList.add("ready");
        poster.remove();
        status.remove();
      },
      onError: err => {
        if (token === viewerToken) {
          console.error("Could not load animated 3D preview", err);
          status.textContent = "3D preview unavailable";
        }
      }
    });
    activeViewer.setPlaying(playing);
    activeViewer.setSpeed(Number(speed.value));
  } catch (err) {
    if (token === viewerToken) {
      console.error("Could not initialize animated 3D preview", err);
      status.textContent = "3D preview unavailable";
    }
  }
}

function disposeModel() {
  viewerToken++;
  viewerObserver?.disconnect();
  viewerObserver = null;
  activeViewer?.dispose();
  activeViewer = null;
}

function createFlipbook(host, book, projectTitle) {
  const total = book.pages.length;
  let index = 0;
  let busy = false;
  let touchX = null;
  host.className = "flipbook";
  host.innerHTML = `
    <div class="flipbook-head">
      <span class="step-badge">${book.label}</span>
      <a class="doc-link" href="${encodeURI(book.pdf)}" target="_blank" rel="noopener">Open PDF</a>
    </div>
    <div class="flipbook-stage" style="aspect-ratio:${book.aspect}" tabindex="0" role="group" aria-label="${projectTitle} ${book.label}">
      <img class="flip-page flip-base" alt="${projectTitle} ${book.label} page 1" decoding="async">
      <img class="flip-page flip-leaf" alt="" decoding="async" hidden>
      <button type="button" class="flip-nav flip-prev" aria-label="Previous page">‹</button>
      <button type="button" class="flip-nav flip-next" aria-label="Next page">›</button>
    </div>
    <div class="flipbook-foot"><span class="flip-count"></span></div>`;
  const stage = host.querySelector(".flipbook-stage");
  const base = host.querySelector(".flip-base");
  const leaf = host.querySelector(".flip-leaf");
  const prev = host.querySelector(".flip-prev");
  const next = host.querySelector(".flip-next");
  const count = host.querySelector(".flip-count");

  const preload = i => { if (book.pages[i]) new Image().src = book.pages[i]; };
  const show = i => {
    base.src = book.pages[i];
    base.alt = `${projectTitle} ${book.label} page ${i + 1}`;
    count.textContent = `${i + 1} / ${total}`;
    prev.disabled = i === 0;
    next.disabled = i === total - 1;
    preload(i + 1);
    preload(i - 1);
  };

  function turn(dir) {
    const to = index + dir;
    if (busy || to < 0 || to >= total) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      index = to;
      show(index);
      return;
    }
    busy = true;
    const done = () => {
      leaf.hidden = true;
      leaf.className = "flip-page flip-leaf";
      busy = false;
    };
    // Forward: current page lifts away to reveal the next. Back: previous page lays down over the current.
    const leafSrc = dir > 0 ? book.pages[index] : book.pages[to];
    if (dir > 0) base.src = book.pages[to];
    leaf.src = leafSrc;
    leaf.className = `flip-page flip-leaf ${dir > 0 ? "turn-forward" : "turn-back"}`;
    leaf.hidden = false;
    index = to;
    count.textContent = `${index + 1} / ${total}`;
    prev.disabled = index === 0;
    next.disabled = index === total - 1;
    leaf.addEventListener("animationend", () => {
      if (dir < 0) base.src = book.pages[index];
      base.alt = `${projectTitle} ${book.label} page ${index + 1}`;
      preload(index + 1);
      preload(index - 1);
      done();
    }, { once: true });
  }

  prev.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  stage.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
  });
  stage.addEventListener("pointerdown", e => { touchX = e.clientX; });
  stage.addEventListener("pointerup", e => {
    if (touchX === null) return;
    const dx = e.clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
  });
  show(0);
}

function closeProject() {
  closeFloatingVideo();
  disposeModel();
  if (modal.open) modal.close();
  modalBoards.before(modalIntro);
  modalBoards.innerHTML = "";
  document.body.style.overflow = "";

  const url = new URL(window.location.href);
  if (url.searchParams.has("project")) {
    const hashPage = url.hash.slice(1);
    const pageKey = CATEGORIES[hashPage] ? hashPage : activeProject?.category || "home";
    url.searchParams.delete("project");
    url.hash = pageKey === "home" ? "" : pageKey;
    history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
    renderPage(pageKey);
    document.title = "Will Wingrove — Industrial Design & Footwear CAD";
  }
  activeProject = null;
}

const FLOAT_MARGIN = 16;
const floatEl = document.getElementById("floatingVideo");
const floatFrame = document.getElementById("floatingVideoFrame");
const floatHandle = document.getElementById("floatingVideoHandle");
let floatCorner = "bottom-left";
let floatDrag = null;
let floatSnapFrame = null;

function floatBounds() {
  const width = floatEl.offsetWidth;
  const height = floatEl.offsetHeight;
  const bar = modal.querySelector(".drawer-bar").getBoundingClientRect();
  const intro = modalIntro.getBoundingClientRect();
  const maxTop = Math.max(FLOAT_MARGIN, window.innerHeight - height - FLOAT_MARGIN);
  const minTop = Math.min(Math.max(bar.bottom, intro.bottom) + FLOAT_MARGIN, maxTop);
  return {
    width, height, minTop,
    maxTop,
    maxLeft: Math.max(FLOAT_MARGIN, window.innerWidth - width - FLOAT_MARGIN)
  };
}

function snapFloatingVideo() {
  const b = floatBounds();
  const [v, h] = floatCorner.split("-");
  floatEl.style.top = `${v === "top" ? b.minTop : b.maxTop}px`;
  floatEl.style.left = `${h === "left" ? FLOAT_MARGIN : b.maxLeft}px`;
}

function openFloatingVideo(video) {
  if (!video) return closeFloatingVideo();
  floatFrame.innerHTML = `<iframe src="${video.src}" title="${video.title}" loading="lazy"
    allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  floatCorner = "bottom-left";
  floatEl.style.width = "";
  floatEl.style.height = "";
  floatEl.hidden = false;
  snapFloatingVideo();
}

function closeFloatingVideo() {
  if (floatSnapFrame !== null) cancelAnimationFrame(floatSnapFrame);
  floatSnapFrame = null;
  floatEl.hidden = true;
  floatFrame.innerHTML = "";
}

floatHandle.addEventListener("pointerdown", event => {
  if (event.target.closest("button")) return;
  const rect = floatEl.getBoundingClientRect();
  floatDrag = { dx: event.clientX - rect.left, dy: event.clientY - rect.top };
  floatHandle.setPointerCapture(event.pointerId);
  floatEl.classList.add("dragging");
});

floatHandle.addEventListener("pointermove", event => {
  if (!floatDrag) return;
  const b = floatBounds();
  const left = Math.min(Math.max(event.clientX - floatDrag.dx, FLOAT_MARGIN), b.maxLeft);
  const top = Math.min(Math.max(event.clientY - floatDrag.dy, b.minTop), b.maxTop);
  floatEl.style.left = `${left}px`;
  floatEl.style.top = `${top}px`;
});

function endFloatDrag(event) {
  if (!floatDrag) return;
  floatDrag = null;
  floatEl.classList.remove("dragging");
  if (event && floatHandle.hasPointerCapture(event.pointerId)) floatHandle.releasePointerCapture(event.pointerId);
  const rect = floatEl.getBoundingClientRect();
  floatCorner = `${rect.top + rect.height / 2 < window.innerHeight / 2 ? "top" : "bottom"}-${rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right"}`;
  snapFloatingVideo();
}

floatHandle.addEventListener("pointerup", endFloatDrag);
floatHandle.addEventListener("pointercancel", endFloatDrag);
let floatSize = null;

floatEl.querySelectorAll("[data-resize]").forEach(handle => handle.addEventListener("pointerdown", event => {
  event.preventDefault();
  const rect = floatEl.getBoundingClientRect();
  floatSize = {
    direction: handle.dataset.resize,
    x: event.clientX,
    y: event.clientY,
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height
  };
  handle.setPointerCapture(event.pointerId);
  floatEl.classList.add("resizing");
}));

floatEl.addEventListener("pointermove", event => {
  if (!floatSize) return;
  const { direction, x, y, left, top, width, height } = floatSize;
  const deltaX = event.clientX - x;
  const deltaY = event.clientY - y;
  const resizingWest = direction.includes("w");
  const resizingNorth = direction.includes("n");
  const right = left + width;
  const bottom = top + height;
  const minTop = floatBounds().minTop;
  const minWidth = 200;
  const minHeight = 140;
  const maxWidth = Math.max(minWidth, Math.min(900, window.innerWidth - FLOAT_MARGIN * 2));
  const maxHeight = Math.max(minHeight, window.innerHeight - minTop - FLOAT_MARGIN);
  let nextWidth = width;
  let nextHeight = height;
  let nextLeft = left;
  let nextTop = top;

  if (direction.includes("e")) {
    nextWidth = Math.min(Math.max(width + deltaX, minWidth), Math.min(maxWidth, window.innerWidth - FLOAT_MARGIN - left));
  } else if (resizingWest) {
    nextWidth = Math.min(Math.max(width - deltaX, minWidth), Math.min(maxWidth, right - FLOAT_MARGIN));
    nextLeft = right - nextWidth;
  }

  if (direction.includes("s")) {
    nextHeight = Math.min(Math.max(height + deltaY, minHeight), Math.min(maxHeight, window.innerHeight - FLOAT_MARGIN - top));
  } else if (resizingNorth) {
    nextHeight = Math.min(Math.max(height - deltaY, minHeight), Math.min(maxHeight, bottom - minTop));
    nextTop = bottom - nextHeight;
  }

  floatEl.style.left = `${nextLeft}px`;
  floatEl.style.top = `${nextTop}px`;
  floatEl.style.width = `${nextWidth}px`;
  floatEl.style.height = `${nextHeight}px`;
});

function endFloatResize(event) {
  if (!floatSize) return;
  floatSize = null;
  floatEl.classList.remove("resizing");
  const handle = event?.target.closest("[data-resize]");
  if (handle?.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
  const rect = floatEl.getBoundingClientRect();
  floatCorner = `${rect.top + rect.height / 2 < window.innerHeight / 2 ? "top" : "bottom"}-${rect.left + rect.width / 2 < window.innerWidth / 2 ? "left" : "right"}`;
  snapFloatingVideo();
}

floatEl.addEventListener("pointerup", endFloatResize);
floatEl.addEventListener("pointercancel", endFloatResize);
document.getElementById("closeFloatingVideo").addEventListener("click", closeFloatingVideo);
function scheduleFloatSnap() {
  if (floatSnapFrame !== null || floatEl.hidden || floatDrag || floatSize) return;
  floatSnapFrame = requestAnimationFrame(() => {
    floatSnapFrame = null;
    if (!floatEl.hidden && !floatDrag && !floatSize) snapFloatingVideo();
  });
}
modal.addEventListener("scroll", scheduleFloatSnap, { passive: true });
window.addEventListener("resize", scheduleFloatSnap);

function renderLacrossePage() {
  lacrosseExperience.innerHTML = LACROSSE_EXPERIENCE.map(place => `
    <li>
      <img src="${place.logo}" alt="" width="180" height="120">
      <span>${place.name}</span>
    </li>
  `).join("");
}

navTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    window.location.hash = tab.dataset.page;
  });
});

schoolProjectTabs.querySelectorAll(".school-project-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    activeSchoolFilter = tab.dataset.schoolFilter;
    schoolProjectTabs.querySelectorAll(".school-project-tab").forEach(filterTab => {
      const selected = filterTab === tab;
      filterTab.classList.toggle("active", selected);
      filterTab.setAttribute("aria-selected", String(selected));
    });
    renderPage("industrial-design");
  });
});

window.addEventListener("hashchange", () => {
  const hash = window.location.hash.replace("#", "") || "home";
  if (new URLSearchParams(window.location.search).has("project")) {
    const sectionTarget = activeProject?.caseStudySections
      ? document.getElementById(hash)
      : null;
    if (sectionTarget?.classList.contains("case-study-section")) {
      sectionTarget.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start"
      });
      return;
    }
    closeProject();
    return;
  }
  renderPage(hash);
});

closeModalBtn.addEventListener("click", closeProject);
modal.addEventListener("close", closeProject);
modal.addEventListener("click", e => {
  if (e.target === modal) closeProject();
});

const startHash = window.location.hash.replace("#", "") || "home";
const requestedProjectId = new URLSearchParams(window.location.search).get("project");
const requestedProject = PROJECTS.find(project => project.id === requestedProjectId && !project.inProgress);
if (requestedProject) {
  renderPage("home");
  document.title = `${requestedProject.title} — Will Wingrove`;
  openProject(requestedProject);
} else {
  renderPage(startHash);
}
