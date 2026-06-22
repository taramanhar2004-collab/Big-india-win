/* =========================
   STORAGE KEYS
========================= */
const STORAGE_KEYS = {
  user: "gv_user",
  loggedIn: "gv_logged_in",
  wallet: "gv_wallet",
  lastBonusDate: "gv_last_bonus_date"
};

/* =========================
   SIGNUP
========================= */
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("signupName").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();
    const signupMsg = document.getElementById("signupMsg");

    if (!name || !email || !password) {
      signupMsg.textContent = "Sab fields bharna zaroori hai.";
      return;
    }

    const userData = {
      name,
      email,
      password
    };

    localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(userData));
    localStorage.setItem(STORAGE_KEYS.loggedIn, "true");

    // starting wallet
    if (!localStorage.getItem(STORAGE_KEYS.wallet)) {
      localStorage.setItem(STORAGE_KEYS.wallet, "500");
    }

    signupMsg.style.color = "#8affc1";
    signupMsg.textContent = "Account create ho gaya! Redirecting...";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  });
}

/* =========================
   LOGIN
========================= */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const loginMsg = document.getElementById("loginMsg");

    const savedUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.user));

    if (!savedUser) {
      loginMsg.textContent = "Pehle signup karo.";
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      localStorage.setItem(STORAGE_KEYS.loggedIn, "true");
      loginMsg.style.color = "#8affc1";
      loginMsg.textContent = "Login successful! Redirecting...";

      setTimeout(() => {
        window.location.href = "index.html";
      }, 900);
    } else {
      loginMsg.textContent = "Email ya password galat hai.";
    }
  });
}

/* =========================
   AUTH CHECK
========================= */
function checkAuth() {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.loggedIn);
  if (isLoggedIn !== "true") {
    window.location.href = "login.html";
  }
}

/* =========================
   LOGOUT
========================= */
function logoutUser() {
  localStorage.removeItem(STORAGE_KEYS.loggedIn);
  window.location.href = "login.html";
}

/* =========================
   DASHBOARD LOAD
========================= */
function loadDashboard() {
  const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.user)) || {
    name: "Player",
    email: "example@gmail.com"
  };

  let wallet = parseInt(localStorage.getItem(STORAGE_KEYS.wallet)) || 500;

  document.getElementById("dashUser").textContent = user.name;
  document.getElementById("walletBalance").textContent = wallet;
  document.getElementById("cardCoins").textContent = wallet;
  document.getElementById("profileName").textContent = user.name;
  document.getElementById("profileEmail").textContent = user.email;
  document.getElementById("profileCoins").textContent = wallet;

  const rank = getRank(wallet);
  document.getElementById("rankText").textContent = rank;
  document.getElementById("rankCard").textContent = rank;
  document.getElementById("profileRank").textContent = rank;
}

/* =========================
   DAILY BONUS
========================= */
function claimDailyBonus() {
  const today = new Date().toDateString();
  const lastClaim = localStorage.getItem(STORAGE_KEYS.lastBonusDate);

  if (lastClaim === today) {
    showToast("Aaj ka daily bonus pehle hi claim ho chuka hai.");
    return;
  }

  let wallet = parseInt(localStorage.getItem(STORAGE_KEYS.wallet)) || 500;
  wallet += 50;

  localStorage.setItem(STORAGE_KEYS.wallet, wallet);
  localStorage.setItem(STORAGE_KEYS.lastBonusDate, today);

  updateWalletEverywhere(wallet);
  showToast("Daily bonus claimed! +50 coins added.");
}

/* =========================
   RANK SYSTEM
========================= */
function getRank(coins) {
  if (coins >= 5000) return "Diamond";
  if (coins >= 2500) return "Platinum";
  if (coins >= 1200) return "Gold";
  if (coins >= 700) return "Silver";
  return "Bronze";
}

/* =========================
   UPDATE WALLET UI
========================= */
function updateWalletEverywhere(wallet) {
  const ids = [
    "walletBalance",
    "cardCoins",
    "profileCoins"
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = wallet;
  });

  const rank = getRank(wallet);
  const rankIds = ["rankText", "rankCard", "profileRank"];
  rankIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = rank;
  });
}

/* =========================
   TOAST
========================= */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}