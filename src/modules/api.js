let page = 1;
const limit = 4;

export async function fetchImages() {
    const response = await fetch(
        `https://picsum.photos/v2/list?page=${page}&limit=${limit}`
    );
    page++;
    return response.json();
}