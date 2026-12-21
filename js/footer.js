var container = document.getElementById("footer");
var html = "";

html += `
  <div class="container">
        <div class="row footer-row">
          <div class="footer-column1">
            <div class="navbar-title">
              <h2>Trabook</h2>
              <img src="./assets/title_icon.svg" alt="" />
            </div>
            <p class="footer-content">
              Book your trip in minute, get full Control for much longer.
            </p>
            <div class="row">
              <div class="icon-btn shadow-icon-button">
                <img src="./assets/facebook.svg" alt="" />
              </div>

              <div class="icon-btn primary-icon-button">
                <img src="./assets/instagram.svg" alt="" />
              </div>
              <div class="icon-btn shadow-icon-button">
                <img src="./assets/twitter.svg" alt="" />
              </div>
            </div>
          </div>
          <div class="row footer-links">
            <div class="footer-column2">
              <p class="footer-column-title">Company</p>
              <p class="footer-content">About</p>
              <p class="footer-content">Careers</p>
              <p class="footer-content">Logistic</p>
              <p class="footer-content">Privacy & Policy</p>
            </div>
            <div class="footer-column3">
              <p class="footer-column-title">Contact</p>
              <p class="footer-content">Help/FAQ</p>
              <p class="footer-content">Press</p>
              <p class="footer-content">Affiliates</p>
            </div>
            <div class="footer-column4">
              <p class="footer-column-title">More</p>
              <p class="footer-content">Press Centre</p>
              <p class="footer-content">Our Blog</p>
              <p class="footer-content">Low fare tips</p>
            </div>
          </div>
          
        </div>
      </div>
  `;

container.innerHTML = html;
