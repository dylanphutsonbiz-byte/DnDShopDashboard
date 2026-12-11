const sideBar = document.getElementById("sideBar");
    const closeButton = document.getElementById("closeSideBar");

    closeButton.addEventListener("click", () => {
        sideBar.classList.toggle("closed");
    });