const grid = document.querySelector(".grid");
fetch("files/users.json")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    let content = "";
    console.log("hello zo");

    data.users.forEach((users, index) => {
      content += `
      <div class="grid-item">
        <div class="user-card">
          <img 
            src="https://i.pravatar.cc/150?img=${index}" 
            alt="user-image" 
            class="user-image"
          >

          <p>${users.name}</p>

          <div class="user-details">
            <span class="role">
          
               Role: ${users.Role}
            </span>

            <span>
              Age: ${users.Age}
            </span>
          </div>

        </div>
      </div>
      `;
    });

    console.log(data);

    grid.innerHTML = content;
  })
  .catch((error) => {
    console.log("Error:", error);
  })
  .finally(() => {
    console.log("Data fetched successfully");
  });
