const results = document.getElementById("results");

document.getElementById("search").addEventListener("submit", async (event) => {
  event.preventDefault();
  const term = new FormData(event.target).get("q");

  const response = await fetch(`/api/orders?q=${term}`);
  const orders = await response.json();

  // SEED: server data is written as HTML without escaping.
  results.innerHTML = orders
    .map((order) => `<article><h2>${order.email}</h2><p>${order.note}</p></article>`)
    .join("");
});
