/**
 * Plataforma REA-RP - Dr. Rodrigo da Cunha Pacheco
 * Lógica de Interação: Procura, Filtragem de Cards e Scroll
 */

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const cards = document.querySelectorAll('.resource-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const backToTopBtn = document.getElementById('back-to-top');
    let selectedCategory = 'todos';

    /**
     * Atualiza a grelha de recursos aplicando os filtros ativos de Procura Textual e Categorias
     */
    function updateFilteredGrid() {
        const searchString = searchInput.value.toLowerCase().trim();

        cards.forEach(card => {
            const titleText = card.querySelector('h3') ? card.querySelector('h3').textContent.toLowerCase() : '';
            const descText = card.querySelector('p') ? card.querySelector('p').textContent.toLowerCase() : '';
            const cardTags = card.getAttribute('data-tags') || '';
            
            const matchesSearch = titleText.includes(searchString) || descText.includes(searchString);
            const matchesCategory = selectedCategory === 'todos' || cardTags.split(' ').includes(selectedCategory);

            if (matchesSearch && matchesCategory) {
                card.classList.remove('hidden-card');
            } else {
                card.classList.add('hidden-card');
            }
        });
    }

    // Monitorização em tempo real do campo de procura
    if (searchInput) {
        searchInput.addEventListener('input', updateFilteredGrid);
    }

    /**
     * Filtra os recursos pelas categorias selecionadas nas tags rápidas
     * @param {string} category - A categoria escolhida
     */
    window.filterCategory = function(category) {
        selectedCategory = category;
        
        // Remove a classe de ativo de todos os botões e restaura estilos padrão
        filterBtns.forEach(btn => {
            btn.classList.remove('bg-cyan-600', 'border-cyan-600', 'text-white', 'shadow-sm', 'active-filter');
            btn.classList.add('border-slate-200', 'bg-white', 'text-slate-600', 'hover:bg-slate-50');
        });

        // Adiciona classe de ativo apenas ao botão atual
        const currentButton = Array.from(filterBtns).find(btn => 
            btn.getAttribute('onclick').includes(`'${category}'`)
        );
        if (currentButton) {
            currentButton.classList.remove('border-slate-200', 'bg-white', 'text-slate-600', 'hover:bg-slate-50');
            currentButton.classList.add('bg-cyan-600', 'border-cyan-600', 'text-white', 'shadow-sm', 'active-filter');
        }

        updateFilteredGrid();
    };

    /**
     * Monitorização de scroll para exibir/esconder o botão "Voltar ao Topo"
     */
    window.addEventListener('scroll', () => {
        if (window.scrollY > 350) {
            backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            backToTopBtn.classList.add('opacity-100');
        } else {
            backToTopBtn.classList.remove('opacity-100');
            backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        }
    });

    // Evento de clique no botão para voltar ao topo de forma suave
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
