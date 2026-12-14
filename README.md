# Web Cookies: AI Exploration Lab

Can a website remember you after you close it? Build a personal website that remembers your nickname and favorite background color using cookies.

No previous HTML, CSS or JavaScript experience is required. Work in pairs if possible. Your AI assistant is your tutor, not your replacement.

## 1. Explore with AI (15 minutes)
Open the starter files. Ask AI:
- What do HTML, CSS and JavaScript each do? Explain using these files and a simple analogy.
- How are the files connected? What are an element, an ID and a function?
- What is a browser cookie? What happens to a normal JavaScript variable when I refresh?
- Explain `setCookie` and `getCookie` in cookies.js line by line. Do not solve the lab for me.

Try changing the heading in HTML, the background in CSS and the message in script.js once you have launched the website in step 2. Predict each result before refreshing. Record your discoveries in reflection.md.

## 2. Run your website (5 minutes)
Download this repository (Code > Download ZIP), extract it, and open the folder in your editor. Open a terminal in that folder and run:

```sh
python -m http.server 8000
```

On Windows try `py -m http.server 8000` if needed; on macOS/Linux try `python3 -m http.server 8000`. Visit http://localhost:8000 in Chrome or Edge. Keep the terminal running. Do not open the HTML file directly, because cookie behavior on file URLs is unreliable.

## 3. Make the website remember you (15 minutes)
The starter has a nickname input, color picker and save button. The cookie helpers are already provided. Your task is to complete script.js.

- Read the nickname input when Save is clicked.
- Save it as a cookie called `meet_username` for 30 days.
- Display a personalized greeting.
- When the page loads, read the cookie and restore the greeting and input.

Ask AI for one hint at a time, such as: "How do I read an input's value in JavaScript? Show a tiny unrelated example." Explain any code you use to your partner.

Checkpoint: save a fake nickname, refresh, and verify it remains. Close and reopen the tab at the same URL and test again.

## 4. Remember a color (15 minutes)
- Read the color picker value on Save.
- Apply it to the page background.
- Save it in a cookie called `meet_color` and restore it on page load.
- Customize the page with CSS.

Hint prompts: "How can JavaScript change a page's background?" and "How can I restore a color input from a saved string?"

## 5. Investigate cookies (10 minutes)
Open Developer Tools (F12 or right-click > Inspect). In Chrome/Edge go to Application > Storage > Cookies > http://localhost:8000. If Application is hidden, look in the overflow menu.
Find the two cookies, inspect their values and expiry dates, delete one, then refresh. Predict what will happen first. Record the result. Use fake nicknames only; do not enter passwords or personal information.

## Bonus challenges
- Add a reset button that deletes both cookies and restores the default page.
- Store another harmless preference, such as favorite animal.
- Add an opt-in checkbox: only save cookies when selected, and explain what is saved.

## Finish
Show a TA your working page, refresh test, cookie inspection and reflection. Each partner should explain one line of code and one AI answer they verified. A pretty website alone is not enough.

Inspired by the [original MEET Web-Cookies lab](https://github.com/Samarsh24-meet/Web-Cookies/blob/main/README.md). Additional reference: [MDN document.cookie](https://developer.mozilla.org/en-US/docs/Web/API/Document/cookie).
