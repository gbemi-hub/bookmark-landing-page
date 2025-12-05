const mobileNavCloseIcon = document.querySelector("#mobile-nav #close-icon");
const mobileNav = document.getElementById("mobile-nav");
const mobileNavOpenIcon = document.getElementById("hamburger");
const featureContents = document.getElementsByClassName("feature-content");
const featureTabs = document.querySelectorAll(".feature-tabs > p");
const newletterForm = document.querySelector("form.flex");
const inputErrorPar = document.getElementById("input-error");
const emailInput = document.querySelector("form.flex input");
const emailInputDiv = document.querySelector("form.flex > div");

mobileNavCloseIcon.addEventListener("click",function(){
    mobileNav.style.display= "none"
});

mobileNavOpenIcon.addEventListener("click",function(){
    mobileNav.style.display= "block"
});
const defaultTab = document.getElementById("simple-bookmark-content");
defaultTab.style.display='flex';
for (let i = 0; i < featureTabs.length; i++) {
    const tab = featureTabs[i];
tab.addEventListener ("click",function(){
    for (let i = 0; i < featureTabs.length; i++) {
        const tab = featureTabs[i];
        tab.classList.remove("active");
        const tabID = tab.id;
        const tabContentDiv = document.getElementById(tabID+ "-content");
         tabContentDiv.style.display ="none"
        
    }
    
    
    tab.classList.add("active");
    const tabID = tab.id;
     const tabContentDiv = document.getElementById(tabID + "-content");
    tabContentDiv.style.display= "flex"
    
})
}

newletterForm.addEventListener("submit", function(event){
    event.preventDefault();
    if(emailInput.value ===""){
        inputErrorPar.innerHTML = "an email must be provided";
        inputErrorPar.style.display = "block";
       emailInputDiv.style.backgroundColor = "hsl(0,94%,66%)"
    }else {
        const emailRE = /^[^\s@]+@[^\s@]+\[^\s@]+$/;
        const result = emailRE.test (emailInput.value);
       
    if (!result) {
         inputErrorPar.innerHTML = "We will get back to you later";
        inputErrorPar.style.display = "block";
       emailInputDiv.style.backgroundColor = "black"
    }else {
         inputErrorPar.style.display = "must be an email";
       emailInputDiv.style.backgroundColor = "transparent"
    }
}
});

// const arrow3 = document.getElementById("arrow3");
// const pthird = document.getElementById("pthird");
// arrow3.onclick= function(){
//     if (pthird.style.display==="none") {
//         arrow3.classList.add("red");
//     pthird.style.display = "inline-block";
//     } else {
//         arrow3.classList.remove("red");
//     pthird.style.display = "none";
//     }
    

// }
const accordionHeader = document.querySelectorAll("article .accordion-header");
accordionHeader.forEach(header => {
    const arrow = header.querySelector(".arrow");
    const par = header.nextElementSibling;
    header.onclick = function(){
        if (par.style.display==="inline-block") {
             arrow.classList.add("red");
             header.style.color = "black"
    par.style.display = "none";
        } else {
             arrow.classList.remove("red");
    par.style.display = "inline-block";
        }
    }

    
})

