const BASE_URL = 'https://jhontan200.github.io/';
const REPO_URL = 'https://github.com/Jhontan200/';

const PROJECTS = [
    {
        id: 1,
        title: "Servidor Web",
        status: "Completado",
        date: "02-12-2025",
        category: "Práctica 1",
        pageUrl: `${BASE_URL}Repositorio_2/`,
        repoUrl: `${REPO_URL}Repositorio_2`
    },
    {
        id: 2,
        title: "Práctica - CSS",
        status: "Completado",
        date: "03-12-2025",
        category: "Práctica en Clase",
        pageUrl: `${BASE_URL}Repositorio_2/Pracica_css/practica_css.html`,
        repoUrl: `${REPO_URL}Repositorio_2/tree/main/Pracica_css`
    },
    {
        id: 3,
        title: "Práctica JavaScript",
        status: "Pendiente",
        date: "10-12-2025",
        category: "Práctica 2",
        pageUrl: `${BASE_URL}`,
        repoUrl: `${REPO_URL}`
    },
    {
        id: 4,
        title: "Lenguaje de Intercambio JSON",
        status: "Pendiente",
        date: "17-12-2025",
        category: "Práctica 3",
        pageUrl: `${BASE_URL}`,
        repoUrl: `${REPO_URL}`
    },
    {
        id: 5,
        title: "Avance del Proyecto I",
        status: "Completado",
        date: "04-12-2025",
        category: "Documentación",
        pdfUrl: `${BASE_URL}documentos/Avance_del_Proyecto.pdf`,
        docxUrl: `${BASE_URL}documentos/Avance_del_Proyecto.docx`
    },
];

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'primary': 'var(--color-primary)',
                'secondary': 'var(--color-secondary)',
                'bg-dark': 'var(--color-bg-dark)',
                'bg-medium': 'var(--color-bg-medium)',
                'text-light': 'var(--color-text-light)',
            },
            boxShadow: {
                'neon': 'var(--shadow-glow)',
            }
        }
    }
}

function handleInitialLoad() {
    const mainContent = document.getElementById('main-content');

    setTimeout(() => {
        document.body.classList.add('loaded');
        mainContent.classList.remove('hidden');
        animateElementsOnLoad();
    }, 500);
}

function initializeProjects() {
    const list = document.getElementById('project-list');

    const skeletonCount = 4;
    const skeletonHTML = Array.from({ length: skeletonCount }, (_, i) => `
        <div class="futuristic-card p-6 rounded-xl space-y-4 skeleton h-48" data-delay="${1.0 + (i * 0.1)}">
            <div class="h-6 w-3/4 skeleton"></div>
            <div class="h-4 w-1/2 skeleton"></div>
            <div class="h-4 w-full skeleton"></div>
            <div class="h-4 w-5/6 skeleton"></div>
            <div class="h-8 w-full skeleton mt-6"></div> 
        </div>
    `).join('');
    list.innerHTML = skeletonHTML;

    setTimeout(() => {
        const realProjectHTML = PROJECTS.map((p, i) => {
            let statusClass;
            if (p.status === 'Completado') {
                statusClass = 'text-green-400';
            } else if (p.status === 'En curso') {
                statusClass = 'text-yellow-400 animate-pulse';
            } else if (p.status === 'Pendiente') {
                statusClass = 'text-secondary';
            } else {
                statusClass = 'text-text-light/50';
            }

            let docButtonsHTML = '';
            if (p.pdfUrl || p.docxUrl) {
                docButtonsHTML += `
                    <div class="border-bg-medium/50">
                        <p class="text-sm font-semibold text-text-light">Documentos:</p>
                        <div class="flex space-x-3">
                `;
                
                if (p.pdfUrl) {
                    docButtonsHTML += `
                        <a href="${p.pdfUrl}" download
                            class="flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-red-600 text-white hover:bg-red-700 transition"
                            title="Descargar Avance en PDF">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                            PDF
                        </a>
                    `;
                }

                if (p.docxUrl) {
                    docButtonsHTML += `
                        <a href="${p.docxUrl}" download
                            class="flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
                            title="Descargar Avance en DOCX">
                            <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2zm3-11v4m0 0l-2-2m2 2l2-2"></path></svg>
                            DOCX
                        </a>
                    `;
                }
                
                docButtonsHTML += `
                        </div>
                    </div>
                `;
            }

            let actionButtonsHTML = '';
            if (p.pageUrl || p.repoUrl) {
                actionButtonsHTML = `
                    <div class="flex justify-between space-x-3">
                        <a href="${p.pageUrl}" target="_blank"
                            class="action-button flex-1 text-sm text-center !py-2 !px-3">
                            <span class="hidden sm:inline">Ver </span>Página Web
                        </a>
                        <a href="${p.repoUrl}" target="_blank"
                            class="action-button flex-1 text-sm text-center !py-2 !px-3 !bg-transparent !text-primary border border-primary hover:!bg-primary/20">
                            <span class="hidden sm:inline">Ver </span>Repositorio
                        </a>
                    </div>
                `;
            }

            return `
                <div class="futuristic-card p-6 rounded-xl fade-in-up" data-delay="${1.0 + (i * 0.1)}">
                    <h3 class="text-xl font-bold mb-2 neon-text">${p.title}</h3>
                    <p class="text-sm text-text-light/70">${p.category}</p>
                    <p class="mt-4 text-base">Estado: 
                        <span class="${statusClass} font-semibold">
                            ${p.status}
                        </span>
                    </p>
                    <p class="text-sm mt-1 mb-6 text-text-light/50">Fecha Límite: ${p.date}</p>
                    
                    ${actionButtonsHTML}
                    
                    ${docButtonsHTML}
                </div>
            `;
        }).join('');

        list.innerHTML = realProjectHTML;
        animateElementsOnLoad();

    }, 1500);
}

function animateElementsOnLoad() {
    const elements = document.querySelectorAll('.fade-in-up');
    elements.forEach(el => {
        const delay = parseFloat(el.getAttribute('data-delay')) || 0;
        setTimeout(() => {
            el.classList.add('show');
        }, delay * 1000);
    });
}

window.onload = function () {
    handleInitialLoad();
    initializeProjects();
};