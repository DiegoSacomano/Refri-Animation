const next = document.querySelector(".next")
const prev = document.querySelector(".prev")
const listItem = document.querySelectorAll(".item")

let count = listItem.length // 3
let active = 0


function nextActive () {
    const activeOlde = document.querySelector(".active")

    activeOlde.classList.remove("active")

    active =  active >= count -1 ? 0 : active + 1

    listItem[active].classList.add("active")
}

function prevActive () {
    const activeOlde = document.querySelector(".active")

    activeOlde.classList.remove("active")

    active = active <= 0 ? count -1 : active - 1

    listItem[active].classList.add("active")
}

next.addEventListener("click", nextActive)
prev.addEventListener("click", prevActive)