const catalog = {
  legit: [
    { name: "Tuffclient", file: "Tuffclient.html", recommended: true },
    { name: "EaglerCraftX1.8", file: "EaglerCraftX1.8.html" },
    { name: "Astra Client", file: "AstraClient2.html" },
    { name: "Eagler-Reborn", file: "Eagler-Reborn.html" },
    { name: "Eaglerforge", file: "Eaglerforge.html" },
    { name: "Flame Client", file: "Flame Client.html" },
    { name: "PixelClient", file: "PixelClient.html", recommended: true },
    { name: "Resent 4.0 Patch 4 Signed", file: "Resent-4.0-Patch-4-Signed.html" },
    { name: "ShadowNet", file: "ShadowNet.html" },
    { name: "shadowclient 3.0 beta", file: "shadowclient3.0beta.html" },
    { name: "Starlike Client 0.3.0 Offline", file: "Starlike_Client_0.3.0_Offline.html" },
  ],
  "non-legit": [
    { name: "DragonXLite", file: "DragonXLite.html" },
    { name: "dragonX v3", file: "dragonXv3.html" },
    { name: "DragonX V2 International", file: "DragonX_V2_International.html" },
    { name: "DragonX V4", file: "DragonX_V4.html" },
    { name: "EntropyX", file: "EntropyX.html" },
    { name: "QuantumClient", file: "QuantumClient.html", recommended: true },
    { name: "Justin 1.2.4", file: "Justin 1.2.4.html" },
    { name: "Moonlight", file: "Moonlight.html" },
    { name: "NitClient 2.0", file: "NitClient 2.0.html" },
    { name: "nit client", file: "nit_client.html" },
    { name: "pi-client", file: "pi-client.html" },
    { name: "PremiumDragon v2", file: "PremiumDragonv2.html" },
    { name: "UwU client b2 offline", file: "UwU-client-b2-offline.html" },
    { name: "UwUClient v1 Full", file: "UwUClient v1 Full.html" },
    { name: "WurstX", file: "WurstX.html" },
  ],
};

const categorySwitch = document.getElementById("categorySwitch");
const clientSelect = document.getElementById("clientSelect");
const cards = document.getElementById("clientCards");
const playBtn = document.getElementById("playBtn");
const statusText = document.getElementById("statusText");
const serverIpBtn = document.getElementById("serverIpBtn");
const serverIpText = document.getElementById("serverIpText");

let activeCategory = "legit";

function sortClients(clients) {
  return clients
    .map((client, index) => ({ client, index }))
    .sort((a, b) => {
      const aRecommended = a.client.recommended ? 1 : 0;
      const bRecommended = b.client.recommended ? 1 : 0;
      if (aRecommended !== bRecommended) return bRecommended - aRecommended;
      return a.index - b.index;
    })
    .map((entry) => entry.client);
}

let selectedClientFile = sortClients(catalog[activeCategory])[0]?.file ?? "";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeCategory(category) {
  return category === "non-legit" ? "non-legit" : "legit";
}

function getActiveClients() {
  return sortClients(catalog[activeCategory] ?? []);
}

function clientPath(category, fileName) {
  const normalizedCategory = normalizeCategory(category);
  const activeFiles = new Set(getActiveClients().map((client) => client.file));
  if (!activeFiles.has(fileName)) return "";
  const folder = normalizedCategory === "legit" ? "clients-legit" : "clients-non-legit";
  return `./${folder}/${encodeURIComponent(fileName)}`;
}

function updateCategoryButtons() {
  for (const button of categorySwitch.querySelectorAll(".cat-btn")) {
    const isActive = button.dataset.category === activeCategory;
    button.classList.toggle("active", isActive);
  }
}

function renderSelect() {
  const activeClients = getActiveClients();
  if (activeClients.length === 0) {
    clientSelect.innerHTML = "";
    playBtn.disabled = true;
    return;
  }
  clientSelect.innerHTML = activeClients
    .map((client) => {
      const label = client.recommended ? `${client.name} [Recommended]` : client.name;
      return `<option value="${client.file}">${label}</option>`;
    })
    .join("");
  playBtn.disabled = false;
  clientSelect.value = selectedClientFile;
}

function renderCards() {
  const activeClients = getActiveClients();
  cards.innerHTML = activeClients
    .map((client) => {
      const activeClass = client.file === selectedClientFile ? "card active" : "card";
      const badge = client.recommended ? `<span class="recommended-badge">RECOMMENDED</span>` : "";
      return `
        <article class="${activeClass}" data-client-file="${escapeHtml(client.file)}">
          ${badge}
          <h3>${escapeHtml(client.name)}</h3>
          <p>Unknown</p>
        </article>
      `;
    })
    .join("");
}

function findCurrentClient() {
  return getActiveClients().find((client) => client.file === selectedClientFile);
}

function setSelectedClient(fileName) {
  const activeClients = getActiveClients();
  const fallback = activeClients[0]?.file ?? "";
  const isValid = activeClients.some((client) => client.file === fileName);
  selectedClientFile = isValid ? fileName : fallback;
  clientSelect.value = selectedClientFile;
  renderCards();
  const client = findCurrentClient();
  if (client) {
    statusText.textContent = `Selected client: ${client.name}`;
  }
}

function switchCategory(category) {
  activeCategory = normalizeCategory(category);
  selectedClientFile = getActiveClients()[0]?.file ?? "";
  updateCategoryButtons();
  renderSelect();
  renderCards();
  const categoryTitle = activeCategory === "legit" ? "Legit" : "Non-Legit";
  statusText.textContent = `Category: ${categoryTitle}`;
}

function showLoadingScreen(targetWindow, clientName) {
  targetWindow.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Loading ${clientName}</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #0a1724;
      color: #dcecff;
      font-family: Arial, sans-serif;
    }
    .loader {
      text-align: center;
    }
    .loader h1 {
      margin: 0;
      font-size: 24px;
    }
    .loader p {
      margin: 10px 0 0;
      font-size: 14px;
      color: #9fb8d6;
    }
  </style>
</head>
<body>
  <div class="loader">
    <h1>Loading...</h1>
    <p>${clientName}</p>
  </div>
</body>
</html>`);
  targetWindow.document.close();
}

function launchClient() {
  const client = findCurrentClient();
  if (!client) return;

  const url = clientPath(activeCategory, client.file);
  if (!url) {
    statusText.textContent = "Invalid client path. Re-select a client and try again.";
    return;
  }
  const opened = window.open("", "_blank");
  if (!opened) {
    statusText.textContent = "Browser blocked the new window. Allow pop-ups and try again.";
    return;
  }

  showLoadingScreen(opened, client.name);
  opened.focus();
  if (opened.document?.documentElement?.requestFullscreen) {
    opened.document.documentElement.requestFullscreen().catch(() => {});
  }
  opened.addEventListener("load", () => {
    if (opened.document?.documentElement?.requestFullscreen) {
      opened.document.documentElement.requestFullscreen().catch(() => {});
    }
  });
  opened.location.replace(url);
  statusText.textContent = `Loading: ${client.name}`;
}

async function copyServerIp() {
  const ip = "4c4a.eagler.host";
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(ip);
    } else {
      const temp = document.createElement("textarea");
      temp.value = ip;
      temp.setAttribute("readonly", "");
      temp.style.position = "absolute";
      temp.style.left = "-9999px";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }

    statusText.textContent = `Server IP copied: ${ip}`;
    const originalText = serverIpText.textContent;
    serverIpText.textContent = "Copied!";
    setTimeout(() => {
      serverIpText.textContent = originalText;
    }, 2000);
  } catch {
    statusText.textContent = "Could not copy automatically. IP: 4c4a.eagler.host";
  }
}

if (!categorySwitch || !clientSelect || !cards || !playBtn || !statusText || !serverIpBtn || !serverIpText) {
  console.error("App initialization skipped: required DOM nodes are missing.");
} else {
  categorySwitch.addEventListener("click", (event) => {
    const button = event.target.closest(".cat-btn");
    if (!button) return;
    switchCategory(button.dataset.category);
  });

  clientSelect.addEventListener("change", (event) => {
    setSelectedClient(event.target.value);
  });

  cards.addEventListener("click", (event) => {
    const card = event.target.closest("[data-client-file]");
    if (!card) return;
    setSelectedClient(card.getAttribute("data-client-file"));
  });

  playBtn.addEventListener("click", launchClient);
  serverIpBtn.addEventListener("click", copyServerIp);

  updateCategoryButtons();
  renderSelect();
  renderCards();
}
