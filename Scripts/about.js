const aboutBtn = document.querySelector('.js-about-button');

aboutBtn.addEventListener("click", ()=>{
  document.getElementById("about").scrollIntoView();
});

document.querySelector('.js-about-section').innerHTML = `  

<div class="about-text-section">
  <p class="about-text">
    I am a passionate web developer with a strong focus on creating dynamic and user-friendly web applications. With expertise in both frontend and backend development,
    I strive to deliver seamless digital experiences that meet the needs of users and businesses alike.
    <br>
    I enjoy transforming creative ideas into functional and visually appealing solutions. My experience includes designing responsive user interfaces, developing efficient server-side applications,
    and integrating modern technologies to create scalable web solutions.
    I am committed to writing clean, maintainable code and continuously improving my skills by learning new frameworks, tools, and industry best practices.

    <!-- Beyond coding, I enjoy solving complex problems, collaborating with teams, and exploring innovative approaches to web development. 
    My goal is to build impactful digital products that provide value, enhance user satisfaction, and contribute to business success while growing as a professional full-stack developer. -->
  </p>
</div>
<div class="about-image-section">
  <img src="Images/me-arcane.jpg" class="about-image">
</div>`;