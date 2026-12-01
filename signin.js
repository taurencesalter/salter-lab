// Sign in with Google (Google Identity Services, JavaScript callback mode).
// Only the public client ID is used here. Never put a client secret in this file.
var GOOGLE_CLIENT_ID = "257317374524-1t1pggutodtbuce6moblu3bbe01o89qm.apps.googleusercontent.com";

function decodeCredential(jwt) {
  var part = jwt.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  var json = decodeURIComponent(
    atob(part).split("").map(function (c) {
      return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
    }).join("")
  );
  return JSON.parse(json);
}

function showSignedIn(profile) {
  document.getElementById("signin-button").hidden = true;
  document.getElementById("signout-button").hidden = false;
  document.getElementById("signin-status").textContent =
    "Signed in as " + profile.name + " (" + profile.email + ").";
}

function showSignedOut() {
  document.getElementById("signin-button").hidden = false;
  document.getElementById("signout-button").hidden = true;
  document.getElementById("signin-status").textContent = "You are not signed in.";
}

function handleCredential(response) {
  try {
    // Display only. A real backend must verify this token before trusting it.
    showSignedIn(decodeCredential(response.credential));
  } catch (e) {
    document.getElementById("signin-status").textContent =
      "Sign-in failed. Please try again.";
  }
}

window.addEventListener("load", function () {
  if (!window.google || !google.accounts || !google.accounts.id) {
    document.getElementById("signin-status").textContent =
      "Google sign-in could not load. Check your connection and reload.";
    return;
  }
  google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleCredential
  });
  google.accounts.id.renderButton(document.getElementById("signin-button"), {
    type: "standard", theme: "outline", size: "large", text: "signin_with"
  });
  document.getElementById("signout-button").addEventListener("click", function () {
    google.accounts.id.disableAutoSelect();
    showSignedOut();
  });
  showSignedOut();
});
