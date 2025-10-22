document.addEventListener('DOMContentLoaded', () => {

    // ===================================================================
    // LÓGICA GENÉRICA PARA CONTROLAR AS ABAS (DASHBOARD, TUTORES, ETC.)
    // ===================================================================
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    const contentSections = document.querySelectorAll('.content-section');
    const sidebarListItems = document.querySelectorAll('.sidebar-nav li');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('data-target');
            
            contentSections.forEach(section => section.classList.remove('active'));
            sidebarListItems.forEach(item => item.classList.remove('active'));

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            link.parentElement.classList.add('active');
        });
    });

    // ===============================================================
    // LÓGICA GENÉRICA PARA ABRIR E FECHAR QUALQUER POP-UP (MODAL)
    // ===============================================================
    const openModalButtons = document.querySelectorAll('[data-modal-target]');
    const closeModalButtons = document.querySelectorAll('.modal-close-button');
    const overlays = document.querySelectorAll('.modal-overlay');

    // Abre o modal correspondente ao botão clicado
    openModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = document.querySelector(button.dataset.modalTarget);
            openModal(modal);
        });
    });

    // Fecha o modal ao clicar no 'X'
    closeModalButtons.forEach(button => {
        button.addEventListener('click', () => {
            const modal = button.closest('.modal-overlay');
            closeModal(modal);
        });
    });

    // Fecha o modal ao clicar fora da caixa de conteúdo (no overlay)
    overlays.forEach(overlay => {
        overlay.addEventListener('click', (event) => {
            if (event.target === overlay) {
                closeModal(overlay);
            }
        });
    });

    function openModal(modal) {
        if (modal == null) return;
        modal.style.display = 'flex';
    }

    function closeModal(modal) {
        if (modal == null) return;
        modal.style.display = 'none';
    }

});