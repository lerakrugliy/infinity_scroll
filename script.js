const API_KEY = "58933196-670f9c02148a187b1ff46de87";
const BASE_URL = "https://pixabay.com/api/";
axios.defaults.baseURL = BASE_URL;

const form = document.querySelector("#search-form");
const pictureContainer = document.querySelector(".gallery");

const PER_PAGE = 12;

let query = "cat";
let page = 1;
let isLoading = false;

// fn fetchImages
// fn createPicturesMarkup
// add listener fn onSubmit
// add simplelightbox
// add load more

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
  console.log(resp);
  return resp.data;
};

const createPicturesMarkup = (pictures) => {
  const markup = pictures.map((img) => {
    return `<div class="photo-card">
  <img src="${img.webfomatURL}" alt="${img.tags}" />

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
</div>
`;
  }).join("")
  pictureContainer.insertAdjacentHTML("beforeend", markup)
};
