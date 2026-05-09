const pupils = document.querySelectorAll(".pupil");
const eyeSockets = document.querySelectorAll(".eye-socket");
const maxMove = 12;
const root = document.documentElement;
const robot = document.querySelector(".robot");
const appsGrid = document.querySelector("#apps-grid");
const appCardTemplate = document.querySelector("#app-card-template");
let waveTimeoutId;

const apps = [
  {
    title: "Base 64 encoder decoder",
    link: "https://www.base64encode.org/",
    linkText: "Open",
    Imgae: null,
    description:
      "Base64 encoding is a binary-to-text scheme that converts raw binary data (like images or executable files) into a sequence of printable ASCII characters.",
  },
];

function moveEyes(event) {
  root.style.setProperty("--mouse-x", `${event.pageX}px`);
  root.style.setProperty("--mouse-y", `${event.pageY}px`);

  eyeSockets.forEach((socket, index) => {
    const rect = socket.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = event.clientX - centerX;
    const deltaY = event.clientY - centerY;

    const angle = Math.atan2(deltaY, deltaX);
    const distance = Math.min(maxMove, Math.hypot(deltaX, deltaY) / 11);

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    pupils[index].style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
}

window.addEventListener("pointermove", moveEyes);
window.addEventListener("pointerleave", () => {
  root.style.setProperty("--mouse-x", "50%");
  root.style.setProperty("--mouse-y", "50%");
});

function triggerRobotWave() {
  if (!robot) {
    return;
  }

  robot.classList.remove("is-waving");
  // Reflow resets CSS animation so repeat clicks replay it.
  void robot.offsetWidth;
  robot.classList.add("is-waving");

  clearTimeout(waveTimeoutId);
  waveTimeoutId = window.setTimeout(() => {
    robot.classList.remove("is-waving");
  }, 2000);
}

if (robot) {
  window.addEventListener("load", triggerRobotWave);
  robot.addEventListener("click", triggerRobotWave);
}

function renderAppCards(appList) {
  if (!appsGrid || !appCardTemplate) {
    return;
  }

  appList.forEach((app) => {
    const node = appCardTemplate.content.cloneNode(true);
    const titleEl = node.querySelector(".app-title");
    const linkEl = node.querySelector(".app-link");
    const linkTextEl = node.querySelector(".app-link-text");
    const descriptionEl = node.querySelector(".app-description");

    titleEl.textContent = app.title;
    linkEl.href = app.link;
    linkTextEl.textContent = app.linkText || app["Link Text"] || "Open";
    descriptionEl.textContent = app.description;

    appsGrid.appendChild(node);
  });
}

renderAppCards(apps);
