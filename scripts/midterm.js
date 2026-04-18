// Midterm Sprint
// Sheri Evangelene
// February  2026

window.addEventListener("DOMContentLoaded", function () {

let currentStep = 1

// ***Header
document.querySelector(".purpleboxHead").addEventListener("click", function(){    
    document.querySelector("#purpleSoundHead").play()    
});

document.querySelector(".blueClickZone").addEventListener("click", function(){     
     document.querySelector("#blueSoundHead").play()
});

//***Column 1

//step1
document.querySelector(".redBoxC1").addEventListener("click", function(){    
      document.querySelector("#redSoundC1").play()
      if (currentStep ===1){
        currentStep ++; //after click move to step two
      } else{
        currentStep =1; //wrong order, reset ()
      }
});

document.querySelector(".goldboxC1").addEventListener("click", function(){      
    document.querySelector("#goldSoundC1").play()
   
});

//step 3
document.querySelector(".purpleboxC1").addEventListener("click", function(){
    document.querySelector("#purpleSoundC1").play();
     if (currentStep ===3){
        document.querySelector("#reserve").classList.remove("hidden"); //removes the class if successful
     } else{
        currentStep=1;
     }
})

document.querySelector(".blueboxC1").addEventListener("click", function(){
    document.querySelector("#blueSoundC1").play();
     if (currentStep ===3){
        document.querySelector("#reserve").classList.remove("hidden"); //removes the class if successful
     } else{
        currentStep=1;
     }
})



//**Column 3 */
document.querySelector(".btnredC3").addEventListener("click",function(){
    document.querySelector("#oomoxSound").play();
})

document.querySelector(".btnpurpleC3").addEventListener("click",function(){
    document.querySelector("#locoSound").play();
})

document.querySelector(".btnblueC3").addEventListener("click",function(){
    document.querySelector("#eventsSound").play();
})

document.querySelector(".btngoldC3").addEventListener("click", function(){
    document.querySelector("#fireSound").play();    
})


//** Column 6 */

document.querySelector(".redboxC6").addEventListener("click", function(){
    document.querySelector("#redSoundC6").play();    
})

//step2
document.querySelector(".goldboxC6").addEventListener("click", function(){
    document.querySelector("#goldSoundC6").play();
     if (currentStep === 2){
        currentStep ++;
    } else{
        currentStep = 1
    }    
})

document.querySelector(".purpleboxC6").addEventListener("click", function(){
    document.querySelector("#purpleSoundC6").play();    
})

document.querySelector(".blueboxC6").addEventListener("click", function(){
    document.querySelector("#blueSoundC6").play();    
})



// Submit button sound - only on midtermRes.html
let submitBtn = document.querySelector(".submitBtn");
if (submitBtn) {
  submitBtn.addEventListener("click", function(){      
    document.querySelector("#submitSound").play()   
  });
}

// Home button sound and navigation - only on midtermRes.html
let homeResBtn = document.querySelector("#Home");
if (homeResBtn) {
  homeResBtn.addEventListener("click", function(){      
    document.querySelector("#homeSound").play();
    setTimeout(function() {
      window.location.href = 'midtermIndex.html';
    }, 300);
  });
}

// Reserve button sound and navigation - only on midterm.html
let reserveBtn = document.querySelector("#reserve");
if (reserveBtn) {
  reserveBtn.addEventListener("click", function(){      
    document.querySelector("#reservation").play();
    setTimeout(function() {
      window.location.href = 'midtermRes.html';
    }, 300);
  });
}



//carousels************************************************************

const IMG ="../media/STImages/";
let images =[
    {src: IMG + "quarkJad.jpg", alt: "Quark and Jadzia sharing a moment at Quarks"},
    {src: IMG + "ld animated.jpg", alt: "lowerdecks mess hall"},
    {src: IMG + "WorfRikBite.jpg", alt: "Worf mid-bite Riker smiling"},
    {src: IMG + "DiscClose.webp", alt: "Discovery crew having lunch"},
    {src: IMG + "BeingServedTNG.jpg", alt: "Picard, Dr. Pulaski, and Riker being served food. Pulaski grimaces"},
    {src: IMG + "Picard_eats_cake.webp", alt: "Picard at Data's birthday, plate in hand, bite of cake almost to his mouth"},
    {src: IMG + "chefs2.webp", alt: "Neelix cooking, firing blazing"},
    {src: IMG + "Dr7Dance.jpg", alt: "7 and the Dr. slow dancing together"},
    {src: IMG + "Morn.jpg", alt: "Morn's memorial. Quark leans on Dabo girl"},
    {src: IMG + "chefs3.jpeg", alt: "Odo tries stirring for the first time. Kira smiles at him"},
    {src: IMG + "DataCute.jpg", alt: "Data and little boy drink something sweet through a straw, bonding"},
    {src: IMG + "CapSupperENT.jpg", alt: "The bridge crew eating supper in the Captain's Mess"},
    {src: IMG + "chefs3.jpg", alt: "Pike in a apron, looking fine"},
    {src: IMG + "HoshiTpol.avif", alt: "Hoshi and T'Pol in the Mess"},
    {src: IMG + "DiscWalk.jpg", alt: "Michael Burnham walking through the Mess hall"},
    {src: IMG + "Garak.avif", alt: "Garak and Dr. Bashir having lunch"},
    {src: IMG + "JWDessert.jpg", alt: "Captain Janeway eating a spoonful of dessert"},
    {src: IMG + "ENTBright.jpg", alt: "Travis and Malcom eating together in the Mess Hall"},
    {src: IMG + "TNGBurntBirdMeat.jpg", alt: "Captain Picard cutting a buffet turkey for Kurn(son of Mogh)"},
    {src: IMG + "MilesJulBeer.jpg", alt: "Dr. Bashir and Miles sharing a pint at Quarks"},
    {src: IMG + "7Cake.jpg", alt: "The EMH as 7 of 9 eating cheesecake for the first time"}
];

let index = 0;
function showImage(){
    let img = document.querySelector("#homeCarousel");
    img.src = images[index].src;
    img.alt = images[index].alt;
}


//button sound and navigation - only on midterm.html
let prevBtn = document.querySelector(".prevbtn");
if (prevBtn) {
    prevBtn.addEventListener("click", function(){
        document.querySelector("#prevSound").play();
        index--;
        if (index < 0){
            index= images.length -1;
        }
        showImage();
    });
} placeholder="type here"

//reservations*********************************************************
let form = document.querySelector("#resForm");

if (form) {
     form.addEventListener("submit", handleSubmit);
}

function handleSubmit(evt){    //read all the values from fields(name,subFreq etc)
    evt.preventDefault();

    let name= document.querySelector("#guestName").value;
    let subspace= document.querySelector("#subFreq").value;
    let sector= document.querySelector("#sector").value;
    let stardate= document.querySelector("#starDate").value;
    let pSize = document.querySelector("#partySize").value;
    
    let stardatePattern = /^\d{4,5}\.\d{1,2}$/;
        if(!stardatePattern.test(stardate)){
        showAlert("Access Denied- Enter a TNG stardate sequence", "error")
        return;  // STOP - don't continue to addReservation
    }       
   addReservation(name,subspace,sector,stardate,pSize);
  
}

function addReservation(na,ss,se,sd,ps){
    //playEpix credit music
    setTimeout(function(){
        document.querySelector("#successSound").play();
    }, 800);

    //hides form using the CSS class .hidden{display:none}
    document.querySelector("#resForm").classList.add("hidden");
    document.querySelector(".formH1").classList.add("hidden"); 
    

    //reservation details display
    let details =`
        <p><strong>GUEST: </strong> ${na}</p>
        <p><strong>STARDATE: </strong> ${sd}</p>
        <p><strong>PARTY SIZE: </strong> ${ps}</p>
        <p><strong>SECTOR: </strong> ${se}</p>
        <p><strong>SUBSPACE FREGQUENCY: </strong>${ss}</p>`
        ;

    document.querySelector("#reservationDetails").innerHTML = details;
    document.querySelector("#confirmationScreen").classList.remove("hidden");    
    clearfields();
}

function clearfields(){
    document.querySelector("#guestName").value ="";
    document.querySelector("#subFreq").value ="";
    document.querySelector("#sector").value ="";
    document.querySelector("#starDate").value ="";
    document.querySelector("#partySize").value ="";
}

function showAlert(m,c){
     if (c === "success"){
     }
     if (c=== "error"){
        setTimeout(function(){   /*wrapped in setTimeout so the aduio and error msg is delayed */
            let errorAudio = document.querySelector("#errorSound");
            if(errorAudio){
                errorAudio.play();
            }

            let p= document.createElement("p");
            p.innerText= m;
            p.className=c;
            p.id="alertBox";   

            let closeBtn= document.createElement("span");
            closeBtn.innerText = "X";
            closeBtn.style.cursor ="pointer";
            closeBtn.style.color = "red";
            closeBtn.style.marginLeft = "20px";
            closeBtn.style.fontWeight = "bold";
            closeBtn.addEventListener("click", function(){
                p.remove();
            });

            p.appendChild(closeBtn);
   
            let notifyDiv = document.querySelector("#notify"); 
            if (notifyDiv) {
                notifyDiv.appendChild(p);
            }
        }, 800);
     }   
}

})
