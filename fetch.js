const app = document.getElementById('app');
const searchLine = document.createElement('input');
const container = document.createElement('container');
const result = document.createElement('div');
let amount = 0;



searchLine.setAttribute('id', 'search');
result.classList.add('result');
app.appendChild(container);
container.appendChild(searchLine);
app.appendChild(result);

const searchInput = document.getElementById('search');

function searchResults(value) {

    // Токен сюда

    fetch(`https://api.github.com/search/repositories?q=${value}&per_page=5`, {
        headers: {
            'Authorization': `token ${token}`,
            'Accept': 'application/vnd.github.v3+json'
        }
    })
        .then(res => res.json()).then(data => {
            const fragment = document.createDocumentFragment();
            const oldCard = document.querySelectorAll('.ddMenu');
            if(oldCard) {
                oldCard.forEach((item) => {
                    item.remove();
                })
            }
            data.items.forEach((rep) => {
                const card = document.createElement('div');
                card.classList.add('ddMenu');
                card.textContent = rep.name;
                card.addEventListener('click', () => {
                    searchInput.value = '';
                    if (amount < 3){
                    addRepository(rep)
                    }
                    else {
                        alert('Количество сохранений максимально, удалите один или несколько элементов')
                    }
                })
                fragment.appendChild(card);
            })
        container.appendChild(fragment);
    })
        .catch(err => console.log(err));
}

function addRepository(repo) {
    amount++;
    const repository = document.createElement('div');
    const xMark = document.createElement('div');
    const language = document.createElement('div');
    const owner = document.createElement('div');
    const stars = document.createElement('div');

    language.innerHTML = 'Name: ' + repo.name;
    owner.innerHTML = 'Owner: ' + repo.owner.login;
    stars.innerHTML = 'Stars: ' + repo.stargazers_count;

    repository.classList.add('repository');
    xMark.classList.add('xMark');

    repository.appendChild(language)
    repository.appendChild(owner)
    repository.appendChild(stars)
    repository.appendChild(xMark);
    result.appendChild(repository);

    xMark.addEventListener('click', () => {
        removeRepository(repository);
    })
}

function removeRepository(repo) {
    amount--;
    repo.remove();
}


function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

const debouncedSearch = debounce(performSearch, 400);

searchInput.addEventListener('keyup', evt => {
    debouncedSearch(evt.target.value);
});

function performSearch(request) {
    if (!request || request.trim().length === 0) {
        return;
    }
    searchResults(request);
}

// searchResults(evt.target.value);