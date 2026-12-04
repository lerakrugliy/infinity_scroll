const API_KEY = "58933196-670f9c02148a187b1ff46de87";
const BASE_URL = "https://pixabay.com/api/";
axios.defaults.baseURL = BASE_URL;

const form = document.querySelector("#search-form");
const pictureContainer = document.querySelector(".gallery");

const PER_PAGE = 12;

let query = "";
let page = 1;
let isLoading = false;
let simpleLightboxGallery;

// 1) fn fetchImages
// 2) fn createPicturesMarkup
// 3) add listener fn onSubmit
// 4) add simplelightbox
// 5) add loadmore

const fetchImages = async () => {
  const resp = await axios.get("", {
    params: {
      q: query,
      page: page,
      per_page: PER_PAGE,
      orientation: "horizontal",
      image_type: "photo",
      key: API_KEY,
    },
  });
  return resp.data
}

const createPictureMarkup = (pictures) => {
  const markup = pictures
    .map((img) => {
      return `<div class="photo-card">

        <a class="gallery-link" href=${img.largeImageURL}>
          <img src=${img.webformatURL} alt=${query} class="gallery-image"/>
        </a>

        <div class="stats">
          <p class="stats-item">
            <i class="material-icons">thumb_up</i>
            ${img.likes}
          </p>
          <p class="stats-item">
            <i class="material-icons">visibility</i>
            ${img.views}
          </p>
          <p class="stats-item">
            <i class="material-icons">comment</i>
            ${img.comments}
          </p>
          <p class="stats-item">
            <i class="material-icons">cloud_download</i>
            ${img.downloads}
          </p>
        </div>
      </div>`;
    })
    .join("");
  pictureContainer.insertAdjacentHTML("beforeend", markup);
}

const onSubmit = async (ev) => {
  ev.preventDefault();

  if (isLoading) {
    return;
  }

  const form = ev.target;
  console.log(form.elements.query.value);
  query = form.elements.query.value.trim();
  if (!query) {
    iziToast.warning({
      message: "Enter valid Value",
      position: "topRight",
    });
    return;
  }

  try {
    page = 1;
    isLoading = true;
    const data = await fetchImages();
    pictureContainer.innerHTML = "";

    isLoading = false;

    form.reset();

    if (data.hits.length <= 0) {
      iziToast.warning({
        message: "Sorry, there are no images. Please try again",
        position: "topRight",
      });
      return;
    }

    createPictureMarkup(data.hits);

    simpleLightboxGallery = new SimpleLightbox(".gallery a");

    const lastCard = document.querySelector(".photo-card:last-child");
    if (lastCard) {
      infineteObserver.observe(lastCard);
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  } catch (err) {
    console.log(err);
    iziToast.error({
      message: "Something went wrong",
      position: "topRight",
    });
  }
};

form.addEventListener("submit", onSubmit);

const infineteObserver = new IntersectionObserver(
  ([entry], observer) => {
    if (entry.isIntersecting) {
      observer.unobserve(entry.target);
      page += 1;
      loadNewCards();
    }
  },
  { threshold: 0.9 },
);

const loadNewCards = async () => {
  try {
    isLoading = true;
    const data = await fetchImages();

    createPictureMarkup(data.hits);

    isLoading = false;

    simpleLightboxGallery.refresh();

    const countOfPages = data.totalHits / PER_PAGE;
    if (page >= countOfPages) {
      iziToast.info({
        message: "Sorry, it is the end",
        position: "topRight",
      });
      return;
    }

    const lastCard = document.querySelector(".photo-card:last-child");
    if (lastCard) {
      infineteObserver.observe(lastCard);
    }
  } catch (error) {
    console.log(error);
    iziToast.error({
      message: "Something went wrong",
      position: "topRight",
    });
  }
};