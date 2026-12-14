const username = document.getElementById('username');
const color = document.getElementById('color');
const greeting = document.getElementById('greeting');
const statusMessage = document.getElementById('status');

function savePreferences() {
  statusMessage.textContent = 'Button clicked! Now complete the TODOs.';
  // TODO: Read the nickname, save it in a cookie and update the greeting.
  // TODO: Read the color, save it in a cookie and change the background.
}

function loadPreferences() {
  // TODO: Read the nickname cookie and restore the greeting and input.
  // TODO: Read the color cookie and restore the background and color input.
}

document.getElementById('save').addEventListener('click', savePreferences);
loadPreferences();
