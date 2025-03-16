document.getElementById("no-lesson-content").style.display = "none";
document.getElementById("loader").style.display = "none";
const hide = document.getElementsByClassName("hide");

for (let i = 0; i < hide.length; i++) {
  hide[i].style.display = "none";
}

// Login Button & Hide Banner Section
document
  .getElementById("Login-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const bannerContainer = document.getElementById("banner-section");
    const nameInput = document.getElementById("name-input").value;
    const password = document.getElementById("password").value;

    if (nameInput.length >= 1) {
      if (password === "123456") {
        Swal.fire({
          title: "Good job!",
          text: "You are logged In!",
          icon: "success",
        });

        bannerContainer.style.display = "none";

        for (let i = 0; i < hide.length; i++) {
          hide[i].style.display = "block";
        }
      } else {
        Swal.fire({
          title: "Oops!",
          text: "Incorrect Password",
          icon: "warning",
        });
      }
    } else {
      Swal.fire({
        title: "Oops!",
        text: "Please Enter Your Name",
        icon: "warning",
      });
    }
  });

// Logout Button
document.getElementById("nav-logout-btn").addEventListener("click", () => {
  Swal.fire({
    title: "If you want to learn, come again!",
    text: "You are logged out!",
    icon: "error",
  });

  const bannerContainer = document.getElementById("banner-section");
  bannerContainer.style.display = "block";

  for (let i = 0; i < hide.length; i++) {
    hide[i].style.display = "none";
  }
});

// Lesson Buttons

const loadButtons = async () => {
  const response = await fetch(
    "https://openapi.programming-hero.com/api/levels/all"
  );
  const data = await response.json();

  displayButtons(data.data);
};

const displayButtons = (data) => {
  const lessonBtnsContainer = document.getElementById("lesson-btn-container");

  let count = 0;

  data.forEach((element) => {
    const div = document.createElement("div");

    div.innerHTML = `
        <button onclick="loadLevelNo('${element.level_no}')"
        class="buttons rounded-lg py-2 px-3 border-2 border-[#422AD5] text-[#422AD5] font-semibold cursor-pointer">
            <span><i class="fa-solid fa-book-open"></i></span>
            lesson - ${(count += 1)}
        </button>
      `;

    lessonBtnsContainer.appendChild(div);
  });

  const buttons = document.querySelectorAll(".buttons");
  for (let btn of buttons) {
    btn.addEventListener("click", function (event) {
      buttons.forEach((button) => button.classList.remove("active"));

      event.currentTarget.classList.add("active");
    });
  }
};

// generate level number fetch

const loadLevelNo = async (id) => {
  loadingSpinnerShow("loader");
  const response = await fetch(
    `https://openapi.programming-hero.com/api/level/${id}`
  );
  const data = await response.json();

  if (data.data) {
    showBtnsContent(data.data);
    loadingSpinnerHide("loader");
  }
};

// Show Button Content

const showBtnsContent = (data) => {
  document.getElementById("static-lesson").style.display = "none";

  if (data.length < 1) {
    document.getElementById("no-lesson-content").style.display = "block";
  } else {
    document.getElementById("no-lesson-content").style.display = "none";
  }

  const lessonContainer = document.getElementById("lesson-container");

  lessonContainer.innerHTML = "";
  data.forEach((element) => {
    const div = document.createElement("div");

    let words = "";

    if (element.meaning === undefined || element.meaning === null) {
      words = "data not found";
    } else {
      words = `${element.meaning}`;
    }
    let words2 = "";

    if (element.pronunciation === undefined || element.pronunciation === null) {
      words2 = "data not found";
    } else {
      words2 = `${element.pronunciation}`;
    }

    div.innerHTML = `
      <div class="m-5">
        <div class="card bg-base-100 shadow-sm">
          <div class="card-body text-center">
            <h2 class="card-title mx-auto text-3xl text-[#000]">${element.word}</h2>
            <p class="text-[#000] mt-3 text-lg font-bold">Meaning / pronunciation</p>
            <p class="text-[#18181B60] mt-3 text-lg font-bold">"${words} / ${words2}"</p>

            <div class="card-actions justify-between mt-3">
              <div
                onclick="loadWordDetails('${element.id}')"
                class="badge badge-outline bg-[#1A91FF1A]"
              >
                <i class="text-[#374957] fa-solid fa-circle-info"></i>
              </div>
              <div onclick="pronounceWord('${element.word}')" class="badge badge-outline bg-[#1A91FF1A]">
                <i class="text-[#374957] fa-solid fa-volume-high"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    lessonContainer.appendChild(div);
  });
};

// Voice Function

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

// Show Modal

const loadWordDetails = async (id) => {
  const response = await fetch(
    `https://openapi.programming-hero.com/api/word/${id}`
  );

  const data = await response.json();
  showWordDetails(data.data);
};

const showWordDetails = (data) => {
  document.getElementById("word_details").showModal();
  const detailsContainer = document.getElementById("details-container");

  let words = "Data Not Found";
  if (data.synonyms.length > 0) {
    words = data.synonyms
      .map(
        (word) =>
          `<span class="py-1 px-4 bg-[#EDF7FF] rounded-md mr-2">${word}</span>`
      )
      .join("");
  }

  detailsContainer.innerHTML = `
    <div>
      <h2 class="text-4xl text-[#000] font-bold">
      ${data.word} (<i class="fa-solid fa-microphone-lines"></i>) ${
    data.pronunciation
  }
      </h2>
      <h3 class="mt-5 text-2xl text-[#000] font-semibold">Meaning</h3>
      <p class="mt-2 text-xl text-[#000] font-semibold">
      ${
        data.meaning === null || data.meaning === undefined
          ? "Meaning not found"
          : data.meaning
      }
      
      </p>
      <h3 class="mt-5 text-2xl text-[#000] font-semibold">Example</h3>
      <p class="mt-2 text-xl text-[#000]">${data.sentence}</p>
      <h3 class="mt-5 text-2xl text-[#000] font-medium">সমার্থক শব্দ গুলো</h3>
      <p class="mt-4 text-xl text-[#000]">
        ${words}
      </p>
    </div>
  `;
};

const loadingSpinnerHide = (id) => {
  document.getElementById(id).style.display = "none";
};
const loadingSpinnerShow = (id) => {
  document.getElementById(id).style.display = "block";
};

loadButtons();
