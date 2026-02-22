const serviceClass = document.getElementById("serviceClass");

class Service {
  constructor(img, icon, title, desc) {
    this.img = img;
    this.icon = icon;
    this.title = title;
    this.desc = desc;
  }
  showService() {
    return `
        <div class="col-xl-4 col-md-6" data-aos="zoom-in" data-aos-delay="200">
            <div class="service-item">
              <div class="img">
                <img src="${this.img}" class="img-fluid" alt="">
              </div>
              <div class="details position-relative">
                <div class="icon">
                  <i class="${this.icon}"></i>
                </div>
                <a href="service-details.html" class="stretched-link">
                  <h3>${this.title}</h3>
                </a>
                <p>${this.desc}</p>
              </div>
            </div>
          </div>
    `;
  }
}

let allService = [
  new Service(
    "http://127.0.0.1:5501/assets/img/services-1.jpg",
    "bi bi-activity",
    "Nesciunt Mete",
    "Provident nihil minus qui consequatur non omnis maiores. Eos accusantium minus dolores iure perferendis.",
  ),
  new Service(
    "http://127.0.0.1:5501/assets/img/services-2.jpg",
    "bi bi-broadcast",
    "Eosle Commodi",
    "Ut autem aut autem non a. Sint sint sit facilis nam iusto sint. Libero corrupti neque eum hic non ut nesciunt dolorem.",
  ),
  new Service(
    "http://127.0.0.1:5501/assets/img/services-3.jpg",
    "bi bi-easel",
    "Ledo Markt",
    "Ut excepturi voluptatem nisi sed. Quidem fuga consequatur. Minus ea aut. Vel qui id voluptas adipisci eos earum corrupti.",
  ),
];

for (let i = 0; i < allService.length; i++) {
  serviceClass.innerHTML += `${allService[i].showService()}`;
}

const portfolioClass = document.getElementById("portfolioClass");

class Portfolio {
  constructor(img, title, desc) {
    this.img = img;
    this.title = title;
    this.desc = desc;
  }
  showPortfolio() {
    return `
        <div class="col-lg-4 col-md-6 portfolio-item isotope-item filter-app">
              <div class="portfolio-content h-100">
                <img src="${this.img}" class="img-fluid" alt="">
                <div class="portfolio-info">
                  <h4>${this.title}</h4>
                  <p>${this.desc}</p>
                  <a href="assets/img/portfolio/app-1.jpg" title="App 1" data-gallery="portfolio-gallery-app" class="glightbox preview-link"><i class="bi bi-zoom-in"></i></a>
                  <a href="portfolio-details.html" title="More Details" class="details-link"><i class="bi bi-link-45deg"></i></a>
                </div>
              </div>
            </div>
    `;
  }
}

let allPortfolio = [
  new Portfolio(
    "assets/img/portfolio/app-1.jpg",
    "App 1",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/product-1.jpg",
    "Product 1",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/branding-1.jpg",
    "Branding 1",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/books-1.jpg",
    "Books 1",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/app-2.jpg",
    "App 2",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/product-2.jpg",
    "Product 2",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/branding-2.jpg",
    "Branding 2",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/books-2.jpg",
    "Books 2",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/app-3.jpg",
    "App 3",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/product-3.jpg",
    "Product 3",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/branding-3.jpg",
    "Branding 3",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
  new Portfolio(
    "assets/img/portfolio/books-3.jpg",
    "Books 3",
    "Lorem ipsum, dolor sit amet consectetur",
  ),
];

for (let i = 0; i < allPortfolio.length; i++) {
  portfolioClass.innerHTML += `${allPortfolio[i].showPortfolio()}`;
}
