# ◈ J.A.R.V.I.S. — Guida all'Installazione

**Just A Rather Very Intelligent System** — Interfaccia AI ispirata a eDEX-UI e Iron Man

---

## 🚀 Come installare

### Sul Computer (Chrome / Edge)
1. Apri `index.html` con Chrome o Edge (doppio clic)
2. Nella barra del browser vedrai un'icona **⊕ Installa**
3. Clicca "Installa" → J.A.R.V.I.S. si installa come app desktop
4. Si apre come una vera applicazione separata dal browser

### Su Android
1. Carica la cartella su un server locale o usa un'app come **HTTP Server** (Play Store)
2. Apri Chrome → Menu (⋮) → "Aggiungi a schermata Home"
3. J.A.R.V.I.S. appare come app nativa

### Su iPhone/iPad
1. Apri Safari → vai alla pagina
2. Tap il tasto Condividi (□↑) → "Aggiungi a schermata Home"

### Metodo rapido (server locale Python)
```bash
cd cartella-jarvis
python3 -m http.server 8080
# Poi apri: http://localhost:8080
```

---

## 🔑 Configurazione API Keys

### Password di accesso
- **Default:** `jarvis2024`
- Cambiabile nelle impostazioni (icona ⚙)

### Anthropic API Key (NECESSARIA per l'AI)
1. Vai su https://console.anthropic.com
2. Crea un account e genera una API key
3. In J.A.R.V.I.S. → ⚙ Impostazioni → incolla la chiave
4. Le risposte AI di Claude sono ora attive

### News API Key (OPZIONALE — per notizie in tempo reale)
1. Vai su https://newsapi.org e registrati gratuitamente
2. Copia la tua API key
3. Inseriscila nelle impostazioni di J.A.R.V.I.S.
- **Senza chiave:** J.A.R.V.I.S. usa l'AI per generare le notizie

---

## 🎤 Comandi Vocali

### Parola di attivazione
- **Default:** "Hey Jarvis" (cambiabile nelle impostazioni)
- Parla ad alta voce e J.A.R.V.I.S. inizia ad ascoltarti

### Richiede permessi microfono
- Il browser chiederà accesso al microfono al primo utilizzo
- Clicca "Consenti"

---

## ⚡ Funzionalità

| Funzione | Come usarla |
|----------|------------|
| 🔢 Calcoli | "Calcola 15% di 890" |
| 📰 Notizie | "Ultime notizie" o premi 📡 |
| 🌐 Apri sito | "Apri youtube.com" |
| 💬 Chat AI | Qualsiasi domanda |
| ✉ Email | "Scrivi un'email a..." |
| 💻 Codice | "Scrivi il codice per..." |
| 🌍 Traduci | "Traduci in inglese: Buongiorno" |
| ⏰ Ora/Data | "Che ore sono?" |
| 🎤 Voce | Premi 🎤 o dì la wake word |

---

## 🔊 Voce di J.A.R.V.I.S.

J.A.R.V.I.S. usa le voci di sistema del tuo dispositivo.
- **Migliore su:** macOS con voce "Daniel" (British English)
- **Su Windows:** installa "Microsoft George"
- **Su Android:** usa Google TTS con voce inglese UK

Per una voce più simile a J.A.R.V.I.S. dei film, installa le voci British English nelle impostazioni del tuo sistema.

---

## 📁 Struttura file

```
jarvis/
├── index.html    ← Interfaccia principale
├── style.css     ← Grafica eDEX-UI
├── app.js        ← Logica applicazione
├── manifest.json ← Configurazione PWA
└── icon-512.svg  ← Icona app
```

---

*J.A.R.V.I.S. — Stark Industries · Sviluppato con Claude AI*
