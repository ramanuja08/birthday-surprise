let heading = document.getElementById("head");
let paragraph = document.getElementById("para");
let button = document.getElementById("btn");
let image = document.getElementById("birth");
let body=document.body;
button.addEventListener("click",()=>{
    button.textContent = "THE SURPRISE IS OUT 🎉";
    image.style.display="block";
    paragraph.textContent = "";
    heading.textContent="A LITTLE MESSAGE FROM MY HEART TO YOU ❤️"
body.style.backgroundColor="pink";

setTimeout(()=>{
    paragraph.textContent="MAY THIS YEAR BRING YOU HAPPINESS, BEAUTIFUL MEMORIES, AND COUNTLESS REASONS TO SMILE 😊✨"},3000)



setTimeout(()=>{
    paragraph.textContent="THANK YOU FOR ALL THE SMILES, LAUGHTER, AND BEAUTIFUL MEMORIES WE'VE SHARED ❤️"

},10000)
setTimeout(()=>{
    paragraph.textContent="MAY TODAY BE THE BEGINNING OF YOUR MOST BEAUTIFUL YEAR YET. HAPPY BIRTHDAY, FROOTI! 🎉"
},14000)
})