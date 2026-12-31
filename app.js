const seedStories = [
  {
    id: "sarah-giza",
    name: "Sarah M.",
    initials: "SM",
    place: "Giza",
    title: "A sunrise to remember",
    text: "Seeing the pyramids wake up with the sun was pure magic.",
    rating: 5,
    date: "2 days ago",
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "omar-luxor",
    name: "Omar K.",
    initials: "OK",
    place: "Luxor",
    title: "Walking through history",
    text: "Every wall tells a story. I could have spent all day here.",
    rating: 5,
    date: "4 days ago",
    image: "https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "lena-aswan",
    name: "Lena R.",
    initials: "LR",
    place: "Aswan",
    title: "Slow days on the Nile",
    text: "A felucca ride at golden hour — the best kind of afternoon.",
    rating: 5,
    date: "1 week ago",
    image: "https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "maya-cairo",
    name: "Maya A.",
    initials: "MA",
    place: "Cairo",
    title: "The city never sleeps",
    text: "Got lost in Khan el-Khalili and found my favourite tea.",
    rating: 4,
    date: "1 week ago",
    image: "https://images.unsplash.com/photo-1577147443647-81856d5151af?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "noah-alex",
    name: "Noah T.",
    initials: "NT",
    place: "Alexandria",
    title: "Sea breeze & old streets",
    text: "That Mediterranean light makes every corner feel cinematic.",
    rating: 5,
    date: "2 weeks ago",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=82",
  },
  {
    id: "yasmine-hurghada",
    name: "Yasmine F.",
    initials: "YF",
    place: "Hurghada",
    title: "A little underwater wonder",
    text: "I had never seen water this clear. Already planning a return.",
    rating: 5,
    date: "3 weeks ago",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=82",
  },
];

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

let stories = [...seedStories, ...loadSavedStories()];
let activeFilter = "All";
let selectedRating = 0;
let visibleLimit = 6;
let toastTimer;

function loadSavedStories() {
  try {
    const saved = JSON.parse(localStorage.getItem("roam-egypt-stories") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    showToast("Saved stories could not be loaded.");
    return [];
  }
}

function saveStories() {
  try {
    localStorage.setItem("roam-egypt-stories", JSON.stringify(stories.filter((story) => story.userPost)));
    return true;
  } catch (error) {
    showError("Your photo could not be saved in this browser. Try a smaller image.");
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
    const searchable = `${story.name} ${story.place} ${story.title} ${story.text}`.toLowerCase();
    return matchesPlace && searchable.includes(query);
  });
  const visible = filtered.slice(0, visibleLimit);
  grid.innerHTML = visible.map((story) => `
    <article class="story-card">
      <div class="story-photo" style="background-image:url('${escapeHtml(story.image)}')">
        <span class="place-tag">${escapeHtml(story.place)}</span>
        <button class="download-photo" type="button" data-download="${escapeHtml(story.id)}" aria-label="Download ${escapeHtml(story.title)} photo">↓</button>
      </div>
      <div class="story-content">
        <div class="story-meta">
          <span class="visitor"><span class="avatar">${escapeHtml(story.initials || story.name.slice(0, 2).toUpperCase())}</span>${escapeHtml(story.name)}</span>
          <span class="rating" aria-label="${story.rating} out of 5 stars">★ <b>${Number(story.rating).toFixed(1)}</b></span>
        </div>
        <h3>${escapeHtml(story.title)}</h3>
        <p>${escapeHtml(story.text)}</p>
        <div class="story-date"><span>${escapeHtml(story.date)}</span><span aria-hidden="true">↗</span></div>
      </div>
    </article>
  `).join("");
  emptyState.hidden = visible.length !== 0;
  document.querySelector("#showing-count").textContent = String(visible.length);
  document.querySelector("#all-count").textContent = String(stories.length).padStart(2, "0");
  document.querySelector("#story-count").textContent = (1284 + stories.filter((story) => story.userPost).length).toLocaleString();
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

function setGoogleAuthStatus(message) {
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
      name: claims.name || claims.given_name || "Google user",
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
    showToast(`Signed in as ${profile.name}`);
  } catch (error) {
    setGoogleAuthStatus(error.message);
  }
}

function initializeGoogleSignIn() {
  if (window.location.protocol === "file:") {
    setGoogleAuthStatus("Google sign-in requires a website origin. Open this site at http://localhost:8000 or deploy it first.");
    return;
  }
  if (!window.google?.accounts?.id) {
    setGoogleAuthStatus("Google sign-in could not load. Check your connection and try again.");
    return;
  }
  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleGoogleCredentialResponse,
    auto_select: false,
  });
  window.google.accounts.id.renderButton(googleSignIn, {
    type: "icon",
    theme: "outline",
    size: "large",
    shape: "circle",
  });
}

window.addEventListener("load", initializeGoogleSignIn, { once: true });
document.querySelector("#google-signout").addEventListener("click", () => {
  if (window.google?.accounts?.id) window.google.accounts.id.disableAutoSelect();
  googleUser.hidden = true;
  googleSignIn.hidden = false;
  setGoogleAuthStatus("");
});

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

async function readPhoto(file) {
  const source = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Photo could not be read."));
    reader.readAsDataURL(file);
  });
  const image = await new Promise((resolve, reject) => {
    const imageElement = new Image();
    imageElement.onload = () => resolve(imageElement);
    imageElement.onerror = () => reject(new Error("Photo could not be opened."));
    imageElement.src = source;
  });
  const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => {
    if (!blob) {
      reject(new Error("Photo could not be prepared."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Photo could not be prepared."));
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
    showError("Choose a JPG, PNG, or WEBP photo.");
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    photoInput.value = "";
    showError("Choose a photo smaller than 8 MB.");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    photoPreview.src = reader.result;
    photoPreview.hidden = false;
    uploadArea.classList.add("has-preview");
    uploadLabel.textContent = file.name;
  };
  reader.onerror = () => showError("The selected photo could not be previewed.");
  reader.readAsDataURL(file);
});

document.querySelectorAll(".rating-input button").forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = Number(button.dataset.rating);
    document.querySelectorAll(".rating-input button").forEach((star) => {
      star.classList.toggle("selected", Number(star.dataset.rating) <= selectedRating);
    });
    document.querySelector("#rating-text").textContent = `${selectedRating} out of 5`;
    formError.hidden = true;
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  formError.hidden = true;
  const file = photoInput.files[0];
  if (!file || !selectedRating) {
    showError(!file ? "Add a photo to share your story." : "Choose a rating before sharing.");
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
    uploadLabel.innerHTML = 'Drop a photo here, or <u>browse</u>';
    selectedRating = 0;
    document.querySelectorAll(".rating-input button").forEach((star) => star.classList.remove("selected"));
    document.querySelector("#rating-text").textContent = "Choose a rating";
    setFilter("All");
    searchInput.value = "";
    dialog.close();
    showToast("Your story has been added. Thank you for sharing!");
  } catch (error) {
    showError(error.message || "Your photo could not be processed.");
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
    if (!response.ok) throw new Error("The photo could not be downloaded.");
    const imageUrl = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = `${story.place.toLowerCase().replace(/\s+/g, "-")}-roam-egypt.jpg`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(imageUrl), 1000);
  } catch (error) {
    showToast("This photo could not be downloaded right now.");
  } finally {
    button.disabled = false;
  }
});

renderStories();
