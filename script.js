document.querySelector("#heading").addEventListener("click", () => {
    document.body.style.backgroundColor = "deeppink";
})
const colors = ["hotpink", "candy apple red", "lemonyellow", "emerald", "#B53389", "brightpink", "aqua", "coral", "amaranth", "orange", "pastel blue", "beige", "grey", "#CEA2FD"];
console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2]);
console.log(colors[3]);
console.log(colors[4]);
console.log(colors[5]);
console.log(colors[6]);
console.log(colors[7]);
console.log(colors[8]);
console.log(colors[9]);
console.log(colors[10]);
console.log(colors[11]);
console.log(colors[12]);
console.log(colors[13]);
console.log(colors.length);
console.log(Math.random());
console.log(Math.random()*14);
console.log(Math.floor(2.9));
console.log(Math.floor(Math.random()*14));
const randomIndex = Math.floor(Math.random()*colors.length);
const randomColor = colors[randomIndex];

const business = document.querySelector("#btn")
business.addEventListener("click", function () {
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
})




