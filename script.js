const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const spinner = document.getElementById('spinner');

function createBookCard(book) {
    const card = document.createElement('div');
    card.classList.add('book-card');

    const img = document.createElement('img');
    img.src = book.imageLink;
    card.appendChild(img);

    const authorPara = document.createElement('p');
    authorPara.textContent = book.author;
    card.appendChild(authorPara);

    return card;
}

function displayResults(books) {
    searchResults.innerHTML = ''; // clear old results
    books.forEach(book => {
        const bookCard = createBookCard(book);
        searchResults.appendChild(bookCard);
    });
}

function fetchBooks(title) {
    spinner.classList.remove('d-none');
    searchResults.innerHTML = '';

    const url = `https://apis.ccbp.in/book-store?title=${title}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            spinner.classList.add('d-none');
            displayResults(data.search_results);
        })
        .catch(() => {
            spinner.classList.add('d-none');
            searchResults.innerHTML = '<p class="text-white">Error loading books.</p>';
        });
}

searchInput.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
        const title = searchInput.value.trim();
        if (title !== '') {
            fetchBooks(title);
        }
    }
});