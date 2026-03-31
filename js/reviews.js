document.addEventListener("DOMContentLoaded", () => {
  const reviews = [
    { name: "Oksana Padenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Ivan Shevchenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Anna Kovalenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Petro Bondar", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Maria Koval", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Olga Tkachenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Maksym Hrytsenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Svitlana Babenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Andriy Melnyk", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" },
    { name: "Yuliya Danylenko", avatar: "./img/Avatar_test.png", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud, orem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud" }
  ];

  const avatar = document.querySelector(".reviews-card-avatar");
  const nameEl = document.querySelector(".reviews-card-name");
  const textEl = document.querySelector(".reviews-card-comment");
  const leftBtn = document.querySelector(".reviews-swipe-left");
  const rightBtn = document.querySelector(".reviews-swipe-right");
  const pointsDiv = document.querySelector(".reviews-points-div");
  const card = document.querySelector(".reviews-card");

  let current = 0;

  function renderReview(index, direction = "right") {
    // ставим класс для анимации выхода
    card.classList.add(direction === "right" ? "hide-right" : "hide-left");

    setTimeout(() => {
      const review = reviews[index];
      avatar.src = review.avatar;
      nameEl.textContent = review.name;
      textEl.textContent = review.text;

      // обновляем точки
      pointsDiv.innerHTML = "";
      reviews.forEach((_, i) => {
        const img = document.createElement("img");
        img.src = i === index ? "./img/point-active.svg" : "./img/point.svg";
        img.classList.add("reviews-point");
        img.dataset.index = i;
        pointsDiv.appendChild(img);
      });

      // убираем класс → плавный вход
      card.classList.remove("hide-left", "hide-right");
    }, 300); // ждём 0.3 сек, пока уйдёт старая карточка
  }

  leftBtn.addEventListener("click", () => {
    current = (current - 1 + reviews.length) % reviews.length;
    renderReview(current, "left");
  });

  rightBtn.addEventListener("click", () => {
    current = (current + 1) % reviews.length;
    renderReview(current, "right");
  });

  pointsDiv.addEventListener("click", (e) => {
    if (e.target.classList.contains("reviews-point")) {
      const newIndex = parseInt(e.target.dataset.index, 10);
      const direction = newIndex > current ? "right" : "left";
      current = newIndex;
      renderReview(current, direction);
    }
  });

  renderReview(current);
});