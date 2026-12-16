import { memory, colourSelection } from "./memory.js";
import { createProjectDiv, createColourDiv, projectList } from "./navbar.js";

function createProjectTitle(id, text) {
    const title = document.createElement("p");
    title.id = id;
    title.className = "project-title";
    title.textContent = text;
    return title;
}

const activeProject = document.querySelector("#projects");

projectList.addEventListener("change", (e) => {
    if (!e.target.matches('[id^="project-input-"]')) return;

    const projectID = e.target.id.replace("input-", "");
    const idNumber = e.target.id.replace("project-input-", "")

    const colourClass = e.target.id.replace("input-", "colour-xl");
    const projectColour = document.querySelector(`#project-colour-${idNumber}`);
    const colour = projectColour.style.backgroundColor;
    const swatchXL = createColourDiv(`project-colour-${idNumber}`, "project-colour-xl", colour);

    // const projectName = document.querySelector(".");
    const projectTitle = createProjectTitle(`project-title-${idNumber}`, e.target.value);

    if (!activeProject.hasChildNodes()) {
        activeProject.append(createProjectDiv(projectID));
        activeProject.firstChild.prepend(swatchXL);
        activeProject.firstChild.prepend(projectTitle);
    } else {
        activeProject.firstChild.remove();
        activeProject.append(createProjectDiv(projectID));
        activeProject.firstChild.prepend(swatchXL);
        activeProject.firstChild.prepend(projectTitle);
    }
});


//         <!-- <div id="project-title">
//             <div class="project-colour-xl"></div>
//             <p class="project-title">Test Project</p>
//         </div> -->

//         <!-- <div id="project-counter">5 open <span id="bullet-point">•</span> next due tomorrow</div> -->

//         <!-- <div class="task">
//             <div>
//                 <div class="task-colour"></div>
//                 <p>Test todo for my project</p>
//             </div>
//             <p>high</p>
//             <time datetime="26-11-26">26 Nov 2026</time>
//         </div> -->
// <!-- 
//         <div id="new-task">
//             <button>+</button>
//             <button>New task</button>
//         </div> -->