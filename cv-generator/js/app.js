document.addEventListener('DOMContentLoaded', () => {
    const DATA_KEY = 'cv_data_v1';
    let cvData = {};

    const form = document.getElementById('cv-form');
    const preview = document.getElementById('preview');
    const templateSelect = document.getElementById('template-select');

    // --- Initialization ---
    async function init() {
        await loadData();
        populateForm();
        bindFormEvents();
        bindToolbarEvents();
        bindTemplateSelector();
        bindMobileNavigation();
        renderPreview();
        startAutoSave();
    }

    // --- Data Management ---
    async function loadData() {
        const localData = localStorage.getItem(DATA_KEY);
        if (localData) {
            cvData = JSON.parse(localData);
        } else {
            try {
                const response = await fetch('data/sample.json');
                cvData = await response.json();
            } catch (error) {
                console.error('Failed to load sample data:', error);
                cvData = {}; // Start with empty data on failure
            }
        }
    }

    function populateForm() {
        // Populate simple fields
        form.querySelectorAll('[data-path]').forEach(input => {
            const path = input.dataset.path;
            const value = getObjectValue(cvData, path);
            if (value !== undefined) {
                input.value = value;
            }
        });

        // Populate photo
        if (cvData.identity && cvData.identity.photo) {
            const photoPreview = document.getElementById('photo-preview');
            photoPreview.src = cvData.identity.photo;
            photoPreview.style.display = 'block';
        }

        // Populate dynamic sections
        renderDynamicSections();
    }

    function updateData(path, value) {
        setObjectValue(cvData, path, value);
        cvData.meta.lastEdited = new Date().toISOString();
        renderPreviewDebounced();
    }

    // --- Event Binding ---
    function bindFormEvents() {
        form.addEventListener('input', (e) => {
            if (e.target.dataset.path) {
                updateData(e.target.dataset.path, e.target.value);
            }
        });

        // Bind photo uploader and drag-drop
        const photoInput = document.getElementById('photo');
        const photoDropZone = document.getElementById('photo-drop-zone');
        photoInput.addEventListener('change', handlePhotoFile);
        setupPhotoDragDrop(photoDropZone, photoInput);

        // Bind buttons for adding items to dynamic sections
        document.getElementById('add-experience').addEventListener('click', () => addDynamicItem('experience'));
        document.getElementById('add-education').addEventListener('click', () => addDynamicItem('education'));
        document.getElementById('add-skill').addEventListener('click', () => addDynamicItem('skills'));
        document.getElementById('add-language').addEventListener('click', () => addDynamicItem('languages'));
        document.getElementById('add-project').addEventListener('click', () => addDynamicItem('projects'));
        document.getElementById('add-certification').addEventListener('click', () => addDynamicItem('certifications'));
    }

    function bindToolbarEvents() {
        document.getElementById('download-json').addEventListener('click', downloadJSON);
        document.getElementById('import-json-input').addEventListener('change', importJSON);
        document.getElementById('export-pdf').addEventListener('click', exportPDF);
        document.getElementById('reset-form').addEventListener('click', async () => {
            if (confirm('Are you sure you want to reset? This will load the sample data.')) {
                localStorage.removeItem(DATA_KEY);
                await loadData();
                populateForm();
                renderPreview();
            }
        });
    }

    function bindTemplateSelector() {
        templateSelect.addEventListener('change', (e) => {
            cvData.meta.template = e.target.value;
            updateActiveTemplateSheet();
            renderPreview();
        });
        
        // Mobile template selector
        const mobileTemplateSelect = document.getElementById('template-select-mobile');
        if (mobileTemplateSelect) {
            mobileTemplateSelect.addEventListener('change', (e) => {
                cvData.meta.template = e.target.value;
                templateSelect.value = e.target.value; // Sync with desktop selector
                updateActiveTemplateSheet();
                renderPreview();
            });
        }
        
        updateActiveTemplateSheet();
    }

    // Mobile navigation
    function bindMobileNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const formTab = document.getElementById('form-tab');
        const previewTab = document.getElementById('preview-tab');

        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetTab = btn.dataset.tab;
                
                // Update active button
                navButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Show/hide tabs
                if (targetTab === 'form') {
                    formTab.classList.add('active');
                    previewTab.classList.remove('active');
                } else {
                    formTab.classList.remove('active');
                    previewTab.classList.add('active');
                }
            });
        });
    }

    // --- Rendering ---
    const renderPreviewDebounced = debounce(renderPreview, 300);

    function renderPreview() {
        const template = cvData.meta.template || 'modern';
        const renderer = window.cvRenderers[template];
        if (renderer) {
            preview.innerHTML = renderer(cvData);
        } else {
            console.error(`Renderer for template "${template}" not found.`);
            preview.innerHTML = '<p style="color: red;">Error: Template renderer not found.</p>';
        }
    }

    function renderDynamicSections() {
        renderSection('experience');
        renderSection('education');
        renderSection('skills');
        renderSection('languages');
        renderSection('projects');
        renderSection('certifications');
    }

    function renderSection(sectionName) {
        const list = document.getElementById(`${sectionName}-list`);
        list.innerHTML = '';
        const items = cvData[sectionName] || [];

        items.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'dynamic-item';
            itemDiv.innerHTML = getFieldsForSection(sectionName, index, item);
            
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.type = 'button';
            removeBtn.addEventListener('click', () => {
                items.splice(index, 1);
                renderSection(sectionName);
                renderPreview();
            });
            itemDiv.appendChild(removeBtn);
            list.appendChild(itemDiv);
        });
    }

    function getFieldsForSection(sectionName, index, item) {
        switch (sectionName) {
            case 'experience':
                return `
                    <input type="text" value="${item.title || ''}" data-path="experience[${index}].title" placeholder="Ingénieur Chargé d'Études">
                    <input type="text" value="${item.company || ''}" data-path="experience[${index}].company" placeholder="Entreprise XYZ">
                    <input type="text" value="${item.location || ''}" data-path="experience[${index}].location" placeholder="Niamey, Niger">
                    <input type="text" value="${item.start || ''}" data-path="experience[${index}].start" placeholder="2022-03">
                    <input type="text" value="${item.end || ''}" data-path="experience[${index}].end" placeholder="2024-06 ou 'Présent'">
                    <textarea data-path="experience[${index}].description" placeholder="• Conception structurale — économie de ferraillage de 12%&#10;• Supervision chantier de 20 ouvriers — livraison 10 jours avant échéance">${item.description || ''}</textarea>
                    <small>Utilisez des verbes d'action et quantifiez vos résultats</small>
                `;
            case 'education':
                return `
                    <input type="text" value="${item.degree || ''}" data-path="education[${index}].degree" placeholder="Licence en Génie Civil">
                    <input type="text" value="${item.institution || ''}" data-path="education[${index}].institution" placeholder="Université de Niamey">
                    <input type="text" value="${item.start || ''}" data-path="education[${index}].start" placeholder="2016">
                    <input type="text" value="${item.end || ''}" data-path="education[${index}].end" placeholder="2019">
                    <textarea data-path="education[${index}].description" placeholder="Mention, spécialisation, projet de fin d'études...">${item.description || ''}</textarea>
                `;
            case 'skills':
                return `
                    <input type="text" value="${item.name || ''}" data-path="skills[${index}].name" placeholder="Revit Structure">
                    <select data-path="skills[${index}].level">
                        <option value="1" ${item.level == 1 ? 'selected' : ''}>Débutant</option>
                        <option value="2" ${item.level == 2 ? 'selected' : ''}>Notions</option>
                        <option value="3" ${item.level == 3 ? 'selected' : ''}>Intermédiaire</option>
                        <option value="4" ${item.level == 4 ? 'selected' : ''}>Avancé</option>
                        <option value="5" ${item.level == 5 ? 'selected' : ''}>Expert</option>
                    </select>
                `;
            case 'languages':
                return `
                    <input type="text" value="${item.name || ''}" data-path="languages[${index}].name" placeholder="Français">
                    <input type="text" value="${item.level || ''}" data-path="languages[${index}].level" placeholder="Natif, B2, Intermédiaire...">
                `;
            case 'projects':
                return `
                    <input type="text" value="${item.title || ''}" data-path="projects[${index}].title" placeholder="Application de métrés">
                    <input type="url" value="${item.link || ''}" data-path="projects[${index}].link" placeholder="https://github.com/...">
                    <textarea data-path="projects[${index}].description" placeholder="Description courte avec technologies utilisées et résultats">${item.description || ''}</textarea>
                `;
            case 'certifications':
                return `
                    <input type="text" value="${item.name || ''}" data-path="certifications[${index}].name" placeholder="Certification Revit Structure">
                    <input type="text" value="${item.issuer || ''}" data-path="certifications[${index}].issuer" placeholder="Autodesk">
                    <input type="text" value="${item.date || ''}" data-path="certifications[${index}].date" placeholder="2024">
                `;
            default:
                return '';
        }
    }
    
    function addDynamicItem(sectionName) {
        if (!cvData[sectionName]) {
            cvData[sectionName] = [];
        }
        let newItem = {};
        // Define default structure for new items
        switch (sectionName) {
            case 'experience':
                newItem = { title: '', company: '', location: '', start: '', end: '', description: '' };
                break;
            case 'education':
                newItem = { degree: '', institution: '', start: '', end: '', description: '' };
                break;
            case 'skills':
                newItem = { name: '', level: 3 };
                break;
            case 'languages':
                newItem = { name: '', level: '' };
                break;
            case 'projects':
                newItem = { title: '', link: '', description: '', images: [] };
                break;
            case 'certifications':
                newItem = { name: '', issuer: '', date: '' };
                break;
        }
        cvData[sectionName].push(newItem);
        renderSection(sectionName);
    }


    function updateActiveTemplateSheet() {
        document.querySelectorAll('link[id^="template-"]').forEach(link => {
            link.disabled = true;
        });
        const activeSheet = document.getElementById(`template-${cvData.meta.template}`);
        if (activeSheet) {
            activeSheet.disabled = false;
        }
    }

    // --- Autosave ---
    function startAutoSave() {
        setInterval(() => {
            localStorage.setItem(DATA_KEY, JSON.stringify(cvData));
        }, 5000); // Save every 5 seconds
    }

    // --- Exporting ---
    function exportPDF() {
        // Option 1: Simple print dialog
        // window.print();

        // Option 2: Using html2pdf.js for better control
        const element = document.getElementById('preview');
        const { firstName, lastName } = cvData.identity;
        const filename = `CV-${firstName || ''}${lastName || ''}.pdf`.replace(/\s+/g, '-').toLowerCase();

        const opt = {
            margin:       0,
            filename:     filename,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2, useCORS: true },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        html2pdf().from(element).set(opt).save();
    }

    // --- JSON Import/Export ---
    function downloadJSON() {
        const dataStr = JSON.stringify(cvData, null, 2);
        const dataBlob = new Blob([dataStr], {type: "application/json"});
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        const { firstName, lastName } = cvData.identity;
        const filename = `cv-data-${firstName || ''}${lastName || ''}.json`.replace(/\s+/g, '-').toLowerCase();
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function importJSON(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedData = JSON.parse(e.target.result);
                // Basic validation
                if (importedData.meta && importedData.identity) {
                    cvData = importedData;
                    populateForm();
                    renderPreview();
                    updateActiveTemplateSheet();
                    alert('Data imported successfully!');
                } else {
                    throw new Error('Invalid JSON structure.');
                }
            } catch (error) {
                alert(`Error importing JSON: ${error.message}`);
            }
        };
        reader.readAsText(file);
        // Reset file input to allow importing the same file again
        event.target.value = '';
    }

    // --- Photo Handling ---
    function setupPhotoDragDrop(dropZone, fileInput) {
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        });
        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('dragover');
        });
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            if (e.dataTransfer.files.length) {
                fileInput.files = e.dataTransfer.files;
                handlePhotoFile({ target: fileInput });
            }
        });
        dropZone.addEventListener('click', () => {
            fileInput.click();
        });
    }

    function handlePhotoFile(event) {
        const file = event.target.files[0];
        if (!file || !file.type.startsWith('image/')) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            // Resize image before storing
            resizeImage(e.target.result, (resizedBase64) => {
                cvData.identity.photo = resizedBase64;
                document.getElementById('photo-preview').src = resizedBase64;
                document.getElementById('photo-preview').style.display = 'block';
                renderPreview();
            });
        };
        reader.readAsDataURL(file);
    }

    function resizeImage(base64Str, callback) {
        const MAX_DIMENSION = 300;
        const img = new Image();
        img.src = base64Str;
        img.onload = () => {
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > MAX_DIMENSION) {
                    height *= MAX_DIMENSION / width;
                    width = MAX_DIMENSION;
                }
            } else {
                if (height > MAX_DIMENSION) {
                    width *= MAX_DIMENSION / height;
                    height = MAX_DIMENSION;
                }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            callback(canvas.toDataURL('image/png'));
        };
    }

    // --- Start the application ---
    init();
});
