"use strict";
/* Admin for the GitHub Pages version. Every save is one commit in the GitHub repository;
   GitHub Pages publishes it about a minute later. */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const REGIONS = { kr: "South Korea", cn: "China", us: "USA", eu: "Europe" };
const BODIES = { suv: "SUV / crossover", sedan: "Sedan", hatchback: "Hatchback", wagon: "Wagon", minivan: "Minivan", pickup: "Pickup" };
const FUELS = { petrol: "Petrol", diesel: "Diesel", hybrid: "Hybrid", phev: "Plug-in hybrid", erev: "Range-extended electric", ev: "Electric" };
const DRIVES = { "": "Not set", FWD: "Front-wheel drive (FWD)", RWD: "Rear-wheel drive (RWD)", AWD: "All-wheel drive (AWD)" };
const LANGS = { hy: "Armenian", ru: "Russian", en: "English" };
const ROLES = {
  owner: ["Owner", "Everything, including adding and removing people."],
  manager: ["Manager", "Cars, photos, company details and texts. Can go back to an earlier version."],
  editor: ["Car editor", "Add and edit cars and photos only."],
  viewer: ["Viewer", "Can look at everything but cannot change anything."],
};
const PERMS = { owner: ["cars", "delete", "company", "texts", "restore", "users"], manager: ["cars", "delete", "company", "texts", "restore"], editor: ["cars"], viewer: [] };
const GROUPS = {
  photos: ["Outside photos", "Photos of the outside of the car. The first photo is the main picture on the website.", 20],
  inside: ["Inside photos", "Dashboard, seats, boot.", 20],
  spin: ["360° outside", "24 to 36 photos taken while walking around the car, in order. Visitors drag to turn the car.", 48],
  panorama: ["360° inside", "One photo from a 360° camera. It must be twice as wide as it is tall. Visitors drag to look around.", 1],
};
const FILE = "data/site.json";
const S = { sha: "", head: "", tree: "", token: "", owner: "", repo: "", branch: "main", data: null, schema: null, local: {}, dirty: false, login: "", role: "viewer", tab: "info", tabFor: "", chip: "all", wid: 0 };
const can = p => PERMS[S.role].includes(p);
const ICONS = {
  overview: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  cars: '<path d="M5 16l1.6-5a2 2 0 0 1 1.9-1.4h7a2 2 0 0 1 1.9 1.4L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><path d="M6.5 18h.01M17.5 18h.01"/>',
  company: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
  texts: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  history: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.5c1.9.8 3 2.7 3 5.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const pageHead = (title, sub, right = "") => `<div class="pagehead"><div><h1>${title}</h1>${sub ? `<p class="muted">${sub}</p>` : ""}</div>${right}</div>`;

/* ---------- text cleaning ---------- */
const clean = (v, max = 300, multi = false) => {
  if (typeof v !== "string") return "";
  v = v.replace(/</g, "‹").replace(/>/g, "›").replace(/\r\n?/g, "\n");
  v = multi ? v.replace(/[^\P{C}\n⁠‍]/gu, "") : v.replace(/[^\P{C}⁠‍]/gu, " ");
  return v.trim().slice(0, max).trim();
};
const cleanUrl = v => { v = typeof v === "string" ? v.trim() : ""; return v.length <= 600 && /^https?:\/\/[^\s"'<>`\\]+$/i.test(v) ? v : ""; };

/* ---------- GitHub ---------- */
class Problem extends Error {}
async function gh(path, { method, json, accept } = {}) {
  let r;
  try {
    r = await fetch("https://api.github.com" + path, {
      method: method || (json ? "POST" : "GET"), body: json ? JSON.stringify(json) : undefined, cache: "no-store",
      headers: { Authorization: "Bearer " + S.token, Accept: accept || "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
    });
  } catch (e) { throw new Problem("No connection to GitHub. Check the internet and try again."); }
  if (!r.ok) {
    let m = ""; try { m = (await r.json()).message || ""; } catch (e) {}
    const p = new Problem(r.status === 401 ? "GitHub did not accept the access key. It may be wrong or expired."
      : r.status === 403 || r.status === 404 ? "GitHub says this key cannot use this repository. Check the repository name and that the key has \"Contents: Read and write\" for it."
      : r.status === 409 || r.status === 422 ? "conflict" : "GitHub problem (" + r.status + "): " + m);
    p.status = r.status; throw p;
  }
  return r;
}
const repoPath = () => `/repos/${S.owner}/${S.repo}`;
const checkData = d => { if (!d || !d.cars || !d.company || !d.texts) throw new Problem("The content file looks damaged. Open History to go back to an earlier version."); return d; };
async function readFileAt(ref) {
  const r = await gh(`${repoPath()}/contents/${FILE}?ref=${encodeURIComponent(ref)}`, { accept: "application/vnd.github.raw+json" });
  return checkData(JSON.parse(await r.text()));
}
const b64utf8 = b64 => new TextDecoder().decode(Uint8Array.from(atob(b64.replace(/\s/g, "")), c => c.charCodeAt(0)));
/* newest content together with its file id, so a normal save needs only ONE call to GitHub */
async function loadFresh(ref) {
  const r = await (await gh(`${repoPath()}/contents/${FILE}?ref=${encodeURIComponent(ref || S.branch)}`)).json();
  S.sha = r.sha; S.data = r.content ? checkData(JSON.parse(b64utf8(r.content))) : await readFileAt(ref || S.branch);
  return S.data;
}
async function blob(base64) { return (await (await gh(`${repoPath()}/git/blobs`, { json: { content: base64, encoding: "base64" } })).json()).sha; }
const utf8b64 = s => { let b = ""; for (const x of new TextEncoder().encode(s)) b += String.fromCharCode(x); return btoa(b); };
const done = (result, json) => { S.data = result; S.dirty = false; watchPublish(json); return result; };

/* Apply the change on top of the newest version and save it.
   Text only: one call (GitHub refuses it if somebody else saved first, then we retry on their version).
   With photos: all files go in ONE commit, the photo uploads run side by side. */
async function commit(message, change, files = {}) {
  $("#busyText").textContent = "Saving to GitHub…";
  return Object.keys(files).length ? gitCommit(message, change, files) : fastCommit(message, change);
}
async function fastCommit(message, change) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const draft = structuredClone(S.data), result = change(draft) || draft, json = JSON.stringify(result);
    try {
      const j = await (await gh(`${repoPath()}/contents/${FILE}`, { method: "PUT", json: { message, content: utf8b64(json), sha: S.sha, branch: S.branch } })).json();
      S.sha = j.content.sha; S.head = j.commit.sha; S.tree = j.commit.tree?.sha || "";
      return done(result, json);
    } catch (e) {
      if (e.message !== "conflict") throw e;
      if (attempt === 3) throw new Problem("Someone else saved at the same time. Reload the page and try again.");
      await loadFresh();
    }
  }
}
async function gitCommit(message, change, files) {
  const shas = Object.fromEntries(await Promise.all(Object.entries(files).map(async ([path, b64]) => [path, await blob(b64)])));
  for (let attempt = 0; attempt < 4; attempt++) {
    const head = (await (await gh(`${repoPath()}/git/ref/heads/${S.branch}`)).json()).object.sha;
    if (head !== S.head || !S.tree) { await loadFresh(head); S.tree = (await (await gh(`${repoPath()}/git/commits/${head}`)).json()).tree.sha; }
    const draft = structuredClone(S.data), result = change(draft) || draft, json = JSON.stringify(result), jsonSha = await blob(utf8b64(json));
    const tree = [{ path: FILE, mode: "100644", type: "blob", sha: jsonSha }, ...Object.entries(shas).map(([path, sha]) => ({ path, mode: "100644", type: "blob", sha }))];
    const t = (await (await gh(`${repoPath()}/git/trees`, { json: { base_tree: S.tree, tree } })).json()).sha;
    const c = (await (await gh(`${repoPath()}/git/commits`, { json: { message, tree: t, parents: [head] } })).json()).sha;
    try {
      await gh(`${repoPath()}/git/refs/heads/${S.branch}`, { method: "PATCH", json: { sha: c, force: false } });
    } catch (e) { if (e.message === "conflict" && attempt < 3) { S.head = ""; continue; } throw e.message === "conflict" ? new Problem("Someone else saved at the same time. Reload the page and try again.") : e; }
    S.head = c; S.tree = t; S.sha = jsonSha;
    return done(result, json);
  }
}

/* shows "Publishing…" until the live website really has the new content */
function setPub(kind, text) { const el = $("#pub"); if (!el) return; el.hidden = !text; el.className = "pub " + kind; el.textContent = text; }
function watchPublish(text) {
  const id = ++S.wid, t0 = Date.now();
  setPub("busy", "Saved. Publishing to the website… (about 1 minute)");
  (async function tick() {
    if (id !== S.wid) return;
    try {
      const r = await fetch("../data/site.json?x=" + Date.now(), { cache: "no-store" });
      if (r.ok && (await r.text()).trim() === text.trim()) { setPub("ok", "✓ Live on the website"); setTimeout(() => { if (id === S.wid) setPub("", ""); }, 15000); return; }
    } catch (e) {}
    if (Date.now() - t0 > 240000) { setPub("warn", "Saved. The website can take a few more minutes to show it."); return; }
    setTimeout(tick, 8000);
  })();
}

/* ---------- helpers ---------- */
const findCar = slug => S.data.cars.findIndex(c => c.slug === slug);
const here = () => location.hash.split("/")[1] || "";
function newSlug(name) {
  let s = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "car-" + Math.random().toString(36).slice(2, 8);
  const base = s; for (let n = 2; findCar(s) >= 0; n++) s = base + "-" + n;
  return s;
}
const emptyCar = () => ({ slug: "", name: "", origin: "kr", body: "suv", fuel: "petrol", year: null, trim: "", kw: null, drive: "", battery: null, range: "", erange: "", len: null, wb: null, seats: null,
  color: "#8b97a8", src: "", price: "", note: { hy: "", ru: "", en: "" }, visible: true, featured: false, show360: true, photos: [], inside: [], spin: [], panorama: "", stock: { out: [], in: [] } });
const wm = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=320";
const photoSrc = p => S.local[p] || "../" + p;
const ownCount = c => (c.photos || []).length + (c.inside || []).length;
const guard = p => { if (!can(p)) throw new Problem(`Your role (${ROLES[S.role][0]}) cannot do this.`); };
const natural = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true });

const fld = (label, name, value, o = {}) => `<label class="f${o.wide ? " wide" : ""}"><span>${esc(label)}${o.req ? " <em>*</em>" : ""}</span><input name="${esc(name)}" value="${esc(value)}"${o.type ? ` type="${o.type}"` : ""}${o.ph ? ` placeholder="${esc(o.ph)}"` : ""}${o.max ? ` maxlength="${o.max}"` : ""}${o.mode ? ` inputmode="${o.mode}"` : ""}${o.req ? " required" : ""}>${o.help ? `<small>${esc(o.help)}</small>` : ""}</label>`;
const area = (label, name, value, rows = 4, help = "") => `<label class="f wide"><span>${esc(label)}</span><textarea name="${esc(name)}" rows="${rows}">${esc(value)}</textarea>${help ? `<small>${esc(help)}</small>` : ""}</label>`;
const select = (label, name, options, value, help = "") => `<label class="f"><span>${esc(label)}</span><select name="${esc(name)}">${Object.entries(options).map(([k, v]) => `<option value="${esc(k)}"${k === value ? " selected" : ""}>${esc(v)}</option>`).join("")}</select>${help ? `<small>${esc(help)}</small>` : ""}</label>`;
const tabs = (g, items, cur) => `<div class="tabs" role="tablist">${items.map(([k, l]) => `<button type="button" role="tab" data-a="tab" data-g="${g}" data-t="${k}" aria-selected="${k === cur}">${esc(l)}</button>`).join("")}</div>`;
const panel = (g, k, cur, html, id = "") => `<div ${id ? `id="${id}" ` : ""}data-pg="${g}" data-panel="${k}"${k === cur ? "" : " hidden"}>${html}</div>`;
const readonly = p => can(p) ? "" : `<p class="info">Your role (${esc(ROLES[S.role][0])}) can look at this page but cannot change it.</p>`;

let flashTimer;
function flash(text, type = "ok") {
  const el = $("#msg"); el.innerHTML = `<p class="flash ${type}" role="status"><span>${esc(text)}</span><button type="button" data-a="closeflash" aria-label="Close">×</button></p>`;
  clearTimeout(flashTimer); if (type === "ok") flashTimer = setTimeout(() => { el.innerHTML = ""; }, 9000);
}
const SAVED = "Saved. The live website updates in about a minute.";
async function run(fn, onFail) {
  document.body.classList.add("busy");
  try { await fn(); } catch (e) { flash(e instanceof Problem ? e.message : "Something went wrong: " + e.message, "bad"); if (onFail) await onFail(); }
  finally { document.body.classList.remove("busy"); $("#busyText").textContent = "Working…"; }
}

/* ---------- photos: made smaller in the browser, then saved to the repository ---------- */
async function shrink(file, max, needRatio) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Problem(`${file.name}: only JPG, PNG and WebP photos can be uploaded.`);
  let img; try { img = await createImageBitmap(file, { imageOrientation: "from-image" }); } catch (e) { throw new Problem(`${file.name}: this photo is damaged.`); }
  if (needRatio && Math.abs(img.width / img.height - 2) > 0.1) throw new Problem(`${file.name}: a 360° inside photo must be twice as wide as it is tall. This one is ${img.width} × ${img.height}.`);
  const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement("canvas");
  c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
  let out = null;
  for (const q of [.82, .7, .6, .5]) { out = await new Promise(d => c.toBlob(d, "image/jpeg", q)); if (out && out.size < 450000) break; }
  if (!out) throw new Problem(`${file.name}: could not prepare this photo.`);
  const bytes = new Uint8Array(await out.arrayBuffer()); let s = ""; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return { b64: btoa(s), url: URL.createObjectURL(out) };
}
async function addPhotos(slug, group, files) {
  files = [...files]; if (!files.length) throw new Problem("Choose a photo first.");
  if (group === "spin") files.sort(natural);
  const [, , limit] = GROUPS[group], car = S.data.cars[findCar(slug)];
  if (!car) throw new Problem("This car no longer exists.");
  if ((group === "panorama" ? 0 : (car[group] || []).length) + files.length > limit) throw new Problem(`No more than ${limit} photos fit here.`);
  const stamp = Date.now().toString(36), paths = [], uploads = {};
  for (const [i, f] of files.entries()) {
    $("#busyText").textContent = `Preparing photo ${i + 1} of ${files.length}…`;
    const p = await shrink(f, group === "panorama" ? 4096 : 1920, group === "panorama");
    const path = `uploads/${slug}-${group}-${stamp}-${String(i + 1).padStart(2, "0")}.jpg`;
    uploads[path] = p.b64; S.local[path] = p.url; paths.push(path);
  }
  $("#busyText").textContent = "Saving to GitHub…";
  await commit(`Added photos to ${car.name}`, d => {
    const c = d.cars[d.cars.findIndex(x => x.slug === slug)]; if (!c) throw new Problem("This car no longer exists.");
    if (group === "panorama") c.panorama = paths[0]; else c[group] = [...(c[group] || []), ...paths].slice(0, limit);
  }, uploads);
}

/* ---------- form to data ---------- */
function carFromForm(f) {
  const v = n => f.elements[n]?.value ?? "", errors = [], c = {};
  c.name = clean(v("name"), 80); if (!c.name) errors.push("Enter the car name.");
  for (const [k, list, label] of [["origin", REGIONS, "Comes from"], ["body", BODIES, "Body type"], ["fuel", FUELS, "Engine type"]]) { c[k] = v(k); if (!list[c[k]]) errors.push(`Choose a value for: ${label}.`); }
  for (const [k, label, min, max] of [["year", "Model year", 2000, new Date().getFullYear() + 2], ["kw", "Power (kW)", 10, 2000], ["battery", "Battery (kWh)", .5, 300], ["len", "Length (mm)", 2500, 7000], ["wb", "Wheelbase (mm)", 1500, 4500], ["seats", "Seats", 1, 20]]) {
    const t = clean(v(k), 20).replace(/[ ]/g, "").replace(",", "."); if (t === "") { c[k] = null; continue; }
    if (isNaN(+t) || +t < min || +t > max) { errors.push(`${label} must be a number from ${min} to ${max}.`); c[k] = t; continue; }
    c[k] = k === "battery" ? +t : Math.round(+t);
  }
  if (!errors.length && c.len && c.wb && c.wb >= c.len) errors.push("The wheelbase must be shorter than the length.");
  for (const [k, max] of [["trim", 80], ["drive", 20], ["range", 60], ["erange", 60], ["price", 60]]) c[k] = clean(v(k), max);
  c.color = /^#[0-9a-f]{6}$/i.test(v("color")) ? v("color").toLowerCase() : "#8b97a8";
  const src = clean(v("src"), 600); c.src = cleanUrl(src); if (src && !c.src) errors.push("The source link must start with https:// and contain no spaces.");
  c.note = {}; for (const l in LANGS) c.note[l] = clean(v("note_" + l), 1500, true);
  c.visible = f.elements.visible.checked; c.featured = f.elements.featured.checked; c.show360 = f.elements.show360.checked;
  return [c, errors];
}

/* ---------- photo panels (re-drawn on their own, so unsaved text in the form is kept) ---------- */
function photoSection(g, c) {
  const [title, help, limit] = GROUPS[g], ed = can("cars");
  const list = g === "panorama" ? [c.panorama].filter(Boolean) : c[g] || [];
  const items = list.map((p, n) => `<li class="ph"><img src="${esc(photoSrc(p))}" alt="Photo ${n + 1}" loading="lazy">${g === "photos" && n === 0 ? '<i class="badge main">Main photo</i>' : `<i class="num">${n + 1}</i>`}${ed ? `<div class="acts">${g === "panorama" ? "" : `<button type="button" class="ic" data-a="move" data-g="${g}" data-p="${esc(p)}" data-to="back" title="Move earlier" aria-label="Move earlier"${n === 0 ? " disabled" : ""}>←</button><button type="button" class="ic" data-a="move" data-g="${g}" data-p="${esc(p)}" data-to="next" title="Move later" aria-label="Move later"${n === list.length - 1 ? " disabled" : ""}>→</button>${g === "photos" && n > 0 ? `<button type="button" class="ic txt" data-a="move" data-g="${g}" data-p="${esc(p)}" data-to="first">Make main</button>` : ""}`}<button type="button" class="ic bad" data-a="delphoto" data-g="${g}" data-p="${esc(p)}" title="Delete this photo" aria-label="Delete this photo">✕</button></div>` : ""}</li>`).join("");
  const stock = (c.stock?.out || []).length + (c.stock?.in || []).length;
  const full = g !== "panorama" && list.length >= limit;
  return `<section class="card" id="${g}"><h2>${title} <small>${list.length}${limit > 1 ? " of " + limit : ""}</small></h2><p class="muted">${help}</p>${items ? `<ul class="photos">${items}</ul>` : ""}${g === "photos" && stock && !list.length ? `<p class="info">The website now shows ${stock} sample photos from Wikimedia Commons for this model. Your own photos replace them.</p>` : ""}${ed && !full ? `<label class="drop" data-g="${g}"><input type="file" data-up="${g}" accept="image/jpeg,image/png,image/webp" ${g === "panorama" ? "" : "multiple"} aria-label="Add photos: ${esc(title)}"><b>${g === "panorama" && list.length ? "Replace the photo" : g === "panorama" ? "Choose the photo" : "Choose photos"}</b><span>or drag ${g === "panorama" ? "it" : "them"} here. Saved at once.</span></label>` : ""}</section>`;
}
function moreHTML(c) {
  const stock = (c.stock?.out || []).length + (c.stock?.in || []).length;
  return `${stock && can("cars") ? `<section class="card"><h2>Sample photos</h2><p class="muted">This car has ${stock} sample photos from Wikimedia Commons. Remove them if they show the wrong version. Your own photos always come first.</p><button type="button" class="btn bad" data-a="nostock">Remove sample photos</button></section>` : ""}${can("delete") ? `<section class="card"><h2>Delete this car</h2><p class="muted">To take it off the website for a while, switch off "Show on the website" in Main info instead. A deleted car can be brought back from History.</p><button type="button" class="btn bad" data-a="delcar">Delete car</button></section>` : `<p class="muted">Nothing else to do here with your role.</p>`}`;
}
function renderPhotos() {
  const i = findCar(here()); if (i < 0) return; const c = S.data.cars[i], set = (id, h) => { const el = $("#" + id); if (el) el.innerHTML = h; };
  set("panel-photos", photoSection("photos", c) + photoSection("inside", c));
  set("panel-spin", photoSection("spin", c) + photoSection("panorama", c));
  set("panel-more", moreHTML(c));
}

/* ---------- screens ---------- */
const screens = {
  overview() {
    const cs = S.data.cars, shown = cs.filter(c => c.visible !== false).length, none = cs.filter(c => !ownCount(c)), with360 = cs.filter(c => (c.spin || []).length || c.panorama).length;
    const tile = (href, icon, title, text) => `<a class="tile" href="${href}"><span class="tileic">${ic(icon)}</span><b>${title}</b><small>${text}</small></a>`;
    const todo = none.slice(0, 6).map(c => `<li><a href="#car/${esc(c.slug)}"><b>${esc(c.name)}</b></a><small>needs its own photos</small><a class="btn" href="#car/${esc(c.slug)}">Add photos</a></li>`).join("");
    return `${pageHead("Hello, " + esc(S.login), `You are signed in as <b>${esc(ROLES[S.role][0])}</b>. ${esc(ROLES[S.role][1])}`)}
      <div class="stats"><div class="stat"><b>${shown}</b><span>cars on the website</span></div><div class="stat"><b>${cs.length - shown}</b><span>hidden cars</span></div><div class="stat"><b>${none.length}</b><span>without own photos</span></div><div class="stat"><b>${with360}</b><span>with 360° photos</span></div></div>
      <h2>What do you want to do?</h2>
      <div class="tiles">${can("cars") ? tile("#car/new", "plus", "Add a new car", "Name, photos and 360° views") : ""}${tile("#cars", "cars", "Cars", "Change prices and photos, hide a car")}${tile("#company", "company", "Company details", "Phone, logo, address, hours")}${tile("#texts/hy", "texts", "Page texts", "All the other words on the website")}${tile("#history", "history", "History", "Go back to an earlier version")}${can("users") ? tile("#users", "users", "Users", "Add people and choose their role") : ""}</div>
      ${todo ? `<section class="card"><h2>To do</h2><ul class="plain">${todo}</ul>${none.length > 6 ? `<p class="muted">and ${none.length - 6} more cars.</p>` : ""}</section>` : ""}
      <section class="card"><h2>How it works</h2><ol class="steps"><li><b>Change something</b> and press Save. Photos are saved as soon as you add them.</li><li><b>Wait about a minute.</b> The bar at the top shows "Publishing…" and then "Live on the website".</li><li><b>Made a mistake?</b> Open History and press Restore on an earlier version.</li></ol></section>`;
  },
  cars() {
    const cs = S.data.cars, ed = can("cars");
    const rows = cs.map(c => {
      const own = ownCount(c), thumb = c.photos?.[0] ? `<img class="thumb" src="${esc(photoSrc(c.photos[0]))}" alt="">` : c.stock?.out?.length ? `<img class="thumb" src="${esc(wm(c.stock.out[0]))}" data-more="${esc(JSON.stringify(c.stock.out.slice(1)))}" alt="">` : `<span class="thumb nophoto">No photo</span>`;
      const vis = c.visible !== false;
      return `<li class="car" data-name="${esc(c.name.toLowerCase())}" data-vis="${vis ? 1 : 0}" data-own="${own ? 1 : 0}"><a class="coverlink" href="#car/${esc(c.slug)}" aria-label="${esc(c.name)}">${thumb}</a><div class="carbody"><a class="carname" href="#car/${esc(c.slug)}">${esc(c.name)}</a><small>${esc(REGIONS[c.origin] || "")} · ${esc(FUELS[c.fuel] || "")} · ${esc(c.price || "Price on request")}</small><span class="badges">${own ? `<i class="badge ok">${own} photos</i>` : '<i class="badge warn">Sample photos only</i>'}${c.show360 === false ? '<i class="badge warn">360° off</i>' : `${(c.spin || []).length ? '<i class="badge ok">360° outside</i>' : ""}${c.panorama ? '<i class="badge ok">360° inside</i>' : ""}`}${c.featured ? '<i class="badge">Home page</i>' : ""}</span></div><div class="carfoot"><label class="switch"><input type="checkbox" data-a="toggle" data-slug="${esc(c.slug)}" data-key="visible"${vis ? " checked" : ""}${ed ? "" : " disabled"} aria-label="Show ${esc(c.name)} on the website"><span>On website</span></label><a class="btn" href="#car/${esc(c.slug)}">${ed ? "Edit" : "Open"}</a></div></li>`;
    }).join("");
    const n = f => cs.filter(f).length, chip = (k, l, c) => `<button type="button" class="chip" data-a="chip" data-chip="${k}" aria-pressed="${S.chip === k}">${l} <small>${c}</small></button>`;
    return `${pageHead(`Cars <small>${cs.length}</small>`, "Every car on the website. Switch a car off to hide it, or open it to change photos and details.", ed ? `<a class="btn main" href="#car/new">${ic("plus")} Add a new car</a>` : "")}${readonly("cars")}
      <div class="toolbar"><div class="chips">${chip("all", "All", cs.length)}${chip("shown", "On website", n(c => c.visible !== false))}${chip("hidden", "Hidden", n(c => c.visible === false))}${chip("nophoto", "Need photos", n(c => !ownCount(c)))}</div><input type="search" id="find" placeholder="Find a car by name" aria-label="Find a car by name"></div>${rows ? `<ul class="carsgrid">${rows}</ul>` : '<p class="card">No cars yet. Add the first one.</p>'}`;
  },
  car(id) {
    const isNew = id === "new", i = isNew ? -1 : findCar(id);
    if (!isNew && i < 0) return `<p class="card">This car no longer exists. <a href="#cars">Back to all cars</a></p>`;
    const c = { ...emptyCar(), ...(isNew ? {} : S.data.cars[i]), ...(S.form && S.form.id === id ? S.form.car : {}) }; S.form = null;
    const ed = can("cars"), tab = isNew ? "info" : S.tab, num = (l, k, o = {}) => fld(l, k, c[k] ?? "", { mode: "decimal", ...o });
    const T = [["info", "Main info"], ["specs", "Specifications"]]; if (!isNew) T.push(["photos", "Photos"], ["spin", "360° views"]); T.push(["text", "Description"]); if (!isNew) T.push(["more", "More"]);
    const drives = DRIVES[c.drive] ? DRIVES : { ...DRIVES, [c.drive]: c.drive };
    const info = `<h2>Main information</h2><div class="grid">${fld("Car name", "name", c.name, { req: 1, max: 80, ph: "Kia Sportage Hybrid" })}${select("Comes from", "origin", REGIONS, c.origin, "The country the car is imported from.")}${select("Body type", "body", BODIES, c.body)}${select("Engine type", "fuel", FUELS, c.fuel)}${fld("Price", "price", c.price, { max: 60, ph: "From $31,000", help: 'Write it as visitors should see it. Empty shows "Price on request".' })}${num("Model year", "year", { ph: "2025" })}${fld("Version / trim", "trim", c.trim, { max: 80, ph: "Prestige 2.0" })}</div>
      <h2>Visibility</h2><div class="checks"><label class="switch"><input type="checkbox" name="visible"${c.visible ? " checked" : ""}><span>Show on the website</span></label><label class="switch"><input type="checkbox" name="featured"${c.featured ? " checked" : ""}><span>Show on the home page <small>(up to 6 cars)</small></span></label><label class="switch"><input type="checkbox" name="show360"${c.show360 !== false ? " checked" : ""}><span>Show the 360° views <small>(turn off to hide the 3D and 360° tabs for this car; photos stay)</small></span></label></div>${isNew ? '<p class="info">After you press "Add car" you can add photos and 360° views.</p>' : ""}`;
    const specs = `<h2>Specifications <small>leave empty if you do not know</small></h2><div class="grid">${num("Power (kW)", "kw")}${select("Drive", "drive", drives, c.drive)}${num("Battery (kWh)", "battery", { help: "Electric and hybrid cars only." })}${fld("Range", "range", c.range, { ph: "570 km (WLTP)" })}${fld("Electric-only range", "erange", c.erange, { ph: "90 km" })}${num("Length (mm)", "len", { ph: "4750" })}${num("Wheelbase (mm)", "wb", { ph: "2850" })}${num("Seats", "seats")}${fld("Colour of the 3D model", "color", c.color, { type: "color" })}${fld("Link to the specification source", "src", c.src, { type: "url", ph: "https://", wide: 1 })}</div>`;
    const text = `<h2>Description <small>optional, shown on the car page</small></h2>${tabs("lang", Object.entries(LANGS), "hy")}${Object.entries(LANGS).map(([l, n]) => panel("lang", l, "hy", area(`Description in ${n}`, "note_" + l, c.note?.[l] || "", 6))).join("")}`;
    const showSave = ed && ["info", "specs", "text"].includes(tab);
    const own = ownCount(c), step = (ok, text) => `<li class="${ok ? "done" : ""}">${ok ? ic("check") : '<i class="dot"></i>'}${text}</li>`;
    return `<a class="back" href="#cars">← All cars</a>${pageHead(isNew ? "Add a new car" : esc(c.name), isNew ? "Fill in the main information first. You can add photos and 360° views after the car is saved." : `<span class="badges">${c.visible ? '<i class="badge ok">On website</i>' : '<i class="badge warn">Hidden</i>'}${c.featured ? '<i class="badge">On home page</i>' : ""}${c.show360 === false ? '<i class="badge warn">360° off</i>' : ""}</span>`)}${isNew ? "" : `<ul class="checklist">${step(!!c.name, "Main info")}${step(own > 0, own ? own + " photos" : "Add photos")}${step((c.spin || []).length > 0, "360° outside")}${step(!!c.panorama, "360° inside")}${step(!!(c.note?.hy || c.note?.ru || c.note?.en), "Description")}</ul>`}${readonly("cars")}${tabs("car", T, tab)}
      <form id="carform" data-form="car" data-id="${esc(id)}" novalidate><fieldset class="plain"${ed ? "" : " disabled"}>${panel("car", "info", tab, `<div class="card">${info}</div>`)}${panel("car", "specs", tab, `<div class="card">${specs}</div>`)}${panel("car", "text", tab, `<div class="card">${text}</div>`)}</fieldset></form>
      ${isNew ? "" : `${panel("car", "photos", tab, "", "panel-photos")}${panel("car", "spin", tab, "", "panel-spin")}${panel("car", "more", tab, "", "panel-more")}`}
      ${ed ? `<div id="savebar" class="savebar"${showSave ? "" : " hidden"}><button class="btn main" form="carform">${isNew ? "Add car" : "Save changes"}</button><span id="dirty" class="dirty" hidden>You have unsaved changes</span><a href="#cars">Cancel</a></div>` : ""}`;
  },
  company() {
    const co = S.data.company, T = S.data.texts, ed = can("company");
    const gen = `<h2>Contact and logo</h2><div class="grid">${fld("Company name", "name", co.name, { req: 1, max: 60 })}${fld("Phone number", "phone", co.phone, { req: 1, mode: "tel", max: 24, ph: "+374 93 588558", help: "Used for every Call and SMS button on the website." })}${fld("Logo: big word", "logoTop", co.logoTop, { req: 1, max: 12, ph: "ROYAL" })}${fld("Logo: small words", "logoBottom", co.logoBottom, { max: 18, ph: "AUTO IMPORT" })}${fld("Map link", "map", co.map || "", { type: "url", ph: "https://", help: "Empty: the map searches for the English address." })}${fld("Business directory link", "listing", co.listing || "", { type: "url", ph: "https://", help: "Empty: the link is hidden." })}</div>`;
    const langs = Object.entries(LANGS).map(([l, n]) => panel("co", l, "gen", `<h2>Texts in ${n}</h2><p class="muted">Address, hours and short descriptions shown on the website in ${n}.</p><div class="grid">${S.schema.company.map(f => fld(f.label, `t_${l}_${f.key}`, T[l][f.key] ?? "", { max: 250, wide: 1 })).join("")}</div>`)).join("");
    return `${pageHead("Company details", "The name, phone, logo, address and opening hours shown on the website.")}${readonly("company")}${tabs("co", [["gen", "Contact and logo"], ["hy", "Armenian"], ["ru", "Russian"], ["en", "English"]], "gen")}<form data-form="company" novalidate><fieldset class="plain"${ed ? "" : " disabled"}><div class="card">${panel("co", "gen", "gen", gen)}${langs}</div></fieldset>${ed ? '<div class="savebar"><button class="btn main">Save changes</button><span class="dirty" hidden>You have unsaved changes</span></div>' : ""}</form>`;
  },
  texts(l) {
    l = LANGS[l] ? l : "hy"; const ed = can("texts");
    const row = (k, n, v) => `<div class="pair"><input data-pk="${k}" data-n="${n}" data-i="0" value="${esc(v[0])}" placeholder="Title or question" aria-label="Title or question" maxlength="200"><textarea data-pk="${k}" data-n="${n}" data-i="1" rows="3" placeholder="Text or answer" aria-label="Text or answer">${esc(v[1])}</textarea><button type="button" class="btn bad" data-a="rmpair">Remove</button></div>`;
    const groups = S.schema.texts.map(g => `<details class="card"><summary>${esc(g.title)}</summary><div class="grid">${g.fields.map(s => {
      const v = S.data.texts[l][s.key] ?? (s.type === "line" || s.type === "text" ? "" : []);
      if (s.type === "line") return fld(s.label, "k_" + s.key, v, { max: 200, wide: 1 });
      if (s.type === "text") return area(s.label, "k_" + s.key, v);
      if (s.type === "list") return area(s.label, "k_" + s.key, v.join("\n"), Math.max(4, v.length + 2), "One item on each line.");
      return `<fieldset class="wide pairs" data-key="${s.key}"><legend>${esc(s.label)}</legend>${v.map((p, n) => row(s.key, n, p)).join("")}<button type="button" class="btn" data-a="addpair">+ Add another</button></fieldset>`;
    }).join("")}</div></details>`).join("");
    const src = [...S.data.sources, ["", ""]].map((s, n) => `<div class="grid">${fld("Source name", `s_${n}_0`, s[0])}${fld("Link", `s_${n}_1`, s[1], { type: "url", ph: "https://" })}</div>`).join("");
    return `${pageHead("Page texts", "Open a group to change its texts. Each language is saved separately. {name}, {phone}, {short}, {full} and {hours} are filled in from Company details.")}${readonly("texts")}<div class="tabs">${Object.entries(LANGS).map(([k, n]) => `<a href="#texts/${k}"${k === l ? ' aria-current="true"' : ""}>${n}</a>`).join("")}</div>
      <form data-form="texts" data-l="${l}"><fieldset class="plain"${ed ? "" : " disabled"}>${groups}</fieldset>${ed ? `<div class="savebar"><button class="btn main">Save ${LANGS[l]} texts</button><span class="dirty" hidden>You have unsaved changes</span></div>` : ""}</form>
      <form data-form="sources"><fieldset class="plain"${ed ? "" : " disabled"}><details class="card"><summary>Sources shown under the import rules (all languages)</summary>${src}${ed ? '<button class="btn main">Save sources</button>' : ""}</details></fieldset></form>`;
  },
  async history() {
    const list = await (await gh(`${repoPath()}/commits?path=${FILE}&sha=${encodeURIComponent(S.branch)}&per_page=40`)).json(), ed = can("restore");
    const rows = list.map((c, n) => `<li><div class="grow"><b>${esc(c.commit.message.split("\n")[0])}</b><small>${esc(new Date(c.commit.author.date).toLocaleString("en-GB", { timeZone: "Asia/Yerevan", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }))} · ${esc(c.author?.login || c.commit.author.name || "")}</small></div>${n === 0 ? '<small>current</small>' : ed ? `<button class="btn" data-a="restore" data-sha="${esc(c.sha)}">Restore</button>` : ""}</li>`).join("");
    return `${pageHead("History", "Every save is kept. Times are Yerevan time. Press Restore to put an earlier version back. The list of users stays as it is.")}${rows ? `<ul class="rows hist">${rows}</ul>` : '<p class="card">No earlier versions yet.</p>'}`;
  },
  users() {
    const list = S.data.admin?.users || [];
    const rows = list.map(u => `<li class="user"><span class="avatar">${esc(u.login.slice(0, 1).toUpperCase())}</span><div class="grow"><b>${esc(u.login)}</b>${u.login.toLowerCase() === S.login.toLowerCase() ? ' <i class="badge">you</i>' : ""}</div><select data-a="role" data-login="${esc(u.login)}" aria-label="Role of ${esc(u.login)}">${Object.entries(ROLES).map(([k, [n]]) => `<option value="${k}"${k === u.role ? " selected" : ""}>${n}</option>`).join("")}</select><button class="btn bad" data-a="rmuser" data-login="${esc(u.login)}">Remove</button></li>`).join("");
    return `${pageHead("Users", "People who can use this admin, and what each one may do.")}${rows ? `<ul class="rows">${rows}</ul>` : '<p class="card">Nobody is added yet.</p>'}
      <form class="card" data-form="adduser"><h2>Add a person</h2><div class="grid">${fld("GitHub user name", "login", "", { req: 1, max: 39, ph: "john-smith", help: "Their name on GitHub (github.com/…)." })}${select("Role", "role", Object.fromEntries(Object.entries(ROLES).map(([k, v]) => [k, v[0]])), "editor")}</div><button class="btn main">Add person</button></form>
      <section class="card"><h2>How to give a new person access</h2><ol class="steps"><li>On GitHub open the repository, then <b>Settings → Collaborators → Add people</b>, and invite them by their GitHub name. They accept the invitation (they get an email).</li><li>They create their own access key: GitHub <b>Settings → Developer settings → Fine-grained tokens</b>, for this one repository only, with <b>Contents: Read and write</b>.</li><li>Add their GitHub name here and choose a role.</li><li>They open the admin address and sign in with the repository name and their own key.</li></ol></section>
      <section class="card"><h2>What each role can do</h2><ul class="plain">${Object.values(ROLES).map(([n, d]) => `<li><b>${esc(n)}</b><small>${esc(d)}</small></li>`).join("")}</ul><p class="info">Roles control what this admin shows. They are a guide for your staff, not a lock: a person who has a GitHub key for the repository can technically change files in GitHub itself. Give keys only to people you trust, and remove people you no longer work with.</p></section>`;
  },
};

function applyFilter() {
  const q = ($("#find")?.value || "").trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  document.querySelectorAll("li.car").forEach(li => {
    const okChip = S.chip === "all" || (S.chip === "shown" && li.dataset.vis === "1") || (S.chip === "hidden" && li.dataset.vis === "0") || (S.chip === "nophoto" && li.dataset.own === "0");
    li.hidden = !(okChip && li.dataset.name.normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q));
  });
}
async function show() {
  const [name, arg] = (location.hash.slice(1) || "overview").split("/");
  if (!screens[name] || (name === "users" && !can("users"))) return location.hash = "overview";
  document.querySelectorAll("#nav a").forEach(a => a.toggleAttribute("aria-current", a.dataset.nav === (name === "car" ? "cars" : name)));
  if (name !== "car") S.tabFor = "";
  else if (S.tabFor !== arg) { S.tab = "info"; S.tabFor = arg; }
  let html; try { html = await screens[name](arg); } catch (e) { html = `<p class="flash bad">${esc(e.message)}</p>`; }
  $("#view").innerHTML = html; window.scrollTo(0, 0); S.dirty = false;
  if (name === "car" && arg !== "new") renderPhotos();
  if (name === "cars") applyFilter();
}

/* ---------- actions ---------- */
const carName = slug => S.data.cars[findCar(slug)]?.name || "car";
const upload = (g, files) => run(async () => { guard("cars"); await addPhotos(here(), g, files); renderPhotos(); flash("Photos added. " + SAVED); });
document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b || b.matches("input,select")) return;
  const a = b.dataset.a, slug = here();
  if (a === "closeflash") { $("#msg").innerHTML = ""; return; }
  if (a === "tab") {
    const g = b.dataset.g, t = b.dataset.t;
    b.parentElement.querySelectorAll("[data-a=tab]").forEach(x => x.setAttribute("aria-selected", String(x === b)));
    document.querySelectorAll(`[data-pg="${g}"]`).forEach(p => { p.hidden = p.dataset.panel !== t; });
    if (g === "car") { S.tab = t; const sb = $("#savebar"); if (sb) sb.hidden = !["info", "specs", "text"].includes(t); }
    return;
  }
  if (a === "chip") { S.chip = b.dataset.chip; document.querySelectorAll(".chips [data-chip]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); return applyFilter(); }
  if (a === "signout") { sessionStorage.removeItem("gh.token"); localStorage.removeItem("gh.token"); location.hash = ""; location.reload(); return; }
  if (a === "addpair") { const set = b.closest(".pairs"), n = set.querySelectorAll(".pair").length, k = set.dataset.key, div = document.createElement("div"); div.className = "pair";
    div.innerHTML = `<input data-pk="${k}" data-n="${n}" data-i="0" placeholder="Title or question" aria-label="Title or question" maxlength="200"><textarea data-pk="${k}" data-n="${n}" data-i="1" rows="3" placeholder="Text or answer" aria-label="Text or answer"></textarea><button type="button" class="btn bad" data-a="rmpair">Remove</button>`; b.before(div); div.querySelector("input").focus(); markDirty(); return; }
  if (a === "rmpair") { b.closest(".pair").remove(); markDirty(); return; }
  if (a === "move") return run(async () => { guard("cars"); const { g, p, to } = b.dataset; await commit(`Changed photos of ${carName(slug)}`, d => { const l = d.cars[d.cars.findIndex(x => x.slug === slug)][g], at = l.indexOf(p); if (at < 0) return; const t = to === "first" ? 0 : at + (to === "back" ? -1 : 1); if (t < 0 || t >= l.length) return; l.splice(at, 1); l.splice(t, 0, p); }); renderPhotos(); });
  if (a === "delphoto") { if (!confirm("Delete this photo?")) return; return run(async () => { guard("cars"); const { g, p } = b.dataset; await commit(`Changed photos of ${carName(slug)}`, d => { const c = d.cars[d.cars.findIndex(x => x.slug === slug)]; if (g === "panorama") c.panorama = ""; else c[g] = c[g].filter(x => x !== p); }); renderPhotos(); flash("Photo deleted. " + SAVED); }); }
  if (a === "nostock") { if (!confirm("Remove the sample photos of this car?")) return; return run(async () => { guard("cars"); await commit(`Removed sample photos from ${carName(slug)}`, d => { d.cars[d.cars.findIndex(x => x.slug === slug)].stock = { out: [], in: [] }; }); renderPhotos(); flash("Sample photos removed. " + SAVED); }); }
  if (a === "delcar") { if (!confirm("Delete this car?")) return; return run(async () => { guard("delete"); const name = carName(slug); await commit(`Deleted ${name}`, d => { d.cars = d.cars.filter(x => x.slug !== slug); }); S.dirty = false; S.keep = true; location.hash = "cars"; flash("Car deleted. You can bring it back from History."); }); }
  if (a === "restore") { if (!confirm("Put this earlier version back on the website? Later changes will be replaced.")) return; return run(async () => { guard("restore"); const old = await readFileAt(b.dataset.sha); await commit("Restored an earlier version", cur => ({ ...old, admin: cur.admin })); await show(); flash("The earlier version is back. " + SAVED); }); }
  if (a === "rmuser") { if (!confirm(`Remove ${b.dataset.login}? They will not be able to use this admin.`)) return; return run(async () => { guard("users"); const login = b.dataset.login; await commit(`Removed ${login} from the admin`, d => { const l = (d.admin?.users || []).filter(u => u.login.toLowerCase() !== login.toLowerCase()); if (!l.some(u => u.role === "owner")) throw new Problem("There must always be at least one Owner."); d.admin = { users: l }; }); await show(); flash("Removed. " + SAVED); }); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.matches('input[data-a="toggle"]')) return run(async () => { guard("cars"); const s = t.dataset.slug, k = t.dataset.key, val = t.checked; await commit(`${val ? "Showed" : "Hid"} ${carName(s)}`, d => { d.cars[d.cars.findIndex(x => x.slug === s)][k] = val; }); await show(); flash(SAVED); }, show);
  if (t.matches("input[data-up]")) { const files = [...t.files]; t.value = ""; if (files.length) upload(t.dataset.up, files); return; }
  if (t.matches('select[data-a="role"]')) return run(async () => { guard("users"); const login = t.dataset.login, role = t.value; await commit(`Changed role of ${login} to ${ROLES[role][0]}`, d => { const l = d.admin?.users || [], u = l.find(x => x.login.toLowerCase() === login.toLowerCase()); if (!u) return; u.role = role; if (!l.some(x => x.role === "owner")) throw new Problem("There must always be at least one Owner."); d.admin = { users: l }; }); if (login.toLowerCase() === S.login.toLowerCase() && !(await isRepoAdmin())) { S.role = role; setWho(); } await show(); flash("Role changed. " + SAVED); }, show);
});
for (const ev of ["dragover", "dragleave", "drop"]) document.addEventListener(ev, e => {
  const d = e.target.closest?.(".drop"); if (!d) return;
  e.preventDefault(); d.classList.toggle("over", ev === "dragover");
  if (ev === "drop" && e.dataTransfer?.files.length) upload(d.dataset.g, [...e.dataTransfer.files]);
});
function markDirty() { S.dirty = true; document.querySelectorAll(".dirty").forEach(x => { x.hidden = false; }); }
document.addEventListener("input", e => {
  if (e.target.id === "find") return applyFilter();
  if (e.target.closest("form[data-form]:not([data-form=adduser])") && !e.target.matches("input[data-up]")) markDirty();
});
document.addEventListener("submit", e => {
  const f = e.target.closest("form[data-form]"); if (!f) return;
  e.preventDefault(); const kind = f.dataset.form;
  if (kind === "login") return login(f);
  run(async () => {
    if (kind === "car") {
      guard("cars");
      const id = f.dataset.id, [car, errors] = carFromForm(f);
      if (errors.length) { S.form = { id, car }; flash(errors.join(" "), "bad"); f.querySelector("[name=name]").focus(); return; }
      let slug = id;
      await commit(id === "new" ? `Added ${car.name}` : `Edited ${car.name}`, d => {
        if (car.featured && d.cars.filter(x => x.featured && x.slug !== id).length >= 6) throw new Problem("Only 6 cars can be shown on the home page. Remove another car from the home page first.");
        if (id === "new") { slug = newSlug(car.name); d.cars.push({ ...emptyCar(), ...car, slug }); }
        else { const i = d.cars.findIndex(x => x.slug === id); if (i < 0) throw new Problem("This car no longer exists."); d.cars[i] = { ...d.cars[i], ...car }; }
      });
      flash(id === "new" ? "Car added. Now add its photos. " + SAVED : SAVED);
      if (id === "new") { S.keep = true; S.tab = "photos"; S.tabFor = slug; location.hash = "car/" + slug; }
      else { document.querySelectorAll(".dirty").forEach(x => { x.hidden = true; }); S.dirty = false; const h = document.querySelector(".title h1"); if (h) h.textContent = car.name; }
      return;
    }
    if (kind === "company") {
      guard("company");
      const v = n => f.elements[n].value, errors = [], co = { name: clean(v("name"), 60), logoTop: clean(v("logoTop"), 12), logoBottom: clean(v("logoBottom"), 18), phone: clean(v("phone"), 24), map: cleanUrl(v("map")), listing: cleanUrl(v("listing")) };
      if (!co.name || !co.logoTop) errors.push("Enter the company name and the logo word.");
      if (!/^\+?[0-9 ()\-]{6,24}$/.test(co.phone)) errors.push("The phone number may contain only digits, spaces, +, - and brackets.");
      for (const [k, label] of [["map", "Map link"], ["listing", "Directory link"]]) if (v(k).trim() && !co[k]) errors.push(`${label} must start with https:// and contain no spaces.`);
      const texts = {};
      for (const l in LANGS) { texts[l] = {}; for (const s of S.schema.company) { const t = clean(v(`t_${l}_${s.key}`), 250); if (!t && ["full", "short", "hoursNote"].includes(s.key)) errors.push(`${LANGS[l]}: fill in "${s.label}".`); texts[l][s.key] = t; } }
      if (errors.length) return flash(errors.join(" "), "bad");
      await commit("Changed company details", d => { d.company = co; for (const l in texts) Object.assign(d.texts[l], texts[l]); }); S.dirty = false; document.querySelectorAll(".dirty").forEach(x => { x.hidden = true; }); flash(SAVED); return;
    }
    if (kind === "texts") {
      guard("texts");
      const l = f.dataset.l, nw = {};
      for (const g of S.schema.texts) for (const s of g.fields) {
        if (s.type === "pairs") { const set = f.querySelector(`.pairs[data-key="${s.key}"]`); nw[s.key] = [...set.querySelectorAll(".pair")].map(r => [clean(r.querySelector("input").value, 200), clean(r.querySelector("textarea").value, 1500)]).filter(p => p[0] || p[1]); continue; }
        const el = f.elements["k_" + s.key]; if (!el) continue;
        if (s.type === "list") nw[s.key] = el.value.split("\n").map(x => clean(x, 600)).filter(Boolean);
        else { const t = clean(el.value, s.type === "text" ? 1500 : 200); if (t) nw[s.key] = t; }
      }
      await commit(`Changed ${LANGS[l]} texts`, d => { Object.assign(d.texts[l], nw); }); S.dirty = false; document.querySelectorAll(".dirty").forEach(x => { x.hidden = true; }); flash(`${LANGS[l]} texts saved. ${SAVED}`); return;
    }
    if (kind === "sources") {
      guard("texts");
      const list = []; for (let n = 0; f.elements[`s_${n}_0`]; n++) { const a = clean(f.elements[`s_${n}_0`].value, 60), raw = f.elements[`s_${n}_1`].value, u = cleanUrl(raw); if (!a && !raw.trim()) continue; if (!a || !u) return flash("Each source needs a name and a link that starts with https://", "bad"); list.push([a, u]); }
      await commit("Changed import rule sources", d => { d.sources = list; }); flash("Sources saved. " + SAVED); return;
    }
    if (kind === "adduser") {
      guard("users");
      const login = f.elements.login.value.trim().replace(/^@/, ""), role = f.elements.role.value;
      if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/.test(login)) throw new Problem("Write only the GitHub user name, for example john-smith.");
      if (!ROLES[role]) throw new Problem("Choose a role.");
      if ((S.data.admin?.users || []).some(u => u.login.toLowerCase() === login.toLowerCase())) throw new Problem(`${login} is already in the list.`);
      try { await gh(`/users/${encodeURIComponent(login)}`); } catch (e) { throw new Problem(e.status === 404 ? `There is no GitHub user called "${login}". Check the spelling.` : e.message); }
      await commit(`Added ${login} to the admin as ${ROLES[role][0]}`, d => { const l = d.admin?.users || []; if (!l.some(u => u.login.toLowerCase() === login.toLowerCase())) l.push({ login, role }); d.admin = { users: l }; });
      await show(); flash(`${login} added. Now they can sign in with their own key. ${SAVED}`);
    }
  });
});
addEventListener("beforeunload", e => { if (S.dirty) e.preventDefault(); });
addEventListener("hashchange", () => {
  if (S.dirty && !confirm("You have changes that are not saved. Continue and lose them?")) { history.back(); return; }
  S.dirty = false; if (S.keep) S.keep = false; else $("#msg").innerHTML = "";
  if (S.data) show();
});
/* sample photo names that no longer exist: try the next one, then show a plain box */
document.addEventListener("error", e => {
  const i = e.target; if (!(i instanceof HTMLImageElement) || !i.dataset.more) return;
  const rest = JSON.parse(i.dataset.more);
  if (rest.length) { i.dataset.more = JSON.stringify(rest.slice(1)); i.src = wm(rest[0]); }
  else { const n = document.createElement("span"); n.className = "thumb nophoto"; n.textContent = "Sample photo"; i.replaceWith(n); }
}, true);

/* ---------- sign in ---------- */
let repoAdmin = false;
const isRepoAdmin = async () => repoAdmin;
function setWho() { document.querySelectorAll("#nav a:not(:has(svg))").forEach(a => a.insertAdjacentHTML("afterbegin", ic(a.dataset.nav))); $("#who").textContent = S.login; $("#role").textContent = ROLES[S.role][0]; $("#navUsers").hidden = !can("users"); }
function guessRepo() {
  const m = location.hostname.match(/^([^.]+)\.github\.io$/); if (!m) return "";
  const part = location.pathname.split("/").filter(Boolean)[0];
  return `${m[1]}/${part && part !== "admin" ? part : m[1] + ".github.io"}`;
}
async function start(token, repo, remember) {
  const m = repo.trim().match(/^([\w.-]+)\/([\w.-]+)$/); if (!m) throw new Problem("Write the repository as owner/name, for example mycompany/royal-auto-import.");
  Object.assign(S, { token: token.trim(), owner: m[1], repo: m[2] });
  const info = await (await gh(repoPath())).json();
  if (!info.permissions?.push) throw new Problem("This key can read the repository but not change it. Give it \"Contents: Read and write\".");
  S.branch = info.default_branch; repoAdmin = info.permissions.admin === true;
  S.schema = await (await fetch("schema.json", { cache: "no-store" })).json();
  await loadFresh(S.branch);
  try { S.login = (await (await gh("/user")).json()).login || ""; } catch (e) { S.login = ""; }
  if (!S.login) S.login = S.owner;
  const same = u => u.login.toLowerCase() === S.login.toLowerCase(), rec = (S.data.admin?.users || []).find(same);
  if (repoAdmin) {
    S.role = "owner";
    if (!rec) await commit("Set up admin users", d => { const l = d.admin?.users || []; l.push({ login: S.login, role: "owner" }); d.admin = { users: l }; });
  } else if (rec) S.role = ROLES[rec.role] ? rec.role : "viewer";
  else throw new Problem(`The GitHub account "${S.login}" has not been added to this admin yet. Ask the Owner to add you in Users.`);
  (remember ? localStorage : sessionStorage).setItem("gh.token", S.token); localStorage.setItem("gh.repo", repo.trim());
  $("#login").hidden = true; $("#app").hidden = false; setWho(); setPub("", ""); await show();
}
function login(f) {
  run(async () => { try { await start(f.elements.token.value, f.elements.repo.value, f.elements.remember.checked); } catch (e) { sessionStorage.removeItem("gh.token"); localStorage.removeItem("gh.token"); throw e; } });
}
(async function init() {
  const f = $("#loginForm"); f.elements.repo.value = localStorage.getItem("gh.repo") || guessRepo();
  const saved = sessionStorage.getItem("gh.token") || localStorage.getItem("gh.token");
  if (saved && f.elements.repo.value) run(async () => { try { await start(saved, f.elements.repo.value, !!localStorage.getItem("gh.token")); } catch (e) { sessionStorage.removeItem("gh.token"); localStorage.removeItem("gh.token"); throw e; } });
})();
