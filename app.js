const seedStories = [
  {
    id: "sarah-giza",
    name: "Sarah M.",
    initials: "SM",
    place: "Giza",
    title: "A sunrise to remember",
    titleAr: "شروق لا يُنسى",
    text: "Seeing the pyramids wake up with the sun was pure magic.",
    textAr: "مشاهدة الأهرامات تستقبل الشمس كانت لحظة ساحرة.",
    rating: 5,
    date: "2 days ago",
    dateAr: "منذ يومين",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "omar-luxor",
    name: "Omar K.",
    initials: "OK",
    place: "Luxor",
    title: "Walking through history",
    titleAr: "رحلة في عمق التاريخ",
    text: "Every wall tells a story. I could have spent all day here.",
    textAr: "كل جدار يروي حكاية. تمنيت لو بقيت هنا طوال اليوم.",
    rating: 5,
    date: "4 days ago",
    dateAr: "منذ ٤ أيام",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "lena-aswan",
    name: "Lena R.",
    initials: "LR",
    place: "Aswan",
    title: "Slow days on the Nile",
    titleAr: "أيام هادئة على النيل",
    text: "A felucca ride at golden hour — the best kind of afternoon.",
    textAr: "رحلة بالفلوكة وقت الغروب كانت أجمل ما في يومي.",
    rating: 5,
    date: "1 week ago",
    dateAr: "منذ أسبوع",
    image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "maya-cairo",
    name: "Maya A.",
    initials: "MA",
    place: "Cairo",
    title: "The city never sleeps",
    titleAr: "القاهرة لا تنام",
    text: "Got lost in Khan el-Khalili and found my favourite tea.",
    textAr: "تهت في خان الخليلي، فاكتشفت مكان الشاي المفضل لدي.",
    rating: 4,
    date: "1 week ago",
    dateAr: "منذ أسبوع",
    image: "https://images.unsplash.com/photo-1577147443647-81856d5151af?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "noah-alex",
    name: "Noah T.",
    initials: "NT",
    place: "Alexandria",
    title: "Sea breeze & old streets",
    titleAr: "نسيم البحر وشوارع عتيقة",
    text: "That Mediterranean light makes every corner feel cinematic.",
    textAr: "ضوء المتوسط يجعل كل زاوية وكأنها مشهد سينمائي.",
    rating: 5,
    date: "2 weeks ago",
    dateAr: "منذ أسبوعين",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "yasmine-hurghada",
    name: "Yasmine F.",
    initials: "YF",
    place: "Hurghada",
    title: "A little underwater wonder",
    titleAr: "عالم ساحر تحت الماء",
    text: "I had never seen water this clear. Already planning a return.",
    textAr: "لم أرَ ماءً بهذا الصفاء من قبل. أخطط للعودة قريباً.",
    rating: 5,
    date: "3 weeks ago",
    dateAr: "منذ ثلاثة أسابيع",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=82",
  },
];

const arabicTranslations = {
  pageTitle: "روام إيجيبت — حكايات من الرحلة",
  pageDescription: "اكتشف مصر من خلال الأماكن التي يزورها المسافرون والصور التي يشاركونها والحكايات التي يعودون بها.",
  homeLabel: "العودة إلى الصفحة الرئيسية",
  mainNavigation: "التنقل الرئيسي",
  navDiscover: "اكتشف",
  navMap: "استكشف الخريطة",
  navStory: "قصتنا",
  signInGoogle: "تسجيل الدخول باستخدام Google",
  signOut: "تسجيل الخروج",
  shareStory: "شارك قصتك",
  switchToEnglish: "التبديل إلى الإنجليزية",
  switchToArabic: "التبديل إلى العربية",
  heroEyebrow: "مصر بطريقتك",
  heroTitle: "كل رحلة<br />تترك <em>حكاية.</em>",
  heroDescription: "اكتشف وجهتك القادمة من خلال عيون من زاروها.",
  heroExplore: "اكتشف الحكايات",
  heroCaption: "هضبة الجيزة · مصر",
  heroCount: " / بلدٌ غني<br />بالحكايات",
  aboutCommunity: "عن مجتمع المسافرين",
  introEyebrow: "من إعداد المسافرين",
  introText: "أماكن حقيقية. <em>ذكريات حقيقية.</em> بعض الإلهام لرحلتك القادمة.",
  statsStories: "حكايات مشتركة",
  statsPlaces: "وجهة لاستكشافها",
  statsRating: "تقييم المجتمع",
  sectionEyebrow: "مصر كما يراها المسافرون",
  sectionTitle: "اكتشفها <em>بعيونهم.</em>",
  viewAll: "عرض كل الحكايات",
  mapEyebrow: "اعثر على وجهتك",
  mapTitle: "استكشف الخريطة",
  north: "الشمال",
  northShort: "ش",
  mapGroup: "خريطة مصر. اختر علامة لعرض حكايات المكان.",
  mapDescription: "خريطة توضيحية لمصر ونهر النيل",
  mapLibya: "ليبيا",
  mapSudan: "السودان",
  mapRedSea: "البحر الأحمر",
  mapMediterranean: "البحر المتوسط",
  mapPinLabel: "عرض حكايات {place}",
  placesVisited: "أماكن تمت زيارتها",
  showAllPlaces: "عرض كل الأماكن",
  filterByPlace: "تصفية الحكايات حسب المكان",
  filterAll: "كل الحكايات",
  searchPlaceholder: "ابحث في الحكايات...",
  searchLabel: "ابحث في الحكايات",
  emptyState: "لم نعثر على حكايات تطابق بحثك. جرّب مكاناً أو كلمة أخرى.",
  showingSummary: "عرض {count} من حكايات المسافرين",
  loadMore: "عرض المزيد من الحكايات",
  downloadPhoto: "تنزيل صورة «{title}»",
  ratingStars: "من ٥ نجوم",
  footerTagline: "لمن يحبون اكتشاف أماكن جديدة.",
  footerBack: "العودة إلى الحكايات ↑",
  closeForm: "إغلاق النموذج",
  formEyebrow: "أضف إلى الرحلة",
  formTitle: "شارك <em>حكايتك.</em>",
  formIntro: "مكان أحببته، ولحظة ستبقى في ذاكرتك. أرنا مصر بعيونك.",
  uploadDrop: "أضف صورة هنا، أو",
  uploadBrowse: "تصفّح",
  uploadHint: "JPG أو PNG أو WEBP · حتى ٨ ميغابايت",
  photoPreview: "معاينة صورة الرحلة المختارة",
  yourName: "اسمك",
  namePlaceholder: "مثال: مايا أ.",
  whereVisit: "أين ذهبت؟",
  choosePlace: "اختر مكاناً",
  yourRating: "تقييمك",
  chooseRating: "اختر تقييماً",
  selectedRating: "{rating} من ٥",
  ratePlace: "قيّم هذا المكان من نجمة إلى خمس نجوم",
  starOne: "نجمة واحدة",
  starMany: "{rating} نجوم",
  yourStory: "حكايتك",
  storyPlaceholder: "ما الذي ميّز هذا المكان؟",
  localNote: "تُحفظ الحكايات في هذا المتصفح. المشاركة المرتبطة بالحساب تتطلب خادماً.",
  justNow: "الآن",
  userDay: "يوم في {place}",
  errorPhotoType: "اختر صورة بصيغة JPG أو PNG أو WEBP.",
  errorPhotoSize: "اختر صورة أصغر من ٨ ميغابايت.",
  errorPhotoPreview: "تعذرت معاينة الصورة المختارة.",
  errorAddPhoto: "أضف صورة لمشاركة حكايتك.",
  errorChooseRating: "اختر تقييماً قبل المشاركة.",
  errorPhotoProcess: "تعذرت معالجة الصورة.",
  errorPhotoSave: "تعذر حفظ صورتك في هذا المتصفح. جرّب صورة أصغر.",
  errorStoriesLoad: "تعذر تحميل الحكايات المحفوظة.",
  errorPhotoDownload: "تعذر تنزيل هذه الصورة الآن.",
  errorPhotoRead: "تعذرت قراءة الصورة.",
  errorPhotoOpen: "تعذر فتح الصورة.",
  errorPhotoPrepare: "تعذر تجهيز الصورة.",
  storyAdded: "أُضيفت حكايتك. شكراً لمشاركتها!",
  googleFileOrigin: "يتطلب تسجيل الدخول عبر Google عنوان موقع. افتح الموقع على http://localhost:8000 أو انشره أولاً.",
  googleLoad: "تعذر تحميل تسجيل الدخول عبر Google. تحقق من اتصالك وحاول مجدداً.",
  googleInvalid: "أعاد Google استجابة تسجيل دخول غير صالحة.",
  googleVerify: "تعذر التحقق من تسجيل الدخول إلى Google لهذا الموقع.",
  googleUser: "مستخدم Google",
  signedInAs: "تم تسجيل الدخول باسم {name}",
  languageNotSaved: "تعذر حفظ اختيار اللغة لهذا المتصفح.",
};

const arabicPlaces = {
  Alexandria: "الإسكندرية",
  Aswan: "أسوان",
  Cairo: "القاهرة",
  Giza: "الجيزة",
  Hurghada: "الغردقة",
  Luxor: "الأقصر",
  "Siwa Oasis": "واحة سيوة",
};

const grid = document.querySelector("#story-grid");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#story-search");
const dialog = document.querySelector("#story-dialog");
const form = document.querySelector("#story-form");
const photoInput = document.querySelector("#photo-input");
const photoPreview = document.querySelector("#photo-preview");
const uploadArea = document.querySelector("#upload-area");
const uploadLabel = document.querySelector("#upload-label");
const formError = document.querySelector("#form-error");
const toast = document.querySelector("#toast");

const GOOGLE_CLIENT_ID = "968664146393-0va6ce4spie69dnapq038dt1c5203ch6.apps.googleusercontent.com";
const googleSignIn = document.querySelector("#google-signin");
const googleUser = document.querySelector("#google-user");
const googleAuthStatus = document.querySelector("#google-auth-status");
const languageToggle = document.querySelector("#language-toggle");

function loadLanguagePreference() {
  try {
    return localStorage.getItem("roam-egypt-language") === "ar" ? "ar" : "en";
  } catch (error) {
    console.warn("Could not read the saved language preference; using English.", error);
    return "en";
  }
}

let language = loadLanguagePreference();
let toastTimer;
let stories = [...seedStories, ...loadSavedStories()];
let activeFilter = "All";
let selectedRating = 0;
let visibleLimit = 6;
let googleInitialized = false;
let googleAuthStatusKey = "";
let googleAuthStatusEnglish = "";

function translate(key, englishText) {
  return language === "ar" ? (arabicTranslations[key] || englishText) : englishText;
}

function localizedPlace(place) {
  return language === "ar" ? (arabicPlaces[place] || place) : place;
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = translate("pageTitle", "Roam Egypt — stories from the journey");
  document.querySelector('meta[name="description"]').content = translate(
    "pageDescription",
    "Explore Egypt through the places people visit, the photos they share, and the stories they bring home.",
  );

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    if (element.dataset.defaultText === undefined) element.dataset.defaultText = element.textContent;
    element.textContent = language === "ar"
      ? (arabicTranslations[element.dataset.i18n] || element.dataset.defaultText)
      : element.dataset.defaultText;
  });
  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    if (element.dataset.defaultHtml === undefined) element.dataset.defaultHtml = element.innerHTML;
    element.innerHTML = language === "ar"
      ? (arabicTranslations[element.dataset.i18nHtml] || element.dataset.defaultHtml)
      : element.dataset.defaultHtml;
  });
  [["aria", "aria-label"], ["placeholder", "placeholder"], ["alt", "alt"]].forEach(([dataKey, attribute]) => {
    document.querySelectorAll(`[data-i18n-${dataKey}]`).forEach((element) => {
      const key = element.dataset[`i18n${dataKey[0].toUpperCase()}${dataKey.slice(1)}`];
      const defaultValueKey = `default${dataKey[0].toUpperCase()}${dataKey.slice(1)}`;
      if (element.dataset[defaultValueKey] === undefined) element.dataset[defaultValueKey] = element.getAttribute(attribute);
      element.setAttribute(attribute, language === "ar"
        ? (arabicTranslations[key] || element.dataset[defaultValueKey])
        : element.dataset[defaultValueKey]);
    });
  });

  document.querySelectorAll("[data-place-label]").forEach((element) => {
    element.textContent = localizedPlace(element.dataset.placeLabel);
  });
  document.querySelectorAll("[data-place-option]").forEach((element) => {
    element.textContent = localizedPlace(element.dataset.placeOption);
  });
  document.querySelectorAll(".map-pin").forEach((pin) => {
    pin.setAttribute("aria-label", translate("mapPinLabel", "Show {place} stories")
      .replace("{place}", localizedPlace(pin.dataset.place)));
  });
  document.querySelectorAll(".rating-input button").forEach((button) => {
    const rating = Number(button.dataset.rating);
    const englishLabel = `${rating} ${rating === 1 ? "star" : "stars"}`;
    button.setAttribute("aria-label", language === "ar"
      ? (rating === 1 ? arabicTranslations.starOne : arabicTranslations.starMany.replace("{rating}", rating.toLocaleString("ar-EG")))
      : englishLabel);
  });

  const file = photoInput.files[0];
  uploadLabel.innerHTML = file
    ? escapeHtml(file.name)
    : `${translate("uploadDrop", "Drop a photo here, or")} <u>${translate("uploadBrowse", "browse")}</u>`;
  languageToggle.textContent = language === "ar" ? "English" : "العربية";
  languageToggle.setAttribute("lang", language === "ar" ? "en" : "ar");
  languageToggle.setAttribute("aria-label", translate(
    language === "ar" ? "switchToEnglish" : "switchToArabic",
    language === "ar" ? "Switch language to English" : "Switch language to Arabic",
  ));

  if (selectedRating) {
    document.querySelector("#rating-text").textContent = translate("selectedRating", "{rating} out of 5")
      .replace("{rating}", language === "ar" ? selectedRating.toLocaleString("ar-EG") : String(selectedRating));
  } else {
    document.querySelector("#rating-text").textContent = translate("chooseRating", "Choose a rating");
  }
  if (googleAuthStatusKey) {
    setGoogleAuthStatus(translate(googleAuthStatusKey, googleAuthStatusEnglish), googleAuthStatusKey, googleAuthStatusEnglish);
  }
  if (googleInitialized) renderGoogleButton();
}

function loadSavedStories() {
  try {
    const saved = JSON.parse(localStorage.getItem("roam-egypt-stories") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    showToast(translate("errorStoriesLoad", "Saved stories could not be loaded."));
    return [];
  }
}

function saveStories() {
  try {
    localStorage.setItem("roam-egypt-stories", JSON.stringify(stories.filter((story) => story.userPost)));
    return true;
  } catch (error) {
    showError(translate("errorPhotoSave", "Your photo could not be saved in this browser. Try a smaller image."));
    return false;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function renderStories() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = stories.filter((story) => {
    const matchesPlace = activeFilter === "All" || story.place === activeFilter;
    const title = language === "ar" ? (story.titleAr || story.title) : story.title;
    const text = language === "ar" && !story.userPost ? (story.textAr || story.text) : story.text;
    const searchable = `${story.name} ${story.place} ${localizedPlace(story.place)} ${story.title} ${title} ${story.text} ${text}`.toLowerCase();
    return matchesPlace && searchable.includes(query);
  });
  const visible = filtered.slice(0, visibleLimit);
  grid.innerHTML = visible.map((story) => `
    <article class="story-card">
      <div class="story-photo" style="background-image:url('${escapeHtml(story.image)}')">
        <span class="place-tag">${escapeHtml(localizedPlace(story.place))}</span>
        <button class="download-photo" type="button" data-download="${escapeHtml(story.id)}" aria-label="${escapeHtml(translate("downloadPhoto", "Download {title} photo").replace("{title}", language === "ar" ? (story.titleAr || story.title) : story.title))}">↓</button>
      </div>
      <div class="story-content">
        <div class="story-meta">
          <span class="visitor"><span class="avatar">${escapeHtml(story.initials || story.name.slice(0, 2).toUpperCase())}</span>${escapeHtml(story.name)}</span>
          <span class="rating" aria-label="${Number(story.rating).toLocaleString(language === "ar" ? "ar-EG" : "en-US")} ${escapeHtml(translate("ratingStars", "out of 5 stars"))}">★ <b>${Number(story.rating).toLocaleString(language === "ar" ? "ar-EG" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</b></span>
        </div>
        <h3>${escapeHtml(story.userPost && language === "ar"
    ? translate("userDay", "A day in {place}").replace("{place}", localizedPlace(story.place))
    : (language === "ar" ? (story.titleAr || story.title) : story.title))}</h3>
        <p>${escapeHtml(language === "ar" && !story.userPost ? (story.textAr || story.text) : story.text)}</p>
        <div class="story-date"><span>${escapeHtml(language === "ar" ? (story.dateAr || (story.userPost ? translate("justNow", "Just now") : story.date)) : story.date)}</span><span aria-hidden="true">↗</span></div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visible.length !== 0;
  document.querySelector("#showing-summary").textContent = translate("showingSummary", "Showing {count} stories from the community")
    .replace("{count}", visible.length.toLocaleString(language === "ar" ? "ar-EG" : "en-US"));
  document.querySelector("#all-count").textContent = stories.length.toLocaleString(language === "ar" ? "ar-EG" : "en-US", { minimumIntegerDigits: 2 });
  document.querySelector("#story-count").textContent = (1284 + stories.filter((story) => story.userPost).length).toLocaleString(language === "ar" ? "ar-EG" : "en-US");
  document.querySelector("#load-more").hidden = visible.length >= filtered.length;
}

function setFilter(place) {
  activeFilter = place;
  visibleLimit = 6;
  document.querySelectorAll(".chip").forEach((chip) => {
    const selected = chip.dataset.filter === place;
    chip.classList.toggle("selected", selected);
    chip.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll(".map-pin").forEach((pin) => pin.classList.toggle("selected", pin.dataset.place === place));
  renderStories();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function setGoogleAuthStatus(message, key = "", englishText = "") {
  googleAuthStatusKey = key;
  googleAuthStatusEnglish = englishText;
  googleAuthStatus.textContent = message;
  googleAuthStatus.hidden = !message;
}

function decodeGoogleCredential(credential) {
  // These claims are for display; a backend must verify the token before trusting the account.
  const encodedPayload = credential.split(".")[1];
  if (!encodedPayload) throw new Error("Google returned an invalid sign-in response.");
  const base64 = encodedPayload.replace(/-/g, "+").replace(/_/g, "/");
  const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
  const claims = JSON.parse(new TextDecoder().decode(bytes));
  if (claims.aud !== GOOGLE_CLIENT_ID || claims.iss !== "https://accounts.google.com" || claims.exp * 1000 <= Date.now()) {
    throw new Error("Google sign-in could not be verified for this website.");
  }
  return claims;
}

function handleGoogleCredentialResponse(response) {
  try {
    const claims = decodeGoogleCredential(response.credential);
    const profile = {
      name: claims.name || claims.given_name || translate("googleUser", "Google user"),
      email: claims.email || "",
      picture: claims.picture || "",
    };
    document.querySelector("#google-name").textContent = profile.name;
    document.querySelector("#google-email").textContent = profile.email;
    const avatar = document.querySelector("#google-avatar");
    if (profile.picture) {
      avatar.src = profile.picture;
      avatar.hidden = false;
    } else {
      avatar.removeAttribute("src");
      avatar.hidden = true;
    }
    googleSignIn.hidden = true;
    googleUser.hidden = false;
    setGoogleAuthStatus("");
    showToast(translate("signedInAs", "Signed in as {name}").replace("{name}", profile.name));
  } catch (error) {
    setGoogleAuthStatus(
      translate("googleVerify", "Google sign-in could not be verified for this website."),
      "googleVerify",
      "Google sign-in could not be verified for this website.",
    );
  }
}

function renderGoogleButton() {
  if (!googleInitialized || !window.google?.accounts?.id) return;
  googleSignIn.replaceChildren();
  window.google.accounts.id.renderButton(googleSignIn, {
    type: "icon",
    theme: "outline",
    size: "large",
    shape: "circle",
    locale: language,
  });
}

function initializeGoogleSignIn() {
  if (window.location.protocol === "file:") {
    setGoogleAuthStatus(
      translate("googleFileOrigin", "Google sign-in requires a website origin. Open this site at http://localhost:8000 or deploy it first."),
      "googleFileOrigin",
      "Google sign-in requires a website origin. Open this site at http://localhost:8000 or deploy it first.",
    );
    return;
  }
  if (!window.google?.accounts?.id) {
    setGoogleAuthStatus(
      translate("googleLoad", "Google sign-in could not load. Check your connection and try again."),
      "googleLoad",
      "Google sign-in could not load. Check your connection and try again.",
    );
    return;
  }
  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleGoogleCredentialResponse,
    auto_select: false,
  });
  googleInitialized = true;
  renderGoogleButton();
}

window.addEventListener("load", initializeGoogleSignIn, { once: true });
document.querySelector("#google-signout").addEventListener("click", () => {
  if (window.google?.accounts?.id) window.google.accounts.id.disableAutoSelect();
  googleUser.hidden = true;
  googleSignIn.hidden = false;
  setGoogleAuthStatus("");
});

languageToggle.addEventListener("click", () => {
  language = language === "en" ? "ar" : "en";
  try {
    localStorage.setItem("roam-egypt-language", language);
  } catch (error) {
    showToast(translate("languageNotSaved", "The language preference could not be saved in this browser."));
  }
  applyLanguage();
  renderStories();
});

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

async function readPhoto(file) {
  const source = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(translate("errorPhotoRead", "Photo could not be read.")));
    reader.readAsDataURL(file);
  });
  const image = await new Promise((resolve, reject) => {
    const imageElement = new Image();
    imageElement.onload = () => resolve(imageElement);
    imageElement.onerror = () => reject(new Error(translate("errorPhotoOpen", "Photo could not be opened.")));
    imageElement.src = source;
  });
  const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => {
    if (!blob) {
      reject(new Error(translate("errorPhotoPrepare", "Photo could not be prepared.")));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(translate("errorPhotoPrepare", "Photo could not be prepared.")));
    reader.readAsDataURL(blob);
  }, "image/jpeg", 0.78));
}

document.querySelector("#open-story").addEventListener("click", () => dialog.showModal());
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => setFilter(chip.dataset.filter)));
document.querySelectorAll(".map-pin").forEach((pin) => pin.addEventListener("click", () => setFilter(pin.dataset.place)));
document.querySelector("#clear-filter").addEventListener("click", () => setFilter("All"));
document.querySelector("#view-all").addEventListener("click", () => {
  setFilter("All");
  searchInput.value = "";
  document.querySelector("#story-grid").scrollIntoView({ behavior: "smooth", block: "center" });
});
searchInput.addEventListener("input", () => {
  visibleLimit = 6;
  renderStories();
});
document.querySelector("#load-more").addEventListener("click", () => {
  visibleLimit += 6;
  renderStories();
});

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  formError.hidden = true;
  if (!file) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    photoInput.value = "";
    showError(translate("errorPhotoType", "Choose a JPG, PNG, or WEBP photo."));
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    photoInput.value = "";
    showError(translate("errorPhotoSize", "Choose a photo smaller than 8 MB."));
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    photoPreview.src = reader.result;
    photoPreview.hidden = false;
    uploadArea.classList.add("has-preview");
    uploadLabel.textContent = file.name;
  };
  reader.onerror = () => showError(translate("errorPhotoPreview", "The selected photo could not be previewed."));
  reader.readAsDataURL(file);
});

document.querySelectorAll(".rating-input button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = Number(button.dataset.rating);
    document.querySelectorAll(".rating-input button").forEach((star) => {
      star.classList.toggle("selected", Number(star.dataset.rating) <= selectedRating);
    });
    document.querySelector("#rating-text").textContent = translate("selectedRating", "{rating} out of 5")
      .replace("{rating}", language === "ar" ? selectedRating.toLocaleString("ar-EG") : String(selectedRating));
    formError.hidden = true;
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;
  const file = photoInput.files[0];
  if (!file || !selectedRating) {
    showError(!file
      ? translate("errorAddPhoto", "Add a photo to share your story.")
      : translate("errorChooseRating", "Choose a rating before sharing."));
    return;
  }
  const submitButton = form.querySelector(".submit-story");
  submitButton.disabled = true;
  try {
    const image = await readPhoto(file);
    const name = document.querySelector("#visitor-name").value.trim();
    const place = document.querySelector("#visit-place").value;
    const storyText = document.querySelector("#story-text").value.trim();
    const newStory = {
      id: `visitor-${Date.now()}`,
      name,
      initials: name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase(),
      place,
      title: `A day in ${place}`,
      text: storyText,
      rating: selectedRating,
      date: "Just now",
      dateAr: "الآن",
      image,
      userPost: true,
    };
    stories = [newStory, ...stories];
    if (!saveStories()) {
      stories = stories.filter((story) => story.id !== newStory.id);
      return;
    }
    form.reset();
    photoPreview.hidden = true;
    photoPreview.removeAttribute("src");
    uploadArea.classList.remove("has-preview");
    uploadLabel.innerHTML = `${translate("uploadDrop", "Drop a photo here, or")} <u>${translate("uploadBrowse", "browse")}</u>`;
    selectedRating = 0;
    document.querySelectorAll(".rating-input button").forEach((star) => star.classList.remove("selected"));
    document.querySelector("#rating-text").textContent = translate("chooseRating", "Choose a rating");
    setFilter("All");
    searchInput.value = "";
    dialog.close();
    showToast(translate("storyAdded", "Your story has been added. Thank you for sharing!")
      || (language === "ar" ? "أُضيفت حكايتك. شكراً لمشاركتها!" : "Your story has been added. Thank you for sharing!"));
  } catch (error) {
    showError(translate("errorPhotoProcess", "Your photo could not be processed."));
  } finally {
    submitButton.disabled = false;
  }
});

grid.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-download]");
  if (!button) return;
  const story = stories.find((item) => item.id === button.dataset.download);
  if (!story) return;
  button.disabled = true;
  try {
    const response = await fetch(story.image);
    if (!response.ok) throw new Error(translate("errorPhotoDownload", "The photo could not be downloaded."));
    const imageUrl = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${story.place.toLowerCase().replace(/\s+/g, "-")}-roam-egypt.jpg`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(imageUrl), 1000);
  } catch (error) {
    showToast(translate("errorPhotoDownload", "This photo could not be downloaded right now."));
  } finally {
    button.disabled = false;
  }
});

applyLanguage();
renderStories();
