const colourSelection = ["#9ece6a", "#f7768e", "#e0af68", "#ad8ee6", "#449dab"];
const randomColour = colourSelection[Math.floor(Math.random() * colourSelection.length)];

class projectColour {
    constructor(colour, name) {
        this.colour = colour;
        this.name = name;
    }

    // `<div class="project">
    //     <div class="project-colour"></div>
    //     <input type="text" name="name" placeholder="new project" maxlength="20" aria-label="Project name">
    // </div>`
}

const projectButton = document.querySelector("#new-project");
const projectList = document.querySelector(".navbar-project");

projectButton.addEventListener("click", (event) => {
    event.preventDefault();
    projectList.insertAdjacentHTML("beforeend", `
        <div class="project">
            <div class="project-colour"></div>
            <input type="text" name="name" placeholder="new project" maxlength="30" aria-label="Project name">
        </div>
    `);
});

