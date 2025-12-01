const firebaseConfig = {
  "apiKey": "AIzaSyBccRTPpbWr8eN05rPC3AQ1w6KdLlWhVBM",
  "authDomain": "instashittest.firebaseapp.com",
  "databaseURL": "https://instashittest-default-rtdb.firebaseio.com/",
  "projectId": "instashittest",
  "storageBucket": "instashittest.firebasestorage.app",
  "messagingSenderId": "320430747722",
  "appId": "1:320430747722:web:1564a7fd054600ca13b6b3",
  "measurementId": "G-5Q6WV0YVGH"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const boxA = document.getElementById('boxA');
const boxB = document.getElementById('boxB');
const status = document.getElementById('connectionStatus');
const lastA = document.getElementById('lastA');
const lastB = document.getElementById('lastB');

status.textContent = 'Connecting to Firebase...';

// References
const refA = db.ref('/chatboxA');
const refB = db.ref('/chatboxB');

// Listen for updates from Firebase
refA.on('value', snap => {
  const val = snap.val() || '';
  if (boxA.value !== val) boxA.value = val;
  lastA.textContent = new Date().toLocaleString();
});
refB.on('value', snap => {
  const val = snap.val() || '';
  if (boxB.value !== val) boxB.value = val;
  lastB.textContent = new Date().toLocaleString();
});

// Push changes when user types
boxA.addEventListener('input', () => {
  refA.set(boxA.value).catch(err => console.error('writeA', err));
});
boxB.addEventListener('input', () => {
  refB.set(boxB.value).catch(err => console.error('writeB', err));
});

// Connection status - simple check
db.ref('/.info/connected').on('value', snap => {
  const connected = snap.val();
  if (connected) {
    status.textContent = 'Connected ✓';
  } else {
    status.textContent = 'Disconnected';
  }
});
