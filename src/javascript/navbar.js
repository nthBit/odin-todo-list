import { memory } from "./memory.js";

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

let incrementID = 0;

function generateID() {
    incrementID += 1;
    return incrementID;
}

class NewProject {
    constructor(colour, id) {
        this.colour = colour;
        this.id = id;
        this.html = this.render();
    }

    render() {
        return `<div id="project-${this.id}">
            <div id="project-colour-${this.id}" class="project-colour" style="background-color: ${this.colour}"></div>
            <input id="project-input-${this.id}" class="project-input" type="text" name="name" placeholder="enter project name" maxlength="30" aria-label="Project name">
        </div>`;
    }
}

const projectButton = document.querySelector("#new-project");
const projectList = document.querySelector(".navbar-project");
let colourCounter = 0;

projectButton.addEventListener("click", (e) => {
    e.preventDefault();
    const project = new NewProject(colourSelection[colourCounter], generateID());
    projectList.insertAdjacentHTML("beforeend", project.html);
    colourCounter = (colourCounter >= 9) ? 0 : colourCounter + 1;
});

projectList.addEventListener("change", (e) => {

    const element = document.querySelector(`#${e.target.id}`);
    const projectID = e.target.id.replace("input-", "");
    const projectName = e.target.value;
    memory[projectID] = {project: `${projectName}`};

    const buttonID = e.target.id.replace("input-", "button-");

    console.log(memory);

    if (e.target.matches('[id^="project-input-"]')) {
        element.remove();
        const project = document.querySelector(`#${projectID}`);
        const button = `<button id="${buttonID}" class="project-button" type="text" name="name" maxlength="30" aria-label="Project name">${projectName}</button>`;
        project.insertAdjacentHTML("beforeend", button);

    } else {
        return;
    }
});