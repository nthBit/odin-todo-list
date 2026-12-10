import { memory, colourSelection } from "./memory.js";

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
projectButton.addEventListener("click", () => {
    const project = new NewProject(colourSelection[colourCounter], generateID());
    projectList.insertAdjacentHTML("beforeend", project.html);
    colourCounter = (colourCounter >= 9) ? 0 : colourCounter + 1;
});

projectList.addEventListener("change", (e) => {
    if (!e.target.matches('[id^="project-input-"]')) return;

    const projectID = e.target.id.replace("input-", "");
    const buttonID = e.target.id.replace("input-", "button-");
    const projectName = e.target.value;

    memory[projectID] = {name: projectName};

    const project = document.querySelector(`#${projectID}`);
    const button = document.createElement("button");
    button.id = buttonID;
    button.className = "project-button";
    button.textContent = projectName;

    e.target.remove();
    project.insertAdjacentElement("beforeend", button);
});

projectList.addEventListener("dblclick", (e) => {
    if (!e.target.matches('[id^="project-button-"]')) return;

    const newInput = document.createElement("input");
    const projectNum = e.target.id.replace("button-", "");
    const project = document.querySelector(`#${projectNum}`);
    
    e.target.remove();
    project.insertAdjacentElement("beforeend", newInput);
    // this is missing id, class, etc
    // complete below to fix
});

// build a function that replaces render()
// pass this function into NewProject
// pass this fucntion into dblclick for the new project
// no HTML inserting needed for this method