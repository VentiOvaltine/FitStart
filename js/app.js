/* FitStart demo. State lives in memory only; a refresh restores the seed data. */

const SEED_CLASSES = [
  {
    id: "yoga-morning",
    name: "Morning Flow Yoga",
    activityType: "Yoga",
    starts: "Saturday, Dec 12 · 9:00 AM",
    ends: "10:00 AM",
    duration: "60 min",
    venue: "Riverside Studio",
    address: "120 Market Street",
    price: 0,
    description: "A slow, guided yoga session with breath work, standing poses, and a short relaxation at the end. You move at your own pace and learn how to set up a mat. No prior yoga experience is needed.",
    difficulty: "Beginner",
    capacity: 12,
    enrolled: 5
  },
  {
    id: "hiit-burn",
    name: "HIIT Burn",
    activityType: "HIIT",
    starts: "Saturday, Dec 12 · 12:00 PM",
    ends: "12:45 PM",
    duration: "45 min",
    venue: "Iron Yard Gym",
    address: "88 Industrial Road",
    price: 18,
    description: "Short bursts of cardio and bodyweight strength with brief rests. Expect burpees, kettlebell swings, and fast footwork. This session is built for people who already train regularly.",
    difficulty: "Advanced",
    capacity: 10,
    enrolled: 10
  },
  {
    id: "strength-foundations",
    name: "Strength Foundations",
    activityType: "Strength",
    starts: "Sunday, Dec 13 · 10:30 AM",
    ends: "11:20 AM",
    duration: "50 min",
    venue: "Northside Athletic Club",
    address: "45 Oak Avenue",
    price: 15,
    description: "Learn squat, hinge, and press patterns with dumbbells and machines. Coaches correct form and offer a scaled option for each lift. You should be comfortable with basic gym equipment.",
    difficulty: "Intermediate",
    capacity: 16,
    enrolled: 7
  },
  {
    id: "sunset-pilates",
    name: "Sunset Pilates",
    activityType: "Pilates",
    starts: "Sunday, Dec 13 · 4:00 PM",
    ends: "4:40 PM",
    duration: "40 min",
    venue: "Lakeside Pavilion",
    address: "7 Harbor Lane",
    price: 12,
    description: "Mat Pilates focused on core control, posture, and steady breathing. The pace is calm, and the instructor demonstrates every exercise before you try it.",
    difficulty: "Beginner",
    capacity: 14,
    enrolled: 6
  },
  {
    id: "boxing-basics",
    name: "Boxing Basics",
    activityType: "Boxing",
    starts: "Monday, Dec 14 · 6:00 PM",
    ends: "6:50 PM",
    duration: "50 min",
    venue: "West End Boxing Club",
    address: "310 Cedar Street",
    price: 20,
    description: "Footwork, jab-cross combinations, and bag rounds. Gloves are provided, and you will not spar. The coach explains each drill in plain language and keeps the group moving.",
    difficulty: "Intermediate",
    capacity: 12,
    enrolled: 11
  }
];

function seedSchedule(item, index) {
  const offsets = [1, 1, 2, 2, 3];
  const hours = [9, 12, 10, 16, 18];
  const start = new Date();
  start.setDate(start.getDate() + offsets[index]);
  start.setHours(hours[index], index === 2 ? 30 : 0, 0, 0);
  return { ...item, startsAt: start.getTime(), starts: formatStart(start) };
}

function formatStart(date) {
  return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" }) +
    " · " + date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

const store = {
  screen: "register",
  user: null,
  users: [],
  classes: SEED_CLASSES.map(seedSchedule),
  registerDraft: { name: "", email: "", password: "", phone: "" },
  errors: {},
  loginDraft: { email: "", password: "" },
  loginError: "",
  selectedClassId: null,
  compareA: "yoga-morning",
  compareB: "hiit-burn",
  bookingNoteId: null,
  reservations: [],
  bookingError: "",
  confirmationId: null,
  cancellationNote: "",
  publishedId: null,
  publishDraft: {
    name: "",
    activityType: "Yoga",
    description: "",
    starts: "",
    duration: "",
    ends: "",
    venue: "",
    address: "",
    price: "",
    difficulty: "Beginner",
    capacity: ""
  },
  publishErrors: {},
  publishAck: false
};

const ACTIVITY_TYPES = ["Yoga", "HIIT", "Strength", "Pilates", "Boxing", "Cycling", "Dance"];
const DIFFICULTY_LEVELS = ["Beginner", "Intermediate", "Advanced"];

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function brandMark() {
  return (
    '<svg class="mark" viewBox="0 0 32 32" aria-hidden="true">' +
    '<rect width="32" height="32" rx="9" fill="#137a4b"/>' +
    '<path d="M9 21c4-1 6.2-6.2 6.2-12.2 4.2 3.2 7.3 8 7.3 13.2A7.2 7.2 0 0 1 9 21z" fill="#fff"/>' +
    "</svg>"
  );
}

function field(name, label, value, error, type, placeholder) {
  return (
    '<label class="field' + (error ? " invalid" : "") + '">' +
    "<span>" + escapeHtml(label) + "</span>" +
    '<input name="' + escapeHtml(name) + '" type="' + type + '" value="' + escapeHtml(value) + '" placeholder="' + escapeHtml(placeholder || "") + '">' +
    (error ? '<small class="field-error">' + escapeHtml(error) + "</small>" : "") +
    "</label>"
  );
}

function textArea(name, label, value, error, placeholder) {
  return (
    '<label class="field' + (error ? " invalid" : "") + '">' +
    "<span>" + escapeHtml(label) + "</span>" +
    '<textarea name="' + escapeHtml(name) + '" placeholder="' + escapeHtml(placeholder || "") + '">' + escapeHtml(value) + "</textarea>" +
    (error ? '<small class="field-error">' + escapeHtml(error) + "</small>" : "") +
    "</label>"
  );
}

function selectField(name, label, value, error, options) {
  const opts = options.map((option) => {
    const selected = option === value ? " selected" : "";
    return '<option value="' + escapeHtml(option) + '"' + selected + ">" + escapeHtml(option) + "</option>";
  }).join("");
  return (
    '<label class="field' + (error ? " invalid" : "") + '">' +
    "<span>" + escapeHtml(label) + "</span>" +
    '<select name="' + escapeHtml(name) + '">' + opts + "</select>" +
    (error ? '<small class="field-error">' + escapeHtml(error) + "</small>" : "") +
    "</label>"
  );
}

function validateRegistration(draft) {
  const errors = {};
  const name = draft.name.trim();
  const email = draft.email.trim();
  const phone = draft.phone.trim();

  if (name.length < 2) {
    errors.name = "Enter your name (at least 2 characters).";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  } else if (store.users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    errors.email = "That email is already registered in this session.";
  }
  if (draft.password.length < 6) {
    errors.password = "Use at least 6 characters.";
  }
  if (phone && !/^[0-9+().\-\s]{7,20}$/.test(phone)) {
    errors.phone = "Enter a phone number, or leave this blank.";
  }
  return errors;
}

function renderRegister() {
  const draft = store.registerDraft;
  const errors = store.errors;

  return (
    '<header class="topbar"><div class="brand">' + brandMark() + "FitStart</div></header>" +
    '<main class="content">' +
    "<h1>Create your account</h1>" +
    '<p class="lede">Enter the basic details we need to register you as a FitStart participant.</p>' +
    '<form id="register-form" novalidate>' +
    field("name", "Full name", draft.name, errors.name, "text", "Alex Morgan") +
    field("email", "Email", draft.email, errors.email, "email", "alex@university.edu") +
    field("password", "Password", draft.password, errors.password, "password", "At least 6 characters") +
    field("phone", "Phone (optional)", draft.phone, errors.phone, "tel", "555-0100") +
    '<button class="btn" type="submit">Create account</button>' +
    '</form><p>Already registered? <button class="text-btn" type="button" data-action="show-login">Sign in</button></p></main>'
  );
}

function renderLogin() {
  const draft = store.loginDraft;
  return topbar(false) + '<main class="content"><h1>Sign in</h1>' +
    '<p class="lede">Use the account you registered in this demo session.</p>' +
    (store.loginError ? '<p class="field-error" role="alert">' + escapeHtml(store.loginError) + '</p>' : '') +
    '<form id="login-form" novalidate>' +
    field("email", "Email", draft.email, "", "email", "alex@university.edu") +
    field("password", "Password", "", "", "password", "Your password") +
    '<button class="btn" type="submit">Sign in</button></form>' +
    '<p>New to FitStart? <button class="text-btn" type="button" data-action="show-register">Create account</button></p></main>';
}

function topbar(showSignOut) {
  const action = showSignOut
    ? '<button class="text-btn" type="button" data-action="sign-out">Sign out</button>'
    : "";
  return '<header class="topbar"><div class="brand">' + brandMark() + "FitStart</div>" + action + "</header>";
}

function tabbar() {
  const tabs = [
    { id: "home", label: "Home" },
    { id: "classes", label: "Classes" },
    { id: "reservations", label: "Bookings" },
    { id: "compare", label: "Compare" },
    { id: "publish", label: "Publish" }
  ];
  return (
    '<nav class="tabbar" aria-label="Primary">' +
    tabs.map((tab) => {
      const current = store.screen === "detail" ? "classes" : store.screen;
      const active = current === tab.id ? " active" : "";
      return '<button type="button" class="tab' + active + '" data-action="go-tab" data-screen="' + tab.id + '">' + tab.label + "</button>";
    }).join("") +
    "</nav>"
  );
}

function renderSuccess() {
  const name = store.user ? store.user.name : "there";
  return (
    topbar(false) +
    '<main class="content">' +
    '<section class="success-panel">' +
    '<div class="success-mark" aria-hidden="true">✓</div>' +
    "<h1>You're registered</h1>" +
    '<p class="lede">Welcome, ' + escapeHtml(name) + ". Your participant account is ready.</p>" +
    '<button class="btn" type="button" data-action="go-home">Continue to home</button>' +
    "</section></main>"
  );
}

function renderHome() {
  const name = store.user ? store.user.name : "";
  return (
    topbar(true) +
    '<main class="content">' +
    '<p class="eyebrow">Participant home</p>' +
    "<h1>Hello, " + escapeHtml(name) + "</h1>" +
    '<p class="lede">You are signed in to your FitStart account.</p>' +
    '<article class="hello-card">' +
    "<h2>" + escapeHtml(name) + "</h2>" +
    '<p class="lede">' + escapeHtml(store.user.email) + "</p>" +
    '<button class="btn secondary" type="button" data-action="sign-out">Sign out</button>' +
    "</article>" +
    '<div class="home-actions">' +
    '<button class="btn" type="button" data-action="open-classes">Browse classes</button>' +
    '<button class="btn secondary" type="button" data-action="go-tab" data-screen="reservations">My bookings</button>' +
    '<button class="btn secondary" type="button" data-action="go-tab" data-screen="compare">Compare difficulty</button>' +
    '<button class="btn secondary" type="button" data-action="go-tab" data-screen="publish">Publish a class</button>' +
    "</div>" +
    "</main>" +
    tabbar()
  );
}

function difficultyBadge(level) {
  const tone = String(level || "beginner").toLowerCase().replace(/[^a-z]/g, "");
  return '<span class="badge badge-' + tone + '">' + escapeHtml(level) + "</span>";
}

function difficultyRow(level) {
  return '<div class="level-row"><span class="eyebrow">Difficulty</span>' + difficultyBadge(level) + "</div>";
}

function confirmedCount(classId) {
  return store.reservations.filter(reservation =>
    reservation.classId === classId && reservation.status === "confirmed").length;
}

function spotsLeft(item) {
  const reserved = confirmedCount(item.id);
  return Math.max(0, Number(item.capacity) - Number(item.enrolled) - reserved);
}

function statusRow(item) {
  const open = spotsLeft(item);
  if (open >= 1) {
    const noun = open === 1 ? "spot" : "spots";
    return (
      '<div class="status-row"><span class="status status-open">Available</span>' +
      '<span class="spots-note">' + open + " " + noun + " left</span></div>"
    );
  }
  return (
    '<div class="status-row"><span class="status status-full">Full</span>' +
    '<span class="spots-note">No spots left</span></div>'
  );
}

function activeReservation(userId, classId) {
  return store.reservations.find(reservation => reservation.userId === userId &&
    reservation.classId === classId && reservation.status === "confirmed");
}

function reserveClass(classId) {
  const item = findClass(classId);
  if (!store.user || !item) return { error: "Sign in and select a class." };
  if (activeReservation(store.user.id, item.id)) return { error: "You already booked this class." };
  if (item.startsAt <= Date.now()) return { error: "This class has already started." };
  if (spotsLeft(item) < 1) return { error: "This class is full." };
  const reservation = { id: "r" + (store.reservations.length + 1), userId: store.user.id,
    classId: item.id, status: "confirmed", bookedAt: Date.now() };
  store.reservations.push(reservation);
  return { reservation };
}

function bookingBlock(item) {
  const full = spotsLeft(item) < 1 || item.startsAt <= Date.now();
  const booked = store.user && activeReservation(store.user.id, item.id);
  const note = store.bookingError ? '<p class="field-error" role="alert">' + escapeHtml(store.bookingError) + "</p>" : "";
  return (
    '<h2 class="section-title">Booking</h2>' +
    '<article class="card">' +
    statusRow(item) +
    '<button class="btn" type="button" data-action="book"' + ((full || booked) ? " disabled" : "") + ">" + (booked ? "Already booked" : "Book") + "</button>" +
    note +
    "</article>"
  );
}

function fact(label, value, valueClass) {
  const extra = valueClass ? " " + valueClass : "";
  return (
    '<p class="fact"><span class="eyebrow">' + escapeHtml(label) + "</span>" +
    '<span class="fact-value' + extra + '">' + escapeHtml(value) + "</span></p>"
  );
}

function findClass(id) {
  return store.classes.find((item) => item.id === id) || null;
}

function formatPrice(amount) {
  if (Number(amount) === 0) return "Free";
  return "$" + Number(amount);
}

function renderClasses() {
  const cards = store.classes.filter(item => item.startsAt > Date.now()).map((item) => {
    return (
      '<button type="button" class="card" data-action="open-class" data-id="' + escapeHtml(item.id) + '">' +
      difficultyRow(item.difficulty) +
      statusRow(item) +
      fact("Class name", item.name) +
      fact("Activity type", item.activityType) +
      fact("Starts", item.starts) +
      fact("Venue", item.venue) +
      fact("Street address", item.address) +
      (Number(item.price) === 0 ? fact("Price", "Free", "is-free") : "") +
      '<span class="open-cue">Open class details</span>' +
      "</button>"
    );
  }).join("");

  return (
    topbar(true) +
    '<main class="content">' +
    "<h1>Upcoming classes</h1>" +
    '<p class="lede">Showing all upcoming classes. You can browse the full list without entering a class name. Every card keeps its own class name, activity type, start time, venue, and street address.</p>' +
    cards +
    "</main>" +
    tabbar()
  );
}

function reservationDetails(item) {
  return fact("Class", item.name) + fact("Date and time", item.starts) +
    fact("Ends", item.ends) + fact("Venue", item.venue) + fact("Street address", item.address);
}

function renderConfirmation() {
  const reservation = store.reservations.find(record => record.id === store.confirmationId &&
    store.user && record.userId === store.user.id && record.status === "confirmed");
  const item = reservation && findClass(reservation.classId);
  if (!item) return renderClasses();
  return topbar(true) + '<main class="content"><section class="success-panel">' +
    '<div class="success-mark" aria-hidden="true">✓</div><h1>Booking confirmed</h1>' +
    '<p class="lede" role="status">Your spot is reserved.</p>' +
    (item ? '<article class="card">' + reservationDetails(item) + "</article>" : "") +
    '<button class="btn" type="button" data-action="go-tab" data-screen="reservations">View my bookings</button>' +
    '<button class="btn secondary" type="button" data-action="open-classes">Browse more classes</button>' +
    '</section></main>' + tabbar();
}

function upcomingReservations() {
  if (!store.user) return [];
  return store.reservations.filter(record => {
    const item = findClass(record.classId);
    return record.userId === store.user.id && record.status === "confirmed" &&
      item && item.startsAt > Date.now();
  }).sort((a, b) => findClass(a.classId).startsAt - findClass(b.classId).startsAt);
}

function cancelReservation(id) {
  const record = store.reservations.find(record => record.id === id && store.user &&
    record.userId === store.user.id && record.status === "confirmed");
  const item = record && findClass(record.classId);
  if (!item || item.startsAt <= Date.now()) return false;
  record.status = "cancelled";
  record.cancelledAt = Date.now();
  return true;
}

function renderReservations() {
  const cards = upcomingReservations().map(record => '<article class="card">' +
    reservationDetails(findClass(record.classId)) +
    '<button class="btn secondary" type="button" data-action="cancel-booking" data-id="' +
    escapeHtml(record.id) + '">Cancel reservation</button></article>').join("");
  return topbar(true) + '<main class="content"><h1>Upcoming reservations</h1>' +
    (store.cancellationNote ? '<p class="ack" role="status">' + escapeHtml(store.cancellationNote) + "</p>" : "") +
    (cards || '<p class="lede">You have no upcoming reservations.</p>') +
    '<button class="btn secondary" data-action="open-classes" type="button">Browse classes</button>' +
    '</main>' + tabbar();
}

function renderDetail() {
  const item = findClass(store.selectedClassId);
  if (!item) {
    return renderClasses();
  }
  return (
    topbar(true) +
    '<main class="content">' +
    '<button class="text-btn back" type="button" data-action="open-classes">Back to classes</button>' +
    (store.publishedId === item.id
      ? '<p class="ack">Published. This class is in the upcoming list, and these are its details.</p>'
      : "") +
    "<h1>" + escapeHtml(item.name) + "</h1>" +
    difficultyRow(item.difficulty) +
    statusRow(item) +
    '<p class="lede">Review the schedule, location, and price before you decide to book.</p>' +
    '<article class="card">' +
    fact("Activity type", item.activityType) +
    fact("Starts", item.starts) +
    fact("Duration", item.duration) +
    fact("Ends", item.ends) +
    "</article>" +
    '<h2 class="section-title">Where it meets</h2>' +
    '<article class="card">' +
    fact("Venue", item.venue) +
    fact("Street address", item.address) +
    "</article>" +
    '<h2 class="section-title">Price</h2>' +
    '<article class="card">' +
    fact("Price", formatPrice(item.price), Number(item.price) === 0 ? "is-free" : "") +
    "</article>" +
    '<section class="expect">' +
    '<h2 class="section-title">What to expect</h2>' +
    '<p class="expect-kicker">Read this before you book</p>' +
    '<p class="expect-body">' + escapeHtml(item.description) + "</p>" +
    "</section>" +
    bookingBlock(item) +
    "</main>" +
    tabbar()
  );
}

function classOptions(selectedId) {
  return store.classes.map((item) => {
    const selected = item.id === selectedId ? " selected" : "";
    return '<option value="' + escapeHtml(item.id) + '"' + selected + ">" + escapeHtml(item.name) + "</option>";
  }).join("");
}

function compareColumn(item) {
  if (!item) {
    return '<article class="compare-col"><p class="lede">Choose a class.</p></article>';
  }
  return (
    '<article class="compare-col">' +
    difficultyBadge(item.difficulty) +
    "<h2>" + escapeHtml(item.name) + "</h2>" +
    '<p class="activity">' + escapeHtml(item.activityType) + "</p>" +
    '<p class="compare-level">' + escapeHtml(item.difficulty) + "</p>" +
    "</article>"
  );
}

function renderCompare() {
  const left = findClass(store.compareA);
  const right = findClass(store.compareB);
  const same = store.compareA && store.compareA === store.compareB;
  const warning = same
    ? '<p class="ack">Choose two different classes to compare their difficulty levels.</p>'
    : "";
  return (
    topbar(true) +
    '<main class="content">' +
    "<h1>Compare</h1>" +
    '<p class="lede">Pick two classes and see their difficulty levels side by side.</p>' +
    warning +
    '<div class="compare-picks">' +
    '<label class="field"><span>First class</span><select id="compare-a">' + classOptions(store.compareA) + "</select></label>" +
    '<label class="field"><span>Second class</span><select id="compare-b">' + classOptions(store.compareB) + "</select></label>" +
    "</div>" +
    '<div class="compare-grid">' + compareColumn(left) + compareColumn(right) + "</div>" +
    "</main>" +
    tabbar()
  );
}

function validatePublish(draft) {
  const errors = {};
  if (draft.name.trim().length < 2) errors.name = "Enter a class name.";
  if (ACTIVITY_TYPES.indexOf(draft.activityType) === -1) errors.activityType = "Choose an activity type.";
  if (draft.description.trim().length < 20) {
    errors.description = "Describe what participants can expect (at least 20 characters).";
  }
  const start = new Date(draft.starts).getTime();
  if (!Number.isFinite(start) || start <= Date.now()) errors.starts = "Enter a future start date and time.";
  if (!draft.duration.trim()) errors.duration = "Enter the duration.";
  if (!draft.ends.trim()) errors.ends = "Enter when the class ends.";
  if (draft.venue.trim().length < 2) errors.venue = "Enter the venue name.";
  if (draft.address.trim().length < 5) errors.address = "Enter the street address.";
  if (draft.price === "" || Number.isNaN(Number(draft.price)) || Number(draft.price) < 0) {
    errors.price = "Enter a price of 0 or more. Use 0 for a free class.";
  }
  if (DIFFICULTY_LEVELS.indexOf(draft.difficulty) === -1) errors.difficulty = "Choose a difficulty level.";
  if (!/^\d+$/.test(String(draft.capacity).trim()) || Number(draft.capacity) < 1) {
    errors.capacity = "Enter a capacity of at least 1.";
  }
  return errors;
}

function renderPublish() {
  const draft = store.publishDraft;
  const errors = store.publishErrors;
  const ack = store.publishAck ? '<p class="ack">All required fields are filled.</p>' : "";
  return (
    topbar(true) +
    '<main class="content">' +
    "<h1>Publish class</h1>" +
    '<p class="lede">Studio manager: enter the class name, description, schedule, location, and price, plus activity type, difficulty, and capacity. Publishing adds it to the upcoming list.</p>' +
    ack +
    '<form id="publish-form" novalidate>' +
    field("name", "Class name", draft.name, errors.name, "text", "Dawn Stretch") +
    selectField("activityType", "Activity type", draft.activityType, errors.activityType, ACTIVITY_TYPES) +
    textArea("description", "Description", draft.description, errors.description, "What will participants do in this class?") +
    '<h2 class="section-title">Schedule</h2>' +
    field("starts", "Starts", draft.starts, errors.starts, "datetime-local", "") +
    field("duration", "Duration", draft.duration, errors.duration, "text", "45 min") +
    field("ends", "Ends", draft.ends, errors.ends, "text", "7:45 PM") +
    '<h2 class="section-title">Location</h2>' +
    field("venue", "Venue name", draft.venue, errors.venue, "text", "Harbor Studio") +
    field("address", "Street address", draft.address, errors.address, "text", "18 Pine Street") +
    '<h2 class="section-title">Price</h2>' +
    field("price", "Price", draft.price, errors.price, "number", "0") +
    selectField("difficulty", "Difficulty", draft.difficulty, errors.difficulty, DIFFICULTY_LEVELS) +
    field("capacity", "Capacity", draft.capacity, errors.capacity, "number", "12") +
    '<button class="btn" type="submit">Publish class</button>' +
    "</form></main>" +
    tabbar()
  );
}

function render() {
  const needsUser = store.screen === "reservations" || store.screen === "confirmation" || store.screen === "success" || store.screen === "home" || store.screen === "classes" || store.screen === "detail" || store.screen === "compare" || store.screen === "publish";
  if (needsUser && !store.user) {
    store.screen = "register";
  }
  const app = document.getElementById("app");
  if (store.screen === "login") { app.innerHTML = renderLogin(); return; }
  if (store.screen === "reservations") { app.innerHTML = renderReservations(); return; }
  if (store.screen === "confirmation") { app.innerHTML = renderConfirmation(); return; }
  if (store.screen === "success") {
    app.innerHTML = renderSuccess();
    return;
  }
  if (store.screen === "home") {
    app.innerHTML = renderHome();
    return;
  }
  if (store.screen === "classes") {
    app.innerHTML = renderClasses();
    return;
  }
  if (store.screen === "detail") {
    const item = findClass(store.selectedClassId);
    if (!item) store.screen = "classes";
    app.innerHTML = item ? renderDetail() : renderClasses();
    return;
  }
  if (store.screen === "compare") {
    app.innerHTML = renderCompare();
    return;
  }
  if (store.screen === "publish") {
    app.innerHTML = renderPublish();
    return;
  }
  app.innerHTML = renderRegister();
}

function signOut() {
  store.user = null;
  store.screen = "login";
  store.loginDraft = { email: "", password: "" };
  store.loginError = "";
  store.errors = {};
  store.bookingNoteId = null;
  store.confirmationId = null;
  store.cancellationNote = "";
  store.bookingError = "";
  store.selectedClassId = null;
  render();
}

function onInput(event) {
  const input = event.target;
  if (!input.form || !input.name) return;
  if (input.form.id === "login-form") store.loginDraft[input.name] = input.value;
  if (input.form.id === "register-form") {
    store.registerDraft[input.name] = input.value;
  }
  if (input.form.id === "publish-form") {
    store.publishDraft[input.name] = input.value;
    store.publishAck = false;
  }
}

function onChange(event) {
  const select = event.target;
  if (select.form && select.form.id === "publish-form" && select.name) {
    store.publishDraft[select.name] = select.value;
    store.publishAck = false;
    return;
  }
  if (select.id === "compare-a") store.compareA = select.value;
  if (select.id === "compare-b") store.compareB = select.value;
  if (select.id === "compare-a" || select.id === "compare-b") render();
}

function authenticate(email, password) {
  return store.users.find(user =>
    user.email.toLowerCase() === email.trim().toLowerCase() &&
    user.password === password) || null;
}

function onSubmit(event) {
  if (event.target.id === "login-form") {
    event.preventDefault();
    const { email, password } = store.loginDraft;
    const user = email.trim() && password ? authenticate(email, password) : null;
    store.loginError = user ? "" : (!email.trim() || !password
      ? "Enter your email and password." : "Incorrect email or password.");
    store.loginDraft.password = "";
    if (user) {
      store.user = user;
      store.loginDraft.email = "";
      store.screen = "home";
    }
    render();
    return;
  }
  if (event.target.id === "publish-form") {
    event.preventDefault();
    const errors = validatePublish(store.publishDraft);
    store.publishErrors = errors;
    store.publishAck = false;
    if (Object.keys(errors).length > 0) {
      render();
      return;
    }
    const draft = store.publishDraft;
    const created = {
      id: "class-" + Date.now(),
      name: draft.name.trim(),
      activityType: draft.activityType,
      startsAt: new Date(draft.starts).getTime(),
      starts: formatStart(new Date(draft.starts)),
      ends: draft.ends.trim(),
      duration: draft.duration.trim(),
      venue: draft.venue.trim(),
      address: draft.address.trim(),
      price: Number(draft.price),
      description: draft.description.trim(),
      difficulty: draft.difficulty,
      capacity: Number(draft.capacity),
      enrolled: 0
    };
    store.classes.push(created);
    store.selectedClassId = created.id;
    store.publishedId = created.id;
    store.bookingNoteId = null;
    store.publishDraft = {
      name: "",
      activityType: "Yoga",
      description: "",
      starts: "",
      duration: "",
      ends: "",
      venue: "",
      address: "",
      price: "",
      difficulty: "Beginner",
      capacity: ""
    };
    store.publishErrors = {};
    store.screen = "detail";
    render();
    return;
  }
  if (event.target.id !== "register-form") return;
  event.preventDefault();
  const errors = validateRegistration(store.registerDraft);
  store.errors = errors;
  if (Object.keys(errors).length > 0) {
    render();
    return;
  }
  const user = {
    id: "u" + (store.users.length + 1),
    name: store.registerDraft.name.trim(),
    email: store.registerDraft.email.trim(),
    password: store.registerDraft.password,
    phone: store.registerDraft.phone.trim()
  };
  store.users.push(user);
  store.user = user;
  store.registerDraft = { name: "", email: "", password: "", phone: "" };
  store.screen = "success";
  render();
}

function onClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.getAttribute("data-action");
  if (action === "show-login" || action === "show-register") {
    store.loginDraft = { email: "", password: "" };
    store.loginError = "";
    store.screen = action === "show-login" ? "login" : "register";
    render();
    return;
  }
  if (action === "go-home" || action === "open-classes" || action === "go-tab") {
    if (action === "go-home") store.screen = "home";
    if (action === "open-classes") store.screen = "classes";
    if (action === "go-tab") {
      const next = button.getAttribute("data-screen");
      if (next === "reservations" || next === "home" || next === "classes" || next === "compare" || next === "publish") {
        store.screen = next;
      }
    }
    render();
  }
  if (action === "open-class") {
    store.bookingError = "";
    store.selectedClassId = button.getAttribute("data-id");
    store.bookingNoteId = null;
    store.screen = "detail";
    render();
  }
  if (action === "book") {
    const item = findClass(store.selectedClassId);
    const result = reserveClass(item && item.id);
    store.confirmationId = null;
    store.bookingError = result.error || "";
    if (result.reservation) {
      store.confirmationId = result.reservation.id;
      store.screen = "confirmation";
    }
    render();
  }
  if (action === "cancel-booking") {
    if (!window.confirm("Cancel this reservation and release your spot?")) return;
    store.cancellationNote = cancelReservation(button.getAttribute("data-id"))
      ? "Reservation cancelled. Your spot is available again." : "Unable to cancel this reservation.";
    render();
  }
  if (action === "sign-out") {
    signOut();
  }
}

function bindEvents() {
  const app = document.getElementById("app");
  app.addEventListener("input", onInput);
  app.addEventListener("change", onChange);
  app.addEventListener("submit", onSubmit);
  app.addEventListener("click", onClick);
}

bindEvents();
render();
