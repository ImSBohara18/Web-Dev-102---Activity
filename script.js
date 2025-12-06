const enableBtn = document.getElementById("enable");
const notifyBtn = document.getElementById("notify");
const msg = document.getElementById("msg");


enableBtn.addEventListener("click", () => {
  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      msg.textContent = "Notifications enabled! You can send one now.";
      notifyBtn.disabled = false;
    } else {
      msg.textContent = "Permission not granted.";
    }
  });
});

notifyBtn.addEventListener("click", () => {
  new Notification("Hello!", {
    body: "This is your notification 😊"
  });
});