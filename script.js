// Navigates from the current screen to the target screen
function goToScreen(screenId) {
  const screens = document.querySelectorAll('.screen');
  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
  }
}

// Direct flow from Home "REGISTER" button -> Screen 3 (blank event selection)
function openDirectRegistration() {
  document.getElementById('registrationForm').reset();
  document.getElementById('eventSelect').value = '';
  goToScreen('screen-3');
}

// Flow from Home "LOGIN" -> Screen 2 -> clicking an event -> Screen 3 (pre-filled event)
function selectEvent(eventName) {
  document.getElementById('registrationForm').reset();
  document.getElementById('eventSelect').value = eventName;
  goToScreen('screen-3');
}

// Submits the registration form on Screen 3 and moves to Screen 4
function submitForm(event) {
  event.preventDefault();

  const fullName = document.getElementById('fullName').value;
  const regNo = document.getElementById('regNo').value;
  const selectedEvent = document.getElementById('eventSelect').value;

  const receipt = document.getElementById('user-receipt');
  receipt.innerHTML = `${fullName} (${regNo}) — ${selectedEvent}`;

  goToScreen('screen-4');
}

// Resets form and returns to Home screen
function resetAndGoHome() {
  document.getElementById('registrationForm').reset();
  goToScreen('screen-1');
}