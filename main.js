document.addEventListener("DOMContentLoaded", () => {
    // Масив фонів
    const images = [
        "./bg1.jpg",
        "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=1600&q=80",
        "./bg2.jpg"
    ];

    // Додаємо контейнер у body
    const container = document.createElement("div");
    container.classList.add("background-container");
    document.body.appendChild(container);

    // Створюємо елементи для кожного зображення
    images.forEach((img, index) => {
        const div = document.createElement("div");
        div.classList.add("bg-image");
        if (index === 0) div.classList.add("active");
        div.style.backgroundImage = `url(${img})`;
        container.appendChild(div);
    });

    let current = 0;
    const bgImages = document.querySelectorAll(".bg-image");

    setInterval(() => {
        bgImages[current].classList.remove("active");
        current = (current + 1) % bgImages.length;
        bgImages[current].classList.add("active");
    }, 5000); // кожні 5 секунд
});

