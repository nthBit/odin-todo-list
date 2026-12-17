import { memory } from "./memory.js";

const projectSelect = document.querySelector("#project");

function addOption(projectName) {
    const option = document.createElement("option");
    option.textContent = projectName;
    return option;
}

projectSelect.addEventListener("focus", (e) => {
    projectSelect.replaceChildren();

    let projectNames = Object.values(memory);
    projectNames.forEach(value => {
        projectSelect.append(addOption(value.name));
        console.log(value.name);
    });
});