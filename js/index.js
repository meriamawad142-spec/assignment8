var navbar = document.querySelector(".navbar");

function toggleNavbarBlur() {
  if (!navbar) return;

  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

window.addEventListener("scroll", toggleNavbarBlur);
toggleNavbarBlur();

var fullname = document.getElementById("fullname");
var email = document.getElementById("email");
var phone = document.getElementById("phone");
var address = document.getElementById("address");
var message = document.getElementById("message");
var favorite = document.getElementById("fav");
var emergency = document.getElementById("emergency");
var noContactsView = document.getElementById("noContact");
var totalContacts = document.querySelectorAll(".totalContacts");
var submitBtn = document.getElementById("submitBtn");
var contactsContainer = document.getElementById("contacts");
var countemer = document.getElementById("countemergency");
var countfav = document.getElementById("countfavorite");
var searchone = document.getElementById("searchcontact");
var showfav = document.getElementById("showfav");
var favoritelist = document.getElementById("favoritelist");
var emergencylist = document.getElementById("emergencylist");
var showemergency = document.getElementById("showemergency");
var contactNameError = document.getElementById("contactNameError");
var contactPhoneError = document.getElementById("contactPhoneError");
var contactEmailError = document.getElementById("contactEmailError");
var exampleModal = document.getElementById("exampleModal");
var contactlist;
var emergencycount;
var favoritecount;
var myindex = undefined;

function updateCounters() {
  emergencycount = 0;
  favoritecount = 0;

  for (var i = 0; i < contactlist.length; i++) {
    if (contactlist[i].emergency) {
      emergencycount++;
    }
    if (contactlist[i].favorite) {
      favoritecount++;
    }
  }

  totalContacts.forEach(function (item) {
    item.innerHTML = contactlist.length;
  });
  if (countemer) countemer.innerHTML = emergencycount;
  if (countfav) countfav.innerHTML = favoritecount;
}

if (localStorage.getItem("contactt") !== null) {
  contactlist = JSON.parse(localStorage.getItem("contactt"));

  if (contactlist.length > 0) {
    if (noContactsView) noContactsView.classList.add("d-none");
  }

  display();
  updateCounters();
  displayFavorites();
  displayemergencies();
} else {
  contactlist = [];
}
function displayFavorites() {
  var cartona = "";
  var hasfavorite = false;
  for (var i = 0; i < contactlist.length; i++) {
    if (contactlist[i].favorite) {
      hasfavorite = true;
      var parts = contactlist[i].namecontact.trim().split(" ");
      var initials = parts[0][0];
      if (parts.length > 1) {
        initials += parts[1][0];
      }

      var avatarClass = isArabic(contactlist[i].namecontact)
        ? "bg-success"
        : "pink";

      cartona += `
      <div class="d-flex align-items-center favdiv justify-content-between p-2 rounded-3 mb-2">
        <div class="d-flex align-items-center gap-3">
          <div class="flex-shrink-0 d-flex justify-content-center align-items-center wh-40 rounded-3 text-white fw-bold ${avatarClass}">
            ${initials}
          </div>
          <div>
            <p class="m-0 fw-bold fs-14">${contactlist[i].namecontact}</p>
            <p class="m-0 text-muted fs-12">${contactlist[i].phonecontact}</p>
          </div>
        </div>
        <a href="tel:${contactlist[i].phonecontact}" class="wh-36 lightgreen rounded-3 d-flex justify-content-center align-items-center text-decoration-none">
          <i class="fa-solid fa-phone"></i>
        </a>
      </div>`;
    }
  }

  if (hasfavorite) {
    if (showfav) showfav.classList.add("d-none");
    favoritelist.innerHTML = cartona;
  } else {
    if (showfav) showfav.classList.remove("d-none");
    favoritelist.innerHTML = "";
  }
}
function displayemergencies() {
  var cartona = "";
  var hasemergency = false;
  for (var i = 0; i < contactlist.length; i++) {
    if (contactlist[i].emergency) {
      hasemergency = true;
      var parts = contactlist[i].namecontact.trim().split(" ");
      var initials = parts[0][0];
      if (parts.length > 1) {
        initials += parts[1][0];
      }

      var avatarClass = isArabic(contactlist[i].namecontact)
        ? "bg-success"
        : "pink";

      cartona += `
      <div class="d-flex align-items-center emerdiv justify-content-between p-2 rounded-3 mb-2">
        <div class="d-flex align-items-center gap-3">
          <div class="flex-shrink-0 d-flex justify-content-center align-items-center wh-40 rounded-3 text-white fw-bold ${avatarClass}">
            ${initials}
          </div>
          <div>
            <p class="m-0 fw-bold fs-14">${contactlist[i].namecontact}</p>
            <p class="m-0 text-muted fs-12">${contactlist[i].phonecontact}</p>
          </div>
        </div>
        <a href="tel:${contactlist[i].phonecontact}" class="wh-36 bg-redd rounded-3 d-flex justify-content-center align-items-center text-decoration-none">
          <i class="fa-solid fa-phone"></i>
        </a>
      </div>`;
    }
  }

  if (hasemergency) {
    if (showemergency) showemergency.classList.add("d-none");
    emergencylist.innerHTML = cartona;
  } else {
    if (showemergency) showemergency.classList.remove("d-none");
    emergencylist.innerHTML = "";
  }
}

function add() {
  if (fullname.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    clear();
    fullname.classList.remove;
    return;
  }
  if (!regex.fullname.test(fullname.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    clear();
    return;
  }
  if (phone.value === "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number for the contact!",
    });
    clear();
    return;
  }

  if (!regex.phone.test(phone.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });
    clear();
    return;
  }
  if (email.value.trim() !== "" && !regex.email.test(email.value)) {
    Swal.fire({
      icon: "error",
      title: "Invalid email",
      text: "Please enter a valid email address",
    });
    clear();
    return;
  }
  if (
    fullname.classList.contains("is-valid") &&
    phone.classList.contains("is-valid") &&
    email.classList.contains("is-valid")
  ) {
    Swal.fire({
      title: "Added!",
      icon: "success",
      draggable: true,
      text: "Contact has been added successfully.",
    });
  }

  var contact = {
    namecontact: fullname.value,
    emailcontact: email.value,
    phonecontact: phone.value,
    addresscontact: address.value,
    emergency: "",
    favorite: "",
  };
  if (emergency.checked) {
    contact.emergency = emergency.value;
  }

  if (favorite.checked) {
    contact.favorite = favorite.value;
  }
  for (var i = 0; i < contactlist.length; i++) {
    if (i != myindex && contactlist[i].phonecontact === phone.value) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone",
        text: "This phone number already exists.",
      });
      return;
    }
  }
  contactlist.push(contact);

  if (contactlist.length > 0) {
    if (noContactsView) noContactsView.classList.add("d-none");
    display();
    displayFavorites();
    displayemergencies();

    localStorage.setItem("contactt", JSON.stringify(contactlist));
    clear();
  } else {
    if (noContactsView) noContactsView.classList.remove("d-none");
  }

  updateCounters();
  clear();
  fullname.classList.remove("is-valid");
  phone.classList.remove("is-valid");
  email.classList.remove("is-valid");

  var modal = bootstrap.Modal.getInstance(exampleModal);
  if (modal) {
    modal.hide();
  }
}

function clear() {
  fullname.value = null;
  phone.value = null;
  email.value = null;
  address.value = null;
}

function isArabic(text) {
  var arabicRegex = /[\u0600-\u06FF]/;
  return arabicRegex.test(text);
}

function display() {
  var cartona = "";
  for (var i = 0; i < contactlist.length; i++) {
    var parts = contactlist[i].namecontact.trim().split(" ");
    var initials = parts[0][0];

    if (parts.length > 1) {
      initials += parts[1][0];
    }

    var avatarClass = isArabic(contactlist[i].namecontact)
      ? "bg-success"
      : "pink";

    cartona += `
  <div class="col-12 col-md-6 d-flex align-items-stretch">
    <div class="bg-white shadow-medium rounded-3 w-100 d-flex flex-column justify-content-between">
      <div class="p-3 flex-grow-1">
        <div class="d-flex gap-3">
          <div class="position-relative">
            <div class="w-56 h-56 ${avatarClass} rounded-3 d-flex justify-content-center align-items-center text-white fw-bold">
              ${initials}
            </div>
           ${
             contactlist[i].favorite
               ? `
            <div class="border border-2 border-white locate bg-warning star justify-content-center d-flex align-items-center rounded-circle">
              <i class="fa-solid fa-star fa-8 text-white"></i>
            </div>
            `
               : ""
           }
            ${
              contactlist[i].emergency
                ? `
            <div class="border border-2 border-white locate2 bg-danger star justify-content-center d-flex align-items-center rounded-circle">
              <i class="fa-solid fa-heart-pulse fa-8 text-white"></i>
            </div>
            `
                : ""
            }
          </div>

          <div class="d-flex flex-column gap-2">
            <h6 class="m-0 fw-bold">${contactlist[i].namecontact}</h6>
            <div class="d-flex gap-2">
              <div class="phone d-flex rounded-3 justify-content-center align-items-center">
                <i class="fa-solid fa-phone text-primary fa-9"></i>
              </div>
              <p class="m-0 text-muted fs-14">${contactlist[i].phonecontact}</p>
            </div>
          </div>
        </div>

        <div class="mt-3 d-flex flex-column gap-2">
          ${
            contactlist[i].emailcontact
              ? `
                <div class="d-flex gap-2">
                  <div class="envelope wh-24 d-flex rounded-3 justify-content-center align-items-center">
                    <i class="fa-solid fa-envelope fa-9"></i>
                  </div>
                  <p class="m-0 text-muted fs-14">${contactlist[i].emailcontact}</p>
                </div>
              `
              : ""
          }

          ${
            contactlist[i].addresscontact
              ? `
                <div class="d-flex gap-2">
                  <div class="location-dot d-flex rounded-3 justify-content-center align-items-center">
                    <i class="fa-solid fa-location-dot fa-9"></i>
                  </div>
                  <p class="m-0 text-muted fs-14">${contactlist[i].addresscontact}</p>
                </div>
              `
              : ""
          }
        </div>

        <div class="d-flex gap-3 mt-3">
          ${
            contactlist[i].favorite
              ? `
                <span class="lightgreen p-2 rounded-3 fs-11 fw-semibold">
                  ${contactlist[i].favorite}
                </span>
              `
              : ""
          }
          ${
            contactlist[i].emergency
              ? `
                <span class="bg-lightred p-2 rounded-3 text-danger fw-semibold fs-11">
                  <i class="fa-solid fa-heart-pulse text-danger"></i>
                  ${contactlist[i].emergency}
                </span>
              `
              : ""
          }
        </div>
      </div>

      <div class="border-top mt-auto">
        <div class="px-3 py-2">
          <div class="d-flex justify-content-between align-items-center">
            <div class="d-flex gap-2">
              <a href="#">
                <div class="wh-36 mintgreen p-2 rounded-3">
                  <i class="fa-solid fa-phone"></i>
                </div>
              </a>
              <a href="#">
                <div class="wh-36 p-2 envelope2 rounded-3 touch-envelope">
                  <i class="fa-solid fa-envelope"></i>
                </div>
              </a>
            </div>
            <div class="d-flex gap-2 actions">
            ${
              contactlist[i].favorite
                ? `
              <button class="btn starbg" onclick="toggleFavorite(${i})">
              <i class="fa-solid fa-star" style="color: rgb(255, 212, 59);"></i>
              </button>
              `
                : `<button class="btn staraction" onclick="toggleFavorite(${i})">
                <i class="fa-regular fa-star"></i>
              </button>`
            }
            ${
              contactlist[i].emergency
                ? `
              <button class="btn heartbg" onclick="toggleEmergency(${i})">
               <i class="fa-solid fa-heart-pulse" style="color: rgb(255, 14, 14);"></i>
              </button>
              `
                : ` <button class="btn heartaction" onclick="toggleEmergency(${i})">
                <i class="fa-regular fa-heart"></i>
              </button>`
            }
              <button class="btn editaction" onclick="editContact(${i})">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button class="btn trashaction" onclick="deletecontact(${i})"> 
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

    </div> 
  </div>`;
  }
  document.getElementById("contacts").innerHTML = cartona;
}

function toggleFavorite(index) {
  if (contactlist[index].favorite) {
    contactlist[index].favorite = "";
  } else {
    contactlist[index].favorite = "Favorite";
  }

  saveAndUpdateAll();
}

function toggleEmergency(index) {
  if (contactlist[index].emergency) {
    contactlist[index].emergency = "";
  } else {
    contactlist[index].emergency = "Emergency";
  }

  saveAndUpdateAll();
}

function saveAndUpdateAll() {
  localStorage.setItem("contactt", JSON.stringify(contactlist));
  display();
  updateCounters();
  displayFavorites();
  displayemergencies();
}

function editContact(index) {
  myindex = index;
  fullname.value = contactlist[index].namecontact;
  email.value = contactlist[index].emailcontact;
  phone.value = contactlist[index].phonecontact;
  address.value = contactlist[index].addresscontact;
  fullname.classList.add("is-valid");
  phone.classList.add("is-valid");
  email.classList.add("is-valid");

  var modal = new bootstrap.Modal(exampleModal);
  modal.show();
}

var regex = {
  fullname: /^[a-zA-Zء-ي\s]{2,50}$/i,
  phone: /^01[0125][0-9]{8}$/,
  email: /^\S+@\S+\.\S+$/i,
};

function validatedata(element) {
  if (regex[element.id].test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
  }
}

function deletecontact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactlist[index].namecontact}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#DC2626",
    cancelButtonColor: "#6B7280",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      contactlist.splice(index, 1);

      localStorage.setItem("contactt", JSON.stringify(contactlist));

      display();
      displayFavorites();
      displayemergencies();
      if (contactlist.length === 0) {
        if (noContactsView) {
          noContactsView.classList.remove("d-none");
        }
      }
      updateCounters();

      Swal.fire({
        title: "Deleted!",
        text: "The contact has been deleted successfully.",
        icon: "success",
      });
    }
  });
}

function searchcontact() {
  var word = searchone.value.toLowerCase();
  var cartona = "";

  for (var i = 0; i < contactlist.length; i++) {
    if (
      contactlist[i].namecontact.toLowerCase().includes(word) ||
      contactlist[i].phonecontact.includes(word) ||
      (contactlist[i].emailcontact &&
        contactlist[i].emailcontact.toLowerCase().includes(word))
    ) {
      var parts = contactlist[i].namecontact.trim().split(" ");
      var initials = parts[0][0];

      if (parts.length > 1) {
        initials += parts[1][0];
      }

      var avatarClass = isArabic(contactlist[i].namecontact)
        ? "bg-success"
        : "pink";

      cartona += `
  <div class="col-12 col-md-6 d-flex align-items-stretch">
    <div class="bg-white shadow-sm rounded-3 w-100 d-flex flex-column justify-content-between">
      <div class="p-3 flex-grow-1">
        <div class="d-flex gap-3">
          <div class="position-relative">
            <div class="w-56 h-56 ${avatarClass} rounded-3 d-flex justify-content-center align-items-center text-white fw-bold">
              ${initials}
            </div>
             ${
               contactlist[i].favorite
                 ? `
            <div class="border border-2 border-white locate bg-warning star justify-content-center d-flex align-items-center rounded-circle">
              <i class="fa-solid fa-star fa-8 text-white"></i>
            </div>
            `
                 : ""
             }
            ${
              contactlist[i].emergency
                ? `
            <div class="border border-2 border-white locate2 bg-danger star justify-content-center d-flex align-items-center rounded-circle">
              <i class="fa-solid fa-heart-pulse fa-8 text-white"></i>
            </div>
            `
                : ""
            }
          </div>

          <div class="d-flex flex-column gap-2">
            <h6 class="m-0 fw-bold">${contactlist[i].namecontact}</h6>
            <div class="d-flex gap-2">
              <div class="phone d-flex rounded-3 justify-content-center align-items-center">
                <i class="fa-solid fa-phone text-primary fa-9"></i>
              </div>
              <p class="m-0 text-muted fs-14">${contactlist[i].phonecontact}</p>
            </div>
          </div>
        </div>

        <div class="mt-3 d-flex flex-column gap-2">
          ${
            contactlist[i].emailcontact
              ? `
                <div class="d-flex gap-2">
                  <div class="envelope wh-24 d-flex rounded-3 justify-content-center align-items-center">
                    <i class="fa-solid fa-envelope fa-9"></i>
                  </div>
                  <p class="m-0 text-muted fs-14">${contactlist[i].emailcontact}</p>
                </div>
              `
              : ""
          }

          ${
            contactlist[i].addresscontact
              ? `
                <div class="d-flex gap-2">
                  <div class="location-dot d-flex rounded-3 justify-content-center align-items-center">
                    <i class="fa-solid fa-location-dot fa-9"></i>
                  </div>
                  <p class="m-0 text-muted fs-14">${contactlist[i].addresscontact}</p>
                </div>
              `
              : ""
          }
        </div>

        <div class="d-flex gap-3 mt-3">
          ${
            contactlist[i].favorite
              ? `
                <span class="lightgreen p-2 rounded-3 fs-11 fw-semibold">
                  ${contactlist[i].favorite}
                </span>
              `
              : ""
          }
          ${
            contactlist[i].emergency
              ? `
                <span class="bg-lightred p-2 rounded-3 text-danger fw-semibold fs-11">
                  <i class="fa-solid fa-heart-pulse text-danger"></i>
                  ${contactlist[i].emergency}
                </span>
              `
              : ""
          }
        </div>
      </div>

      <div class="border-top mt-auto">
        <div class="px-3 py-2">
          <div class="d-flex justify-content-between align-items-center">
            <div class="d-flex gap-2">
              <a href="#">
                <div class="wh-36 mintgreen p-2 rounded-3">
                  <i class="fa-solid fa-phone"></i>
                </div>
              </a>
              <a href="#">
                <div class="wh-36 p-2 envelope2 rounded-3 touch-envelope">
                  <i class="fa-solid fa-envelope"></i>
                </div>
              </a>
            </div>
            <div class="d-flex gap-2 actions">
            ${
              contactlist[i].favorite
                ? `
              <button class="btn starbg" onclick="toggleFavorite(${i})">
              <i class="fa-solid fa-star" style="color: rgb(255, 212, 59);"></i>
              </button>
              `
                : `<button class="btn staraction" onclick="toggleFavorite(${i})">
                <i class="fa-regular fa-star"></i>
              </button>`
            }
            ${
              contactlist[i].emergency
                ? `
              <button class="btn heartbg" onclick="toggleEmergency(${i})">
               <i class="fa-solid fa-heart-pulse" style="color: rgb(255, 14, 14);"></i>
              </button>
              `
                : ` <button class="btn heartaction" onclick="toggleEmergency(${i})">
                <i class="fa-regular fa-heart"></i>
              </button>`
            }
              <button class="btn editaction" onclick="editContact(${i})">
                <i class="fa-solid fa-pen"></i>
              </button>
              <button class="btn trashaction" onclick="deletecontact(${i})"> 
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

    </div> 
  </div>`;
    }
  }

  document.getElementById("contacts").innerHTML = cartona;
}
