var pictures = [
  "https://images.unsplash.com/photo-1779464433263-35e2c02d1cc8?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1569254994521-ddbb54af5ae8?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1614683574679-beee9c2ab699?q=80&w=1174&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1572272195904-f64d9c02c5b5?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1697549974557-e48141eb1ea7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];
var num = 0;
var imgElement = document.getElementById("image");
var counterElement = document.getElementById("counter");
function update() {
  imgElement.src = pictures[num];
  counterElement.innerText = "Картинка " + (num + 1) + " из " + pictures.length;
}
function forward() {
  num = num + 1;
  if (num >= pictures.length) {
    num = 0;
  }
  update();
}
function back() {
  num = num - 1;
  if (num < 0) {
    num = pictures.length - 1;
  }
  update();
}
update();
