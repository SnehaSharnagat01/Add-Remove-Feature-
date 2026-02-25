var children = document.querySelectorAll(".child");
// console.log(children);

children.forEach((item) => {
    // console.log(item.childNodes[5]);
    item.childNodes[5].addEventListener("click", function () {
        console.log(item.childNodes[3])
        if (item.childNodes[3].innerHTML == "Stranger") {
            item.childNodes[3].innerHTML = "Friends"
            item.childNodes[3].style.color = "green"
            item.childNodes[5].innerHTML = "Remove Friend"

        } else {
            item.childNodes[3].innerHTML = "Stranger"
            item.childNodes[3].style.color = "red"
            item.childNodes[5].innerHTML = "Add Friend"
        }
    })
}); 