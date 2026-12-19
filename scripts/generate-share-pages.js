const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const read = file => fs.readFileSync(path.join(root, file), "utf8");
const context = vm.createContext({ window: {} });
vm.runInContext(read("assets/School/Habitat-Baskets/habitat-baskets-data.js"), context);
const app = read("app.js");
const beforeDom = app.indexOf('document.querySelectorAll(".home-card-footwear-frame")');
const projectStart = app.indexOf("const ALL_FOOTWEAR_PROJECTS");
const projectEnd = app.indexOf("const LACROSSE_EXPERIENCE");
if ([beforeDom, projectStart, projectEnd].some(index => index < 0)) {
  throw new Error("Could not locate project data in app.js");
}
vm.runInContext(app.slice(0, beforeDom) + app.slice(projectStart, projectEnd) +
  "; globalThis.shareData = { PROJECTS, CATEGORIES, SHOW_SCHOOL_CONCEPTS };", context);
const { PROJECTS, CATEGORIES, SHOW_SCHOOL_CONCEPTS } = context.shareData;
const origin = "https://www.willwingrove.com";
const pages = [
  { route: "/", key: "home", title: "Will Wingrove — Design Portfolio", description: "Industrial design, footwear, personal projects, and lacrosse by Will Wingrove.", image: "assets/about/will-hero.jpg", alt: "Will Wingrove at an outdoor lacrosse event" },
  { route: "/share/work/", key: "work", title: "Work — Will Wingrove", description: "Explore Will Wingrove's footwear, industrial design, personal projects, and lacrosse work.", image: "assets/School/Habitat-Baskets/img-01-hero-prototype.jpg", alt: "Fish habitation prototype" },
  { route: "/share/footwear/", key: "footwear", title: "Footwear — Will Wingrove", description: "Footwear CADs, style studies, and presentation renders by Will Wingrove.", image: "assets/Footwear/Lantern/lantern-03.webp", alt: "Footwear style Lantern" },
  { route: "/share/industrial-design/", key: "industrial-design", title: "Industrial Design Studio — Will Wingrove", description: CATEGORIES["industrial-design"].desc, image: "assets/School/Habitat-Baskets/img-01-hero-prototype.jpg", alt: "Fish habitation prototype" },
  { route: "/share/personal/", key: "personal", title: "Personal Projects — Will Wingrove", description: CATEGORIES.personal.desc, image: "assets/Personal/Hoode/hoode-board-1.webp", alt: "Hoode fishing lure design" },
  { route: "/share/lacrosse/", key: "lacrosse", title: "Lacrosse — Will Wingrove", description: CATEGORIES.lacrosse.desc, image: "assets/Lacrosse/stick-gallery/IMG_9222.webp", alt: "Hand-strung lacrosse stick" },
  { route: "/share/about/", key: "about", title: "About — Will Wingrove", description: "Meet Will Wingrove, an industrial design student and footwear designer at Carleton University.", image: "assets/about/will-hero.jpg", alt: "Will Wingrove at an outdoor lacrosse event" },
  { route: "/share/contact/", key: "contact", title: "Contact — Will Wingrove", description: "Get in touch with industrial designer Will Wingrove.", image: "assets/about/will-hero.jpg", alt: "Will Wingrove at an outdoor lacrosse event" }
];

function shorten(text) {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= 190 ? clean : clean.slice(0, 187).replace(/\s+\S*$/, "") + "…";
}

for (const project of PROJECTS.filter(item => !item.inProgress && (!item.isConcept || SHOW_SCHOOL_CONCEPTS))) {
  const summary = Array.isArray(project.summary) ? project.summary[0] : project.summary;
  pages.push({
    route: `/share/project/${project.id}/`, key: `project-${project.id}`,
    title: `${project.title} — Will Wingrove`,
    description: shorten(summary || `${project.title}: ${project.subtitle}${/[.!?]$/.test(project.subtitle) ? "" : "."} A project by Will Wingrove.`),
    image: project.thumb, alt: `${project.title} by Will Wingrove`
  });
  for (const section of project.caseStudySections || []) {
    const body = section.items.find(item => item.role === "body" || item.role === "tagline");
    pages.push({
      route: `/share/project/${project.id}/section-${section.number}/`,
      key: `project-${project.id}-section-${section.number}`,
      title: `${section.title} | ${project.title} — Will Wingrove`,
      description: shorten(body?.text.join(" ") || `${section.title} in ${project.title}, by Will Wingrove.`),
      image: section.images[0]?.asset || project.thumb,
      alt: section.images[0]?.caption || `${project.title}: ${section.title}`
    });
  }
}

const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const template = read("index.html");
const marker = /<!-- SHARE METADATA START -->[\s\S]*?<!-- SHARE METADATA END -->/;
if (!marker.test(template)) throw new Error("Share metadata markers are missing from index.html");
const images = [];
if (new Set(pages.map(page => page.route)).size !== pages.length ||
    new Set(pages.map(page => page.key)).size !== pages.length) {
  throw new Error("Duplicate share route or preview image name");
}
for (const page of pages) {
  if (!page.image || !fs.existsSync(path.join(root, page.image))) {
    throw new Error(`Missing preview source for ${page.route}: ${page.image}`);
  }
  const image = `/assets/share-previews/${page.key}.jpg`;
  images.push({ source: page.image, destination: image.slice(1) });
  const url = origin + page.route;
  const imageUrl = origin + image;
  const metadata = [
    "<!-- SHARE METADATA START -->",
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${escape(page.title)}">`,
    `<meta property="og:description" content="${escape(page.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${imageUrl}">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escape(page.alt)}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Will Wingrove">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${escape(page.title)}">`,
    `<meta name="twitter:description" content="${escape(page.description)}">`,
    `<meta name="twitter:image" content="${imageUrl}">`,
    "<!-- SHARE METADATA END -->"
  ].join("\n  ");
  const output = page.route === "/" ? path.join(root, "index.html") : path.join(root, page.route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, template.replace(marker, () => metadata));
}
const result = spawnSync(process.env.PYTHON || "python", [path.join(root, "scripts", "generate-share-images.py")], {
  cwd: root, input: JSON.stringify(images), encoding: "utf8", stdio: ["pipe", "inherit", "inherit"]
});
if (result.error) throw result.error;
if (result.status !== 0) throw new Error(`Image generation failed with exit code ${result.status}`);
console.log(`Generated ${pages.length} share pages and previews.`);
