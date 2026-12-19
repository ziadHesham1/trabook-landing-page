// Each object supplies the content for one card.
var deals = [
  {
    city: "Madrid",
    country: "Spain",
    image: "./assets/image.png",
    rating: "4.8",
    originalPrice: 950,
    discountPrice: 850
  },
  {
    city: "Firenze",
    country: "Italy",
    image: "./assets/image.png",
    rating: "4.5",
    originalPrice: 850,
    discountPrice: 750
  },
  {
    city: "Paris",
    country: "France",
    image: "./assets/image.png",
    rating: "4.4",
    originalPrice: 699,
    discountPrice: 599
  },
  {
    city: "London",
    country: "UK",
    image: "./assets/image.png",
    rating: "4.8",
    originalPrice: 850,
    discountPrice: 850
  }
];

var container = document.getElementById("deals-cards");
var html = "";

// Reuse the same card markup for every deal.
for (var i = 0; i < deals.length; i++) {
  var deal = deals[i];

  html += `
  
<div class="deal-card">
  <img class="deal-image" src="${deal.image}" alt="" />
  <a class="btn primary-button deal-book-button">Book Now</a>
  
  <div class="deal-details">
    <div class="row deal-summary">
      <p class="deal-title">${deal.city}</p>
      <div class="row deal-rating">
        <img class="deal-rating-icon" src="./assets/star.svg" alt="" />
        <p class="deal-rating-value">${deal.rating}</p>
      </div>
    </div>
    <div class="deal-booking">
      <div class="row deal-location">
        <img class="deal-location-icon" src="./assets/location.svg" alt="" />
        <p class="deal-location-name">${deal.country}</p>
      </div>
      <div class="row deal-prices">
        <p class="deal-original-price">$${deal.originalPrice}</p>
        <p class="deal-discount-price">$${deal.discountPrice}</p>
      </div>
    </div>
  </div>

</div>
  `;
}

container.innerHTML = html;
