const categoryContainer = document.getElementById("purchase-categories");
const purchaseContent = document.getElementById("purchase-content");

function showCategory(category) {
  for (const button of categoryContainer.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.category === category.label));
  }

  const table = document.createElement("table");
  table.className = "purchase-table";
  table.setAttribute("aria-label", category.label);

  const header = table.createTHead().insertRow();
  for (const [label, className] of [
    [category.titleColumn, ""],
    ["Date", "purchase-date"],
    ["Rating", "purchase-rating"],
    ["times", "purchase-times"],
  ]) {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.className = className;
    cell.textContent = label;
    header.append(cell);
  }

  const body = table.createTBody();
  const items = [...category.items].sort((first, second) => second.date.localeCompare(first.date));
  for (const item of items) {
    const row = body.insertRow();
    const titleCell = row.insertCell();
    const title = document.createElement("div");
    title.className = "purchase-title";

    const cover = document.createElement("img");
    cover.src = item.cover;
    cover.alt = "";
    cover.width = 48;
    cover.height = 56;
    cover.loading = "lazy";
    cover.decoding = "async";
    const titleText = document.createElement("span");
    titleText.textContent = item.title;
    title.append(cover, titleText);
    titleCell.append(title);

    row.insertCell().textContent = item.date.slice(2).replaceAll("-", ".");
    row.insertCell().textContent = String(item.rating);
    row.insertCell().textContent = String(item.times ?? 1);
  }

  purchaseContent.replaceChildren(table);
}

async function loadPurchases() {
  try {
    const response = await fetch("purchases.json");
    if (!response.ok) throw new Error(`Could not load purchases: ${response.status}`);
    const categories = await response.json();

    for (const category of categories) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.category = category.label;
      button.textContent = category.label;
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => showCategory(category));
      categoryContainer.append(button);
    }

    showCategory(categories.find((category) => category.label === "Books"));
  } catch (error) {
    console.error(error);
    purchaseContent.textContent = "Purchases could not be loaded.";
  }
}

loadPurchases();
