const gallery = document.getElementById('gallery');

export function renderImages(images) {
    images.forEach(img => {
        const image = document.createElement('img');
        image.src = img.download_url;
        image.alt = img.author;
        gallery.appendChild(image);
    });
}

export function clearGallery() {
    gallery.innerHTML = '';
}

export function removeLastImage() {
    if (gallery.lastElementChild) {
        gallery.removeChild(gallery.lastElementChild);
    }
}

export function reverseGallery() {
    const images = Array.from(gallery.children);
    gallery.innerHTML = '';
    images.reverse().forEach(img => gallery.appendChild(img));
}

export function shuffleGallery() {
    const images = Array.from(gallery.children);
    gallery.innerHTML = '';
    images.sort(() => Math.random() - 0.5)
          .forEach(img => gallery.appendChild(img));
}