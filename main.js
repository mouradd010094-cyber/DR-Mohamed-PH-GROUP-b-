document.getElementById("about").onclick = function () {
    window.location.href = "about.html";
};

document.getElementById("Stores").onclick = function () {
    window.location.href = "stores.html";
};

document.getElementById("carres").onclick = function () {
    window.location.href = "carres.html";
};

document.getElementById("home").onclick = function () {
    window.location.href = "index.html";
};

document.getElementById("contact").onclick = function () {
    if (confirm("هل تريد الانتقال إلى صفحة التواصل؟")) {
        window.location.href = "contact.html";
    }
};
// localStorage.setItem("color", "red");

// let color = localStorage.getItem("color");
// console.log(color); // red

// document.getElementById("red").onclick = function () {
//     document.body.style.backgroundColor = "red";
//     localStorage.setItem("bgColor", "red");
// };

// document.getElementById("blue").onclick = function () {
//     document.body.style.backgroundColor = "blue";
//     localStorage.setItem("bgColor", "blue");
// };
// document.getElementById("clear").onclick = function () {
//     localStorage.removeItem("bgColor");
//     document.body.style.backgroundColor = "white";
// };
// let colors = document.querySelectorAll(".colors span");
// let box = document.querySelector(".box");

// // لو فيه لون متخزن
// if (localStorage.getItem("color")) {
//     box.style.backgroundColor = localStorage.getItem("color");
// }

// // لما المستخدم يضغط على لون
// colors.forEach(function (span) {

//     span.onclick = function () {

//         let color = this.dataset.color;

//         box.style.backgroundColor = color;

//         localStorage.setItem("color", color);

//     };

// });
// let myFriends = ["ahmed", "sayed", "morad"];

// console.log(myFriends[0]);
// console.log(myFriends[1]);
// console.log(myFriends[2]);
// let myFriends = ["Ahmed", "", "Ali", "Maysa"];

// let [a, , c, d] = myFriends;

// console.log(a);
// console.log();
// console.log(c);
// console.log(d);
// let myFriends["khaled","wael, "amr",] ["ali","aymn",];
//     let[a,,][,b];= myFriends
//     console.log(a);
//     console.log(b);
// let table = "audio";
// let audio = "table";

// [table, audio] = [audio, table];

// console.log(table);
// console.log(audio);
// let user = {
//     name: "Mohmed",
//     age: 43,
//     job: "Accountant"
// };

// console.log(user);
// //object
// let car ={
// brand:"bmw",
// model:2026,
// color:"red",
// }
// console.log(car.brand);
// console.log(car.color);
// let car = {
//     brand:"bmw",
//     color:"red",
//     model:2026,
// }
// let{brand,color}=car;
// console.log(color)
// console.log(brand)
//destcting object
const user = {
    name: "morad",
    age: 31,
    skills: {
        html: 70,
        css: 80,
    },
};

showDetails(user);

function showDetails({ name, age, skills: { css } }) {
    console.log(`Your name is ${name}`);
    console.log(`Your age is ${age}`);
    console.log(`Your CSS skill is ${css}%`);
}
