// Each object supplies the content for one card.
var plans = [
  {
    "destination": "Rome, Italy",
    "image": "./assets/image.png",
    "price": '5,420k',
    "durationDays": 10,
    "rating": 4.8
  },
  {
    "destination": "London, UK",
    "image": "./assets/image.png",
    "price": '2,420k',
    "durationDays": 7,
    "rating": 4.7
  },
  {
    "destination": "Osaka, Japan",
    "image": "./assets/image.png",
    "price": '5,420k',
    "durationDays": 10,
    "rating": 4.8
  }
];

var container = document.getElementById("plans-cards");
var cards_html = "";

// Reuse the same card markup for every plan.
for (var i = 0; i < plans.length; i++) {
  var plan = plans[i];

  cards_html += `
<div class="plan-card">
  <img class="plan-image" src="${plan.image}" alt="" />
  
  <div class="plan-details">
    <div class=" plan-summary-row1">
      <p class="plan-title">${plan.destination}</p>
        <p class="plan-price">$${plan.price}</p>

      
    </div>
    <div class="  plan-summary-row2">
      <div class="row plan-location">
        <img class="plan-icon" src="./assets/location_arrow.svg" alt="" />
        <p class="plan-location-name">${plan.durationDays} Days Trip</p>
      </div>
      <div class="row plan-rating">
        <img class="plan-icon" src="./assets/star.svg" alt="" />
        <p class="plan-rating-value">${plan.rating}</p>
      </div>
    </div>
  </div>

</div>
  `;
}

container.innerHTML = cards_html;
