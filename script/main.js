document.getElementById("no-lesson-content").style.display = "none";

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
        bannerContainer.style.display = "none";
      } else {
        alert("Incorrect Password");
      }
    } else {
      alert("Please Enter Your Name:");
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
        class=" rounded-lg py-2 px-3 border border-[#422AD5] text-[#422AD5] font-semibold cursor-pointer">
            <i class="fa-solid fa-book-open"></i>
            lesson - ${(count += 1)}
        </button>
      `;

    lessonBtnsContainer.appendChild(div);
  });
};

// generate level no fetch

const loadLevelNo = async (id) => {
  const response = await fetch(
    `https://openapi.programming-hero.com/api/level/${id}`
  );
  const data = await response.json();
  showBtnsContent(data.data);
};

// Show Button Content

const showBtnsContent = (data) => {
    document.getElementById("static-lesson").style.display = "none";
  if (data.length < 1) {
    document.getElementById("no-lesson-content").style.display = "block";
  }else{
    document.getElementById("no-lesson-content").style.display = "none";
  }

  const lessonContainer =document.getElementById("lesson-container");

  lessonContainer.innerHTML ="";

  data.forEach(element => {
    const div = document.createElement("div");
    div.innerHTML=`
    <div class="card bg-base-100 w-96 shadow-sm">
        <div class="card-body text-center">
            <h2 class="card-title mx-auto text-3xl text-[#000]">
            ${element.word}
            </h2>
            <p class="text-[#18181B60] mt-3 text-lg font-bold">
                ${element.meaning} / ${element.pronunciation}
            </p>

            <div class="card-actions justify-between mt-3">
            <div class="badge badge-outline bg-[#1A91FF1A]"><i class="text-[#374957] fa-solid fa-circle-info"></i></div>
            <div class="badge badge-outline bg-[#1A91FF1A]"><i class="text-[#374957] fa-solid fa-volume-high"></i></div>
            </div>
        </div>
    </div>
    `;
    lessonContainer.appendChild(div);
  });

};

// const loadingSpinner=()=>{
//     const div=document.createElement("div");

//     div.innerHTML=`
//         <span class="loading loading-bars loading-xs"></span>
//         <span class="loading loading-bars loading-sm"></span>
//         <span class="loading loading-bars loading-md"></span>
//         <span class="loading loading-bars loading-lg"></span>
//         <span class="loading loading-bars loading-xl"></span>
//     `;
// }

loadButtons();

loadLevelNo();
