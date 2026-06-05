import { getImagesByQuery } from './js/pixabay-api.js';
import iziToast from './js/toast.js';
import { refs } from './js/refs.js';
import {
  clearGallery,
  createGallery,
  hideLoader,
  hideLoadMoreButton,
  showLoader,
  showLoadMoreButton,
} from './js/render-functions.js';

let page = 1;
let currentQuery = null;
let galleryCardHeight = null;
const PER_PAGE = 15;

const onSearchImage = async e => {
  e.preventDefault();

  currentQuery = e.target.elements['search-text'].value.trim();

  if (!currentQuery) {
    iziToast.error({ message: 'Please enter a search query!' });
    return;
  }

  page = 1;
  clearGallery();
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits, totalHits, total } = await getImagesByQuery(currentQuery, page);

    if (total === 0) {
      iziToast.error({
        message: 'Sorry, there are no images matching your search query. Please try again!',
      });

      clearGallery();
      return;
    }

    createGallery(hits);

    galleryCardHeight = document.querySelector('li').getBoundingClientRect().height;
    e.target.reset();

    if (totalHits > page * PER_PAGE) {
      showLoadMoreButton();
    }
  } catch {
    iziToast.error({
      message: 'Something went wrong!',
    });

    hideLoadMoreButton();
  } finally {
    hideLoader();
  }
};

const smoothScroll = () => {
  window.scrollBy({
    top: galleryCardHeight * 2,
    behavior: 'smooth',
  });
};

const onLoadMore = async () => {
  page += 1;
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits, totalHits } = await getImagesByQuery(currentQuery, page);
    createGallery(hits);

    if (page * PER_PAGE >= totalHits) {
      iziToast.info({
        message: "We're sorry, but you've reached the end of search results.",
      });
      hideLoadMoreButton();
    } else {
      showLoadMoreButton();
    }

    smoothScroll();
  } catch (e) {
    iziToast.error({
      message: 'Something went wrong!',
    });
  } finally {
    hideLoader();
  }
};

refs.form.addEventListener('submit', onSearchImage);
refs.loadMoreButton.addEventListener('click', onLoadMore);
