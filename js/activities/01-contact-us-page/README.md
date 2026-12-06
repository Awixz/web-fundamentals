# Activity 01: Build a contact us page

**Follow-up after lesson 05.** Style a simple contact form with Tailwind CSS and use JavaScript to show a confirmation when it is submitted.

Give students the [task folder](task/). Its [index.html](task/index.html) contains an unstyled HTML skeleton with an email input, message textarea, submit button, and hidden confirmation section. Tailwind is loaded in the head, along with an empty [main.js](task/main.js) using `defer` so it runs after the HTML is parsed.

1. Open `task/index.html` in a browser. An internet connection is needed for the Tailwind CDN.
2. Add Tailwind utility classes to style the page, labels, inputs, and button.
3. In `task/main.js`, select the form and listen for its `submit` event. Call `event.preventDefault()` to stop the page reloading.
4. Read the email and message values. Display them in `#sent-email` and `#sent-message` using `textContent`.
5. Set the form's `hidden` property to `true` and the confirmation's `hidden` property to `false`. The confirmation should say **The following details have been sent:** and show both submitted values.
6. Use the [worked solution](solution/index.html) and [its JavaScript](solution/main.js) to explain one simple implementation after students try it.

**Check:** The confirmation starts hidden. A valid submission hides the form and displays the exact email and message without reloading. Empty fields and an invalid email are blocked by the browser's built-in validation. A message containing HTML such as `<b>Hello</b>` appears as text. Refresh to try again.

This is a browser-only exercise: the confirmation simulates sending details. No email is sent and no server is required.

**Done when:** The page has Tailwind styling, submission shows both values, and the student can explain the event handler and visibility changes.
