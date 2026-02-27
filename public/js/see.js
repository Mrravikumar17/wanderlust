document.addEventListener("click", function (e) {
    if (e.target.classList.contains("see-more-btn")) {
      const parent = e.target.closest(".review-comment");
      const fullText = parent.querySelector(".full-text");

      fullText.classList.toggle("d-none");

      if (fullText.classList.contains("d-none")) {
        e.target.innerText = "See More";
      } else {
        e.target.innerText = "See Less";
      }
    }
  });