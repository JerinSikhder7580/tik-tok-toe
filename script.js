// color selection code 
// let gameStarted = false
const buttons = document.querySelectorAll("#selection button")
buttons[0].classList.add("selected")
buttons[1].classList.add("not-selected")


document.getElementById("selection").addEventListener("click", (event) => {
    // if(gameStarted)return



    for (let button of buttons) {
        button.classList.remove("selected", "not-selected")
    }
    event.target.classList.add("selected")

    for (let button of buttons) {
        if (button !== event.target) {
            button.classList.add("not-selected")
        }
    }
    if (event.target === buttons[0]) {
        alternation = true
    }
    else {
        alternation = false
    }
    // gameStarted = true
})




// main code 
let clickCount = 0
let alternation = true
let winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
]
document.getElementById("container").addEventListener("click", function (event) {
    document.querySelectorAll("#selection button").forEach((btn) => { btn.disabled = true })
    const target = event.target
    clickCount++
    console.log(clickCount)
    if (target.innerHTML !== "") {
        return
    }

    if (alternation === true) {
        target.innerText = "X"
        alternation = false
    }
    else {
        target.innerText = "O"
        alternation = true

    }
    const boxes = document.querySelectorAll(".box")
    for (let box of boxes) {

        if (box.innerText === "X") {
            box.style.color = "#22abfc"
        }
        else {
            box.style.color = "black"
        }





    }
    for (let winpattern of winPatterns) {

        const pos1val = boxes[winpattern[0]].innerText
        const pos2val = boxes[winpattern[1]].innerText
        const pos3val = boxes[winpattern[2]].innerText


        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                alternation = true


                const result = document.getElementById("result")
                result.innerHTML = `
                            <h1>Congratulation 👑</h1>
                            <h2>"${pos1val}" IS WINEER!</h2>
                `
                // console.log(pos1val)
            }
        }

    }
    if (clickCount === 9) {
        result.innerHTML = "<h1>Draw</h1>"

    }











})



function resetAll() {
    const boxes = document.querySelectorAll(".box")
    for (let box of boxes) {
        box.innerText = ""
    }
    const result = document.getElementById("result")
    result.innerHTML = ""
    // gameStarted = false
    document.querySelectorAll("#selection button").forEach((btn) => { btn.disabled = false })
    clickCount = 0
    alternation = true

}

// console.log(alternation)