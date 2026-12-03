const colourSelection = [
    "#f7768e",
    "#73daca",
    "#9c3a7c",
    "#e0af68",
    "#7aa2f7",
    "#ff9e64",
    "#0db9d7",
    "#c7416c",
    "#9ece6a",
    "#bb9af7",
];

class ProjectColour {
    constructor(colour) {
        this.colour = colour;
        this.html = this.render();
    }

    render() {
        return `<div class="project">
            <div class="project-colour" style="background-color: ${this.colour}"></div>
            <input type="text" name="name" placeholder="enter project name" maxlength="20" aria-label="Project name">
        </div>`;
    }
}

const projectButton = document.querySelector("#new-project");
const projectList = document.querySelector(".navbar-project");
let colourCounter = 0;
projectButton.addEventListener("click", (event) => {
    event.preventDefault();
    const project = new ProjectColour(colourSelection[colourCounter]);
    projectList.insertAdjacentHTML("beforeend", project.html);
    colourCounter = (colourCounter >= 9) ? 0 : colourCounter + 1;
});