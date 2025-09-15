window.cvRenderers = {
    classic: renderClassic,
    modern: renderModern,
    creative: renderCreative,
    minimal: renderMinimal,
    ats: renderATS,
    tech: renderTech,
    executive: renderExecutive,
    designer: renderDesigner,
    medical: renderMedical,
    legal: renderLegal,
    academic: renderAcademic,
    sales: renderSales,
    startup: renderStartup,
    freelance: renderFreelance,
    international: renderInternational,
};

function renderSection(title, content) {
    if (!content || content.trim() === '') return '';
    return `
        <section class="cv-section">
            <h2>${title}</h2>
            ${content}
        </section>
    `;
}

function renderModern(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
                ${contact.github ? `<span><a href="${contact.github}">GitHub</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section no-break">
            <h2>PROFIL</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry no-break">
            <div class="entry-header">
                <h3 class="entry-title">${exp.title}</h3>
                <span class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Présent'}</span>
            </div>
            <div class="entry-description">
                ${exp.description ? exp.description.replace(/\n/g, '<br>') : ''}
            </div>
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry no-break">
            <div class="entry-header">
                <h3 class="entry-title">${edu.degree}</h3>
                <span class="entry-meta">${edu.institution} | ${edu.start ? edu.start + ' - ' : ''}${edu.end}</span>
            </div>
            ${edu.description ? `<div class="entry-description">${edu.description}</div>` : ''}
        </div>
    `).join('');
    
    const skillsHtml = (skills || []).map(skill => `
        <span class="skill-badge">${skill.name}</span>
    `).join('');

    const languagesHtml = (languages || []).map(lang => `
        <span class="language-item">${lang.name} (${lang.level})</span>
    `).join('');

    const certificationsHtml = (certifications || []).map(cert => `
        <div class="entry no-break">
            <h3 class="entry-title">${cert.name}</h3>
            <span class="entry-meta">${cert.issuer}${cert.date ? ` | ${cert.date}` : ''}</span>
        </div>
    `).join('');

    const projectsHtml = (projects || []).map(project => `
        <div class="entry no-break">
            <h3 class="entry-title">${project.title}</h3>
            ${project.link ? `<div class="project-link"><a href="${project.link}">${project.link}</a></div>` : ''}
            <div class="entry-description">${project.description}</div>
        </div>
    `).join('');

    return `
        <div class="cv-modern">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('EXPÉRIENCE PROFESSIONNELLE', experienceHtml)}
                ${renderSection('FORMATION', educationHtml)}
                ${renderSection('COMPÉTENCES', skillsHtml)}
                ${languagesHtml ? renderSection('LANGUES', languagesHtml) : ''}
                ${certificationsHtml ? renderSection('CERTIFICATIONS', certificationsHtml) : ''}
                ${projectsHtml ? renderSection('PROJETS', projectsHtml) : ''}
                ${additionalInfo ? renderSection('INFORMATIONS COMPLÉMENTAIRES', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderClassic(data) {
    const { identity, contact, experience, education, skills, languages, projects } = data;

    const leftColHtml = `
        <div class="left-column">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Profile Photo"></div>` : ''}
            <section class="cv-section contact-info">
                <h2>Contact</h2>
                <p>${contact.email || ''}</p>
                <p>${contact.phone || ''}</p>
                <p>${contact.website || ''}</p>
            </section>
            ${renderSection('Compétences', (skills || []).map(s => `<p>${s.name}</p>`).join(''))}
            ${renderSection('Langues', (languages || []).map(l => `<p>${l.name} (${l.level})</p>`).join(''))}
        </div>
    `;

    const rightColHtml = `
        <div class="right-column">
            <header class="cv-header">
                <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
                <p class="title">${identity.title || ''}</p>
                <p class="summary">${identity.summary || ''}</p>
            </header>
            <main>
                ${renderSection('Expérience', (experience || []).map(exp => `
                    <div class="entry">
                        <h3 class="entry-title">${exp.title}</h3>
                        <p class="entry-meta">${exp.company} | ${exp.start} - ${exp.end || 'Present'}</p>
                        <div class="entry-description">${exp.description}</div>
                    </div>
                `).join(''))}
                ${renderSection('Formation', (education || []).map(edu => `
                    <div class="entry">
                        <h3 class="entry-title">${edu.degree}</h3>
                        <p class="entry-meta">${edu.institution} | ${edu.end}</p>
                    </div>
                `).join(''))}
            </main>
        </div>
    `;

    return `<div class="cv-classic">${leftColHtml}${rightColHtml}</div>`;
}

function renderCreative(data) {
    const { identity, contact, experience, education, skills } = data;
    return `
        <div class="cv-creative">
            <div class="sidebar"></div>
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Profile Photo"></div>` : ''}
            <header class="cv-header">
                <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
                <p class="title">${identity.title || ''}</p>
            </header>
            <main>
                ${renderSection('À propos', `<p>${identity.summary || ''}</p>`)}
                ${renderSection('Expérience', (experience || []).map(exp => `
                    <div class="entry">
                        <h3 class="entry-title">${exp.title} at ${exp.company}</h3>
                        <p class="entry-meta">${exp.start} - ${exp.end || 'Present'}</p>
                        <div class="entry-description">${exp.description}</div>
                    </div>
                `).join(''))}
            </main>
        </div>
    `;
}

function renderMinimal(data) {
    const { identity, contact, experience, education } = data;
    return `
        <div class="cv-minimal">
            <header class="cv-header">
                <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
                <p class="title">${identity.title || ''}</p>
                <div class="contact-info">
                    ${contact.email ? `<span>${contact.email}</span>` : ''}
                    ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                    ${contact.website ? `<span>${contact.website}</span>` : ''}
                </div>
            </header>
            <main>
                ${renderSection('Profil', `<p>${identity.summary || ''}</p>`)}
                ${renderSection('Expérience', (experience || []).map(exp => `
                    <div class="entry">
                        <div class="entry-header">
                            <h3 class="entry-title">${exp.title}, ${exp.company}</h3>
                            <span class="entry-meta">${exp.start} - ${exp.end || 'Present'}</span>
                        </div>
                        <div class="entry-description">${exp.description}</div>
                    </div>
                `).join(''))}
                ${renderSection('Formation', (education || []).map(edu => `
                     <div class="entry">
                        <div class="entry-header">
                            <h3 class="entry-title">${edu.degree}, ${edu.institution}</h3>
                            <span class="entry-meta">${edu.end}</span>
                        </div>
                    </div>
                `).join(''))}
            </main>
        </div>
    `;
}

function renderATS(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>Email: ${contact.email}</span>` : ''}
                ${contact.phone ? `<span>Téléphone: ${contact.phone}</span>` : ''}
                ${contact.website ? `<span>Site web: ${contact.website}</span>` : ''}
                ${contact.linkedin ? `<span>LinkedIn: ${contact.linkedin}</span>` : ''}
                ${contact.github ? `<span>GitHub: ${contact.github}</span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>RÉSUMÉ PROFESSIONNEL</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <div class="entry-header">
                <h3 class="entry-title">${exp.title}</h3>
                <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Présent'}</p>
            </div>
            <div class="entry-description">
                ${exp.description ? exp.description.replace(/\n/g, '<br>') : ''}
            </div>
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry">
            <h3 class="entry-title">${edu.degree}</h3>
            <p class="entry-meta">${edu.institution} | ${edu.start ? edu.start + ' - ' : ''}${edu.end}</p>
            ${edu.description ? `<div class="entry-description">${edu.description}</div>` : ''}
        </div>
    `).join('');
    
    const skillsHtml = (skills || []).map(skill => `
        <span class="skill-badge">${skill.name}</span>
    `).join('');

    const languagesHtml = (languages || []).map(lang => `
        <span class="language-item">${lang.name} (${lang.level})</span>
    `).join('');

    const certificationsHtml = (certifications || []).map(cert => `
        <div class="entry">
            <h3 class="entry-title">${cert.name}</h3>
            <p class="entry-meta">${cert.issuer}${cert.date ? ` | ${cert.date}` : ''}</p>
        </div>
    `).join('');

    const projectsHtml = (projects || []).map(project => `
        <div class="entry">
            <h3 class="entry-title">${project.title}</h3>
            ${project.link ? `<p class="project-link">${project.link}</p>` : ''}
            <div class="entry-description">${project.description}</div>
        </div>
    `).join('');

    return `
        <div class="cv-ats">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('EXPÉRIENCE PROFESSIONNELLE', experienceHtml)}
                ${renderSection('FORMATION', educationHtml)}
                ${renderSection('COMPÉTENCES', skillsHtml)}
                ${languagesHtml ? renderSection('LANGUES', languagesHtml) : ''}
                ${certificationsHtml ? renderSection('CERTIFICATIONS', certificationsHtml) : ''}
                ${projectsHtml ? renderSection('PROJETS', projectsHtml) : ''}
                ${additionalInfo ? renderSection('INFORMATIONS COMPLÉMENTAIRES', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

// New Template Renderers

function renderTech(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
                ${contact.github ? `<span><a href="${contact.github}">GitHub</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>$ whoami</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Présent'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry">
            <h3 class="entry-title">${edu.degree}</h3>
            <p class="entry-meta">${edu.institution}${edu.location ? `, ${edu.location}` : ''} | ${edu.year}</p>
            ${edu.description ? `<p class="entry-description">${edu.description}</p>` : ''}
        </div>
    `).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    const languagesHtml = (languages || []).map(lang => 
        `<span class="skill-badge">${lang}</span>`
    ).join('');

    const projectsHtml = (projects || []).map(project => `
        <div class="entry">
            <h3 class="entry-title">${project.name}</h3>
            ${project.description ? `<p class="entry-description">${project.description}</p>` : ''}
        </div>
    `).join('');

    const certificationsHtml = (certifications || []).map(cert => `
        <div class="entry">
            <h3 class="entry-title">${cert.name}</h3>
            <p class="entry-meta">${cert.issuer} | ${cert.date}</p>
        </div>
    `).join('');

    return `
        <div class="cv-tech">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('// Experience', experienceHtml)}
                ${renderSection('// Education', educationHtml)}
                ${renderSection('// Skills', skillsHtml)}
                ${languagesHtml ? renderSection('// Languages', languagesHtml) : ''}
                ${certificationsHtml ? renderSection('// Certifications', certificationsHtml) : ''}
                ${projectsHtml ? renderSection('// Projects', projectsHtml) : ''}
                ${additionalInfo ? renderSection('// Additional Info', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderExecutive(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Executive Summary</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry">
            <h3 class="entry-title">${edu.degree}</h3>
            <p class="entry-meta">${edu.institution}${edu.location ? `, ${edu.location}` : ''} | ${edu.year}</p>
            ${edu.description ? `<p class="entry-description">${edu.description}</p>` : ''}
        </div>
    `).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    return `
        <div class="cv-executive">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Professional Experience', experienceHtml)}
                ${renderSection('Education', educationHtml)}
                ${renderSection('Core Competencies', skillsHtml)}
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderDesigner(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Creative Vision</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const projectsHtml = (projects || []).map(project => `
        <div class="entry">
            <h3 class="entry-title">${project.name}</h3>
            ${project.description ? `<p class="entry-description">${project.description}</p>` : ''}
        </div>
    `).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    return `
        <div class="cv-designer">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Experience', experienceHtml)}
                ${projectsHtml ? renderSection('Portfolio', projectsHtml) : ''}
                ${renderSection('Skills', skillsHtml)}
                ${additionalInfo ? renderSection('Additional Info', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderMedical(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            <h1>Dr. ${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Professional Summary</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry">
            <h3 class="entry-title">${edu.degree}</h3>
            <p class="entry-meta">${edu.institution}${edu.location ? `, ${edu.location}` : ''} | ${edu.year}</p>
            ${edu.description ? `<p class="entry-description">${edu.description}</p>` : ''}
        </div>
    `).join('');

    const certificationsHtml = (certifications || []).map(cert => `
        <div class="medical-license">
            <strong>${cert.name}</strong><br>
            ${cert.issuer} | ${cert.date}
        </div>
    `).join('');

    return `
        <div class="cv-medical">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Clinical Experience', experienceHtml)}
                ${renderSection('Medical Education', educationHtml)}
                ${certificationsHtml ? renderSection('Licenses & Certifications', certificationsHtml) : ''}
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderLegal(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            <h1>${identity.firstName || ''} ${identity.lastName || ''}, Esq.</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Legal Summary</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry">
            <h3 class="entry-title">${edu.degree}</h3>
            <p class="entry-meta">${edu.institution}${edu.location ? `, ${edu.location}` : ''} | ${edu.year}</p>
            ${edu.description ? `<p class="entry-description">${edu.description}</p>` : ''}
        </div>
    `).join('');

    const certificationsHtml = (certifications || []).map(cert => `
        <div class="bar-admission">
            ${cert.name} - ${cert.issuer} (${cert.date})
        </div>
    `).join('');

    return `
        <div class="cv-legal">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Legal Experience', experienceHtml)}
                ${renderSection('Education', educationHtml)}
                ${certificationsHtml ? renderSection('Bar Admissions', certificationsHtml) : ''}
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderAcademic(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Research Interests</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description teaching-experience">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const educationHtml = (education || []).map(edu => `
        <div class="entry">
            <h3 class="entry-title">${edu.degree}</h3>
            <p class="entry-meta">${edu.institution}${edu.location ? `, ${edu.location}` : ''} | ${edu.year}</p>
            ${edu.description ? `<p class="entry-description">${edu.description}</p>` : ''}
        </div>
    `).join('');

    const projectsHtml = (projects || []).map(project => `
        <div class="publication">
            <div class="publication-title">${project.name}</div>
            <div class="publication-details">${project.description || ''}</div>
        </div>
    `).join('');

    return `
        <div class="cv-academic">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Academic Appointments', experienceHtml)}
                ${renderSection('Education', educationHtml)}
                ${projectsHtml ? renderSection('Publications', projectsHtml) : ''}
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderSales(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Sales Profile</h2>
            <p>${identity.summary}</p>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
            <div class="quota-achievement">Key Achievement: Exceeded sales targets by 25%</div>
        </div>
    `).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    return `
        <div class="cv-sales">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Sales Experience', experienceHtml)}
                ${renderSection('Core Skills', skillsHtml)}
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderStartup(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Entrepreneurial Vision</h2>
            <p>${identity.summary}</p>
            <div class="innovation-badge">Innovation Catalyst</div>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <p class="entry-meta">${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</p>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const projectsHtml = (projects || []).map(project => `
        <div class="entry">
            <h3 class="entry-title">${project.name}</h3>
            ${project.description ? `<p class="entry-description">${project.description}</p>` : ''}
        </div>
    `).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    return `
        <div class="cv-startup">
            <div class="cv-container">
                ${identityHtml}
                <main>
                    ${summaryHtml}
                    ${renderSection('Experience', experienceHtml)}
                    ${projectsHtml ? renderSection('Ventures', projectsHtml) : ''}
                    ${renderSection('Skills', skillsHtml)}
                    ${additionalInfo ? renderSection('Additional Info', `<p>${additionalInfo}</p>`) : ''}
                </main>
            </div>
        </div>
    `;
}

function renderFreelance(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Professional Profile</h2>
            <p>${identity.summary}</p>
            <a href="#" class="portfolio-link">View Portfolio</a>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <div class="entry-meta">
                <span>${exp.company}${exp.location ? `, ${exp.location}` : ''} | ${exp.start} - ${exp.end || 'Present'}</span>
                <span class="project-rate">€75/hr</span>
            </div>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
            <div class="client-testimonial">"Excellent work quality and communication" - Client Review</div>
        </div>
    `).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    return `
        <div class="cv-freelance">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('Client Projects', experienceHtml)}
                ${renderSection('Expertise', skillsHtml)}
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}

function renderInternational(data) {
    const { identity, contact, experience, education, skills, languages, projects, certifications, additionalInfo } = data;

    const identityHtml = `
        <header class="cv-header">
            ${identity.photo ? `<div class="photo-container"><img src="${identity.photo}" alt="Photo de profil"></div>` : ''}
            <h1>${identity.firstName || ''} ${identity.lastName || ''}</h1>
            <p class="title">${identity.title || ''}</p>
            ${identity.location ? `<p class="location">${identity.location}</p>` : ''}
            <div class="contact-info">
                ${contact.email ? `<span>${contact.email}</span>` : ''}
                ${contact.phone ? `<span>${contact.phone}</span>` : ''}
                ${contact.website ? `<span><a href="${contact.website}">${contact.website}</a></span>` : ''}
                ${contact.linkedin ? `<span><a href="${contact.linkedin}">LinkedIn</a></span>` : ''}
            </div>
        </header>
    `;

    const summaryHtml = identity.summary ? `
        <section class="cv-section">
            <h2>Professional Summary</h2>
            <p>${identity.summary}</p>
            <div class="visa-status">Work Authorization: EU Citizen</div>
        </section>
    ` : '';

    const experienceHtml = (experience || []).map(exp => `
        <div class="entry">
            <h3 class="entry-title">${exp.title}</h3>
            <div class="entry-meta">
                <span>${exp.company} | ${exp.start} - ${exp.end || 'Present'}</span>
                <span class="location">${exp.location || 'Remote'}</span>
            </div>
            ${exp.description ? `<p class="entry-description">${exp.description}</p>` : ''}
        </div>
    `).join('');

    const languagesHtml = (languages || []).map(lang => 
        `<span class="language-skill" data-level="C1">${lang}</span>`
    ).join('');

    const skillsHtml = (skills || []).map(skill => 
        `<span class="skill-badge">${skill}</span>`
    ).join('');

    const culturalHtml = ['Cross-cultural Communication', 'Global Team Management', 'Remote Collaboration'].map(culture => 
        `<span class="culture-badge">${culture}</span>`
    ).join('');

    return `
        <div class="cv-international">
            ${identityHtml}
            <main>
                ${summaryHtml}
                ${renderSection('International Experience', experienceHtml)}
                ${languagesHtml ? renderSection('Languages', languagesHtml) : ''}
                ${renderSection('Skills', skillsHtml)}
                <div class="cv-section">
                    <h2>Cultural Competencies</h2>
                    <div class="cultural-competency">${culturalHtml}</div>
                </div>
                ${additionalInfo ? renderSection('Additional Information', `<p>${additionalInfo}</p>`) : ''}
            </main>
        </div>
    `;
}
