const gallery = document.getElementById('gallery');

const loadMoreBtn = document.getElementById('loadMore');
const clearGalleryBtn = document.getElementById('clearGallery');
const removeLastBtn = document.getElementById('removeLast');
const reverseGalleryBtn = document.getElementById('reverseGallery');
const shuffleGalleryBtn = document.getElementById('shuffleGallery');

let page = 1;
const limit = 4;

async function fetchImages() {
    const response = await fetch(
        `https://picsum.photos/v2/list?page=${page}&limit=${limit}`
    );
    page++;
    return response.json();
}

function renderImages(images) {
    images.forEach(img => {
        const image = document.createElement('img');
        image.src = img.download_url;
        image.alt = img.author;
        gallery.appendChild(image);
    });
}

loadMoreBtn.addEventListener('click', async () => {
    const images = await fetchImages();
    renderImages(images);
});

clearGalleryBtn.addEventListener('click', () => {
    gallery.innerHTML = '';
});

removeLastBtn.addEventListener('click', () => {
    if (gallery.lastElementChild) {
        gallery.removeChild(gallery.lastElementChild);
    }
});

reverseGalleryBtn.addEventListener('click', () => {
    const images = Array.from(gallery.children);
    gallery.innerHTML = '';
    images.reverse().forEach(img => gallery.appendChild(img));
});

shuffleGalleryBtn.addEventListener('click', () => {
    const images = Array.from(gallery.children);
    gallery.innerHTML = '';
    images
        .sort(() => Math.random() - 0.5)
        .forEach(img => gallery.appendChild(img));
});

fetchImages().then(renderImages);