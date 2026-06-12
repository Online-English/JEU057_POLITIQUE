// =========================================================================
// --- BASE DE DONNÉES DE LA MATRICE CIVIQUE (140 Mots sur 7 Niveaux) ---
// =========================================================================
const lawData = [
    // NIVEAU 1 : Citoyenneté & Système Électoral (Bases) (20 mots)
    { en: "Vote", fr: "Vote / Voter", emoji: "🗳️", level: 1 },
    { en: "Citizen", fr: "Citoyen / Citoyenne", emoji: "🧍", level: 1 },
    { en: "Country", fr: "Pays", emoji: "🌍", level: 1 },
    { en: "Law", fr: "Loi", emoji: "📜", level: 1 },
    { en: "State", fr: "État", emoji: "🏛️", level: 1 },
    { en: "President", fr: "Président / Présidente", emoji: "👑", level: 1 },
    { en: "Election", fr: "Élection", emoji: "🗳️", level: 1 },
    { en: "Ballot", fr: "Bulletin de vote", emoji: "📄", level: 1 },
    { en: "Leader", fr: "Dirigeant / Leader", emoji: "🧑‍✈️", level: 1 },
    { en: "Government", fr: "Gouvernement", emoji: "🏛️", level: 1 },
    { en: "Right", fr: "Droit / Prérogative", emoji: "⚖️", level: 1 },
    { en: "Duty", fr: "Devoir / Obligation", emoji: "🛑", level: 1 },
    { en: "Mayor", fr: "Maire / Bourgmestre", emoji: "🏢", level: 1 },
    { en: "Republic", fr: "République", emoji: "🏛️", level: 1 },
    { en: "Democracy", fr: "Démocratie", emoji: "🗳️", level: 1 },
    { en: "Nation", fr: "Nation", emoji: "🌍", level: 1 },
    { en: "Tax", fr: "Impôt / Taxe", emoji: "🧾", level: 1 },
    { en: "Flag", fr: "Drapeau", emoji: "🏳️‍🌈", level: 1 },
    { en: "Speech", fr: "Discours", emoji: "🗣️", level: 1 },
    { en: "Public", fr: "Public / Population", emoji: "👥", level: 1 },

    // NIVEAU 2 : Institutions, Parlement & Appareil d'État (20 mots)
    { en: "Parliament", fr: "Parlement", emoji: "🏛️", level: 2 },
    { en: "Minister", fr: "Ministre", emoji: "🧑‍💼", level: 2 },
    { en: "Council", fr: "Conseil", emoji: "👥", level: 2 },
    { en: "Senate", fr: "Sénat", emoji: "🏛️", level: 2 },
    { en: "Chamber", fr: "Chambre des représentants", emoji: "🔲", level: 2 },
    { en: "Assembly", fr: "Assemblée", emoji: "👥", level: 2 },
    { en: "Politician", fr: "Politicien / Politicienne", emoji: "🧑‍💼", level: 2 },
    { en: "Candidate", fr: "Candidat / Candidate", emoji: "🧍", level: 2 },
    { en: "Debate", fr: "Débat", emoji: "💬", level: 2 },
    { en: "Constitution", fr: "Constitution", emoji: "🌍", level: 2 },
    { en: "Decree", fr: "Décret", emoji: "📜", level: 2 },
    { en: "Bill", fr: "Projet de loi", emoji: "📄", level: 2 },
    { en: "Committee", fr: "Comité / Commission", emoji: "📋", level: 2 },
    { en: "Mayoralty", fr: "Mairie / Hôtel de ville", emoji: "🏢", level: 2 },
    { en: "Embassy", fr: "Ambassade", emoji: "🏛️", level: 2 },
    { en: "Policy", fr: "Politique publique / Mesure", emoji: "📐", level: 2 },
    { en: "Regime", fr: "Régime", emoji: "⚙️", level: 2 },
    { en: "Authority", fr: "Autorité", emoji: "⚖️", level: 2 },
    { en: "Capital city", fr: "Capitale", emoji: "🗺️", level: 2 },
    { en: "Official", fr: "Officiel / Représentant", emoji: "📋", level: 2 },

    // NIVEAU 3 : Partis & Campagnes Électorales (20 mots)
    { en: "Campaign", fr: "Campagne électorale", emoji: "🚀", level: 3 },
    { en: "Party", fr: "Parti politique", emoji: "🏷️", level: 3 },
    { en: "Member", fr: "Membre / Adhérent", emoji: "🧍", level: 3 },
    { en: "Ballot box", fr: "Urne", emoji: "📥", level: 3 },
    { en: "Vote count", fr: "Dépouillement", emoji: "🔢", level: 3 },
    { en: "Poll", fr: "Sondage d'opinion", emoji: "📊", level: 3 },
    { en: "Slogan", fr: "Slogan", emoji: "🗣️", level: 3 },
    { en: "Poster", fr: "Affiche", emoji: "🖼️", level: 3 },
    { en: "Rally", fr: "Rassemblement / Meeting", emoji: "👥", level: 3 },
    { en: "Platform", fr: "Programme politique", emoji: "📋", level: 3 },
    { en: "Opponent", fr: "Adversaire / Opposant", emoji: "⚔️", level: 3 },
    { en: "Supporter", fr: "Partisan / Supporter", emoji: "🤝", level: 3 },
    { en: "Alliance", fr: "Alliance / Coalition", emoji: "🤝", level: 3 },
    { en: "Headquarters", fr: "Quartier général / QG", emoji: "🏢", level: 3 },
    { en: "Speechwriter", fr: "Plumitif / Rédacteur de discours", emoji: "✍️", level: 3 },
    { en: "Debate panel", fr: "Table de débat", emoji: "🔲", level: 3 },
    { en: "Dynamic poll", fr: "Sondage dynamique", emoji: "📈", level: 3 },
    { en: "Strategy", fr: "Stratégie de campagne", emoji: "📋", level: 3 },
    { en: "Majority", fr: "Majorité", emoji: "📈", level: 3 },
    { en: "Minority", fr: "Minorité", emoji: "📉", level: 3 },

    // NIVEAU 4 : Idéologies & Échiquier Politique (20 mots)
    { en: "Left", fr: "Gauche", emoji: "⬅️", level: 4 },
    { en: "Right wing", fr: "Droite", emoji: "➡️", level: 4 },
    { en: "Center", fr: "Centre", emoji: "🔲", level: 4 },
    { en: "Liberalism", fr: "Libéralisme", emoji: "🗽", level: 4 },
    { en: "Socialism", fr: "Socialisme", emoji: "🚩", level: 4 },
    { en: "Conservatism", fr: "Conservatisme", emoji: "🧱", level: 4 },
    { en: "Nationalism", fr: "Nationalisme", emoji: "🦅", level: 4 },
    { en: "Radical", fr: "Radical", emoji: "💥", level: 4 },
    { en: "Moderate", fr: "Modéré / Modérée", emoji: "⚖️", level: 4 },
    { en: "Ideology", fr: "Idéologie", emoji: "🧬", level: 4 },
    { en: "Movement", fr: "Mouvement", emoji: "📈", level: 4 },
    { en: "Opposition", fr: "Opposition", emoji: "🛡️", level: 4 },
    { en: "Coalition", fr: "Coalition", emoji: "🤝", level: 4 },
    { en: "Reform", fr: "Réforme", emoji: "🔄", level: 4 },
    { en: "Progress", fr: "Progrès / Progressisme", emoji: "✨", level: 4 },
    { en: "Tradition", fr: "Tradition", emoji: "📜", level: 4 },
    { en: "Green party", fr: "Parti écologiste", emoji: "🌿", level: 4 },
    { en: "Extremism", fr: "Extrémisme", emoji: "🚨", level: 4 },
    { en: "Wing", fr: "Aile d'un parti", emoji: "📐", level: 4 },
    { en: "Spectrum", fr: "Échiquier / Spectre politique", emoji: "🌈", level: 4 },

    // NIVEAU 5 : Pouvoir, Négociations & Diplomatie (20 mots)
    { en: "Power", fr: "Pouvoir", emoji: "⚡", level: 5 },
    { en: "Sovereign", fr: "Souverain / Souveraine", emoji: "👑", level: 5 },
    { en: "Treaty", fr: "Traité", emoji: "🤝", level: 5 },
    { en: "Summit", fr: "Sommet", emoji: "🏛️", level: 5 },
    { en: "Diplomacy", fr: "Diplomatie", emoji: "🌍", level: 5 },
    { en: "Ambassador", fr: "Ambassadeur / Ambassadrice", emoji: "🧑‍💼", level: 5 },
    { en: "Negotiation", fr: "Négociation", emoji: "💬", level: 5 },
    { en: "Agreement", fr: "Accord", emoji: "🤝", level: 5 },
    { en: "Veto", fr: "Droit de veto", emoji: "🛑", level: 5 },
    { en: "Cabinet", fr: "Cabinet ministériel", emoji: "🏢", level: 5 },
    { en: "Term", fr: "Mandat", emoji: "⏳", level: 5 },
    { en: "Office", fr: "Fonction / Bureau officiel", emoji: "💼", level: 5 },
    { en: "Governance", fr: "Gouvernance", emoji: "⚙️", level: 5 },
    { en: "Sanction", fr: "Sanction internationale", emoji: "📊", level: 5 },
    { en: "Ally", fr: "Allié", emoji: "🤝", level: 5 },
    { en: "Union", fr: "Union", emoji: "🔗", level: 5 },
    { en: "International", fr: "International", emoji: "🌐", level: 5 },
    { en: "Treaty line", fr: "Ligne de traité", emoji: "➖", level: 5 },
    { en: "Executive", fr: "Exécutif", emoji: "⚙️", level: 5 },
    { en: "Legislative", fr: "Législatif", emoji: "📜", level: 5 },

    // NIVEAU 6 : Crises, Conflits & Journalisme Politique (20 mots)
    { en: "Crisis", fr: "Crise politique", emoji: "💥", level: 6 },
    { en: "Protest", fr: "Manifestation / Protestation", emoji: "🪧", level: 6 },
    { en: "Strike", fr: "Grève", emoji: "🪧", level: 6 },
    { en: "Scandal", fr: "Scandale", emoji: "🔥", level: 6 },
    { en: "Corruption", fr: "Corruption", emoji: "💀", level: 6 },
    { en: "Censorship", fr: "Censure", emoji: "❌", level: 6 },
    { en: "Media", fr: "Médias / Presse", emoji: "🖥️", level: 6 },
    { en: "Journalist", fr: "Journaliste", emoji: "🧑‍💻", level: 6 },
    { en: "Propaganda", fr: "Propagande", emoji: "📢", level: 6 },
    { en: "Leak", fr: "Fuite d'information", emoji: "🕳️", level: 6 },
    { en: "Controversy", fr: "Controverse", emoji: "💬", level: 6 },
    { en: "Resignation", fr: "Démission", emoji: "↩️", level: 6 },
    { en: "Riot", fr: "Émeute", emoji: "💥", level: 6 },
    { en: "Lobby", fr: "Lobby / Groupe d'intérêt", emoji: "💼", level: 6 },
    { en: "Pressure", fr: "Pression politique", emoji: "🧱", level: 6 },
    { en: "Dissolution", fr: "Dissolution", emoji: "✂️", level: 6 },
    { en: "Boycott", fr: "Boycott", emoji: "🚫", level: 6 },
    { en: "Investigation", fr: "Enquête", emoji: "🔍", level: 6 },
    { en: "Headline", fr: "La une / Titre choc", emoji: "📄", level: 6 },
    { en: "Clashes", fr: "Tensions / Affrontements", emoji: "⚔️", level: 6 },

    // NIVEAU 7 : Géopolitique & Concepts Avancés (20 mots)
    { en: "Geopolitics", fr: "Géopolitique", emoji: "🌍", level: 7 },
    { en: "Sovereignty", fr: "Souveraineté", emoji: "👑", level: 7 },
    { en: "Bureaucracy", fr: "Bureaucratie", emoji: "⚙️", level: 7 },
    { en: "Decentralization", fr: "Décentralisation", emoji: "🔀", level: 7 },
    { en: "Federalism", fr: "Fédéralisme", emoji: "🧱", level: 7 },
    { en: "Autonomy", fr: "Autonomie", emoji: "🔓", level: 7 },
    { en: "Referendum", fr: "Référendum", emoji: "🗳️", level: 7 },
    { en: "Legislation board", fr: "Appareil législatif", emoji: "⚙️", level: 7 },
    { en: "Decree enforcement", fr: "Promulgation", emoji: "📜", level: 7 },
    { en: "Human rights", fr: "Droits de l'homme", emoji: "👥", level: 7 },
    { en: "Citizenship", fr: "Citoyenneté", emoji: "🆔", level: 7 },
    { en: "Welfare state", fr: "État-providence", emoji: "🛡️", level: 7 },
    { en: "Lobbyist", fr: "Lobbyste", emoji: "🧑‍💼", level: 7 },
    { en: "Technocrat", fr: "Technocrate", emoji: "📋", level: 7 },
    { en: "Coalition board", fr: "Accords de coalition", emoji: "🤝", level: 7 },
    { en: "Dissident", fr: "Dissident / Dissidente", emoji: "👤", level: 7 },
    { en: "Totalitarianism", fr: "Totalitarisme", emoji: "🖤", level: 7 },
    { en: "Consensus", fr: "Consensus", emoji: "🤝", level: 7 },
    { en: "Geopolitical flow", fr: "Flux géopolitique", emoji: "🔄", level: 7 },
    { en: "Strategist", fr: "Stratège politique", emoji: "🧠", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES DE LA CHANCELLERIE ---
const badgesDatabase = [
    { id: "first_perfect", title: "Constitution Violée ! 🎯", desc: "Un perfect de 10/10 en Session d'Arbitrage. Aucun vice de forme.", icon: "📜", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Ténor de la Tribune ! 🔥", desc: "Série légendaire de 15 amendements adoptés d'affilée sans motion de censure.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Flagrant Délit Sniper 🕒", desc: "20 décrets instruits au pas de course sous tension de crise majeure !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(0,229,255,0.4)]" },
    { id: "polyglotte", title: "Diplomate de l'Ombre 🦾", desc: "Tu as ouvert l'accès complet aux flux internationaux de niveau 7.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = lawData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_pol', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-scale-balanced text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-scale-balanced text-brandGreen";
    }
}

// --- MODULE AUDIO SYNC ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF3366', '#00E5FF', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES VICES DE FORME ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_pol', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_pol', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- RANGS ET COMPÉTENCES DU CABINET ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Stagiaire du Greffe ♟️";
    if (pLevel >= 3) title = "Conseiller de l'Ombre 💼";
    if (pLevel >= 6) title = "Député d'Opposition 🔍";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Ministre de la Cyber-Sécurité 🚀";
    if (pLevel >= 12) title = "Premier Ministre de la Trame 🏛️";
    if (pLevel >= 15) title = "Chef d'État Suprême G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète du casier constitutionnel et la perte de ton ELO-Légal ?")) {
        const keysToRemove = ['oe_total_points_pol', 'oe_high_quiz_pol', 'oe_high_speak_pol', 'oe_high_timeattack_pol', 'oe_max_streak_pol', 'oe_fav_pol', 'oe_error_history_pol', 'oe_unlocked_badges_pol'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Mémoire flash vidée. Prêt pour un nouveau mandat !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_pol', totalPoints);
    localStorage.setItem('oe_high_quiz_pol', highScores.quiz);
    localStorage.setItem('oe_high_speak_pol', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_pol', highScores.timeattack);
    localStorage.setItem('oe_max_streak_pol', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_pol')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_pol')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_pol')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_pol')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_pol')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_pol')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_pol')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_pol')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}