/*
    Student Name: Evelyn Palacios Naveda
    File Name: script.js
    Date: 11/25/2026
*/

// GLOBAL VARIABLES
var figElement = document.getElementById("placeholder");
var imgSource = document.getElementById("image");
var figCap = document.querySelector("#placeholder figcaption");

// Function to display the first picture
function pic1() {
    imgSource.src = "images/trunk-bay.jpg";
    imgSource.alt = "Elevated view of Trunk Bay beach on St. John";
    figCap.textContent = "Trunk Bay in St. John";
}

// Function to display the second picture
function pic2() {
    imgSource.src = "images/sanjuan.jpg";
    imgSource.alt = "Elevated view of San Juan coast";
    figCap.textContent = "Coast of San Juan";
}

// Function to display the third picture
function pic3() {
    imgSource.src = "images/curacao.jpg";
    imgSource.alt = "The blue waters of Curacao";
    figCap.textContent = "Curacao";
}
