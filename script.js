 // змінна, в якій ми зберігаємо кнопку
let button = document.getElementById("btn");
 // змінна для заголовка
let title = document.getElementById("title");

// коли користувач натискає на кнопку
button.onclick = function () {

    // змінюємо текст заголовка
  title.innerText = "Ти натиснув кнопку 😎";
  document.body.style.backgroundColor = "#222";
  document.body.style.color = "white";
};