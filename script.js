// Clear saved results only when page is refreshed
if (performance.getEntriesByType("navigation")[0].type === "reload") {
    localStorage.removeItem('lastSearch');
    localStorage.removeItem('lastResults');
}

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const tagButtons = document.querySelectorAll('.tag');
const recipesContainer = document.getElementById('recipesContainer');
const chefSection = document.getElementById('chefSection');
const tagSection = document.getElementById('tagSection');
const resultCount = document.getElementById('resultCount');
const clearBtn = document.getElementById('clearBtn');

async function fetchRecipes(query) {
    recipesContainer.innerHTML = `<p class="text-gray-500 mt-4">Searching...</p>`;
    chefSection.style.display = 'none';
tagSection.style.display = 'none';


    try {
        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
        const data = await res.json();

        // Save current search in localStorage
        localStorage.setItem('lastSearch', query);
        localStorage.setItem('lastResults', JSON.stringify(data.meals || []));

       displayRecipes(data.meals, query);
        
    } catch (error) {
        recipesContainer.innerHTML = `<p class="text-red-500 mt-4">No recipes found. Try again!</p>`;
        console.error(error);
    }        
}

function displayRecipes(recipes, keyword) {
    recipesContainer.innerHTML = '';

    if (!recipes) {
        resultCount.textContent = `No recipes found for "${keyword}"`;
        resultCount.classList.remove("hidden");
        return;
    }

    resultCount.textContent = `Found ${recipes.length} recipes for "${keyword}"`;
    resultCount.classList.remove("hidden");

    recipes.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-md w-64 overflow-hidden transition hover:scale-105 duration-300';

        const tagsHTML = `
            <div class="flex gap-2 flex-wrap px-3 mt-2">
                ${recipe.strCategory ? `<span class="bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full text-xs">${recipe.strCategory}</span>` : ''}
                ${recipe.strArea ? `<span class="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs">${recipe.strArea}</span>` : ''}
            </div>
        `;

        const shortDesc = recipe.strInstructions
            ? recipe.strInstructions.slice(0, 80) + '...'
            : 'Delicious recipe ready to cook!';

        card.innerHTML = `
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" class="w-full h-40 object-cover">
            <div class="p-3">
                <h3 class="text-lg font-semibold mb-1">${recipe.strMeal}</h3>
                ${tagsHTML}
                <p class="text-gray-600 text-sm mt-2">${shortDesc}</p>
                <button class="text-orange-600 font-medium mt-3 hover:underline">Click for full recipe →</button>
            </div>
        `;

        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
            localStorage.setItem('selectedRecipe', JSON.stringify(recipe));
            window.location.href = 'recipe.html';
        });

        recipesContainer.appendChild(card);
    });
}

// Load last search if available
function loadLastSearch() {
    const lastQuery = localStorage.getItem('lastSearch');
    const lastResults = JSON.parse(localStorage.getItem('lastResults'));

    if (lastQuery && lastResults) {
        chefSection.style.display = 'none';
tagSection.style.display = 'none';

        displayRecipes(lastResults, lastQuery);
        searchInput.value = lastQuery;
    }
}

// For normal load
window.addEventListener('DOMContentLoaded', loadLastSearch);

// For back/forward cache
window.addEventListener('pageshow', (event) => {
    if (event.persisted) loadLastSearch();
});


//it ends 


searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) fetchRecipes(query);
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
});

tagButtons.forEach(tag => {
    tag.addEventListener('click', () => fetchRecipes(tag.textContent));
});

// Clear button functionality

clearBtn.addEventListener('click', () => {
    // Clear input
    searchInput.value = '';
    // Remove search results
    recipesContainer.innerHTML = '';
    // Hide result count
    resultCount.classList.add('hidden');
    // Show chef and tags instantly
    chefSection.style.display = 'block';
    tagSection.style.display = 'flex';
    // Clear stored search state
    localStorage.removeItem('lastSearch');
    localStorage.removeItem('lastResults');
    localStorage.removeItem('selectedRecipe');
});

