var container = document.getElementById("features");
var html = "";

html += `

 <div class="features-header">
        <div>
          <p class="section-title">Things you need <span>to do</span></p>
          <p class="section-subtitle">
            We ensure that you’ll embark on a perfectly planned, safe vacation
            at a price you can afford.
          </p>
        </div>
        <img src="./assets/plans.png" alt="" />
      </div>
      <div>
        <div class="cards-container">
          <div class="card">
            <img class="icon" src="./assets/icon_1.svg" alt="" />
            <p class="card-title">Sign Up</p>
            <p class="card-subtitle">
              Completes all the work associated with planning and processing
            </p>
          </div>
          <div class="card">
            <img class="icon" src="./assets/icon_2.svg" alt="" />
            <p class="card-title">Worth of Money</p>
            <p class="card-subtitle">
              After successful access then book from exclusive deals & pricing
            </p>
          </div>
          <div class="card">
            <img class="icon" src="./assets/icon_3.svg" alt="" />
            <p class="card-title">Exciting Travel</p>
            <p class="card-subtitle">
              Start and explore a wide range of exciting travel experience.
            </p>
          </div>
        </div>
      </div>
  `;

container.innerHTML = html;