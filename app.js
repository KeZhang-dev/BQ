// Shared code: questions are stored in the Supabase table "bq_cards" (columns: id, question, category, answer, type, created_at)
// type is "normal" (STAR questions) or "phone" (phone screen questions); both are managed on the Cards page

var db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Send the visitor to the login page if they are not signed in
async function requireLogin() {
  var result = await db.auth.getSession();
  if (!result.data.session) {
    location.href = "login.html";
    return false;
  }
  return true;
}

async function signOut() {
  await db.auth.signOut();
  location.href = "login.html";
}

async function loadCards() {
  var result = await db.from("bq_cards").select("*").order("id");
  if (result.error) {
    showToast("Could not load questions: " + result.error.message);
    return [];
  }
  return result.data;
}

async function addCards(cards, type) {
  var rows = cards.map(function (c) {
    return { question: c.question, category: c.category || "", answer: c.answer || "", type: type || "normal" };
  });
  return db.from("bq_cards").insert(rows);
}

async function updateCard(id, card) {
  return db.from("bq_cards").update(card).eq("id", id);
}

async function deleteCard(id) {
  return db.from("bq_cards").delete().eq("id", id);
}

function isPhone(card) {
  return card.type === "phone";
}

// Category options for normal questions, in display order
var CATEGORIES = ["Ownership", "Leadership", "Problem Solving", "Teamwork", "Conflict", "Adaptability", "Failure", "Prioritisation"];

// Categories used by these cards: the standard ones first (in CATEGORIES order), then any older custom ones
function getCategories(cards) {
  var categories = [];
  cards.forEach(function (c) {
    if (c.category && categories.indexOf(c.category) === -1) categories.push(c.category);
  });
  var rank = function (cat) { var i = CATEGORIES.indexOf(cat); return i === -1 ? CATEGORIES.length : i; };
  return categories.sort(function (a, b) { return rank(a) - rank(b); });
}

// An answer counts as "written" once it has text beyond the empty STAR labels and tips
function hasAnswer(card) {
  var text = (card.answer || "")
    .replace(/^Tip:.*$/gm, "")
    .replace(/(Situation|Task|Action|Result|S|T|A|R):/g, "");
  return text.trim().length > 0;
}

// Safely insert user text into HTML
function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Keep the copyright year in the footer current
document.querySelectorAll(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

function showToast(message) {
  var el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  document.body.appendChild(el);
  setTimeout(function () { el.remove(); }, 2200);
}
