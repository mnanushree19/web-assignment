$(document).ready(function() {
  // Smooth scrolling
  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: $($(this).attr('href')).offset().top }, 500);
  });

  // Form validation
  $('#contactForm').on('submit', function(e) {
    e.preventDefault();
    let name = $('#name').val().trim();
    let email = $('#email').val().trim();
    let subject = $('#subject').val().trim();
    let message = $('#message').val().trim();

    if (name === "" || email === "" || subject === "" || message === "") {
      $('#formMsg').text("⚠️ Please fill in all fields.").css("color", "red");
    } else {
      $('#formMsg').text("✅ Thank you for reaching out!").css("color", "green");
      $(this).trigger("reset");
    }
  });
});