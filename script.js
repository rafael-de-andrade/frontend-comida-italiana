/* ============================================================
   TRATTORIA CASALINGA — script principal
   - dados das receitas
   - renderização dos cartões
   - filtro por categoria + busca
   - modal de detalhes
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 1. dados das receitas ---------- */
  const RECIPES = [
    {
      id: 'bruschetta',
      title: 'Bruschetta al Pomodoro',
      category: 'antipasti',
      time: '15 min',
      difficulty: 'Fácil',
      servings: '4 porções',
      desc: 'Pão tostado com tomate fresco, alho e manjericão.',
      ingredients: [
        '4 fatias de pão rústico',
        '3 tomates maduros picados',
        '2 dentes de alho',
        'Manjericão fresco a gosto',
        'Azeite extra virgem',
        'Sal e pimenta a gosto'
      ],
      steps: [
        'Toste as fatias de pão até ficarem douradas.',
        'Esfregue um dente de alho em cada fatia ainda quente.',
        'Misture o tomate picado com azeite, sal e manjericão.',
        'Distribua a mistura sobre o pão e sirva imediatamente.'
      ]
    },
    {
      id: 'caprese',
      title: 'Caprese di Bufala',
      category: 'antipasti',
      time: '10 min',
      difficulty: 'Fácil',
      servings: '4 porções',
      desc: 'Mozzarella de búfala, tomate e manjericão com azeite.',
      ingredients: [
        '2 bolas de mozzarella de búfala',
        '3 tomates médios',
        'Folhas de manjericão fresco',
        'Azeite extra virgem',
        'Flor de sal'
      ],
      steps: [
        'Corte a mozzarella e o tomate em fatias de espessura semelhante.',
        'Alterne as fatias em um prato, intercalando com manjericão.',
        'Regue com azeite e finalize com flor de sal.'
      ]
    },
    {
      id: 'tagliatelle',
      title: 'Tagliatelle al Ragù',
      category: 'primi',
      time: '90 min',
      difficulty: 'Médio',
      servings: '4 porções',
      desc: 'Massa fresca com molho de carne cozido lentamente.',
      ingredients: [
        '400g de tagliatelle fresco',
        '300g de carne moída',
        '1 cebola picada',
        '1 cenoura picada',
        '1 talo de aipo picado',
        '400g de tomate pelado',
        '1/2 copo de vinho tinto',
        'Azeite, sal e pimenta'
      ],
      steps: [
        'Refogue a cebola, cenoura e aipo no azeite até murcharem.',
        'Adicione a carne moída e cozinhe até dourar.',
        'Acrescente o vinho e deixe evaporar o álcool.',
        'Junte o tomate pelado, tempere e cozinhe em fogo baixo por 1h.',
        'Cozinhe o tagliatelle em água salgada e misture ao molho.'
      ]
    },
    {
      id: 'risotto',
      title: 'Risotto ai Funghi',
      category: 'primi',
      time: '40 min',
      difficulty: 'Médio',
      servings: '4 porções',
      desc: 'Arroz cremoso com cogumelos frescos e parmesão.',
      ingredients: [
        '320g de arroz arbóreo',
        '300g de cogumelos frescos fatiados',
        '1 litro de caldo de legumes',
        '1/2 cebola picada',
        '1/2 copo de vinho branco',
        '50g de manteiga',
        'Parmesão ralado a gosto'
      ],
      steps: [
        'Refogue a cebola na manteiga até ficar translúcida.',
        'Adicione o arroz e toste por 2 minutos, mexendo sempre.',
        'Acrescente o vinho branco e deixe evaporar.',
        'Adicione o caldo quente aos poucos, mexendo sem parar.',
        'Nos últimos 10 minutos, junte os cogumelos salteados.',
        'Finalize com manteiga e parmesão fora do fogo.'
      ]
    },
    {
      id: 'vongole',
      title: 'Spaghetti alle Vongole',
      category: 'primi',
      time: '30 min',
      difficulty: 'Médio',
      servings: '4 porções',
      desc: 'Espaguete com berbigões, alho, vinho branco e salsinha.',
      ingredients: [
        '400g de espaguete',
        '1kg de berbigões (vongole) frescos',
        '3 dentes de alho fatiados',
        '1/2 copo de vinho branco',
        'Salsinha fresca picada',
        'Azeite extra virgem',
        'Pimenta dedo-de-moça (opcional)'
      ],
      steps: [
        'Deixe os berbigões de molho em água salgada por 30 minutos.',
        'Refogue o alho no azeite até dourar levemente.',
        'Adicione os berbigões e o vinho branco, tampe e cozinhe até abrirem.',
        'Cozinhe o espaguete al dente e misture ao molho de berbigões.',
        'Finalize com salsinha fresca e um fio de azeite.'
      ]
    },
    {
      id: 'ossobuco',
      title: 'Osso Buco alla Milanese',
      category: 'secondi',
      time: '2h30',
      difficulty: 'Difícil',
      servings: '4 porções',
      desc: 'Jarrete de vitela cozido lentamente com legumes e vinho.',
      ingredients: [
        '4 postas de jarrete de vitela',
        '1 cebola picada',
        '1 cenoura picada',
        '1 talo de aipo picado',
        '1 copo de vinho branco',
        '400g de tomate pelado',
        'Caldo de carne a gosto',
        'Raspas de limão para finalizar'
      ],
      steps: [
        'Doure as postas de carne em azeite quente dos dois lados.',
        'Retire a carne e refogue os legumes na mesma panela.',
        'Volte com a carne, adicione o vinho e deixe evaporar.',
        'Acrescente o tomate e caldo até quase cobrir a carne.',
        'Cozinhe em fogo baixo e tampado por cerca de 2 horas.',
        'Finalize com raspas de limão antes de servir.'
      ]
    },
    {
      id: 'cacciatora',
      title: 'Pollo alla Cacciatora',
      category: 'secondi',
      time: '60 min',
      difficulty: 'Médio',
      servings: '4 porções',
      desc: 'Frango caçador cozido com tomate, azeitonas e ervas.',
      ingredients: [
        '1 frango cortado em pedaços',
        '400g de tomate pelado',
        '1 cebola picada',
        '2 dentes de alho',
        '1/2 copo de vinho tinto',
        'Azeitonas pretas a gosto',
        'Alecrim e sálvia frescos'
      ],
      steps: [
        'Doure os pedaços de frango em azeite quente.',
        'Retire o frango e refogue a cebola e o alho na mesma panela.',
        'Volte com o frango, adicione o vinho e deixe evaporar.',
        'Acrescente o tomate, as ervas e as azeitonas.',
        'Cozinhe em fogo baixo por cerca de 40 minutos.'
      ]
    },
    {
      id: 'tiramisu',
      title: 'Tiramisù della Nonna',
      category: 'dolci',
      time: '30 min + 4h geladeira',
      difficulty: 'Fácil',
      servings: '6 porções',
      desc: 'Camadas de biscoito champanhe, café e creme de mascarpone.',
      ingredients: [
        '250g de biscoito champanhe',
        '500g de mascarpone',
        '4 ovos (gemas e claras separadas)',
        '100g de açúcar',
        '300ml de café forte frio',
        'Cacau em pó para finalizar'
      ],
      steps: [
        'Bata as gemas com o açúcar até formar um creme claro.',
        'Misture o mascarpone às gemas até ficar homogêneo.',
        'Bata as claras em neve e incorpore delicadamente ao creme.',
        'Molhe os biscoitos no café e monte camadas em um refratário.',
        'Cubra cada camada de biscoito com o creme de mascarpone.',
        'Leve à geladeira por pelo menos 4 horas e finalize com cacau.'
      ]
    },
    {
      id: 'pannacotta',
      title: 'Panna Cotta ai Frutti di Bosco',
      category: 'dolci',
      time: '20 min + 3h geladeira',
      difficulty: 'Fácil',
      servings: '4 porções',
      desc: 'Creme de leite delicado com calda de frutas vermelhas.',
      ingredients: [
        '500ml de creme de leite fresco',
        '80g de açúcar',
        '1 fava de baunilha',
        '2 folhas de gelatina incolor',
        '200g de frutas vermelhas',
        '2 colheres de sopa de açúcar (para a calda)'
      ],
      steps: [
        'Hidrate as folhas de gelatina em água fria.',
        'Aqueça o creme de leite com açúcar e baunilha sem ferver.',
        'Dissolva a gelatina hidratada no creme quente.',
        'Distribua em taças e leve à geladeira por 3 horas.',
        'Cozinhe as frutas vermelhas com açúcar até formar uma calda.',
        'Sirva a panna cotta coberta com a calda de frutas.'
      ]
    }
  ];

  const CATEGORY_LABELS = {
    antipasti: 'Antipasti',
    primi: 'Primi',
    secondi: 'Secondi',
    dolci: 'Dolci'
  };

  /* ---------- 2. ícones SVG por categoria ---------- */
  function getCategoryIcon(category) {
    const icons = {
      antipasti: `
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <ellipse cx="32" cy="40" rx="26" ry="10"/>
          <ellipse cx="32" cy="36" rx="26" ry="10"/>
          <circle cx="24" cy="30" r="4" stroke-width="2"/>
          <path d="M36 24 C34 20, 38 20, 36 16" stroke-width="2"/>
        </svg>`,
      primi: `
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M10 30 C10 44, 54 44, 54 30" />
          <ellipse cx="32" cy="30" rx="22" ry="9"/>
          <path d="M18 28 Q 24 22, 30 28 T 42 28" stroke-width="2"/>
          <path d="M20 32 Q 26 26, 32 32 T 44 32" stroke-width="2"/>
        </svg>`,
      secondi: `
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <line x1="16" y1="10" x2="16" y2="54"/>
          <line x1="10" y1="10" x2="10" y2="24"/>
          <line x1="22" y1="10" x2="22" y2="24"/>
          <path d="M10 24 Q16 30 22 24" />
          <path d="M48 10 C40 14, 40 26, 48 30 L48 54" />
        </svg>`,
      dolci: `
        <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M12 30 L52 30 L48 54 L16 54 Z"/>
          <path d="M12 30 C 12 20, 52 20, 52 30" />
          <line x1="26" y1="12" x2="26" y2="20"/>
          <circle cx="26" cy="9" r="2" fill="currentColor" stroke="none"/>
        </svg>`
    };
    return icons[category] || icons.primi;
  }

  /* ---------- 3. renderização dos cartões ---------- */
  const grid = document.getElementById('recipe-grid');
  const noResults = document.getElementById('no-results');

  function renderCards(list) {
    grid.innerHTML = '';

    if (list.length === 0) {
      noResults.hidden = false;
      return;
    }
    noResults.hidden = true;

    list.forEach(recipe => {
      const card = document.createElement('article');
      card.className = 'recipe-card';
      card.dataset.id = recipe.id;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-haspopup', 'dialog');
      card.setAttribute('aria-label', `Ver receita de ${recipe.title}`);

      card.innerHTML = `
        <div class="card-icon">${getCategoryIcon(recipe.category)}</div>
        <span class="card-category">${CATEGORY_LABELS[recipe.category]}</span>
        <h3>${recipe.title}</h3>
        <p class="card-desc">${recipe.desc}</p>
        <div class="card-meta">
          <span class="meta-ticket">⏱ ${recipe.time}</span>
          <span class="meta-ticket">${recipe.difficulty}</span>
        </div>
      `;

      card.addEventListener('click', () => openModal(recipe));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(recipe);
        }
      });

      grid.appendChild(card);
    });
  }

  /* ---------- 4. filtro por categoria + busca ---------- */
  const filterButtons = document.querySelectorAll('.filter-pill');
  const searchInput = document.getElementById('search-input');
  let currentCategory = 'todos';

  function applyFilters() {
    const term = searchInput.value.trim().toLowerCase();

    const filtered = RECIPES.filter(recipe => {
      const matchesCategory = currentCategory === 'todos' || recipe.category === currentCategory;
      const matchesSearch =
        term === '' ||
        recipe.title.toLowerCase().includes(term) ||
        recipe.desc.toLowerCase().includes(term) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });

    renderCards(filtered);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      currentCategory = btn.dataset.category;
      applyFilters();
    });
  });

  searchInput.addEventListener('input', applyFilters);

  /* ---------- 5. modal de detalhes ---------- */
  const modalOverlay = document.getElementById('recipe-modal');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');
  let lastFocusedElement = null;

  function openModal(recipe) {
    lastFocusedElement = document.activeElement;

    modalContent.innerHTML = `
      <p class="eyebrow modal-eyebrow">${CATEGORY_LABELS[recipe.category]}</p>
      <h2 id="modal-title">${recipe.title}</h2>
      <div class="modal-meta">
        <span class="meta-ticket">⏱ ${recipe.time}</span>
        <span class="meta-ticket">${recipe.difficulty}</span>
        <span class="meta-ticket">${recipe.servings}</span>
      </div>
      <p>${recipe.desc}</p>

      <div class="modal-section">
        <h4>Ingredientes</h4>
        <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
      </div>

      <div class="modal-section">
        <h4>Modo de preparo</h4>
        <ol>${recipe.steps.map(s => `<li>${s}</li>`).join('')}</ol>
      </div>
    `;

    modalOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    modalOverlay.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalOverlay.hidden) closeModal();
  });

  /* ---------- 6. menu mobile ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- 7. ano dinâmico no rodapé ---------- */
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  /* ---------- 8. inicialização ---------- */
  renderCards(RECIPES);
})();
