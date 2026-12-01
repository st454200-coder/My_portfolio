

document.querySelector('.js-header-section').innerHTML = `
      <div class="logo-container">
        <img src="Images/Logo_ST.svg" alt="Logo" class="logo-image logo-image-st">
      </div>
      <div class="new-button"></div>
      <div class="button-container">
        <button class="about-button nav-button js-about-button">About</button>
        <button class="project-button nav-button js-project-button">Projects</button>
        <button class="contact-button nav-button js-contact-button">Contact</button>
      </div>
      `;

const logoBtn = document.querySelector('.logo-image-st');

logoBtn.addEventListener("click",() => {
  document.getElementById("hero").scrollIntoView();
});