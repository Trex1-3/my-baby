function showLove() {
    document.querySelector("button").style.display = "none";

    document.getElementById("content").innerHTML = `
        <h2>เค้าชอบแว่นที่สุดเลยนะ 💕</h2>
        <img src="images/fan.jpg" width="300">
    `;
}