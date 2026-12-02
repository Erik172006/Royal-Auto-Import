"use strict";
/* Admin for the GitHub Pages version. Saves go straight into the GitHub repository:
   one commit per save, and GitHub Pages publishes it about a minute later. */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const REGIONS = { kr: "South Korea", cn: "China", us: "USA", eu: "Europe" };
const BODIES = { suv: "SUV / crossover", sedan: "Sedan", hatchback: "Hatchback", wagon: "Wagon", minivan: "Minivan", pickup: "Pickup" };
const FUELS = { petrol: "Petrol", diesel: "Diesel", hybrid: "Hybrid", phev: "Plug-in hybrid", erev: "Range-extended electric", ev: "Electric" };
const LANGS = { hy: "Armenian", ru: "Russian", en: "English" };
const GROUPS = {
  photos: ["Outside photos", "The first photo is the main picture of the car.", 20],
  inside: ["Inside photos", "Dashboard, seats, boot.", 20],
  spin: ["360° outside", "24 to 36 photos taken while walking around the car, in order. Visitors drag to turn the car.", 48],
  panorama: ["360° inside", "One photo from a 360° camera (twice as wide as it is tall). Visitors drag to look around.", 1],
};
const FILE = "data/site.json";
const S = { token: "", owner: "", repo: "", branch: "main", data: null, schema: null, local: {}, dirty: false };

/* ---------- text cleaning (same rules as the website expects) ---------- */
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
async function readFileAt(ref) {
  const r = await gh(`${repoPath()}/contents/${FILE}?ref=${encodeURIComponent(ref)}`, { accept: "application/vnd.github.raw+json" });
  const d = JSON.parse(await r.text());
  if (!d || !d.cars || !d.company || !d.texts) throw new Problem("The content file looks damaged. Open History to go back to an earlier version.");
  return d;
}
async function blob(base64) { return (await (await gh(`${repoPath()}/git/blobs`, { json: { content: base64, encoding: "base64" } })).json()).sha; }
const utf8b64 = s => { let b = ""; for (const x of new TextEncoder().encode(s)) b += String.fromCharCode(x); return btoa(b); };

/* Change the content: fetch the newest version, apply the change, save everything as ONE commit.
   If someone else saved at the same moment, try again on top of their version. */
async function commit(message, change, files = {}) {
  const shas = {};
  for (const [path, b64] of Object.entries(files)) shas[path] = await blob(b64);
  for (let attempt = 0; attempt < 4; attempt++) {
    const head = (await (await gh(`${repoPath()}/git/ref/heads/${S.branch}`)).json()).object.sha;
    const base = (await (await gh(`${repoPath()}/git/commits/${head}`)).json()).tree.sha;
    const data = await readFileAt(head);
    const result = change(data) || data;
    const json = JSON.stringify(result, null, 1);
    const tree = [{ path: FILE, mode: "100644", type: "blob", sha: await blob(utf8b64(json)) },
      ...Object.entries(shas).map(([path, sha]) => ({ path, mode: "100644", type: "blob", sha }))];
    const t = (await (await gh(`${repoPath()}/git/trees`, { json: { base_tree: base, tree } })).json()).sha;
    const c = (await (await gh(`${repoPath()}/git/commits`, { json: { message, tree: t, parents: [head] } })).json()).sha;
    try {
      await gh(`${repoPath()}/git/refs/heads/${S.branch}`, { method: "PATCH", json: { sha: c, force: false } });
    } catch (e) { if (e.message === "conflict" && attempt < 3) continue; throw e.message === "conflict" ? new Problem("Someone else saved at the same time. Reload the page and try again.") : e; }
    S.data = result; S.dirty = false; S.saved = Date.now();
    return result;
  }
}

/* ---------- small helpers ---------- */
const findCar = slug => S.data.cars.findIndex(c => c.slug === slug);
function newSlug(name) {
  let s = name.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "car-" + Math.random().toString(36).slice(2, 8);
  const base = s; for (let n = 2; findCar(s) >= 0; n++) s = base + "-" + n;
  return s;
}
const emptyCar = () => ({ slug: "", name: "", origin: "kr", body: "suv", fuel: "petrol", year: null, trim: "", kw: null, drive: "", battery: null, range: "", erange: "", len: null, wb: null, seats: null,
  color: "#8b97a8", src: "", price: "", note: { hy: "", ru: "", en: "" }, visible: true, featured: false, photos: [], inside: [], spin: [], panorama: "", stock: { out: [], in: [] } });
const wm = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=320";
const photoSrc = p => S.local[p] || "../" + p;
const input = (label, name, value, attrs = "", help = "") => `<label><span>${esc(label)}</span><input name="${esc(name)}" value="${esc(value)}" ${attrs}>${help ? `<small>${esc(help)}</small>` : ""}</label>`;
const area = (label, name, value, rows = 3) => `<label class="wide"><span>${esc(label)}</span><textarea name="${esc(name)}" rows="${rows}">${esc(value)}</textarea></label>`;
const select = (label, name, options, value) => `<label><span>${esc(label)}</span><select name="${esc(name)}">${Object.entries(options).map(([k, v]) => `<option value="${esc(k)}"${k === value ? " selected" : ""}>${esc(v)}</option>`).join("")}</select></label>`;
function flash(text, type = "ok") { const el = $("#msg"); el.innerHTML = `<p class="flash ${type}" role="status">${esc(text)}</p>`; el.scrollIntoView({ block: "nearest" }); }
const SAVED = "Saved. The live website updates in about a minute.";
const natural = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true });

async function run(fn) {
  document.body.classList.add("busy");
  try { await fn(); } catch (e) { flash(e instanceof Problem ? e.message : "Something went wrong: " + e.message, "bad"); }
  finally { document.body.classList.remove("busy"); }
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
  for (const q of [.85, .72, .6]) { out = await new Promise(d => c.toBlob(d, "image/jpeg", q)); if (out && out.size < 700000) break; }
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

/* ---------- forms to data ---------- */
function carFromForm(f) {
  const v = n => f.elements[n]?.value ?? "", errors = [], c = {};
  c.name = clean(v("name"), 80); if (!c.name) errors.push("Enter the car name.");
  for (const [k, list, label] of [["origin", REGIONS, "country"], ["body", BODIES, "body type"], ["fuel", FUELS, "engine type"]]) { c[k] = v(k); if (!list[c[k]]) errors.push(`Choose a value for: ${label}.`); }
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
  c.visible = f.elements.visible.checked; c.featured = f.elements.featured.checked;
  return [c, errors];
}

/* ---------- screens ---------- */
const screens = {
  cars() {
    const rows = S.data.cars.map(c => {
      const own = (c.photos || []).length + (c.inside || []).length, thumb = c.photos?.[0] ? `<img src="${esc(photoSrc(c.photos[0]))}" alt="">` : c.stock?.out?.length ? `<img src="${esc(wm(c.stock.out[0]))}" data-more="${esc(JSON.stringify(c.stock.out.slice(1)))}" alt="">` : `<span class="nophoto">No photo</span>`;
      const pill = (k, on, off) => `<button class="pill ${c[k] ? "on" : ""}" data-a="toggle" data-slug="${esc(c.slug)}" data-key="${k}">${c[k] ? on : off}</button>`;
      return `<li class="car" data-name="${esc(c.name.toLowerCase())}">${thumb}<div class="grow"><a href="#car/${esc(c.slug)}"><b>${esc(c.name)}</b></a><small>${esc(REGIONS[c.origin] || "")} · ${esc(FUELS[c.fuel] || "")} · ${esc(c.price || "Price on request")} · ${own ? own + " own photos" : "no own photos yet"}</small></div>${pill("visible", "On website", "Hidden")}${pill("featured", "★ On home page", "☆ Not on home")}<a class="button" href="#car/${esc(c.slug)}">Edit</a></li>`;
    }).join("");
    return `<div class="title"><h1>Cars <small>${S.data.cars.length}</small></h1><a class="button main" href="#car/new">+ Add a new car</a></div><input type="search" id="find" placeholder="Find a car by name" aria-label="Find a car by name">${rows ? `<ul class="cars">${rows}</ul>` : `<p class="box">No cars yet. Add the first one.</p>`}`;
  },
  car(id) {
    const isNew = id === "new", i = isNew ? -1 : findCar(id);
    if (!isNew && i < 0) return `<p class="box">This car no longer exists. <a href="#cars">Back to all cars</a></p>`;
    const c = { ...emptyCar(), ...(isNew ? {} : S.data.cars[i]), ...(S.form && S.form.id === id ? S.form.car : {}) }; S.form = null;
    const num = (l, k) => input(l, k, c[k] ?? "", 'inputmode="decimal"');
    const form = `<form class="box" data-form="car" data-id="${esc(id)}"><h2>Main information</h2><div class="fields">${input("Car name", "name", c.name, 'required maxlength="80"', "For example: Kia Sportage Hybrid")}${select("Comes from", "origin", REGIONS, c.origin)}${select("Body type", "body", BODIES, c.body)}${select("Engine type", "fuel", FUELS, c.fuel)}${input("Price", "price", c.price, 'maxlength="60"', 'Write it as visitors should see it. Empty shows "Price on request".')}${input("Version / trim", "trim", c.trim)}</div>
      <h2>Specifications <small>leave empty if unknown</small></h2><div class="fields">${num("Model year", "year")}${num("Power (kW)", "kw")}${input("Drive", "drive", c.drive, "", "FWD, RWD or AWD")}${num("Battery (kWh)", "battery")}${input("Range", "range", c.range, "", "For example: 570 km (WLTP)")}${input("Electric-only range", "erange", c.erange)}${num("Length (mm)", "len")}${num("Wheelbase (mm)", "wb")}${num("Seats", "seats")}${input("Colour of the 3D model", "color", c.color, 'type="color"')}${input("Link to the specification source", "src", c.src, 'type="url" placeholder="https://"')}</div>
      <h2>Description <small>optional</small></h2><div class="fields">${Object.entries(LANGS).map(([l, n]) => area(`Description in ${n}`, "note_" + l, c.note?.[l] || "")).join("")}</div>
      <div class="checks"><label><input type="checkbox" name="visible"${c.visible ? " checked" : ""}> Show on the website</label><label><input type="checkbox" name="featured"${c.featured ? " checked" : ""}> Show on the home page (up to 6 cars)</label></div>
      <div class="savebar"><button class="main">${isNew ? "Add car" : "Save changes"}</button><a href="#cars">Back to all cars</a></div></form>`;
    let photos = "";
    if (!isNew) {
      const stock = (c.stock?.out || []).length + (c.stock?.in || []).length;
      for (const [g, [title, help, limit]] of Object.entries(GROUPS)) {
        const list = g === "panorama" ? [c.panorama].filter(Boolean) : c[g] || [];
        const items = list.map((p, n) => `<li><img src="${esc(photoSrc(p))}" alt="Photo ${n + 1}" loading="lazy"><span>${n + 1}</span><div>${g === "panorama" ? "" : `<button class="small" data-a="move" data-g="${g}" data-p="${esc(p)}" data-to="back" title="Move earlier" aria-label="Move earlier"${n === 0 ? " disabled" : ""}>←</button><button class="small" data-a="move" data-g="${g}" data-p="${esc(p)}" data-to="next" title="Move later" aria-label="Move later"${n === list.length - 1 ? " disabled" : ""}>→</button>${g === "photos" && n > 0 ? `<button class="small" data-a="move" data-g="${g}" data-p="${esc(p)}" data-to="first">Make main</button>` : ""}`}<button class="small" data-a="delphoto" data-g="${g}" data-p="${esc(p)}" title="Delete this photo">Delete</button></div></li>`).join("");
        photos += `<section class="box" id="${g}"><h2>${title} <small>${list.length}${limit > 1 ? " of " + limit : ""}</small></h2><p class="muted">${help}</p>${items ? `<ul class="photos">${items}</ul>` : ""}${g === "photos" && stock && !list.length ? `<p class="note">The website now shows ${stock} sample photos from Wikimedia Commons for this model. Your own photos replace them.</p>` : ""}<form class="upload" data-form="upload" data-g="${g}"><input type="file" accept="image/jpeg,image/png,image/webp" ${g === "panorama" ? "" : "multiple"} required aria-label="Choose photos: ${title}"><button>Upload</button></form></section>`;
      }
      if (stock) photos += `<section class="box"><h2>Sample photos</h2><p class="muted">This car has ${stock} sample photos from Wikimedia Commons. Remove them if they show the wrong version. Your own photos always come first.</p><button class="danger" data-a="nostock">Remove sample photos</button></section>`;
      photos += `<section class="box"><h2>Delete this car</h2><p class="muted">To take it off the website for a while, untick "Show on the website" instead.</p><button class="danger" data-a="delcar">Delete car</button></section>`;
    }
    return `<div class="title"><h1>${isNew ? "Add a new car" : esc(c.name)}</h1></div>${form}${photos}`;
  },
  company() {
    const co = S.data.company, T = S.data.texts;
    return `<h1>Company details</h1><form class="box" data-form="company"><div class="fields">${input("Company name", "name", co.name, 'required maxlength="60"')}${input("Phone number", "phone", co.phone, 'required inputmode="tel" maxlength="24"', "Used for every call and SMS button.")}${input("Logo: large word", "logoTop", co.logoTop, 'required maxlength="12"')}${input("Logo: small words", "logoBottom", co.logoBottom, 'maxlength="18"')}${input("Map link", "map", co.map || "", 'type="url" placeholder="https://"', "Empty: the map searches for the English address.")}${input("Business directory link", "listing", co.listing || "", 'type="url" placeholder="https://"', "Empty: the link is hidden.")}</div>
      ${Object.entries(LANGS).map(([l, n]) => `<h2>In ${n}</h2><div class="fields">${S.schema.company.map(f => input(f.label, `t_${l}_${f.key}`, T[l][f.key] ?? "", 'maxlength="250"')).join("")}</div>`).join("")}<div class="savebar"><button class="main">Save changes</button></div></form>`;
  },
  texts(l) {
    l = LANGS[l] ? l : "hy";
    const row = (k, n, v) => `<div class="pair"><input data-pk="${k}" data-n="${n}" data-i="0" value="${esc(v[0])}" placeholder="Title or question" aria-label="Title or question" maxlength="200"><textarea data-pk="${k}" data-n="${n}" data-i="1" rows="3" placeholder="Text or answer" aria-label="Text or answer">${esc(v[1])}</textarea><button type="button" class="small danger" data-a="rmpair">Remove</button></div>`;
    const groups = S.schema.texts.map(g => `<details class="box"><summary>${esc(g.title)}</summary><div class="fields">${g.fields.map(s => {
      const v = S.data.texts[l][s.key] ?? (s.type === "line" || s.type === "text" ? "" : []);
      if (s.type === "line") return input(s.label, "k_" + s.key, v, 'maxlength="200"');
      if (s.type === "text") return area(s.label, "k_" + s.key, v);
      if (s.type === "list") return area(s.label, "k_" + s.key, v.join("\n"), Math.max(4, v.length + 2));
      return `<fieldset class="wide pairs" data-key="${s.key}"><legend>${esc(s.label)}</legend>${v.map((p, n) => row(s.key, n, p)).join("")}<button type="button" class="small" data-a="addpair">+ Add another</button></fieldset>`;
    }).join("")}</div></details>`).join("");
    const src = [...S.data.sources, ["", ""]].map((s, n) => `<div class="fields">${input("Source name", `s_${n}_0`, s[0])}${input("Link", `s_${n}_1`, s[1], 'type="url" placeholder="https://"')}</div>`).join("");
    return `<h1>Page texts</h1><p class="muted">Each language is saved separately. {name}, {phone}, {short}, {full} and {hours} are filled in from Company details.</p><div class="tabs">${Object.entries(LANGS).map(([k, n]) => `<a href="#texts/${k}"${k === l ? ' aria-current="true"' : ""}>${n}</a>`).join("")}</div>
      <form data-form="texts" data-l="${l}">${groups}<div class="savebar"><button class="main">Save ${LANGS[l]} texts</button></div></form><form data-form="sources"><details class="box"><summary>Sources shown under the import rules (all languages)</summary>${src}<button>Save sources</button></details></form>`;
  },
  async history() {
    const list = await (await gh(`${repoPath()}/commits?path=${FILE}&sha=${encodeURIComponent(S.branch)}&per_page=40`)).json();
    const rows = list.map((c, n) => `<li><div class="grow"><b>${esc(new Date(c.commit.author.date).toLocaleString("en-GB", { timeZone: "Asia/Yerevan", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }))}</b><small>${esc(c.commit.message.split("\n")[0])}</small></div>${n === 0 ? '<small>current</small>' : `<button data-a="restore" data-sha="${esc(c.sha)}">Restore</button>`}</li>`).join("");
    return `<div class="title"><h1>History</h1></div><p class="muted">Every save is kept in GitHub. Times are Yerevan time. Photos you delete stay in the repository, so restoring an old version brings them back.</p>${rows ? `<ul class="cars">${rows}</ul>` : `<p class="box">No earlier versions yet.</p>`}`;
  },
  help() {
    return `<h1>Sign out</h1><div class="box narrow"><p>This removes the access key from this browser.</p><button class="main" data-a="signout">Sign out</button></div>`;
  },
};

async function show() {
  const [name, arg] = (location.hash.slice(1) || "cars").split("/");
  document.querySelectorAll("header nav a").forEach(a => a.toggleAttribute("aria-current", a.dataset.nav === (name === "car" ? "cars" : name)));
  if (!screens[name]) return location.hash = "cars";
  let html; try { html = await screens[name](arg); } catch (e) { html = `<p class="flash bad">${esc(e instanceof Problem ? e.message : e.message)}</p>`; }
  $("#view").innerHTML = html; window.scrollTo(0, 0);
}

/* ---------- actions ---------- */
const carFrom = slug => S.data.cars[findCar(slug)];
const here = () => (location.hash.split("/")[1] || "");
document.addEventListener("error", e => {
  const i = e.target; if (!(i instanceof HTMLImageElement) || !i.dataset.more) return;
  const rest = JSON.parse(i.dataset.more);
  if (rest.length) { i.dataset.more = JSON.stringify(rest.slice(1)); i.src = wm(rest[0]); }
  else { const n = document.createElement("span"); n.className = "nophoto"; n.textContent = "Sample photo"; i.replaceWith(n); }
}, true);
document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]"); if (!b) return;
  const a = b.dataset.a, slug = here();
  const go = fn => run(async () => { await fn(); await show(); });
  if (a === "toggle") return go(async () => { const s = b.dataset.slug, k = b.dataset.key; await commit(`Changed ${carFrom(s).name}`, d => { const c = d.cars[d.cars.findIndex(x => x.slug === s)]; c[k] = !c[k]; }); flash(SAVED); });
  if (a === "move") return go(async () => { const { g, p, to } = b.dataset; await commit(`Changed photos of ${carFrom(slug).name}`, d => { const l = d.cars[d.cars.findIndex(x => x.slug === slug)][g], at = l.indexOf(p); if (at < 0) return; const t = to === "first" ? 0 : at + (to === "back" ? -1 : 1); if (t < 0 || t >= l.length) return; l.splice(at, 1); l.splice(t, 0, p); }); });
  if (a === "delphoto") { if (!confirm("Delete this photo?")) return; return go(async () => { const { g, p } = b.dataset; await commit(`Changed photos of ${carFrom(slug).name}`, d => { const c = d.cars[d.cars.findIndex(x => x.slug === slug)]; if (g === "panorama") c.panorama = ""; else c[g] = c[g].filter(x => x !== p); }); }); }
  if (a === "nostock") { if (!confirm("Remove the sample photos of this car?")) return; return go(async () => { await commit(`Removed sample photos from ${carFrom(slug).name}`, d => { d.cars[d.cars.findIndex(x => x.slug === slug)].stock = { out: [], in: [] }; }); flash("Sample photos removed. " + SAVED); }); }
  if (a === "delcar") { if (!confirm("Delete this car?")) return; return run(async () => { const name = carFrom(slug).name; await commit(`Deleted ${name}`, d => { d.cars = d.cars.filter(x => x.slug !== slug); }); S.keep = true; location.hash = "cars"; flash("Car deleted. You can bring it back from History."); }); }
  if (a === "restore") { if (!confirm("Put this earlier version back on the website? Later changes will be replaced.")) return; return go(async () => { const old = await readFileAt(b.dataset.sha); await commit("Restored an earlier version", () => old); flash("The earlier version is back. " + SAVED); }); }
  if (a === "signout") { sessionStorage.removeItem("gh.token"); localStorage.removeItem("gh.token"); location.reload(); }
  if (a === "addpair") { const set = b.closest(".pairs"), rows = set.querySelectorAll(".pair"), n = rows.length; const div = document.createElement("div"); div.className = "pair"; const k = set.dataset.key;
    div.innerHTML = `<input data-pk="${k}" data-n="${n}" data-i="0" placeholder="Title or question" aria-label="Title or question" maxlength="200"><textarea data-pk="${k}" data-n="${n}" data-i="1" rows="3" placeholder="Text or answer" aria-label="Text or answer"></textarea><button type="button" class="small danger" data-a="rmpair">Remove</button>`; b.before(div); div.querySelector("input").focus(); S.dirty = true; }
  if (a === "rmpair") { b.closest(".pair").remove(); S.dirty = true; }
});
document.addEventListener("input", e => {
  if (e.target.id === "find") { const q = e.target.value.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); document.querySelectorAll("li.car").forEach(li => li.hidden = !li.dataset.name.normalize("NFD").replace(/[̀-ͯ]/g, "").includes(q)); return; }
  if (e.target.closest("form[data-form]:not([data-form=upload])")) S.dirty = true;
});
document.addEventListener("submit", e => {
  const f = e.target.closest("form[data-form]"); if (!f) return;
  e.preventDefault(); const kind = f.dataset.form;
  if (kind === "login") return login(f);
  run(async () => {
    if (kind === "upload") { const slug = here(), g = f.dataset.g; await addPhotos(slug, g, f.querySelector("input").files); await show(); document.getElementById(g)?.scrollIntoView(); flash("Photos added. " + SAVED); return; }
    if (kind === "car") {
      const id = f.dataset.id, [car, errors] = carFromForm(f);
      if (errors.length) { S.form = { id, car }; flash(errors.join(" "), "bad"); f.querySelector("[name=name]").focus(); return; }
      let slug = id;
      await commit(id === "new" ? `Added ${car.name}` : `Edited ${car.name}`, d => {
        if (id === "new") { S.data = d; slug = newSlug(car.name); d.cars.push({ ...emptyCar(), ...car, slug }); }
        else { const i = d.cars.findIndex(x => x.slug === id); if (i < 0) throw new Problem("This car no longer exists."); d.cars[i] = { ...d.cars[i], ...car }; }
      });
      flash(id === "new" ? "Car added. Now add its photos below. " + SAVED : SAVED); if (location.hash !== "#car/" + slug) { S.keep = true; location.hash = "car/" + slug; } else await show(); return;
    }
    if (kind === "company") {
      const v = n => f.elements[n].value, errors = [], co = { name: clean(v("name"), 60), logoTop: clean(v("logoTop"), 12), logoBottom: clean(v("logoBottom"), 18), phone: clean(v("phone"), 24), map: cleanUrl(v("map")), listing: cleanUrl(v("listing")) };
      if (!co.name || !co.logoTop) errors.push("Enter the company name and the logo word.");
      if (!/^\+?[0-9 ()\-]{6,24}$/.test(co.phone)) errors.push("The phone number may contain only digits, spaces, +, - and brackets.");
      for (const [k, label] of [["map", "Map link"], ["listing", "Directory link"]]) if (v(k).trim() && !co[k]) errors.push(`${label} must start with https:// and contain no spaces.`);
      const texts = {};
      for (const l in LANGS) { texts[l] = {}; for (const s of S.schema.company) { const t = clean(v(`t_${l}_${s.key}`), 250); if (!t && ["full", "short", "hoursNote"].includes(s.key)) errors.push(`${LANGS[l]}: fill in "${s.label}".`); texts[l][s.key] = t; } }
      if (errors.length) return flash(errors.join(" "), "bad");
      await commit("Changed company details", d => { d.company = co; for (const l in texts) Object.assign(d.texts[l], texts[l]); }); flash(SAVED); return;
    }
    if (kind === "texts") {
      const l = f.dataset.l, nw = {};
      for (const g of S.schema.texts) for (const s of g.fields) {
        if (s.type === "pairs") { const set = f.querySelector(`.pairs[data-key="${s.key}"]`); nw[s.key] = [...set.querySelectorAll(".pair")].map(r => [clean(r.querySelector("input").value, 200), clean(r.querySelector("textarea").value, 1500)]).filter(p => p[0] || p[1]); continue; }
        const el = f.elements["k_" + s.key]; if (!el) continue;
        if (s.type === "list") nw[s.key] = el.value.split("\n").map(x => clean(x, 600)).filter(Boolean);
        else { const t = clean(el.value, s.type === "text" ? 1500 : 200); if (t) nw[s.key] = t; }
      }
      await commit(`Changed ${LANGS[l]} texts`, d => { Object.assign(d.texts[l], nw); }); flash(`${LANGS[l]} texts saved. ${SAVED}`); return;
    }
    if (kind === "sources") {
      const list = []; for (let n = 0; f.elements[`s_${n}_0`]; n++) { const a = clean(f.elements[`s_${n}_0`].value, 60), raw = f.elements[`s_${n}_1`].value, u = cleanUrl(raw); if (!a && !raw.trim()) continue; if (!a || !u) return flash("Each source needs a name and a link that starts with https://", "bad"); list.push([a, u]); }
      await commit("Changed import rule sources", d => { d.sources = list; }); flash("Sources saved. " + SAVED);
    }
  });
});
addEventListener("beforeunload", e => { if (S.dirty) e.preventDefault(); });
addEventListener("hashchange", () => { if (S.dirty && !confirm("You have changes that are not saved. Continue and lose them?")) { history.back(); return; } S.dirty = false; if (S.keep) S.keep = false; else $("#msg").innerHTML = ""; if (S.data) show(); });

/* ---------- sign in ---------- */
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
  S.branch = info.default_branch;
  S.schema = await (await fetch("schema.json", { cache: "no-store" })).json();
  S.data = await readFileAt(S.branch);
  (remember ? localStorage : sessionStorage).setItem("gh.token", S.token); localStorage.setItem("gh.repo", repo.trim());
  $("#login").hidden = true; $("#app").hidden = false; await show();
}
function login(f) {
  run(async () => { try { await start(f.elements.token.value, f.elements.repo.value, f.elements.remember.checked); } catch (e) { sessionStorage.removeItem("gh.token"); localStorage.removeItem("gh.token"); throw e; } });
}
(async function init() {
  const f = $("#loginForm"); f.elements.repo.value = localStorage.getItem("gh.repo") || guessRepo();
  const saved = sessionStorage.getItem("gh.token") || localStorage.getItem("gh.token");
  if (saved && f.elements.repo.value) run(async () => { try { await start(saved, f.elements.repo.value, !!localStorage.getItem("gh.token")); } catch (e) { sessionStorage.removeItem("gh.token"); localStorage.removeItem("gh.token"); throw e; } });
})();
