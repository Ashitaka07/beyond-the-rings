const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
class Element {
  constructor(tag) { this.tag = tag; this.children = []; }
  append(...nodes) { this.children.push(...nodes); }
}
const context = { window: {}, document: { createElement: tag => new Element(tag) } };
vm.createContext(context);
for (const file of [
  "site-entity-data.js", "world_in_motion/data/map-data.js",
  "world_in_motion/data/archive-data.js",
  "olympic-posters/olympic-posters/posters-data.js", "olympic-world-map/poster-back.js"
]) vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
for (const poster of context.window.OlympicPosterArchive) {
  const back = context.window.makeTimelineBack(poster);
  if (back.children.length !== 4) throw Error("Incomplete back: " + poster.id);
}
console.log("Validated " + context.window.OlympicPosterArchive.length + " poster backs.");
