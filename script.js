
  let slideIndex = 1;
  showSlides(slideIndex);
  
  // Next/previous controls
  function plusSlides(n) {
    showSlides(slideIndex += n);
  }
  
  // Thumbnail image controls
  function currentSlide(n) {
    showSlides(slideIndex = n);
  }
  
  function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
  }

  let menu = document.querySelector('#menu-icon');
  let navbar = document.querySelector('.navbar');
  menu.onclick = () =>
  {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  }
  window.onscroll = () =>
  {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
  }
  function openReviewForm() {
    document.getElementById('reviewForm').style.display = 'block';
  }

  function submitReview() {
    const review = document.getElementById('reviewText').value;

    fetch('/check_review/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCookie('csrftoken')  // for CSRF protection
      },
      body: JSON.stringify({ review: review })
    })
    .then(res => res.json())
    .then(data => {
      const message = document.getElementById('reviewMessage');
      if (data.fake) {
        message.innerText = "🚫 This review seems fake. Please write a genuine one.";
        message.style.color = "red";
      } else {
        message.innerText = "✅ Thank you! Your review has been submitted.";
        message.style.color = "green";
        document.getElementById('reviewText').value = '';
      }
    });
  }

  // Function to get CSRF token (Django specific)
  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
      const cookies = document.cookie.split(';');
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, name.length + 1) === (name + '=')) {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  }