// Получаем элементы
const audio = document.getElementById("my-audio")
const btn = document.getElementById("action-btn");
const container = document.getElementById("container");
const main = document.getElementById("main")

// Функция, которая сработает при нажатии
btn.onclick = () => {
  // 1. Запуск музыка
  if (audio.paused) {
    audio.play().catch(error => {
      console.log("Браузер заблокировал музыку. Нужно еще одно действие пользователя.")
    });
  }
  container.style.display = "none";
  main.style.display = "block"
};

    // 2. Логика "Дождя" из сердечек
    function createRainHeart() {
        const heart = document.createElement('div');
        heart.className = 'falling-heart';

        // Выбираем случайный символ сердца
        const icons = ['❤️', '💖', '🌸', '🩷', '💕'];
        heart.innerText = icons[Math.floor(Math.random() * icons.length)];

        // Рандомная позиция по горизонтали
        heart.style.left = Math.random() * 100 + 'vw';

        // Рандомный размер
        const size = 15 + Math.random() * 20;
        heart.style.fontSize = size + 'px';

        // Рандомная скорость падения (плавно)
        const duration = 5 + Math.random() * 5;
        heart.style.animationDuration = duration + 's';

        // Немного размытия для глубины
        if (Math.random() > 0.8) {
            heart.style.filter = 'blur(1px)';
        }

        document.body.appendChild(heart);

        // Очистка памяти
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Запуск дождя: создаем сердечко каждые 300мс
    setInterval(createRainHeart, 300);

    const message = "Я давно хотел с тобой познакомиться...";
    const textElement = document.getElementById("text-display");
    let charIndex = 0;

    function typeWriter() {
      if (charIndex < message.length) {
        // Добавляем одну букву
        textElement.textContent += message.charAt(charIndex);
        charIndex++;

        // Рандомная задержка (от 50 до 150мс) делает печать более "Человечной"
        const delay = Math.random() * (150 - 50) + 50;
        setTimeout(typeWriter, delay);
      } else {
        // Когда текст напечатан, можно плавно убрать курсор через пару секунд
        setTimeout(() => {
        }, 2000);
      }
    }

    // Запускам печать при загрузке страницы
    window.addEventListener("load", typeWriter);
