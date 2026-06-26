import { fetchImages } from './modules/api.js';
import { renderImages } from './modules/gallery.js';
import { initButtons } from './modules/buttons.js';

fetchImages().then(renderImages);
initButtons();