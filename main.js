let show = () => {
    let name = document.getElementById("input").value;

    document.getElementById("msg").innerHTML = "I wish a happy birthday to "+name+"!";
    
    document.getElementById("p").innerHTML = "Many, many happy returns of the day. I hope you have a lovely year ahead!"

    document.getElementById("img").src = "https://asset.gecdesigns.com/img/wallpapers/happy-birthday-wishes-for-a-friend-cake-with-lit-candles-in-a-festive-background-sr27052511-cover.webp"

    document.getElementById("msg").style.color = "orange"
}

document.getElementById("but").addEventListener("click", show)