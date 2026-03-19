# 🔐 Portfolio — Natale Alessandro Aloe

Portfolio personale in **React + Vite** con tema cybersecurity dark neon verde.

## 🚀 Setup rapido

```bash
# 1. Installa le dipendenze
npm install

# 2. Avvia il server di sviluppo
npm run dev

# 3. Apri nel browser
http://localhost:5173
```

## 📁 Struttura del progetto

```
portfolio-aloe/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx              ← entry point
    ├── App.jsx               ← orchestratore principale
    ├── assets/
    │   └── photo.jpg         ← ⚠️ METTI QUI LA TUA FOTO
    ├── styles/
    │   └── globals.css       ← animazioni, responsive, utility
    └── components/
        ├── Nav.jsx           ← navbar con hamburger mobile
        ├── Hero.jsx          ← sezione home con foto animata
        ├── About.jsx         ← bio + terminale + soft skills
        ├── Skills.jsx        ← hard skills + lingue
        ├── Experience.jsx    ← formazione + lavoro timeline
        ├── Projects.jsx      ← card progetti GitHub
        ├── Contact.jsx       ← contatti + scarica CV
        └── ui/
            ├── Typewriter.jsx    ← animazione testo
            ├── SkillBar.jsx      ← barra skill animata
            ├── SectionTitle.jsx  ← titolo sezione
            ├── TimelineItem.jsx  ← elemento timeline
            └── ProjectCard.jsx   ← card progetto espandibile
```

## 📸 Aggiungere la tua foto

1. Copia la tua foto in `src/assets/photo.jpg`
2. Apri `src/components/Hero.jsx`
3. Decommenta la riga:
   ```js
   import photo from '../assets/photo.jpg'
   ```
4. Commenta (o rimuovi) la riga:
   ```js
   const photo = null
   ```

La foto avrà automaticamente:
- ✅ Effetto **glitch RGB** ogni ~6 secondi
- ✅ **Scan beam** verde che scorre all'avvio
- ✅ **Scanlines** stile monitor CRT
- ✅ **Angoli neon** e bordo verde
- ✅ Badge **ID VERIFIED** dopo il scan
- ✅ **Hex rings** rotanti attorno

## 🌍 Deploy su GitHub Pages

```bash
npm run build
# I file di produzione sono in /dist
```

## 🛠 Personalizzazioni rapide

| File | Cosa modificare |
|------|----------------|
| `src/components/Hero.jsx` | Nome, chip info, foto |
| `src/components/Skills.jsx` | Percentuali skill e lingue |
| `src/components/Projects.jsx` | Aggiungere nuovi progetti |
| `src/components/Contact.jsx` | Email, telefono, link |
| `src/styles/globals.css` | Colori, animazioni |
