const games = ["World of Warcraft", "Helldivers 2", "Satisfactory", "Dead as Disco", "BeamNG.drive", "Iron Nest", "Kingmakers"];
const list = document.getElementById("gameList");

for (const game of games) {
    const item = document.createElement("li");
    item.textContent = game;
    list.appendChild(item);
}