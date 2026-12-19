// Blog card data. Replace the shared image when blog images are available.
var blogs = [
  {
    "title": "The Amazing Difference a Year of Travelling.",
    "image": "./assets/image.png",
    "date": "July 27, 2021"
  },
  {
    "title": "Travel far enough, you meet yourself.",
    "image": "./assets/image.png",
    "date": "July 27, 2021"
  },
  {
    "title": "How to Save Money While Visiting Africa.",
    "image": "./assets/image.png",
    "date": "July 27, 2021"
  },
  {
    "title": "Reflections on 5 Months of Travel: Time to Hang",
    "image": "./assets/image.png",
    "date": "July 27, 2021"
  }
];

var container = document.getElementById("blog-cards");
var cards_html = "";

// Reuse the same card markup for every blog.
for (var i = 0; i < plans.length; i++) {
  var blog = blogs[i];

  cards_html += `
  <div class="blog-card">
    <img class="blog-image" src="${blog.image}" alt="" />
    
    <div class="plan-details">
    <p class="plan-title">${blog.title}</p>
      
    <p class="plan-location-name">${blog.date}</p>
      
    </div>

  </div>
  `;
}

container.innerHTML = cards_html;
