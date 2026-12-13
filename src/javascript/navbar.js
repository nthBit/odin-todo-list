import { memory, colourSelection } from "./memory.js";

let incrementID = 0;
function generateID() {
    return ++incrementID;
}

function projectDiv(id) {
    const newDiv = document.createElement("div");
    newDiv.id = id;
    return newDiv;
}

function colourDiv(id, colour) {
    const newColourDiv = document.createElement("div");
    newColourDiv.id = id;
    newColourDiv.className = "project-colour";
    newColourDiv.style = colour;
    return newColourDiv;
}

function projectInput(id) {
    const newInput = document.createElement("input");
    newInput.id = id;
    newInput.className = "project-input";
    newInput.type = "text";
    newInput.name = "name";
    newInput.placeholder = "enter project name";
    newInput.maxLength = "30";
    newInput.ariaLabel = "Project name";
    return newInput;
}

function createButton(id, name) {
    const button = document.createElement("button");
    button.id = id;
    button.className = "project-button";
    button.textContent = name;
    return button;
}

class NewProject {
    constructor(id, colour) {
        this.id = id;
        this.colour = colour;
        this.element = this.render();
    }

    render() {
        const outerDiv = projectDiv(`project-${this.id}`);
        const innerDiv = colourDiv(`project-colour-${this.id}`, `background-color: ${this.colour}`);
        const innerInput = projectInput(`project-input-${this.id}`);

        outerDiv.append(innerDiv, innerInput);
        return outerDiv;
    }
}

const projectButton = document.querySelector("#new-project");
const projectList = document.querySelector(".navbar-project");

let colourCounter = 0;
projectButton.addEventListener("click", () => {
    const project = new NewProject(generateID(), colourSelection[colourCounter]);
    projectList.insertAdjacentElement("beforeend", project.element);
    colourCounter = (colourCounter >= 9) ? 0 : colourCounter + 1;
});

projectList.addEventListener("change", (e) => {
    if (!e.target.matches('[id^="project-input-"]')) return;

    const projectID = e.target.id.replace("input-", "");
    const buttonID = e.target.id.replace("input-", "button-");
    const projectName = e.target.value;
    const project = document.querySelector(`#${projectID}`);
    
    memory[projectID] = {name: projectName};

    e.target.remove();
    project.insertAdjacentElement("beforeend", createButton(buttonID, projectName));
});

projectList.addEventListener("dblclick", (e) => {
    if (!e.target.matches('[id^="project-button-"]')) return;

    const projectNum = e.target.id.replace("button-", "");
    const projectID = e.target.id.replace("project-button-", "");
    const project = document.querySelector(`#${projectNum}`);
    
    e.target.remove();
    project.insertAdjacentElement("beforeend", projectInput(`project-input-${projectID}`));
});