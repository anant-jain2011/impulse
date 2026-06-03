// This would be populated from your backend API
document.addEventListener("DOMContentLoaded", async function () {
    // Fetch user data from your API
    const response = await fetch("/api/user/profile");
    const userData = await response.json();

    // Update the DOM with user data
    document.getElementById("user-avatar").textContent = userData.name
        .split(" ")
        .map((n) => n[0])
        .join("");
    document.getElementById("user-name").textContent = userData.name;
    document.getElementById(
        "user-username"
    ).textContent = `@${userData.username}`;
    document.getElementById("user-bio").textContent =
        userData.bio || "No bio yet";
    document.getElementById("user-email").textContent =
        userData.email || "Not provided";
    document.getElementById("user-location").textContent =
        userData.location || "Not specified";
    document.getElementById("rooms-count").textContent = userData.roomCount;
    document.getElementById("messages-count").textContent =
        userData.messageCount;

    // Format joined date
    const joinedDate = new Date(userData.joinedAt);
    document.getElementById("joined-date").textContent =
        joinedDate.getFullYear();

    // Fetch user's rooms
    const roomsResponse = await fetch(
        `/api/user/rooms?username=${userData.username}`
    );
    const rooms = await roomsResponse.json();

    const roomsList = document.getElementById("rooms-list");
    roomsList.innerHTML = ""; // Clear sample data

    rooms.forEach((room) => {
        const roomCard = document.createElement("div");
        roomCard.className = "room-card";
        roomCard.innerHTML = `
          <div class="room-avatar">${room.roomName
              .split(" ")
              .map((n) => n[0])
              .join("")}</div>
          <div class="room-info">
            <div class="room-name">${room.roomName}</div>
            <div class="room-meta">
              <span><i class="fas fa-users"></i> ${
                  room.memberCount
              } members</span>
              <span><i class="fas fa-comment"></i> ${
                  room.messageCount
              } messages</span>
            </div>
          </div>
          <button class="join-btn" onclick="joinRoom(${
              room.roomNumber
          })">Join</button>
        `;
        roomsList.appendChild(roomCard);
    });
});

function joinRoom(roomNumber) {
    // Implement room joining logic
    console.log(`Joining room ${roomNumber}`);
    window.location.href = `/chat?room=${roomNumber}`;
}
