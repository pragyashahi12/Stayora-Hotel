const experienceData = [
    {
        title: "Fine Dining",
        description:
            "Discover exceptional flavours, exquisite presentation and memorable evenings."
    },
    {
        title: "Spa & Wellness",
        description:
            "Escape the everyday and rediscover balance through moments of calm and relaxation."
    },
    {
        title: "Private Celebrations",
        description:
            "Celebrate life's most precious occasions in a setting made for unforgettable memories."
    }
];

const slides = document.querySelectorAll(".experience-slide");
const options = document.querySelectorAll(".experience-option");
const dots = document.querySelectorAll(".experience-dot");
const title = document.getElementById("experience-title");
const description = document.getElementById("experience-description");
const currentSlide = document.getElementById("current-slide");

let activeIndex = 0;

function showExperience(index) {
    activeIndex = (index + experienceData.length) % experienceData.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === activeIndex);
    });

    options.forEach((option, i) => {
        option.classList.toggle("active", i === activeIndex);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === activeIndex);
    });

    title.textContent = experienceData[activeIndex].title;
    description.textContent = experienceData[activeIndex].description;
    currentSlide.textContent = String(activeIndex + 1).padStart(2, "0");
}

document.getElementById("experience-prev").addEventListener("click", () => {
    showExperience(activeIndex - 1);
});

document.getElementById("experience-next").addEventListener("click", () => {
    showExperience(activeIndex + 1);
});

options.forEach((option) => {
    option.addEventListener("click", () => {
        showExperience(Number(option.dataset.slide));
    });
});

dots.forEach((dot) => {
    dot.addEventListener("click", () => {
        showExperience(Number(dot.dataset.slide));
    });
});



document.getElementById("footerYear").textContent =
    new Date().getFullYear();

  // Pause other room videos when one starts playing.
  const roomVideos = document.querySelectorAll(".room-video");

  roomVideos.forEach((video) => {
    video.addEventListener("play", () => {
      roomVideos.forEach((otherVideo) => {
        if (otherVideo !== video) {
          otherVideo.pause();
        }
      });
    });
  });



document.getElementById("stayoraForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        this.reportValidity();
        return;
    }

    alert("Thank you! Your enquiry has been received.");
    this.reset();
});

































        