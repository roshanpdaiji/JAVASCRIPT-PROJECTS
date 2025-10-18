var selectField = document.getElementById("selectField");
var selectText = document.getElementById("selectText");
var list = document.getElementById("list");
var options = list.getElementsByTagName("li"); // all li elements inside ul
var arrowIcon = document.getElementById("arrowIcon");

// Toggle dropdown
selectField.onclick = function () {
    list.classList.toggle("show"); // use the 'show' class from CSS
    arrowIcon.classList.toggle("rotate");
}

// Select an option
for (let option of options) {
    option.onclick = function () {
        // Update the top text
        selectText.innerHTML = this.querySelector("p").textContent;

        // Hide dropdown
        list.classList.remove("show");
        arrowIcon.classList.remove("rotate");
    }
}

// Close dropdown if clicked outside
document.addEventListener("click", function (e) {
    if (!selectField.contains(e.target) && !list.contains(e.target)) {
        list.classList.remove("show");
    }
});
