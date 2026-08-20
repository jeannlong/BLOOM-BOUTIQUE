// ==========================================================
// PWA — SERVICE WORKER + INSTALLATION
// ==========================================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      // échec silencieux : le site fonctionne normalement sans PWA
    });
  });
}

let evenementInstallation = null;
const banniereInstall = document.getElementById('banniereInstall');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  evenementInstallation = e;
  banniereInstall.hidden = false;
});

document.getElementById('btnInstaller').addEventListener('click', async () => {
  banniereInstall.hidden = true;
  if (!evenementInstallation) return;
  evenementInstallation.prompt();
  await evenementInstallation.userChoice;
  evenementInstallation = null;
});

document.getElementById('btnFermerBanniere').addEventListener('click', () => {
  banniereInstall.hidden = true;
});

window.addEventListener('appinstalled', () => {
  banniereInstall.hidden = true;
});

// ==========================================================
// CONFIGURATION
// ==========================================================
const NUMERO_WHATSAPP = '237671772976'; // ⚠️ vérifie l'indicatif si besoin
const NOM_BOUTIQUE = 'BLOOM BOUTIQUE';

function ouvrirWhatsapp(message) {
  const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// ==========================================================
// DONNÉES PRODUITS
// Remplace "images" par tes vraies photos une fois ajoutées
// dans assets/images/ (ex: ['assets/images/robe-1.jpg', 'assets/images/robe-2.jpg'])
// ==========================================================
const PRODUITS = [
  { id: 1, nom: 'Robe Satin Nova', categorie: 'robes', prix: 25000, badge: 'populaire', stock: 4,
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Robe+Nova', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Robe satinée coupe fluide, parfaite pour une soirée.' },
  { id: 2, nom: 'Robe Fleurie Aurora', categorie: 'robes', prix: 21000, badge: 'nouveau',
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Robe+Aurora', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Robe légère à motifs floraux, idéale journée ensoleillée.' },
  { id: 3, nom: 'Ensemble Tailleur Lumi', categorie: 'vetements', prix: 32000, badge: null,
    images: ['https://placehold.co/500x650/F4ECFB/9B6BC7?text=Tailleur+Lumi', 'https://placehold.co/500x650/F4ECFB/9B6BC7?text=Vue+2'],
    description: 'Tailleur moderne, coupe ajustée, tissu premium.' },
  { id: 4, nom: 'Jean Taille Haute Flex', categorie: 'vetements', prix: 18000, badge: 'tendance', stock: 3,
    images: ['https://placehold.co/500x650/F4ECFB/9B6BC7?text=Jean+Flex', 'https://placehold.co/500x650/F4ECFB/9B6BC7?text=Vue+2'],
    description: 'Denim stretch, taille haute, coupe flatteuse.' },
  { id: 5, nom: 'Sérum Éclat Aurora', categorie: 'beaute', prix: 12000, badge: 'populaire',
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=S%C3%A9rum+Aurora', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: "Sérum illuminateur à l'acide hyaluronique." },
  { id: 6, nom: 'Palette Glow Radiance', categorie: 'beaute', prix: 15000, badge: 'nouveau', stock: 5,
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=Palette+Glow', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Palette 12 teintes, pigmentation intense et fondu soyeux.' },
  { id: 7, nom: 'Eau de Parfum Lumière', categorie: 'parfums', prix: 22000, badge: 'tendance',
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Parfum+Lumi%C3%A8re', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Notes florales et boisées, tenue longue durée.' },
  { id: 8, nom: 'Eau de Parfum Aurore', categorie: 'parfums', prix: 19500, badge: null,
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Parfum+Aurore', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Fragrance fraîche et sucrée, parfaite au quotidien.' },
  { id: 9, nom: 'Sac Cabas Élégance', categorie: 'sacs', prix: 28000, badge: 'populaire',
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=Sac+%C3%89l%C3%A9gance', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Sac cabas en cuir vegan, grand format polyvalent.' },
  { id: 10, nom: 'Sac Bandoulière Nova', categorie: 'sacs', prix: 17000, badge: 'nouveau', stock: 2,
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=Sac+Nova', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Petit sac bandoulière, finitions dorées.' },
  { id: 11, nom: 'Collier Étoile Filante', categorie: 'bijoux', prix: 8000, badge: null,
    images: ['https://placehold.co/500x650/F4ECFB/9B6BC7?text=Collier+%C3%89toile', 'https://placehold.co/500x650/F4ECFB/9B6BC7?text=Vue+2'],
    description: 'Collier fin plaqué or, pendentif étoile.' },
  { id: 12, nom: 'Boucles Cristal Nova', categorie: 'bijoux', prix: 6500, badge: 'tendance',
    images: ['https://placehold.co/500x650/F4ECFB/9B6BC7?text=Boucles+Nova', 'https://placehold.co/500x650/F4ECFB/9B6BC7?text=Vue+2'],
    description: "Boucles d'oreilles serties de cristaux." },
  { id: 13, nom: 'Escarpins Satin Rose', categorie: 'chaussures-femmes', prix: 20000, badge: 'populaire',
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Escarpins+Rose', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Escarpins satinés talon fin, confort toute la soirée.' },
  { id: 14, nom: 'Sandales Dorées Glam', categorie: 'chaussures-femmes', prix: 16000, badge: 'nouveau',
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Sandales+Glam', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Sandales à brides dorées, look estival chic.' },
  { id: 15, nom: 'Derbies Cuir Classic', categorie: 'chaussures-hommes', prix: 27000, badge: null,
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=Derbies+Classic', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Derbies en cuir véritable, finition brillante.' },
  { id: 16, nom: 'Sneakers Urban Homme', categorie: 'chaussures-hommes', prix: 19000, badge: 'tendance', stock: 4,
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=Sneakers+Urban', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Baskets confortables, style urbain quotidien.' },
  { id: 17, nom: 'Ensemble Costume Prestige', categorie: 'ensembles-hommes', prix: 45000, badge: 'populaire',
    images: ['https://placehold.co/500x650/F4ECFB/9B6BC7?text=Costume+Prestige', 'https://placehold.co/500x650/F4ECFB/9B6BC7?text=Vue+2'],
    description: 'Costume 2 pièces, coupe ajustée, tissu haut de gamme.' },
  { id: 18, nom: 'Ensemble Casual Homme', categorie: 'ensembles-hommes', prix: 24000, badge: null,
    images: ['https://placehold.co/500x650/F4ECFB/9B6BC7?text=Casual+Homme', 'https://placehold.co/500x650/F4ECFB/9B6BC7?text=Vue+2'],
    description: 'Ensemble décontracté chic, parfait au quotidien.' },
  { id: 19, nom: 'Montre Classique Or Rose', categorie: 'accessoires', prix: 30000, badge: 'nouveau',
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Montre+Or+Rose', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Montre élégante bracelet acier finition or rose.' },
  { id: 20, nom: 'Lunettes Soleil Chic', categorie: 'accessoires', prix: 11000, badge: 'tendance',
    images: ['https://placehold.co/500x650/FDEBF3/D46BA3?text=Lunettes+Chic', 'https://placehold.co/500x650/FDEBF3/D46BA3?text=Vue+2'],
    description: 'Lunettes de soleil tendance, protection UV400.' },
  { id: 21, nom: 'Ordinateur Portable Pro 14"', categorie: 'tech', prix: 320000, badge: 'populaire', stock: 3,
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=Laptop+Pro', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Ordinateur portable performant, idéal travail et études.' },
  { id: 22, nom: 'Écouteurs Sans Fil Aura', categorie: 'tech', prix: 15000, badge: 'nouveau',
    images: ['https://placehold.co/500x650/FDF3E7/D4A030?text=%C3%89couteurs+Aura', 'https://placehold.co/500x650/FDF3E7/D4A030?text=Vue+2'],
    description: 'Écouteurs bluetooth, son clair, autonomie longue durée.' },
];

const LABELS_CATEGORIES = {
  robes: 'Robes', vetements: 'Vêtements', beaute: 'Beauté', parfums: 'Parfums',
  sacs: 'Sacs', bijoux: 'Bijoux', 'chaussures-femmes': 'Chaussures Femme',
  'chaussures-hommes': 'Chaussures Homme', 'ensembles-hommes': 'Ensembles Homme',
  accessoires: 'Accessoires', tech: 'Tech',
};

const LABELS_BADGES = { nouveau: 'Nouveau', populaire: 'Populaire', tendance: 'Tendance' };

let filtreActif = 'tout';
let rechercheActive = '';

function formaterPrix(prix) {
  return prix.toLocaleString('fr-FR') + ' FCFA';
}

// ==========================================================
// FILTRES + RECHERCHE
// ==========================================================
function rendreFiltres() {
  const conteneur = document.getElementById('filtres');
  const options = [{ valeur: 'tout', label: 'Tout' }, ...Object.entries(LABELS_CATEGORIES).map(([valeur, label]) => ({ valeur, label }))];

  conteneur.innerHTML = options
    .map((o) => `<button class="chip ${filtreActif === o.valeur ? 'actif' : ''}" data-filtre="${o.valeur}">${o.label}</button>`)
    .join('');

  conteneur.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtreActif = btn.dataset.filtre;
      rendreFiltres();
      rendreProduits();
    });
  });
}

function produitsVisibles() {
  let liste = filtreActif === 'tout' ? PRODUITS : PRODUITS.filter((p) => p.categorie === filtreActif);
  if (rechercheActive.trim()) {
    const q = rechercheActive.trim().toLowerCase();
    liste = liste.filter((p) => p.nom.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }
  return liste;
}

// ==========================================================
// RENDU PRODUITS (avec skeleton loading au démarrage)
// ==========================================================
function afficherSkeletons() {
  const conteneur = document.getElementById('grilleProduits');
  conteneur.innerHTML = Array.from({ length: 8 })
    .map(() => `
      <div class="skeleton-carte">
        <div class="skeleton-image"></div>
        <div class="skeleton-ligne"></div>
        <div class="skeleton-ligne courte"></div>
      </div>
    `)
    .join('');
}

function rendreProduits() {
  const conteneur = document.getElementById('grilleProduits');
  const aucun = document.getElementById('aucunResultat');
  const liste = produitsVisibles();

  aucun.hidden = liste.length > 0;

  conteneur.innerHTML = liste
    .map((p) => `
      <article class="carte-produit reveal visible" data-id="${p.id}">
        <div class="image-wrap">
          <img src="${p.images[0]}" alt="${p.nom}" loading="lazy" />
          ${p.images[1] ? `<img class="image-secondaire" src="${p.images[1]}" alt="${p.nom} - vue 2" loading="lazy" />` : ''}
          ${p.badge ? `<span class="badge-statut ${p.badge}">${LABELS_BADGES[p.badge]}</span>` : ''}
          <span class="badge">${LABELS_CATEGORIES[p.categorie]}</span>
        </div>
        <div class="infos">
          <h3>${p.nom}</h3>
          <p class="description">${p.description}</p>
          ${p.stock ? `
            <div class="stock-urgence">
              <span class="stock-texte">Il reste ${p.stock} exemplaire${p.stock > 1 ? 's' : ''} !</span>
              <div class="stock-barre"><div class="stock-barre-remplissage" style="width:${Math.min(p.stock * 15, 100)}%"></div></div>
            </div>` : ''}
          <div class="bas">
            <span class="prix">${formaterPrix(p.prix)}</span>
            <div class="bas-actions">
              <button class="btn-partager" data-id="${p.id}" title="Partager ce produit">🔗</button>
              <button class="btn-commander" data-id="${p.id}">Commander</button>
            </div>
          </div>
        </div>
      </article>
    `)
    .join('');

  // Clic sur la carte (hors boutons) -> ouvre le détail
  conteneur.querySelectorAll('.carte-produit').forEach((carte) => {
    carte.addEventListener('click', (e) => {
      if (e.target.closest('.btn-commander') || e.target.closest('.btn-partager')) return;
      ouvrirModalProduit(Number(carte.dataset.id));
    });
  });

  conteneur.querySelectorAll('.btn-commander').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      commanderProduit(Number(btn.dataset.id), btn);
    });
  });

  conteneur.querySelectorAll('.btn-partager').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      partagerProduit(Number(btn.dataset.id));
    });
  });
}

function commanderProduit(id, btnEl) {
  const p = PRODUITS.find((x) => x.id === id);
  const message = `Bonjour ${NOM_BOUTIQUE} 👋, je souhaite commander :\n\n🛍️ ${p.nom}\n💰 ${formaterPrix(p.prix)}\n\nMerci de me confirmer la disponibilité !`;
  ouvrirWhatsapp(message);

  if (btnEl) {
    const texteOriginal = btnEl.textContent;
    btnEl.textContent = '✓ Envoyé';
    btnEl.classList.add('confirme');
    setTimeout(() => {
      btnEl.textContent = texteOriginal;
      btnEl.classList.remove('confirme');
    }, 1800);
  }
}

// ==========================================================
// PARTAGE DE PRODUIT (lien externe, sans backend)
// ==========================================================
function lienProduit(id) {
  const url = new URL(window.location.href);
  url.search = `?produit=${id}`;
  url.hash = 'boutique';
  return url.toString();
}

async function partagerProduit(id) {
  const p = PRODUITS.find((x) => x.id === id);
  const lien = lienProduit(id);
  const texte = `Regarde ce produit chez ${NOM_BOUTIQUE} : ${p.nom} — ${formaterPrix(p.prix)}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: p.nom, text: texte, url: lien });
      return;
    } catch (err) {
      // annulé par l'utilisateur, on ne fait rien
      return;
    }
  }

  try {
    await navigator.clipboard.writeText(lien);
    afficherToast('🔗 Lien copié ! Partage-le où tu veux.');
  } catch (err) {
    afficherToast(lien);
  }
}

function afficherToast(texte) {
  const toast = document.getElementById('toast');
  toast.textContent = texte;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 2800);
}

// ==========================================================
// MODAL DÉTAIL PRODUIT
// ==========================================================
const overlayModal = document.getElementById('overlayModal');
const modalProduit = document.getElementById('modalProduit');

function ouvrirModalProduit(id) {
  const p = PRODUITS.find((x) => x.id === id);
  if (!p) return;

  const noteMoyenne = calculerNoteMoyenne();

  modalProduit.querySelector('.modal-contenu').innerHTML = `
    <div class="modal-galerie">
      <img class="modal-image-principale" id="modalImagePrincipale" src="${p.images[0]}" alt="${p.nom}" />
      <div class="modal-miniatures">
        ${p.images.map((img, i) => `<img src="${img}" class="${i === 0 ? 'actif' : ''}" data-src="${img}" alt="Vue ${i + 1}" />`).join('')}
      </div>
    </div>
    <div class="modal-infos">
      ${p.badge ? `<span class="badge-statut ${p.badge}" style="position:static;display:inline-block;margin-bottom:10px;">${LABELS_BADGES[p.badge]}</span>` : ''}
      <h2>${p.nom}</h2>
      <span class="prix">${formaterPrix(p.prix)}</span>
      <p class="modal-note">★ ${noteMoyenne.moyenne} · ${noteMoyenne.total} avis clientes</p>
      <p class="description-longue">${p.description} Article disponible en stock limité, commande rapide via WhatsApp avec confirmation immédiate.</p>
      ${p.stock ? `<div class="stock-urgence"><span class="stock-texte">Il reste ${p.stock} exemplaire${p.stock > 1 ? 's' : ''} !</span><div class="stock-barre"><div class="stock-barre-remplissage" style="width:${Math.min(p.stock * 15, 100)}%"></div></div></div>` : ''}
      <div class="modal-actions">
        <button class="btn-commander" id="btnCommanderModal">Commander sur WhatsApp 💬</button>
        <button class="btn-partager" id="btnPartagerModal">🔗 Partager</button>
      </div>
    </div>
  `;

  modalProduit.querySelector('#btnCommanderModal').addEventListener('click', (e) => commanderProduit(p.id, e.target));
  modalProduit.querySelector('#btnPartagerModal').addEventListener('click', () => partagerProduit(p.id));

  modalProduit.querySelectorAll('.modal-miniatures img').forEach((mini) => {
    mini.addEventListener('click', () => {
      document.getElementById('modalImagePrincipale').src = mini.dataset.src;
      modalProduit.querySelectorAll('.modal-miniatures img').forEach((m) => m.classList.remove('actif'));
      mini.classList.add('actif');
    });
  });

  document.getElementById('modalImagePrincipale').addEventListener('click', (e) => ouvrirLightbox(e.target.src));

  overlayModal.classList.add('ouvert');
  document.body.style.overflow = 'hidden';

  // Met à jour l'URL pour un lien partageable via la barre d'adresse aussi
  const url = new URL(window.location.href);
  url.search = `?produit=${id}`;
  window.history.replaceState({}, '', url);
}

function fermerModalProduit() {
  overlayModal.classList.remove('ouvert');
  document.body.style.overflow = '';
  const url = new URL(window.location.href);
  url.search = '';
  window.history.replaceState({}, '', url);
}

document.getElementById('fermerModal').addEventListener('click', fermerModalProduit);
overlayModal.addEventListener('click', (e) => { if (e.target === overlayModal) fermerModalProduit(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fermerModalProduit(); fermerLightbox(); } });

// ==========================================================
// LIGHTBOX ZOOM IMAGE
// ==========================================================
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<img id="lightboxImg" src="" alt="" />';
document.body.appendChild(lightbox);

function ouvrirLightbox(src) {
  document.getElementById('lightboxImg').src = src;
  lightbox.classList.add('ouvert');
}
function fermerLightbox() { lightbox.classList.remove('ouvert'); }
lightbox.addEventListener('click', fermerLightbox);

// ==========================================================
// LIEN PARTAGÉ -> OUVRE LE PRODUIT AUTOMATIQUEMENT
// ==========================================================
function verifierLienProduitAuLancement() {
  const params = new URLSearchParams(window.location.search);
  const idProduit = params.get('produit');
  if (idProduit) {
    setTimeout(() => ouvrirModalProduit(Number(idProduit)), 400);
  }
}

// ==========================================================
// FORMULAIRE DE COMMANDE + CONFETTIS
// ==========================================================
document.getElementById('formCommande').addEventListener('submit', (e) => {
  e.preventDefault();

  const nom = document.getElementById('nom').value.trim();
  const telephone = document.getElementById('telephone').value.trim();
  const produit = document.getElementById('produit').value.trim();
  const ville = document.getElementById('ville').value.trim();
  const message = document.getElementById('messageForm').value.trim();

  if (!nom || !telephone || !produit) return;

  const texte = [
    `Bonjour ${NOM_BOUTIQUE} 👋, je souhaite passer une commande :`, '',
    `👤 Nom : ${nom}`, `📞 Téléphone : ${telephone}`, `🛍️ Produit souhaité : ${produit}`,
    ville ? `📍 Ville : ${ville}` : '', message ? `📝 Message : ${message}` : '',
  ].filter(Boolean).join('\n');

  ouvrirWhatsapp(texte);
  declencherConfettis();

  const confirmation = document.getElementById('confirmationCommande');
  confirmation.hidden = false;
  setTimeout(() => (confirmation.hidden = true), 4000);

  e.target.reset();
});

function declencherConfettis() {
  const couleurs = ['#FF5FA2', '#E3A854', '#B98BE0', '#6FCF97'];
  const btn = document.getElementById('btnEnvoyer');
  const rect = btn.getBoundingClientRect();

  for (let i = 0; i < 24; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = rect.left + rect.width / 2 + (Math.random() * 120 - 60) + 'px';
    piece.style.top = rect.top + 'px';
    piece.style.background = couleurs[Math.floor(Math.random() * couleurs.length)];
    piece.style.animationDelay = Math.random() * 0.2 + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2000);
  }
}

// ==========================================================
// AVIS CLIENTES
// ==========================================================
let AVIS = [
  { nom: 'Sandra E.', note: 5, commentaire: 'Commande reçue en 2 jours, qualité au top ! Je recommande les yeux fermés.', date: 'Il y a 2 jours' },
  { nom: 'Marielle T.', note: 5, commentaire: 'Le sérum est incroyable, ma peau a totalement changé en 3 semaines.', date: 'Il y a 1 semaine' },
  { nom: 'Aïcha B.', note: 4, commentaire: 'Très joli collier, exactement comme sur les photos. Livraison rapide.', date: 'Il y a 2 semaines' },
];

let noteChoisie = 5;

function calculerNoteMoyenne() {
  const total = AVIS.length;
  const somme = AVIS.reduce((acc, a) => acc + a.note, 0);
  const moyenne = total ? (somme / total).toFixed(1) : '0.0';
  return { moyenne, total };
}

function rendreNoteGlobale() {
  const { moyenne, total } = calculerNoteMoyenne();
  document.getElementById('noteGlobale').innerHTML = `<span class="valeur">★ ${moyenne}</span> — ${total} avis clientes`;
}

function rendreAvis() {
  const conteneur = document.getElementById('listeAvis');
  conteneur.innerHTML = AVIS.map((a) => `
    <div class="carte-avis">
      <div class="haut"><span class="nom">${a.nom}</span><span class="date">${a.date}</span></div>
      <div class="etoiles">${[1,2,3,4,5].map((n) => `<span class="${n <= a.note ? 'pleine' : ''}">★</span>`).join('')}</div>
      <p>${a.commentaire}</p>
    </div>
  `).join('');
  rendreNoteGlobale();
}

function rendreChoixEtoiles() {
  const conteneur = document.getElementById('choixEtoiles');
  conteneur.innerHTML = [1,2,3,4,5].map((n) => `<span class="etoile-choix ${n <= noteChoisie ? 'pleine' : ''}" data-note="${n}">★</span>`).join('');
  conteneur.querySelectorAll('.etoile-choix').forEach((el) => {
    el.addEventListener('click', () => { noteChoisie = Number(el.dataset.note); rendreChoixEtoiles(); });
  });
}

document.getElementById('formAvis').addEventListener('submit', (e) => {
  e.preventDefault();
  const nom = document.getElementById('nomAvis').value.trim();
  const commentaire = document.getElementById('commentaireAvis').value.trim();
  if (!nom || !commentaire) return;

  AVIS.unshift({ nom, note: noteChoisie, commentaire, date: "À l'instant" });
  rendreAvis();
  e.target.reset();
  noteChoisie = 5;
  rendreChoixEtoiles();
});

// ==========================================================
// RECHERCHE INSTANTANÉE
// ==========================================================
document.getElementById('recherche').addEventListener('input', (e) => {
  rechercheActive = e.target.value;
  rendreProduits();
});

// ==========================================================
// MENU MOBILE
// ==========================================================
const burgerBtn = document.getElementById('burgerBtn');
const menuLiens = document.getElementById('menuLiens');
burgerBtn.addEventListener('click', () => { burgerBtn.classList.toggle('actif'); menuLiens.classList.toggle('ouvert'); });
menuLiens.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { burgerBtn.classList.remove('actif'); menuLiens.classList.remove('ouvert'); }));

// ==========================================================
// ANIMATIONS AU SCROLL (Intersection Observer)
// ==========================================================
function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  elements.forEach((el) => observer.observe(el));
}

// ==========================================================
// PARTICULES SCINTILLANTES (hero)
// ==========================================================
function genererParticules() {
  const conteneur = document.getElementById('particules');
  const symboles = ['✨', '⋆', '·'];
  setInterval(() => {
    if (document.hidden) return;
    const p = document.createElement('span');
    p.className = 'particule';
    p.textContent = symboles[Math.floor(Math.random() * symboles.length)];
    p.style.left = Math.random() * 100 + '%';
    p.style.fontSize = (Math.random() * 0.8 + 0.6) + 'rem';
    p.style.color = Math.random() > 0.5 ? '#FF5FA2' : '#E3A854';
    p.style.animationDuration = (Math.random() * 4 + 5) + 's';
    conteneur.appendChild(p);
    setTimeout(() => p.remove(), 9000);
  }, 700);
}

// ==========================================================
// PARALLAX HERO
// ==========================================================
function initParallax() {
  const aurora = document.getElementById('aurora');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    aurora.style.transform = `translateY(${y * 0.25}px) rotate(${y * 0.02}deg)`;
  }, { passive: true });
}

// ==========================================================
// MOTS ROTATIFS DANS LE HERO
// ==========================================================
function initMotsRotatifs() {
  const mots = ['Robes', 'Parfums', 'Sacs', 'Bijoux', 'Chaussures', 'Beauté', 'Accessoires'];
  let index = 0;
  const el = document.getElementById('motRotatif');
  setInterval(() => {
    el.classList.add('transition');
    setTimeout(() => {
      index = (index + 1) % mots.length;
      el.textContent = mots[index];
      el.classList.remove('transition');
    }, 350);
  }, 2200);
}

// ==========================================================
// COMPTEURS ANIMÉS
// ==========================================================
function initCompteurs() {
  const stats = document.querySelectorAll('.stat-chiffre');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const cible = Number(el.dataset.cible);
      const decimal = el.dataset.decimal;
      const duree = 1400;
      const debut = performance.now();

      function step(now) {
        const progression = Math.min((now - debut) / duree, 1);
        const valeur = progression * cible;
        el.textContent = decimal ? (progression * (cible + Number('0.' + decimal))).toFixed(1) : Math.floor(valeur);
        if (progression < 1) requestAnimationFrame(step);
        else el.textContent = decimal ? cible + '.' + decimal : cible;
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  stats.forEach((el) => observer.observe(el));
}

// ==========================================================
// INITIALISATION GÉNÉRALE
// ==========================================================
document.getElementById('anneeActuelle').textContent = new Date().getFullYear();

afficherSkeletons();
rendreFiltres();
setTimeout(() => { rendreProduits(); initReveal(); }, 450); // léger délai pour l'effet skeleton

rendreAvis();
rendreChoixEtoiles();
genererParticules();
initParallax();
initMotsRotatifs();
initCompteurs();
initReveal();
verifierLienProduitAuLancement();
