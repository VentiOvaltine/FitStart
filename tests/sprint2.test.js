// Run with node --test tests/sprint2.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
function demo() {
  const app = { innerHTML: "", addEventListener() {} };
  const context = vm.createContext({ window: { confirm: () => true }, document: { getElementById() { return app; } } });
  vm.runInContext(source, context);
  return { run: code => vm.runInContext(code, context), app };
}
test("confirmation matches an owned, confirmed reservation; failures do not confirm", () => {
  const { run } = demo();
  run('store.user = { id: "a" }; store.selectedClassId = "yoga-morning";');
  const result = run('reserveClass("yoga-morning")');
  run('store.confirmationId = "' + result.reservation.id + '";');
  assert.match(run('renderConfirmation()'), /Booking confirmed.*Morning Flow Yoga.*Riverside Studio/);
  assert.match(run('reserveClass("yoga-morning").error'), /already booked/);
  assert.match(run('reserveClass("hiit-burn").error'), /full/);
  run('store.user = { id: "b" };');
  assert.doesNotMatch(run('renderConfirmation()'), /Booking confirmed/);
});

test("booking consumes capacity and cancellation releases exactly one spot", () => {
  const { run } = demo();
  run('store.user = { id: "a" };');
  const left = run('spotsLeft(findClass("boxing-basics"))');
  const booking = run('reserveClass("boxing-basics").reservation');
  assert.equal(left, 1);
  assert.equal(run('spotsLeft(findClass("boxing-basics"))'), 0);
  run('store.user = { id: "b" };');
  assert.match(run('reserveClass("boxing-basics").error'), /full/);
  assert.equal(run('cancelReservation("' + booking.id + '")'), false);
  run('store.user = { id: "a" };');
  assert.equal(run('cancelReservation("' + booking.id + '")'), true);
  assert.equal(run('spotsLeft(findClass("boxing-basics"))'), 1);
  assert.equal(run('cancelReservation("' + booking.id + '")'), false);
  assert.equal(run('spotsLeft(findClass("boxing-basics"))'), 1);
});

test("cancelled booking is hidden; other accounts are isolated; rebooking works", () => {
  const { run } = demo();
  run('store.user = { id: "a" }; reserveClass("boxing-basics"); reserveClass("yoga-morning");');
  assert.equal(run('upcomingReservations().map(r => r.classId).join(",")'), "yoga-morning,boxing-basics");
  assert.match(run('renderReservations()'), /Morning Flow Yoga.*Riverside Studio/);
  run('cancelReservation(upcomingReservations()[0].id);');
  assert.doesNotMatch(run('renderReservations()'), /Morning Flow Yoga/);
  assert.equal(run('store.reservations[1].status'), "cancelled");
  assert.ok(run('reserveClass("yoga-morning").reservation'));
  run('store.user = { id: "b" };');
  assert.equal(run('upcomingReservations().length'), 0);
});
test("register, sign out, invalid login, and returning participant sign in", () => {
  const { run, app } = demo();
  run('store.registerDraft = { name: "Demo User", email: "demo@example.com", password: "test123", phone: "" }; onSubmit({ target: { id: "register-form" }, preventDefault() {} });');
  assert.match(app.innerHTML, /registered/);
  run('signOut()');
  assert.match(app.innerHTML, /Sign in/);
  run('store.loginDraft = { email: "demo@example.com", password: "wrong" }; onSubmit({ target: { id: "login-form" }, preventDefault() {} });');
  assert.match(app.innerHTML, /Incorrect email or password/);
  run('store.loginDraft = { email: "DEMO@example.com", password: "test123" }; onSubmit({ target: { id: "login-form" }, preventDefault() {} });');
  assert.match(app.innerHTML, /Hello, Demo User/);
});

test("click handlers confirm successful bookings and cancel from the bookings screen", () => {
  const { run, app } = demo();
  run('store.user = { id: "a", name: "Demo", email: "demo@example.com" };');
  const click = (action, id, screen) => run('onClick({ target: { closest() { return { getAttribute(name) { return ' +
    JSON.stringify({"data-action":action,"data-id":id,"data-screen":screen}) + '[name]; } }; } } })');
  click("open-class", "hiit-burn");
  click("book");
  assert.doesNotMatch(app.innerHTML, /Booking confirmed/);
  assert.match(app.innerHTML, /This class is full/);
  click("open-class", "boxing-basics");
  click("book");
  assert.match(app.innerHTML, /Booking confirmed.*Boxing Basics/);
  click("go-tab", null, "reservations");
  assert.match(app.innerHTML, /Cancel reservation/);
  click("cancel-booking", run('upcomingReservations()[0].id'));
  assert.match(app.innerHTML, /Reservation cancelled.*no upcoming reservations/);
  click("open-class", "boxing-basics");
  assert.match(app.innerHTML, /1 spot left/);
});
