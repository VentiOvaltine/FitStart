# FitStart

FitStart is a clickable mobile-style demo for a university project-management class (Jira project N5L, Sprints 1 and 2). It is a static site: `index.html`, CSS, and vanilla JavaScript, with relative paths only. There is no build step, backend, or database.

Open `index.html` directly, or serve this repository from the root (GitHub Pages). All state lives in memory. Refreshing the page restores the seed classes. Nothing is written to `localStorage` or `sessionStorage`.

On a desktop browser the app sits in a centered phone frame. On a phone it fills the screen.

## Demo flow

1. Register with your name, email, and a password of at least 6 characters. Phone is optional. Empty or invalid fields show an error and are not saved.
2. The success screen confirms the new account. Continue to the participant home, which shows your name. Sign out returns to sign-in; your account remains available until refresh.
3. Open **Classes**. The full list is on screen without typing a class name. Every card shows the class name and activity type, plus the start time, that class's own venue and street address, a difficulty badge, and **Available** or **Full**. A no-charge class is labeled **Free**.
4. Tap a card for the details: start time, duration, end time, venue, street address, price or **Free**, a readable description, difficulty, and spot status. **Book** is enabled when the class is Available and reserves a spot and opens the confirmation. **Book** is disabled when the class is Full.
5. Open **Compare**, pick two classes, and read their difficulty levels side by side.
6. Open **Publish**, fill in the class name, description, schedule, location, price, activity type, difficulty, and capacity, then publish. The new class is added to the in-memory list and its details open immediately.

## Sprint 2 demo flow

1. Register with demo credentials, sign out, then sign in again with the same email and password. Missing or incorrect credentials show an error.
2. Browse available classes, open details and tap Book. A successful booking consumes a spot; a full class or duplicate booking is rejected.
3. Review the confirmation with class, date/time and venue/address. Open Bookings to review only your upcoming reservations, earliest first.
4. Cancel a booking after confirming the prompt. The reservation disappears from the active list and the spot becomes available again.

This is still a static, in-memory classroom prototype: accounts and bookings survive sign-out but not refresh or another device. Use fictional credentials only; there is no server-side authentication or shared capacity. Seed classes are scheduled relative to today. Published classes require a future local date and time.

Run automated checks from the repository root with `node --test tests/sprint2.test.js`.

Sprint 2 commits: N5L-59–61 (sign-in), N5L-62–64 (reservation and capacity), N5L-65–67 (confirmation), N5L-68–70 (upcoming bookings), N5L-71–73 (cancellation).

## Seed data

Five upcoming classes use different venues and street addresses. Morning Flow Yoga is Free, Beginner, and Available. HIIT Burn is paid, Advanced, and Full. The other classes are paid, Beginner or Intermediate, and Available.

## Commit / sub-task mapping

Each commit is one Sprint 1 sub-task, in this order:

| Commit | What it adds |
| --- | --- |
| N5L-41: Collect the basic personal information required to register. | Phone frame, in-memory store, seed classes, and the register form (name, email, password, optional phone) with validation. |
| N5L-42: Confirm successful registration and provide access to the new participant account. | Success confirmation, then a home screen that shows the participant's name. Sign out returns to register. |
| N5L-45: Create the upcoming-classes list with class names and activity types. | Upcoming classes list reached from home. |
| N5L-46: Check the list can be browsed without entering a class name and that each entry shows both required details. | The full list is visible with no search. Every card labels the class name and the activity type. |
| N5L-49: Display each class start time before the booking step. | Start time on every class card. |
| N5L-50: Display the duration or end time with the class details before booking. | Tapping a card opens class details with duration and end time. |
| N5L-51: Show the venue name and street address on in-person class details. | Venue name and street address on the detail screen. |
| N5L-52: Verify each listed class retains its own venue and address when multiple classes appear together. | Each list card keeps its own venue and street address. |
| N5L-53: Display the price in the class details before a booking decision. | Price on the class details. |
| N5L-54: Label no-charge classes as "Free" and verify the label appears before booking. | A price of 0 is labeled Free on the list and on the details. |
| N5L-55: Add a class description that explains the activities participants can expect. | Description text on the class details. |
| N5L-56: Verify the description is available before booking and is readable from class details. | "What to expect" panel you can read before booking. |
| N5L-57: Display a stated experience or difficulty level for every class. | Beginner, Intermediate, or Advanced badge on every class. |
| N5L-58: Show difficulty levels for two classes together so participants can compare them. | Compare screen: pick two classes and see their difficulty side by side. |
| N5L-47: Show "Available" when a class has at least one open spot. | Available when at least one spot is open. |
| N5L-48: Show "Full" when no spots remain and make the status visible before booking. | Full when no spots remain. Book is disabled when Full. Book on an available class reserves a spot and opens the confirmation. |
| N5L-43: Provide entry fields for name, description, schedule, location, and price. | Publish screen with name, description, schedule, location, price, activity type, difficulty, and capacity. |
| N5L-44: Publish the offering and verify prospective participants can find its details. | Publish appends the class to the in-memory list and opens its details. |
