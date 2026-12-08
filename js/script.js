//DOM DOCUMENT 

var myparagraph = document.getElementsByClassName("myParagraph");
var myparagraph1 = document.getElementsByClassName("myParagraph1");
var myHeading = document.querySelectorAll("h1");

myHeading[2].innerHTML = "This is a heading changed by JavaScript";


 myparagraph[0].innerHTML = '<p style="color: blue;">This is a red paragraph.</p>';
 myparagraph1[0].innerHTML = '<p style="color: red;">This is a blue paragraph.</p>';



