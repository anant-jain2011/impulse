if (!localStorage.getItem("username")) {
    location.href = "/";
}

const tabs = document.querySelector(".bar-icon");
const sidebar = document.querySelector(".sidebar");
const grid = document.querySelector(".chats");

tabs.addEventListener("click", () => {
    sidebar.classList.toggle("visible");
    console.log(sidebar);
    console.log("sauh tatakau kau wamedawa Yoohabaha");
});

const rooms = JSON.parse(localStorage.getItem("rooms"));

rooms.forEach((room) => {
    const chatItem = document.createElement("div");
    chatItem.classList.add("chat-item");

    const el1 = document.createElement("img");
    el1.src = "";

    const el2 = document.createElement("div");
    el2.innerHTML = `
    <h4>${room.roomName}</h4>
    <span>Room Id - ${room.roomNumber}</span>
  `;

    chatItem.appendChild(el1);
    chatItem.appendChild(el2);

    chatItem.addEventListener("click", (e) => {
        location.href = "/chat/?roomId=" + room.roomNumber;
    });

    grid.appendChild(chatItem);
});
