const BASE = new URL(".", import.meta.url).href;

class CbBaliNusraAwards extends HTMLElement {
  static css = /*css*/ `
  :host {
    display: block;
    max-width: 100%;
  }
  a:not([href]):not([class]),
  a:not([href]):not([class]):hover {
    color: inherit;
  }
  *,::after,::before{box-sizing:border-box}*{margin:0}@media (prefers-reduced-motion:no-preference){html{interpolate-size:allow-keywords}}body{line-height:1.5;-webkit-font-smoothing:antialiased}canvas,img,picture,svg,video{display:block;max-width:100%}button,input,select,textarea{font:inherit}h1,h2,h3,h4,h5,h6,p{overflow-wrap:break-word}p{text-wrap:pretty}h1,h2,h3,h4,h5,h6{text-wrap:balance}#__next,#root{isolation:isolate}

  .cb-bna button, .swiper-button-prev, .swiper-button-next {
    -webkit-user-select: none;
    -ms-user-select: none;
    user-select: none;
  }
  .cb-bna {
    position: relative;
    border-radius: 8px;
    overflow: hidden;
    font-family: 'Montserrat', 'Montserrat-FF', sans-serif;
    background-color: #2b0a0e;
    background-image: url("${BASE}images/bg-balinusra.webp");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
  }
  .cb-bna__body {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 24px 12px;
    width: 100%;
  }
  .cb-bna__title {
    width: 100%;
    max-width: 280px;
  }
  .cb-bna__title img {
    width: 100%;
    height: auto;
    object-fit: contain;
  }
  .cb-bna__desc {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
  }
  .cb-bna__desc p {
    flex: 1 0 0;
    min-width: 0;
    color: #fff;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.4;
  }
  .cb-bna__btn {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border: 1px solid #c2bb3c;
    border-radius: 4px;
    padding: 4px 8px;
    background-image: linear-gradient(180deg, #f6f3dc 0%, #d8cf8a 100%);
    color: #000;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .cb-bna__slider {
    position: relative;
    width: 100%;
  }
  .cb-bna__card {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    width: 100%;
  }
  .cb-bna__card-img {
    width: 100%;
    aspect-ratio: 16 / 9;
    border-radius: 4px;
    overflow: hidden;
  }
  .cb-bna__card-img img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cb-bna__card-title {
    width: 100%;
    color: #fff;
    font-size: 12px;
    font-weight: 400;
    line-height: 1.4;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }
  .cb-bna .swiper-button-prev, .cb-bna .swiper-button-next {
    --swiper-navigation-sides-offset: -6px;
    --swiper-navigation-top-offset: 41px;
    width: 34px;
    height: 34px;
    margin-top: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    transform: translateY(-50%);
  }
  .cb-bna .swiper-button-prev::after, .cb-bna .swiper-button-next::after {
    content: none;
  }
  .cb-bna .swiper-button-prev svg, .cb-bna .swiper-button-next svg {
    width: 16px;
    height: 16px;
    display: block;
  }
  .cb-bna .swiper-button-disabled {
    opacity: 0.35;
  }
  .cb-bna .swiper-pagination {
    position: static !important;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }
  .cb-bna .swiper-pagination-bullet {
    width: 7px;
    height: 7px;
    margin: 0 !important;
    background: #C2BB3C;
    opacity: 1;
  }
  .cb-bna .swiper-pagination-bullet-active {
    background: #F1F0D6 !important;
  }
`;

  static get html() {
    return /*html*/ `
  <link
  rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.css"
  />
  <style>${CbBaliNusraAwards.css}</style>

  <div class="cb-bna">
    <div class="cb-bna__body">
      <div class="cb-bna__title">
        <img src="${BASE}images/title-balinusra.webp" alt="Bali-Nusra Awards 2026" />
      </div>

      <div class="cb-bna__desc">
        <p>Penghargaan bergengsi yang diberikan kepada individu, corporate, komunitas, dan lembaga atau instansi pemerintahan yang telah memberikan kontribusi luar biasa dalam berbagai bidang di Bali.</p>
        <a href="#" target="_blank" rel="noopener" class="cb-bna__btn">Kunjungi</a>
      </div>

      <div class="cb-bna__slider">
        <div class="swiper" style="width: 100%;">
          <div class="swiper-wrapper"></div>
        </div>
        <div class="swiper-button-prev">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M5.88294 9.00042L11.5961 4.23979C11.8241 4.04825 11.9669 3.77415 11.9933 3.47751C12.0197 3.18088 11.9274 2.88588 11.7367 2.65712C11.5461 2.42836 11.2725 2.28449 10.976 2.257C10.6794 2.22952 10.3841 2.32067 10.1546 2.51048L3.40432 8.13574C3.27775 8.24149 3.17594 8.37374 3.10607 8.52315C3.03621 8.67255 3 8.83548 3 9.00041C3 9.16534 3.03621 9.32827 3.10607 9.47767C3.17594 9.62708 3.27775 9.75933 3.40432 9.86508L10.1546 15.4903C10.384 15.681 10.6797 15.7729 10.9768 15.7458C11.2738 15.7186 11.548 15.5747 11.739 15.3455C11.93 15.1164 12.0222 14.8208 11.9954 14.5237C11.9686 14.2266 11.825 13.9523 11.5961 13.761L5.88294 9.00042Z" fill="black"/>
        </svg>
        </div>
        <div class="swiper-button-next">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.1171 9.00042L6.40393 4.23979C6.1759 4.04825 6.03305 3.77415 6.00669 3.47751C5.98032 3.18088 6.07258 2.88588 6.26326 2.65712C6.45394 2.42836 6.7275 2.28449 7.02404 2.257C7.32057 2.22952 7.61592 2.32067 7.84539 2.51048L14.5957 8.13574C14.7222 8.24149 14.8241 8.37374 14.8939 8.52315C14.9638 8.67255 15 8.83548 15 9.00041C15 9.16534 14.9638 9.32827 14.8939 9.47767C14.8241 9.62708 14.7222 9.75933 14.5957 9.86508L7.84539 15.4903C7.61602 15.681 7.32032 15.7729 7.02325 15.7458C6.72618 15.7186 6.45203 15.5747 6.26103 15.3455C6.07003 15.1164 5.9778 14.8208 6.00459 14.5237C6.03138 14.2266 6.17502 13.9523 6.40393 13.761L12.1171 9.00042Z" fill="#4a1419"/>
          </svg>
        </div>
      </div>

      <div class="swiper-pagination"></div>
    </div>
  </div>
`;
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = CbBaliNusraAwards.html;
  }

  async connectedCallback() {
    const SwiperModule = await import(
      "https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.mjs"
    );
    const Swiper = SwiperModule.Swiper || SwiperModule.default;

    const data = await this.fetchSlides();
    const wrapper = this.shadowRoot.querySelector(".swiper-wrapper");
    wrapper.innerHTML = data
      .map(
        (item) => `
        <div class="swiper-slide">
          <a href="${item.url}" class="cb-bna__card" target="_blank">
            <div class="cb-bna__card-img">
              <img src="${item.image}" alt="${(item.title || "").replace(/"/g, "&quot;")}" loading="lazy" />
            </div>
            <p class="cb-bna__card-title">${item.title || ""}</p>
          </a>
        </div>
      `,
      )
      .join("");

    new Swiper(this.shadowRoot.querySelector(".swiper"), {
      loop: data.length > 2,
      slidesPerView: 2,
      slidesPerGroup: 2,
      spaceBetween: 10,
      pagination: {
        el: this.shadowRoot.querySelector(".swiper-pagination"),
        clickable: true,
      },
      navigation: {
        nextEl: this.shadowRoot.querySelector(".swiper-button-next"),
        prevEl: this.shadowRoot.querySelector(".swiper-button-prev"),
      },
    });
  }

  async fetchSlides() {
    try {
      const src = this.dataset.src || "data-default.json";
      const res = await fetch(new URL(src, BASE));
      const json = await res.json();
      const items = Array.isArray(json) ? json : json.data || [];
      return items.map((item) => ({
        title: item.title,
        image: item.image,
        url: item.url || item.article_url || "#",
      }));
    } catch (e) {
      console.error("Failed to load Bali Nusra Awards data JSON", e);
      return [];
    }
  }
}

customElements.define("cb-bali-nusra-awards", CbBaliNusraAwards);
