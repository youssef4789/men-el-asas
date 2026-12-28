const S = window.SITE || {};
const en = document.documentElement.lang === "en";
const root = en ? "../" : "";   // the English page lives in /en/
const t = (ar, english) => en ? english : ar;
const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

const services = [
  ["تكسير أرضيات وحوائط","تكسير البلاط والخرسانة والحوائط للتجديد أو لتمرير المواسير.",
   "Floor and wall breaking","Breaking out tiles, concrete and walls for renovation or to run pipes."],
  ["السباكة","تأسيس وتشطيب السباكة، وتركيب وصيانة مواسير المياه والصرف والأدوات الصحية.",
   "Plumbing","New plumbing and finishing, plus installation and repair of water pipes, drains and bathroom fixtures."],
  ["عزل المياه","عزل الأسطح والحمامات والخزانات لمنع تسرب المياه والرطوبة.",
   "Waterproofing","Waterproofing for roofs, bathrooms and tanks to stop leaks and damp."],
  ["حفر خطوط مياه وصرف","حفر وتمديد خطوط المياه والصرف وتوصيلها بالبيت.",
   "Water and sewer lines","Digging and laying water and sewer lines, and connecting them to the house."],
  ["تزريع حديد وأعمدة خرسانة","تزريع أسياخ الحديد في الخرسانة وتنفيذ أعمدة خرسانة للبيوت.",
   "Rebar anchoring and concrete columns","Anchoring steel bars into existing concrete and building concrete columns for houses."],
  ["شبكات الري","تركيب شبكات ري للحدائق والأراضي الزراعية.",
   "Irrigation systems","Irrigation networks for gardens and farmland."],
  ["تخريم بالكور","فتحات دائرية في الخرسانة والحوائط لمواسير التكييف وأنظمة الحريق.",
   "Core drilling","Clean round openings in concrete and walls for air conditioning pipes and fire systems."],
  ["شغل تاني","محتاج شغل بناء أو صيانة أو عمالة مش مكتوب هنا؟ اكتب التفاصيل، ونرد عليك لو نقدر ننفذه.",
   "Other work","Need a building, repair or labour job that isn't listed? Describe it and we'll tell you if we can do it."]
];
const other = services.length - 1;   // "Other work" must stay last: it has no number on the drawing


const val = k => (en && S[k + "_en"]) || (en && k !== "phone" ? "" : S[k]) || "";
const labels = { name:t("اسم النشاط","Business name"), city:t("المدينة","City"), phone:t("رقم الموبايل","Phone number") };
all("[data-f]").forEach(e => {
  const k = e.dataset.f;
  e.textContent = val(k) || labels[k];
  if (!val(k)) { e.classList.add("missing"); e.dir = "auto"; }
});
const photos = S.photos || [];
const lacking = Object.keys(labels).filter(k => !val(k)).map(k => labels[k]);
if (lacking.length) { $("#draft").hidden = false; $("#draft .wrap").textContent = t("نسخة تجريبية، ناقص: ","Draft, still missing: ") + lacking.join(t("، ",", ")); }
if (val("name")) document.title = val("name") + " | " + document.title;
if (val("areas")) $("#in-areas").textContent = " (" + val("areas") + ")";
if (val("areas")) $("#areas").textContent = t("المناطق: ","Areas: ") + val("areas");
if (val("hours")) $("#hours").textContent = t("المواعيد: ","Hours: ") + val("hours");

if (S.email) { $("#mail").href = "mailto:" + S.email; $("#mail").textContent = S.email; }
const digits = String(S.phone || "").replace(/\D/g, "").replace(/^00/, "");
const intl = digits.startsWith("0") ? "20" + digits.slice(1) : digits;
const wa = text => "https://wa.me/" + intl + "?text=" + encodeURIComponent(text);
const toIntl = n => { const d = String(n).replace(/\D/g, ""); return d.startsWith("0") ? "20" + d.slice(1) : d; };
const urgent = S.urgent || [];
urgent.forEach(n => {
  const li = el("li"), a = el("a", "", n); a.href = "tel:+" + toIntl(n); a.dir = "ltr";
  a.setAttribute("aria-label", t("اتصل على ","Call ") + n);
  li.append(a); $("#nums").append(li);
});
if (!urgent.length) { $("#urgent").hidden = true; all('[href="#urgent"]').forEach(a => a.hidden = true); }
const noPhone = t("رقم الموبايل لسه ما اتضافش في ملف settings.js","The phone number has not been added to settings.js yet.");
all("[data-wa]").forEach(a => a.href = intl ? wa(t("السلام عليكم، محتاج أسأل عن شغل عندي.","Hello, I'd like to ask about a job.")) : "#order");
all("[data-leak]").forEach(a => a.href = intl ? wa(t("السلام عليكم، عندي تسريب مياه مستعجل. هبعتلكم المكان وصورة للتسريب.","Hello, I have an urgent water leak (تسريب مياه مستعجل). I will send my location and a photo of the leak.")) : "#order");
if (!intl) all("[data-wa],[data-leak]").forEach(a => a.addEventListener("click", () => $("#note").textContent = noPhone));

services.forEach(([ar, arText, enTitle, enText], i) => {
  const title = t(ar, enTitle), li = el("li"); li.id = "s" + (i + 1);
  const b = el("button", "pick", t("اطلب الخدمة دي","Request this")); b.type = "button";
  b.setAttribute("aria-label", t("اطلب الخدمة دي: ","Request this: ") + title);
  b.onclick = () => { $("#c" + i).checked = true; $("#form").scrollIntoView(); $(i === other ? "#desc" : "#area").focus({ preventScroll: i !== other }); };
  li.append(el("span", "num", i === other ? "+" : String(i + 1)), el("h3", "", title), el("p", "", t(arText, enText)), b);
  $("#list").append(li);
  const l = el("label"), c = el("input"); c.type = "checkbox"; c.id = "c" + i;
  c.value = en ? enTitle + " (" + ar + ")" : ar;   // Arabic name kept so the request is readable either way
  l.append(c, el("span", "", title)); $("#chips").append(l);
});

if (photos.length) $("#work").hidden = false;
photos.forEach(p => {
  const text = t(p.text, p.text_en), f = el("figure", p.wide ? "wide" : ""), m = el(p.video ? "video" : "img");
  const label = text || t("صورة من الشغل","Work photo");
  if (p.video) { m.src = root + p.video; m.poster = root + p.src; m.controls = m.playsInline = true; m.preload = "none"; m.setAttribute("aria-label", t("فيديو: ","Video: ") + label); }
  else { m.loading = "lazy"; m.src = root + p.src; m.alt = label; }
  f.append(m); if (text) f.append(el("figcaption", "", text)); $("#photos").append(f);
});

const art = ["demolition","plumbing","waterproofing","trenching","rebar","irrigation","core-drilling"];
[6,0,1,2,3,4,5].forEach(i => {
  const f = el("figure"), im = el("img"), name = t(services[i][0], services[i][2]);
  im.src = root + "images/" + art[i] + ".svg"; im.alt = t("رسم توضيحي: ","Illustration: ") + name; im.loading = "lazy";
  im.width = i === 6 ? 800 : 400; im.height = 300;
  f.append(im, el("figcaption", "", name)); $("#art").append(f);
});

const times = [["أي وقت","Any time"],["الصبح، 8 لـ 12","Morning, 8 to 12"],["الظهر، 12 لـ 4","Afternoon, 12 to 4"],["آخر النهار، 4 لـ 6","Late afternoon, 4 to 6"]];
times.forEach(x => $("#time").append(el("option", "", t(...x))));
const now = new Date();
$("#day").min = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");

$("#form").onsubmit = e => {
  e.preventDefault();
  const picked = [...all("#chips input:checked")].map(c => c.value);
  const area = $("#area").value.trim(), desc = $("#desc").value.trim();
  if (!picked.length && !desc) { $("#note").textContent = t("اختار خدمة أو اكتب تفاصيل الشغل الأول.","Choose a service or describe the job first."); return; }
  if ($("#c" + other).checked && !desc) { $("#note").textContent = t("اكتب تفاصيل الشغل التاني اللي محتاجه.","Please describe the other work you need."); $("#desc").focus(); return; }
  if (!intl) { $("#note").textContent = noPhone; return; }
  const day = $("#day").value && new Date($("#day").value + "T12:00").toLocaleDateString(en ? "en-GB" : "ar-EG-u-nu-latn", { weekday:"long", day:"numeric", month:"long", year:"numeric" });
  const when = [day || t("أي يوم","Any day"), $("#time").value].join(t("، ",", "));
  $("#note").textContent = t("ابعت الرسالة من واتساب، وإحنا هنتصل بيك أو نرد عليك لتأكيد الميعاد.","Send the message in WhatsApp, then wait. We will call you or reply to confirm the time.");
  location.href = wa([t("السلام عليكم، محتاج معاينة.","Hello, I'd like to request a visit."),
    picked.length && t("الخدمة: ","Service: ") + picked.join(t("، ",", ")),
    area && t("المكان: ","Location: ") + area, desc && t("التفاصيل: ","Details: ") + desc,
    t("الميعاد المفضل: ","Preferred time: ") + when, t("في انتظار موافقتكم على الميعاد.","I will wait for you to approve the time.")].filter(Boolean).join("\n"));
};

// Business details for Google, built from settings.js so they always match the page
const site = "https://youssef4789.github.io/men-el-asas/";
const ld = el("script"); ld.type = "application/ld+json";
ld.textContent = JSON.stringify({
  "@context":"https://schema.org", "@type":"Plumber", "@id":site + "#business",
  name:val("name") || undefined, url:site + (en ? "en/" : ""), image:site + "images/share.png",
  email:S.email || undefined,
  address:{ "@type":"PostalAddress", addressRegion:val("city"), addressCountry:"EG" },
  areaServed:val("areas") || val("city"),
  hasOfferCatalog:{ "@type":"OfferCatalog", name:t("خدماتنا","Our services"),
    itemListElement:services.slice(0, other).map(x => ({ "@type":"Offer", itemOffered:{ "@type":"Service", name:t(x[0], x[2]), description:t(x[1], x[3]) } })) }
});
document.head.append(ld);
