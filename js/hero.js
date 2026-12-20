var container = document.getElementById("hero");
var html = "";

html += `
 <div class="hero-main">
        <div class="hero-text">
          <p class="hero-title">
            Get started your exciting <span>journey</span> with us.
          </p>
          <p class="hero-section-subtitle">
            A Team of experienced tourism professionals will provide you with
            the best advice and tips for your desire place.
          </p>
          <a href="" class="btn outline-button">Discover Now</a>
        </div>
        <img class="hero-img" src="./assets/hero_Image.png" alt="" />
      </div>
      <div class="trip-search">
        <div>
          <select aria-label="Location">
            <option value="" disabled selected hidden>Location</option>
            <option value="cairo">Cairo</option>
            <option value="alexandria">Alexandria</option>
            <option value="luxor">Luxor</option>
            <option value="aswan">Aswan</option>
          </select>
          <p>where are you going</p>
        </div>
        <div>
          <select aria-label="Date">
            <option value="" disabled selected hidden>Date</option>
            <option value="2027-01-15">15 January 2027</option>
            <option value="2027-02-15">15 February 2027</option>
            <option value="2027-03-15">15 March 2027</option>
          </select>
          <p>when will you go</p>
        </div>
        <div>
          <select aria-label="Guest">
            <option value="" disabled selected hidden>Guest</option>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
          </select>
          <p>Number of guest</p>
        </div>
        <a class="btn primary-button">Explore Now</a>
      </div>
  `;

container.innerHTML = html;