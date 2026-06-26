import { fetchImages } from './api.js';
import {
    renderImages,
    clearGallery,
    removeLastImage,
    reverseGallery,
    shuffleGallery
} from './gallery.js';

export function initButtons() {
    document.getElementById('loadMore').addEventListener('click', async () => {
        renderImages(await fetchImages());
    });

    document.getElementById('clearGallery')
        .addEventListener('click', clearGallery);

    document.getElementById('removeLast')
        .addEventListener('click', removeLastImage);

    document.getElementById('reverseGallery')
        .addEventListener('click', reverseGallery);

    document.getElementById('shuffleGallery')
        .addEventListener('click', shuffleGallery);
}