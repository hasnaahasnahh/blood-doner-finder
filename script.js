<script type="module">
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDVP20RY6ekzVhrrwVwxSZHitOEGSsUJlU",
    authDomain: "blood-donation-finding.firebaseapp.com",
    projectId: "blood-donation-finding",
    storageBucket: "blood-donation-finding.firebasestorage.app",
    messagingSenderId: "434829342013",
    appId: "1:434829342013:web:e76f6baf51e03e3eb2c154",
    measurementId: "G-56PBXLLW9Z"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
</script>