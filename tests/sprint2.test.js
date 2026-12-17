// Run with node --test tests/sprint2.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const path = require("node:path");
const source = fs.readFileSync(path.join(__dirname, "../js/app.js"), "utf8");
function demo() {
  const app = { innerHTML: "", addEventListener() {} };
  const context = vm.createContext({ document: { getElementById() { return app; } } });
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
