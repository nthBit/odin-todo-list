export { createProjectDiv, createColourDiv, projectList };
import { memory, colourSelection } from "./memory.js";

let lastID = 0;
function generateID() {
    return ++lastID;
}

function createProjectDiv(id) {
    const div = document.createElement("div");
    div.id = id;
    return div;
}

function createColourDiv(id, type, colour) {
    const swatch = document.createElement("div");
    swatch.id = id;
    swatch.className = type;
    swatch.style.backgroundColor = colour;
    return swatch;
}

function createProjectInput(id) {
    const input = document.createElement("input");
    input.id = id;
    input.className = "project-input";
    input.type = "text";
    input.name = "name";
    input.placeholder = "enter project name";
    input.maxLength = 30;
    input.ariaLabel = "Project name";
    return input;
}

function createProjectButton(id, name) {
    const button = document.createElement("button");
    button.id = id;
    button.className = "project-button";
    button.textContent = name;
    return button;
}

class Project {
    constructor(id, colour) {
        this.id = id;
        this.colour = colour;
        this.element = this.render();
    }

    render() {
        const container = createProjectDiv(`project-${this.id}`);
        const swatch = createColourDiv(`project-colour-${this.id}`, "project-colour", this.colour);
        const input = createProjectInput(`project-input-${this.id}`);

        container.append(swatch, input);
        return container;
    }
}

const newProjectButton = document.querySelector("#new-project");
const projectList = document.querySelector(".navbar-project");

let colourIndex = 0;
newProjectButton.addEventListener("click", () => {
    const newProject = new Project(generateID(), colourSelection[colourIndex]);
    projectList.append(newProject.element);
    colourIndex = (colourIndex + 1) % colourSelection.length;
});

projectList.addEventListener("change", (e) => {
    if (!e.target.matches('[id^="project-input-"]')) return;

    const projectID = e.target.id.replace("input-", "");
    const buttonID = e.target.id.replace("input-", "button-");
    const projectName = e.target.value;
    const projectEl = document.querySelector(`#${projectID}`);
    
    memory[projectID] = {name: projectName};

    e.target.remove();
    projectEl.append(createProjectButton(buttonID, projectName));
});

projectList.addEventListener("dblclick", (e) => {
    if (!e.target.matches('[id^="project-button-"]')) return;

    const projectID = e.target.id.replace("button-", "");
    const idNumber = e.target.id.replace("project-button-", "");
    const projectEl = document.querySelector(`#${projectID}`);
    
    e.target.remove();
    projectEl.append(createProjectInput(`project-input-${idNumber}`));
});