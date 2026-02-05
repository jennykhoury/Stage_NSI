const timelineData = [
    {
        year: 1642,
        title: "La Pascaline",
        description: "Blaise Pascal invente la première machine à calculer mécanique pour aider son père percepteur d'impôts. Elle permettait d'effectuer des additions et des soustractions par un système de roues dentées.",
        image: "https://placehold.co/600x400/3e2723/ffffff?text=La+Pascaline", // Placeholder
        funFact: "Bien qu'ingénieuse, elle était trop coûteuse et délicate pour être commercialisée en masse à l'époque."
    },
    {
        year: 1843,
        title: "Le Premier Programme",
        description: "Ada Lovelace écrit le premier algorithme destiné à être exécuté par une machine (la machine analytique de Babbage). Elle est considérée comme la première programmeuse de l'histoire.",
        image: "https://placehold.co/600x400/283593/ffffff?text=Ada+Lovelace", // Placeholder
        funFact: "Le langage de programmation 'Ada', créé par le département de la Défense des États-Unis, a été nommé en son honneur."
    },
    {
        year: 1936,
        title: "Machine de Turing",
        description: "Alan Turing publie un article fondateur décrivant une machine théorique capable de résoudre tout problème calculable. C'est le concept fondamental de l'ordinateur moderne.",
        image: "https://placehold.co/600x400/424242/ffffff?text=Machine+de+Turing", // Placeholder
        funFact: "Turing a également joué un rôle crucial dans le décryptage de la machine Enigma pendant la Seconde Guerre mondiale."
    },
    {
        year: 1945,
        title: "ENIAC",
        description: "L'ENIAC (Electronic Numerical Integrator and Computer) est le premier ordinateur entièrement électronique et Turing-complet. Il pesait 30 tonnes et occupait 167 m².",
        image: "https://placehold.co/600x400/212121/ffffff?text=ENIAC", // Placeholder
        funFact: "Il fallait parfois plusieurs jours pour reprogrammer l'ENIAC en rebranchant des câbles manuellement."
    },
    {
        year: 1969,
        title: "ARPANET",
        description: "Le précurseur d'Internet. La première connexion a eu lieu entre l'UCLA et Stanford. C'est le début des réseaux informatiques à commutation de paquets.",
        image: "https://placehold.co/600x400/1a237e/ffffff?text=ARPANET", // Placeholder
        funFact: "Le premier message envoyé devait être 'LOGIN', mais le système a planté après les deux premières lettres 'LO'."
    },
    {
        year: 1991,
        title: "Le World Wide Web",
        description: "Tim Berners-Lee rend le Web public. Il invente le HTML, le HTTP et les URL, permettant de naviguer facilement d'une page à l'autre via des liens hypertextes.",
        image: "https://placehold.co/600x400/006064/ffffff?text=World+Wide+Web", // Placeholder
        funFact: "Le premier site web de l'histoire est toujours en ligne : http://info.cern.ch"
    }
];

const timelineContainer = document.getElementById('timeline');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalYear = document.getElementById('modal-year');
const modalDesc = document.getElementById('modal-desc');
const modalFact = document.getElementById('modal-fact');
const closeModal = document.querySelector('.close-modal');
const startBtn = document.getElementById('start-btn');

// Render Timeline
function renderTimeline() {
    timelineData.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.classList.add('timeline-item');
        
        timelineItem.innerHTML = `
            <div class="dot"></div>
            <div class="timeline-content" onclick="openModal(${index})">
                <span class="year">${item.year}</span>
                <img src="${item.image}" alt="${item.title}" class="item-img">
                <h3 class="item-title">${item.title}</h3>
                <p>${item.description.substring(0, 100)}...</p>
                <p style="color: var(--accent-cyan); margin-top: 10px; font-size: 0.9rem;">En savoir plus &rarr;</p>
            </div>
        `;
        
        timelineContainer.appendChild(timelineItem);
    });
}

// Open Modal
window.openModal = function(index) {
    const item = timelineData[index];
    modalImg.src = item.image;
    modalTitle.innerText = item.title;
    modalYear.innerText = item.year;
    modalDesc.innerText = item.description;
    modalFact.innerText = item.funFact;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close Modal
closeModal.addEventListener('click', () => {
    modal.classList.add('hidden');
    document.body.style.overflow = 'auto';
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
});

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.2 });

// Initialize
renderTimeline();

document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// Smooth Scroll for Start Button
startBtn.addEventListener('click', () => {
    document.querySelector('.timeline-container').scrollIntoView({ 
        behavior: 'smooth' 
    });
});
