const projectBtn = document.querySelector('.js-project-button');

projectBtn.addEventListener("click", () =>{
  document.getElementById("project").scrollIntoView();
});

document.querySelector('.js-project-section').innerHTML = `
<div>
        <p class="project-heading">Projects</p>
      </div>
      <div class="projects-content">
        <div class="project-container">
          <div class="project-card">
            <img src="Images/Project-Images/project-image-1.png" class="project-image">
            <p class="project-title">Project- Porfollio</p>
            <p class="project-description">This is a self-managed project.</p>
          </div>

          <div class="project-card">
            <img src="Images/Project-Images/project-image-1.png" class="project-image">
            <p class="project-title">Project 2</p>
            <p class="project-description">Description of Project 2</p>
          </div>

          <div class="project-card">
            <img src="Images/Project-Images/project-image-1.png" class="project-image">
            <p class="project-title">Project 3</p>
            <p class="project-description">Description of Project 1</p>
          </div>

          <div class="project-card">
            <img src="Images/Project-Images/project-image-1.png" class="project-image">
            <p class="project-title">Project 4</p>
            <p class="project-description">Description of Project 1</p>
          </div>
        </div>
      </div> `;