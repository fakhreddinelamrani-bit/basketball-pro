let count1 = 0
let result1 = document.getElementById("result1")


function plus1() {
  count1 += 1
  result1.textContent = count1
  updateHighlight()
}

function plus2() {
  count1 += 2
  result1.textContent = count1
  updateHighlight()
}

function plus3() {
  count1 += 3
  result1.textContent = count1
  updateHighlight()
}


let count2 = 0
let result2 = document.getElementById("result2")


function pllus1() {
  count2 += 1
  result2.textContent = count2
  updateHighlight()
}

function pllus2() {
  count2 += 2
  result2.textContent = count2
  updateHighlight()
}

function pllus3() {
  count2 += 3
  result2.textContent = count2
  updateHighlight()
}

function reset() {
  count1 = 0
  count2 = 0
  result1.textContent = count1
  result2.textContent = count2
  result1.style.backgroundColor = "";
  result2.style.backgroundColor = "";
}


function updateHighlight() {
  if (count1 > count2) {
  result1.style.backgroundColor = "#fca311";
  result2.style.backgroundColor = ""; // resets result2
} else if (count2 > count1) {
  result2.style.backgroundColor = "#fca311";
  result1.style.backgroundColor = ""; // resets result1
} else {
  // Optional: handle a tie
  result1.style.backgroundColor = "#75c9c8";
  result2.style.backgroundColor = "#75c9c8";
}
}
