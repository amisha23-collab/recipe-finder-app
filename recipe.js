  const backBtn = document.getElementById('backBtn');
  backBtn.addEventListener('click', () => window.location.href = 'index.html');

  const selected = JSON.parse(localStorage.getItem('selectedRecipe') || 'null');

  const recipeImage = document.getElementById('recipeImage');
  const recipeTitle = document.getElementById('recipeTitle');
  const recipeTags = document.getElementById('recipeTags');
  const videoBtn = document.getElementById('videoBtn');
  const ingredientsList = document.getElementById('ingredientsList');
  const instructionsContainer = document.getElementById('instructionsContainer');

  if (!selected) {
    recipeTitle.textContent = 'Recipe not found';
    recipeImage.src = '';
    ingredientsList.innerHTML = '<li class="text-gray-500">No recipe selected.</li>';
    instructionsContainer.innerHTML = '<div class="instr-box text-gray-500">No instructions available.</div>';
  } else {
    recipeImage.src = selected.strMealThumb || '';
    recipeTitle.textContent = selected.strMeal || 'Recipe';

    recipeTags.innerHTML = `
      ${selected.strCategory ? `<span class="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">${selected.strCategory}</span>` : ''}
      ${selected.strArea ? `<span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">${selected.strArea}</span>` : ''}
    `;

    if (selected.strYoutube && selected.strYoutube.trim()) {
      videoBtn.href = selected.strYoutube;
      videoBtn.style.display = 'inline-block';
    } else {
      videoBtn.style.display = 'none';
    }

    ingredientsList.innerHTML = '';
    for (let i = 1; i <= 20; i++) {
      const name = selected[`strIngredient${i}`];
      const measure = selected[`strMeasure${i}`];
      if (name && name.trim()) {
        const li = document.createElement('li');
        li.className = 'flex justify-between items-start';
        li.innerHTML = `
          <span class="text-gray-700">${name}</span>
          <span class="text-orange-600 ml-4">${measure ? measure : ''}</span>
        `;
        ingredientsList.appendChild(li);
      }
    }

    const raw = selected.strInstructions || '';
    let steps = raw.split(/\r?\n\r?\n/).map(s => s.trim()).filter(Boolean);
    if (steps.length <= 1) {
      const possible = raw.split(/(?<=[.?!])\s+(?=[A-Z0-9])/).map(s => s.trim()).filter(Boolean);
      if (possible.length > 1) steps = possible;
    }
    if (steps.length === 0 && raw.trim()) steps = [raw.trim()];

    instructionsContainer.innerHTML = '';
    steps.forEach((step, idx) => {
      const div = document.createElement('div');
      div.className = 'instr-box text-gray-700';
      div.innerHTML = `<strong class="block text-sm text-gray-600 mb-2">Step ${idx + 1}</strong>
                       <div class="text-sm leading-relaxed">${step.replace(/\r?\n/g, '<br>')}</div>`;
      instructionsContainer.appendChild(div);
    });
  }
