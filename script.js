const input = document.getElementById("input");
const list = document.getElementById("list");

function addTask(){

    if (input.value === '') {
alert("Please enter a task");
    } else {
        const li = document.createElement("li");
        li.innerHTML = input.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        
    }
    input.value = '';
     saveData();
}
list.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("locked");  
         saveData();
    }
    if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
         saveData();
    }

});
function saveData(){
    localStorage.setItem("data", list.innerHTML);
}

function showTask(){
    list.innerHTML = localStorage.getItem("data");
}
showTask();

// Get the sparkle text element

function createSparkle() {
    const container = document.querySelector('.sparkle-container');
    if (!container) return;

    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    
   
    const colors = ['#ff5945', '#101293', '#4e085f'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    // 2. Die Farbe an das Element übergeben
    sparkle.style.background = randomColor;
    
    sparkle.style.filter = `drop-shadow(0 0 5px ${randomColor})`;

    const size = (Math.random() * 20 + 15) + "px";
    sparkle.style.width = size;
    sparkle.style.height = size;
    
    sparkle.style.left = (Math.random() * 80) + "%"; 
    sparkle.style.top = (Math.random() * 80) + "%";

    container.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
}


window.addEventListener('load', () => {
   
    setInterval(createSparkle, 400);
});