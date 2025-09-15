# 📄 Générateur de CV Professionnel

Un générateur de CV moderne et responsive avec 15 templates professionnels, export PDF et interface mobile-friendly.

## ✨ Fonctionnalités

- **15 Templates Professionnels** : Classique, Moderne, Créatif, Minimal, ATS, Tech, Executive, Designer, Medical, Legal, Academic, Sales, Startup, Freelance, International
- **Export PDF** : Génération PDF haute qualité avec html2pdf.js
- **Import/Export JSON** : Sauvegarde et chargement des données CV
- **Auto-sauvegarde** : Sauvegarde automatique dans le navigateur
- **Interface Mobile** : Navigation tactile optimisée avec onglets
- **Responsive Design** : Adapté à tous les écrans (mobile, tablette, desktop)

## 🎯 Templates Disponibles

### Templates Classiques
- **Classic** - Style traditionnel et professionnel
- **Modern** - Design contemporain épuré
- **Creative** - Template artistique avec couleurs vives
- **Minimal** - Design minimaliste et élégant
- **ATS** - Optimisé pour les systèmes de suivi des candidatures

### Templates Spécialisés
- **Tech** 🖥️ - Pour développeurs et métiers tech
- **Executive** 👔 - Pour cadres supérieurs et dirigeants
- **Designer** 🎨 - Pour créatifs et designers
- **Medical** ⚕️ - Pour professionnels de santé
- **Legal** ⚖️ - Pour métiers juridiques
- **Academic** 🎓 - Pour universitaires et chercheurs
- **Sales** 📈 - Pour commerciaux et vendeurs
- **Startup** 🚀 - Pour entrepreneurs et startups
- **Freelance** 💼 - Pour freelances et consultants
- **International** 🌍 - Pour profils internationaux

## 📱 Interface Mobile

- Navigation par onglets tactiles
- Formulaires optimisés pour mobile
- Preview responsive
- Design mobile-first

## 🔧 Technologies

- **HTML5** - Structure sémantique
- **CSS3** - Styles modernes avec variables
- **Vanilla JavaScript** - Logique applicative
- **html2pdf.js** - Génération PDF côté client
- **Local Storage** - Sauvegarde automatique

## 🚀 Utilisation

1. Visitez le site : [https://votre-username.github.io/cv-generator](https://votre-username.github.io/cv-generator)
2. Remplissez le formulaire avec vos informations
3. Choisissez votre template préféré
4. Visualisez l'aperçu en temps réel
5. Exportez en PDF ou sauvegardez en JSON

## 💾 Installation Locale

```bash
git clone https://github.com/votre-username/cv-generator.git
cd cv-generator
python -m http.server 8080
```

Puis ouvrez http://localhost:8080

## 📄 Licence

MIT License - Libre d'utilisation et de modification

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Ajouter des templates
- Améliorer la documentation

---

**Développé avec ❤️ pour simplifier la création de CV professionnels**

## Features

- **Live Preview:** See your CV update in real-time as you type.
- **Multiple Templates:** Choose from four distinct templates (Modern, Classic, Creative, Minimal) to match your style.
- **PDF Export:** Generate a high-quality, A4-sized PDF of your CV, ready for printing or sending.
- **JSON Data Management:** Export your CV data to a JSON file for backup, or import it to continue editing later.
- **Autosave:** Your work is automatically saved to your browser's local storage, so you won't lose your progress.
- **Photo Upload:** Easily add a profile picture with drag-and-drop support and automatic resizing.
- **Responsive Design:** Works on desktop, tablet, and mobile devices.

## File Structure

```
cv-generator/
├── index.html          # Main application page
├── css/
│   ├── main.css        # Common styles and layout
│   ├── print.css       # Styles for printing and PDF export
│   └── templates/
│       ├── classic.css
│       ├── modern.css
│       ├── creative.css
│       └── minimal.css
├── js/
│   ├── app.js          # Core application logic
│   ├── templates/
│   │   └── renderers.js # Functions to generate CV HTML
│   └── utils/
│       └── helpers.js  # Utility functions
├── data/
│   └── sample.json     # Sample data to get you started
├── assets/             # For icons, fonts, etc. (currently empty)
├── README.md           # This file
└── LICENSE             # MIT License
```

## How to Run Locally

1.  Clone this repository or download the source code.
2.  Open the `cv-generator` folder.
3.  Simply open the `index.html` file in your web browser. No web server is needed.

## How to Customize Templates

You can easily customize the appearance of the templates by editing the CSS variables at the top of each template's CSS file (e.g., `css/templates/modern.css`). You can change colors, fonts, and more.

For example, in `css/templates/modern.css`, you can change the accent color:
```css
.cv-modern {
    --primary-color: #ff6f61; /* Change this color */
}
```

## PDF Export

The application uses the `html2pdf.js` library to generate PDFs directly in the browser. This provides a more accurate and consistent result than the standard `window.print()` function. The PDF is configured to be A4 size.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
