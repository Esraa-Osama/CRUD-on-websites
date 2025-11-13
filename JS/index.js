var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var sitesList = [];
var siteLocalStorageKey = "allSites";
var layer = document.querySelector(".inValidUrlLayer");
var closeBtn = document.querySelector(".close");

if (JSON.parse(localStorage.getItem(siteLocalStorageKey))) {
  var sitesList = JSON.parse(localStorage.getItem(siteLocalStorageKey));
  displaySite(sitesList);
}

// 1- Add Site Bookmark
function addWebsite() {
  if (validateInputs(siteNameInput) && validateInputs(siteUrlInput)) {
    var site = {
      name: siteNameInput.value,
      url: siteUrlInput.value,
    };
    sitesList.push(site);
    addSiteToLocalStorage();
    displaySite(sitesList);
    clearForm();
  } else {
    layer.classList.replace("d-none", "d-flex");
    closeBtn.addEventListener("click", closePrompt);
  }
}

function closePrompt() {
  layer.classList.replace("d-flex", "d-none");
}

function clearForm() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
  siteNameInput.classList.remove("is-valid");
  siteUrlInput.classList.remove("is-valid");
}

function addSiteToLocalStorage() {
  localStorage.setItem(siteLocalStorageKey, JSON.stringify(sitesList));
}

// 2- display Site Bookmark
function displaySite(list) {
  var blackBox = "";
  for (var i = 0; i < list.length; i++) {
    blackBox += `<tr>
                <td>${i}</td>
                <td>${sitesList[i].name}</td>
                <td><button onclick="visitSite(${i})" id="visitBtn" class="border-0 text-white py-1 px-3 rounded-3"><i class="fa-solid fa-eye"></i> Visit</button></td>
                <td><button onclick="deleteSite(${i})" id="deleteBtn" class="border-0 text-white py-1 px-3 rounded-3"><i class="fa-solid fa-trash-can"></i> Delete</button></td>
              </tr>`;
  }
  document.getElementById("sites").innerHTML = blackBox;
}

// 3- delete Site Bookmark
function deleteSite(deletedIndex) {
  sitesList.splice(deletedIndex, 1);
  addSiteToLocalStorage();
  displaySite(sitesList);
}

// 4- visit site
function visitSite(visitedSite) {
  var siteUrl = sitesList[visitedSite].url;
  window.location.href = siteUrl;
}

// 5- validate form inputs
function validateInputs(element) {
  var regex = {
    siteName: /^\w{3,}$/,
    siteUrl:
      /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()!@:%_\+.~#?&\/\/=]*)/gm,
  };
  var isValid = regex[element.id].test(element.value);
  if (isValid) {
    element.classList.remove("is-invalid");
    element.classList.add("is-valid");
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
  }
  return isValid;
}
