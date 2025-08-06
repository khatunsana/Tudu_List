// const text = document.querySelector(".im");
// const btn = document.getElementById("btn");

function speak(){
    const text = document.getElementById("tex").value;
    const speech = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(speech);
}