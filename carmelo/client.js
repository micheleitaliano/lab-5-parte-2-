const button = document.getElementById("toServer");
const display = document.getElementById("display");

button.onclick = () => {
    fetch("http://127.0.0.1:3000")
        .then(res => res.json())
        .then(data => {
            display.innerText = data.message;
        });
};