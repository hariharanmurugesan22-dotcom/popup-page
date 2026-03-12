//select popup box popup overlay button

var popupoverlay=document.querySelector(".popup-overlay")
var popupbox=document.querySelector(".popup-box")
var addbutton=document.getElementById("add-popup-button")

addbutton.addEventListener("click", function()

{
    popupoverlay.style.display="block";
    popupbox.style.display="block"
})

// var close1button 
var close1button=document.querySelector("#close1-button")
close1button.addEventListener("click",function(event){
    event.preventDefault()
    popupoverlay.style.display="none";
    popupbox.style.display="none"
})

//var container,add1-button,book-title-input,Book-Author-input,short-descripation-input
var container=document.querySelector(".container")
var add1button=document.getElementById("add1-button")
var booktitleinput=document.getElementById("Book-title-input")
var bookauthorinput=document.getElementById("Book-Author-input")
var shortdescripationinput=document.getElementById("short-descripation-input")

// Add delete functionality to existing delete buttons
var deleteButtons = document.querySelectorAll(".bookbutton")
deleteButtons.forEach(function(btn){
    btn.addEventListener("click", function(){
        btn.closest(".book-container").remove()
    })
})

add1button.addEventListener("click",function(event)
{
    event.preventDefault()
    var div= document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitleinput.value}</h2>
            <h5 >${bookauthorinput.value}</h5>
            <p>${shortdescripationinput.value}</p>
            <button class="bookbutton delete-btn">Delete</button>`
    container.append(div)
    
    // Add delete functionality 
    var deleteBtn = div.querySelector(".delete-btn")
    deleteBtn.addEventListener("click", function(){
        div.remove()
    })
    
    popupoverlay.style.display="none";
    popupbox.style.display="none"
    


})