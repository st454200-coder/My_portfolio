const contactBtn = document.querySelector('.js-contact-button');

contactBtn.addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView();
});

document.querySelector('.js-contact-section').innerHTML = `
  <div class="contact-text-section">
    <p class="contact-heading">Contact Me</p>
    <p class="contact-text">
      If you would like to get in touch with me,
        please feel free to reach out through the following contact information:
    </p>
    <p class="contact-info">
      <div class="contact-source">
        <img src="Images/Contact_images/mail.png" alt="Email" class="contact-icon"> 
        <a href="mailto:st454200@gmail.com" class="contact-info">st454200@gmail.com</a><br>
      </div>

      <!-- Phone: <a href="tel:+1234567890">+1 (234) 567-890</a><br> -->
      <div class="contact-source">
        <img src="Images/Contact_images/whatsapp.png" alt="WhatsApp" class="contact-icon">
        <a href="https://wa.me/8219642622" target="_blank" class="contact-info">8219642622</a><br>
      </div>
      <div class="contact-source">
        <img src="Images/Contact_images/instagram.png" alt="Instagram" class="contact-icon">
        <a href="https://www.instagram.com/thakur_sumit_45/" target="_blank" class="contact-info">@thakur_sumit_45</a><br>
      </div>
      <div class="contact-source">
        <img src="Images/Contact_images/linkedin.png" alt="Linkedin" class="contact-icon">
        <a href="https://www.linkedin.com/in/sumit-thakur-a28b76327/" target="_blank" class="contact-info">Sumit Thakur</a><br>
      </div>
    </p>
  </div>
`;