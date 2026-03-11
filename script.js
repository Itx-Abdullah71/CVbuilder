// CV State
const cvData = {
    name: 'Your Name',
    title: 'Professional Title',
    email: 'email@example.com',
    phone: '+1 234 567 890',
    location: 'Location',
    summary: 'Select a template and start typing...',
    photo: '',
    experience: [],
    education: [],
    skills: '',
    references: [],
    template: 'stark',
    themeColor: '#4f46e5',
    activeScreen: 'welcome',
    selectedCategory: 'all'
};

const templates = [
    // Professional
    { id: 'stark', name: 'Premium Stark', category: 'pro', ribbon: 'Most Modern', ribbonClass: 'most-selected' },
    { id: 'modern', name: 'Budapest', category: 'pro', ribbon: 'Most Selected', ribbonClass: 'most-selected' },
    { id: 'elegant', name: 'Rotterdam', category: 'pro', ribbon: 'New', ribbonClass: 'new' },
    { id: 'executive', name: 'Executive Luxe', category: 'pro' },
    // Minimalist
    { id: 'minimal', name: 'Chicago', category: 'minimal', ribbon: 'Recommended', ribbonClass: 'recommended' },
    { id: 'clean', name: 'London', category: 'minimal' },
    // Creative
    { id: 'creative', name: 'Riga', category: 'creative', ribbon: 'Hot', ribbonClass: 'most-selected' },
    { id: 'splash', name: 'Berlin', category: 'creative' },
    // Student
    { id: 'student', name: 'Venice', category: 'student', ribbon: 'Best for Interns', ribbonClass: 'new' }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initTabs();
    initFormListeners();
    initDynamicEntries();
    initDownload();
    initPhotoUpload();
    initColorPicker();
    lucide.createIcons();
});

// --- Navigation Flow ---
function initNavigation() {
    const categoryCards = document.querySelectorAll('.category-card');
    const backBtns = document.querySelectorAll('.back-btn');
    const logo = document.getElementById('header-logo');

    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.getAttribute('data-category');
            cvData.selectedCategory = cat;
            renderTemplates();
            changeScreen('templates');
        });
    });

    backBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            changeScreen(target);
        });
    });

    logo.addEventListener('click', () => changeScreen('welcome'));
}

function changeScreen(screenId) {
    document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen-${screenId}`).classList.add('active');
    cvData.activeScreen = screenId;

    // Show/Hide Download button relative to screen
    const downloadBtn = document.getElementById('download-btn');
    downloadBtn.style.display = screenId === 'editor' ? 'flex' : 'none';

    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- Dynamic Template Rendering ---
function renderTemplates() {
    const gallery = document.getElementById('template-gallery');
    gallery.innerHTML = '';

    const filtered = templates.filter(t => cvData.selectedCategory === 'all' || t.category === cvData.selectedCategory);

    filtered.forEach(tpl => {
        const card = document.createElement('div');
        card.className = 'tpl-card';
        card.setAttribute('data-template', tpl.id);

        card.innerHTML = `
            ${tpl.ribbon ? `<div class="ribbon ${tpl.ribbonClass}">${tpl.ribbon}</div>` : ''}
            <div class="tpl-card-preview ${tpl.id}-thumb">
                <div class="tpl-overlay">
                    <button class="select-btn">Select</button>
                </div>
            </div>
            <div class="tpl-card-info">
                <h3>${tpl.name}</h3>
                <div class="tpl-formats"><span>WORD</span> <span>PDF</span></div>
            </div>
        `;

        card.addEventListener('click', () => selectTemplate(tpl.id));
        gallery.appendChild(card);
    });

    lucide.createIcons();
}

function selectTemplate(templateId) {
    cvData.template = templateId;
    document.getElementById('resume-output').className = `resume-paper template-${templateId}`;
    changeScreen('editor');
}

// --- Theme Color Picker ---
function initColorPicker() {
    const dots = document.querySelectorAll('.color-dot');
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const color = dot.getAttribute('data-color');
            dots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            document.documentElement.style.setProperty('--primary', color);
            cvData.themeColor = color;
        });
    });
}

// --- Form Listeners & Real-time Preview ---
function initFormListeners() {
    const inputs = [
        { id: 'input-name', out: 'out-name', key: 'name' },
        { id: 'input-title', out: 'out-title', key: 'title' },
        { id: 'input-email', out: 'out-email', key: 'email' },
        { id: 'input-phone', out: 'out-phone', key: 'phone' },
        { id: 'input-location', out: 'out-location', key: 'location' },
        { id: 'input-summary', out: 'out-summary', key: 'summary' }
    ];

    inputs.forEach(input => {
        const el = document.getElementById(input.id);
        el.addEventListener('input', (e) => {
            const val = e.target.value;
            cvData[input.key] = val;

            // Map to main preview
            const outEl = document.getElementById(input.out);
            if (outEl) outEl.textContent = val || (input.key === 'name' ? 'Your Name' : '');

            // Special mapping for Stark sidebar "About Me"
            if (input.key === 'summary') {
                const aboutVal = document.getElementById('out-about-val');
                if (aboutVal) aboutVal.textContent = val || '...';
            }
        });
    });

    document.getElementById('input-skills').addEventListener('input', (e) => {
        cvData.skills = e.target.value;
        const skillsList = document.getElementById('out-skills-list');
        skillsList.innerHTML = cvData.skills.split(',').map(s => s.trim() ? `<span class="skill-tag">${s.trim()}</span>` : '').join('');
    });
}

// --- Tabs Management ---
function initTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const section = tab.getAttribute('data-section');
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById(`section-${section}`).classList.add('active');
        });
    });
}

// --- Dynamic Entries ---
function initDynamicEntries() {
    const addBtns = document.querySelectorAll('.add-entry');
    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            addEntry(type);
        });
    });
}

function addEntry(type) {
    const id = Date.now();
    const entry = { id, title: '', subtitle: '', date: '', desc: '' };
    cvData[type].push(entry);

    const list = document.getElementById(`${type}-list`);
    const item = document.createElement('div');
    item.className = 'entry-item';
    item.id = `entry-${id}`;
    item.innerHTML = `
        <div class="input-grid">
            <div class="form-group"><input type="text" placeholder="${type === 'experience' ? 'Company' : (type === 'education' ? 'School' : 'Name/Company')}" class="entry-sub"></div>
            <div class="form-group"><input type="text" placeholder="${type === 'experience' ? 'Position' : (type === 'education' ? 'Degree' : 'Contact/Email')}" class="entry-title"></div>
            <div class="form-group"><input type="text" placeholder="Dates/Reference Info" class="entry-date"></div>
            <div class="form-group full-width"><textarea placeholder="Description/Note" rows="2" class="entry-desc"></textarea></div>
        </div>
        <button class="remove-entry"><i data-lucide="trash-2"></i></button>
    `;

    item.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => updateEntries(type));
    });

    item.querySelector('.remove-entry').addEventListener('click', () => {
        cvData[type] = cvData[type].filter(e => e.id !== id);
        item.remove();
        updateEntries(type);
    });

    list.appendChild(item);
    lucide.createIcons();
}

// --- Dynamic Entries ---
function updateEntries(type) {
    const list = document.getElementById(`${type}-list`);
    const entries = list.querySelectorAll('.entry-item');
    const outList = document.getElementById(`out-${type}-list`);
    const sideOutList = document.getElementById(`out-references-sidebar-list`);

    if (outList) outList.innerHTML = '';
    if (sideOutList && type === 'references') sideOutList.innerHTML = '';

    entries.forEach(entry => {
        const title = entry.querySelector('.entry-title').value;
        const sub = entry.querySelector('.entry-sub').value;
        const date = entry.querySelector('.entry-date').value;
        const desc = entry.querySelector('.entry-desc').value;

        if (title || sub) {
            const html = `
                <div class="resume-entry">
                    <div class="entry-headline"><span>${title}</span> <span>${date}</span></div>
                    <div class="entry-subline">${sub}</div>
                    <p>${desc}</p>
                </div>
            `;
            if (outList) outList.innerHTML += html;

            // Special handling for references in sidebar
            if (type === 'references' && sideOutList) {
                sideOutList.innerHTML += `
                    <div class="sidebar-ref">
                        <strong>${title}</strong>
                        <div>${sub}</div>
                        <div>${date}</div>
                    </div>
                `;
            }
        }
    });
}


// --- Photo Upload ---
function initPhotoUpload() {
    const input = document.getElementById('input-photo');
    const outPhoto = document.getElementById('out-photo');
    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                cvData.photo = event.target.result;
                outPhoto.src = cvData.photo;
                outPhoto.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });
}

// --- PDF Generation ---
function initDownload() {
    const btn = document.getElementById('download-btn');
    btn.addEventListener('click', () => {
        const element = document.getElementById('resume-output');
        const opt = {
            margin: 0,
            filename: `${cvData.name.replace(/\s+/g, '_')}_CV.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    });
}
