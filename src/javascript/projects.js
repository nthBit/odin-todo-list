import { memory, colourSelection } from "./memory.js";
import { createProjectDiv, createColourDiv, projectList } from "./navbar.js";

const activeProject = document.querySelector("#projects");

function createProjectTitle(id, text) {
    const title = document.createElement("p");
    title.id = id;
    title.className = "project-title";
    title.textContent = text;
    return title;
}

function appendElements(id, swatch, title) {
    activeProject.append(createProjectDiv(id));
    activeProject.firstChild.append(swatch);
    activeProject.firstChild.append(title);
}

projectList.addEventListener("change", (e) => {
    if (!e.target.matches('[id^="project-input-"]')) return;

    const projectID = e.target.id.replace("input-", "");
    const idNumber = e.target.id.replace("project-input-", "")

    const colourClass = e.target.id.replace("input-", "colour-xl");
    const projectColour = document.querySelector(`#project-colour-${idNumber}`);
    const colour = projectColour.style.backgroundColor;
    const swatchXL = createColourDiv(`project-colour-${idNumber}`, "project-colour-xl", colour);

    const projectTitle = createProjectTitle(`project-title-${idNumber}`, e.target.value);

    if (!activeProject.hasChildNodes()) {
        appendElements(projectID, swatchXL, projectTitle);
    } else {
        activeProject.firstChild.remove();
        appendElements(projectID, swatchXL, projectTitle);
    }
});