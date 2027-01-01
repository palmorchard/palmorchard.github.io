// Every download and donation link on the site lives here.
// While a link is empty, its button says "Coming soon" and can't be clicked.
// To turn a button on, paste the full address between the quotes and save.
const links = {
  castarFdroid: "",
  castarApk: "",
  castarAppImage: "",
  truebasketFdroid: "",
  truebasketApk: "",
  truebasketAppImage: "",
  calcariFdroid: "",
  calcariApk: "",
  calcariAppImage: "",
  donate: "https://liberapay.com/palmorchard/donate",
};

for (const button of document.querySelectorAll("[data-link]")) {
  const address = links[button.dataset.link];
  if (!address || !address.startsWith("https://")) continue;
  const link = document.createElement("a");
  link.href = address;
  link.className = button.className.replace("soon", "ready");
  link.textContent = button.dataset.ready;
  if (button.dataset.name) link.setAttribute("aria-label", button.dataset.name);
  button.replaceWith(link);
}
