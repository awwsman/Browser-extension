const container = document.querySelector(".container");

const appearanceToggle = document.querySelector(".appearance");

const extensionBtns = document.querySelectorAll(".extension-btns");

const activeBtn = document.querySelector(".active");
const inActiveBtn = document.querySelector(".inactive");
const allBtn = document.querySelector(".all");

// two background colors
const bgColorDark = getComputedStyle(document.documentElement).getPropertyValue(
  "--Dark-Gradient"
);
const bgColorLight = getComputedStyle(
  document.documentElement
).getPropertyValue("--Light-Gradient");

appearanceToggle.addEventListener("click", (e) => {
  if (container.classList.contains("dark")) {
    container.classList.remove("dark");
    container.classList.add("light");
    container.parentElement.style.background = bgColorLight;
  } else {
    container.classList.remove("light");
    container.classList.add("dark");
    container.parentElement.style.background = bgColorDark;
  }
});
// to remove an extension

extensionBtns.forEach((extBtn) => {
  let removeBtn = extBtn.querySelector(".remove-btn");
  removeBtn.addEventListener("click", function () {
    this.parentElement.parentElement.remove();
  });

  //   this is for toggle the active inactive buttons
  let activeInactiveBtn = extBtn.querySelector(".active-inactive-btn");
  activeInactiveBtn.addEventListener("click", function () {
    if (activeInactiveBtn.classList.contains("inactive")) {
      activeInactiveBtn.classList.remove("inactive");
      activeInactiveBtn.classList.add("active");
      console.log(activeInactiveBtn);
    } else {
      activeInactiveBtn.classList.remove("active");
      activeInactiveBtn.classList.add("inactive");
    }
  });

  //To display only Active extensions

  activeBtn.addEventListener("click", function () {
    let activeInactiveBtn = extBtn.querySelectorAll(".active-inactive-btn");

    activeInactiveBtn.forEach((acInacBtn) => {
      if (!acInacBtn.classList.contains("active")) {
        acInacBtn.parentElement.parentElement.style.display = "none";
      }
    });
    allBtn.classList.remove("clicked");
    inActiveBtn.classList.remove("clicked");
    activeBtn.classList.add("clicked");
  });

  //   To display only Inactive extensions
  inActiveBtn.addEventListener("click", function () {
    let activeInactiveBtn = extBtn.querySelectorAll(".active-inactive-btn");

    activeInactiveBtn.forEach((acInacBtn) => {
      if (!acInacBtn.classList.contains("inactive")) {
        acInacBtn.parentElement.parentElement.style.display = "none";
      }
    });
    allBtn.classList.remove("clicked");
    inActiveBtn.classList.add("clicked");
    activeBtn.classList.remove("clicked");
  });

  //   to display all the extensions
  allBtn.addEventListener("click", function () {
    let activeInactiveBtn = extBtn.querySelectorAll(".active-inactive-btn");

    activeInactiveBtn.forEach((acInacBtn) => {
      acInacBtn.parentElement.parentElement.style.display = "flex";
    });
    allBtn.classList.add("clicked");
    inActiveBtn.classList.remove("clicked");
    activeBtn.classList.remove("clicked");
  });
});
