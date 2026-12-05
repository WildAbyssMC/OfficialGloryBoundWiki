const WEAPON_CLASSES = {
    gladiator: { name: 'Gladiator', weaponType: 'Sword and Shield' },
    lancer: { name: 'Lancer', weaponType: 'Spear' },
    archer: { name: 'Archer', weaponType: 'Bow' },
    berserker: { name: 'Berserker', weaponType: 'Greatsword' }
};

const WEAPON_RARITY_ORDER = [
    'Divine',
    'Cursed',
    'Mythic',
    'Legendary',
    'Epic',
    'Rare',
    'Uncommon',
    'Common'
];

const WEAPON_CATALOG = [
    ['gladiator', 'Mythic', 'daemon-gladius', 'Daemon Gladius'],
    ['gladiator', 'Mythic', 'moonlit-gladius', 'Moonlit Gladius'],
    ['gladiator', 'Divine', 'empyrean-leaf-blade', 'Empyrean Leaf Blade', true],
    ['gladiator', 'Legendary', 'gladius-of-triumph', 'Gladius of Triumph'],
    ['gladiator', 'Legendary', 'vulcans-forgeblade', "Vulcan's Forgeblade"],
    ['gladiator', 'Legendary', 'bellator-gladius', 'Bellator Gladius', true],
    ['gladiator', 'Epic', 'obsidian-gladius', 'Obsidian Gladius'],
    ['gladiator', 'Epic', 'praetorian-gladius', 'Praetorian Gladius'],
    ['gladiator', 'Epic', 'anubis-khopesh', 'Anubis Khopesh'],
    ['gladiator', 'Rare', 'legion-gladius', 'Legion Gladius'],
    ['gladiator', 'Rare', 'centurion-gladius', 'Centurion Gladius'],
    ['gladiator', 'Rare', 'naumachia-gladius', 'Naumachia Gladius'],
    ['gladiator', 'Uncommon', 'auxilia-gladius', 'Auxilia Gladius'],
    ['gladiator', 'Uncommon', 'thracian-sica', 'Thracian Sica'],
    ['gladiator', 'Common', 'rusty-gladius', 'Rusty Gladius'],
    ['gladiator', 'Common', 'ludus-gladius', 'Ludus Gladius'],
    ['gladiator', 'Divine', 'caelifer-broadsword', 'Caelifer Broadsword'],
    ['gladiator', 'Cursed', 'imperators-verdict', "Imperator's Verdict"],
    ['gladiator', 'Cursed', 'the-consuls-vow', "The Consul's Vow"],

    ['lancer', 'Mythic', 'phlegethon-hasta', 'Phlegethon Hasta'],
    ['lancer', 'Mythic', 'moonbeam-hasta', 'Moonbeam Hasta'],
    ['lancer', 'Divine', 'empyrean-feather-spear', 'Empyrean Feather Spear', true],
    ['lancer', 'Legendary', 'triumphal-lancea', 'Triumphal Lancea'],
    ['lancer', 'Legendary', 'vulcans-pike', "Vulcan's Pike"],
    ['lancer', 'Legendary', 'bellator-hasta', 'Bellator Hasta', true],
    ['lancer', 'Epic', 'pilum-of-mars', 'Pilum of Mars'],
    ['lancer', 'Epic', 'draco-spear', 'Draco Spear'],
    ['lancer', 'Epic', 'jackal-hasta', 'Jackal Hasta'],
    ['lancer', 'Rare', 'hoplite-spear', 'Hoplite Spear'],
    ['lancer', 'Rare', 'legion-pilum', 'Legion Pilum'],
    ['lancer', 'Rare', 'naumachia-harpoon', 'Naumachia Harpoon'],
    ['lancer', 'Uncommon', 'auxilia-hasta', 'Auxilia Hasta'],
    ['lancer', 'Uncommon', 'thracian-rhomphaia', 'Thracian Rhomphaia'],
    ['lancer', 'Common', 'hunters-spear', "Hunter's Spear"],
    ['lancer', 'Common', 'ludus-hasta', 'Ludus Hasta'],
    ['lancer', 'Divine', 'caelifer-column-spear', 'Caelifer Column Spear'],
    ['lancer', 'Cursed', 'wrath-of-mars', 'Wrath of Mars'],
    ['lancer', 'Cursed', 'the-last-charge', 'The Last Charge'],

    ['archer', 'Mythic', 'crescent-of-luna', 'Crescent of Luna'],
    ['archer', 'Divine', 'empyrean-recurve', 'Empyrean Recurve', true],
    ['archer', 'Legendary', 'bow-of-apollo', 'Bow of Apollo'],
    ['archer', 'Legendary', 'vulcans-forge-bow', "Vulcan's Forge Bow"],
    ['archer', 'Legendary', 'bellator-bow', 'Bellator Bow', true],
    ['archer', 'Epic', 'bow-of-diana', 'Bow of Diana'],
    ['archer', 'Epic', 'aquila-bow', 'Aquila Bow'],
    ['archer', 'Epic', 'horus-bow', 'Horus Bow'],
    ['archer', 'Rare', 'scythian-composite-bow', 'Scythian Composite Bow'],
    ['archer', 'Rare', 'scythian-gold-bow', 'Scythian Gold Bow'],
    ['archer', 'Rare', 'naumachia-bow', 'Naumachia Bow'],
    ['archer', 'Uncommon', 'auxilia-bow', 'Auxilia Bow'],
    ['archer', 'Uncommon', 'thracian-horn-bow', 'Thracian Horn Bow'],
    ['archer', 'Common', 'hunters-bow', "Hunter's Bow"],
    ['archer', 'Common', 'ludus-longbow', 'Ludus Longbow'],
    ['archer', 'Divine', 'caelifer-horn-bow', 'Caelifer Horn Bow'],
    ['archer', 'Cursed', 'eagle-of-jove', 'Eagle of Jove'],
    ['archer', 'Cursed', 'alectos-coil', "Alecto's Coil", true],
    ['archer', 'Cursed', 'bow-of-the-gods-below', 'Bow of the Gods Below'],
    ['archer', 'Mythic', 'bow-of-tartarus', 'Bow of Tartarus'],

    ['berserker', 'Mythic', 'nightfall', 'Nightfall'],
    ['berserker', 'Mythic', 'oath-of-the-styx', 'Oath of the Styx'],
    ['berserker', 'Cursed', 'megaeras-grudge', "Megaera's Grudge", true],
    ['berserker', 'Legendary', 'vulcans-edge', "Vulcan's Edge"],
    ['berserker', 'Legendary', 'wings-of-victoria', 'Wings of Victoria'],
    ['berserker', 'Legendary', 'bellator-greatsword', 'Bellator Greatsword', true],
    ['berserker', 'Epic', 'fang-of-sobek', 'Fang of Sobek'],
    ['berserker', 'Epic', 'vine-of-bacchus', 'Vine of Bacchus'],
    ['berserker', 'Rare', 'tide-cleaver', 'Tide Cleaver'],
    ['berserker', 'Rare', 'frost-of-boreas', 'Frost of Boreas'],
    ['berserker', 'Rare', 'thracian-greatsword', 'Thracian Greatsword'],
    ['berserker', 'Common', 'rusty-greatsword', 'Rusty Greatsword'],
    ['berserker', 'Divine', 'caelifer-slab-greatsword', 'Caelifer Slab Greatsword'],
    ['berserker', 'Cursed', 'toll-of-the-shades', 'Toll of the Shades'],
    ['berserker', 'Cursed', 'the-colossus', 'The Colossus']
];

window.initializeWeaponGallery = function (url, gallery) {
    const classId = new URL(url, window.location.href).searchParams.get('class');
    const weaponClass = WEAPON_CLASSES[classId];

    if (!weaponClass) {
        gallery.textContent = 'This weapon class could not be found.';
        return;
    }

    const weapons = WEAPON_CATALOG.filter(([id]) => id === classId);
    const page = gallery.closest('.weapon-gallery-page');
    page.querySelector('[data-weapon-class-name]').textContent = weaponClass.name;
    gallery.replaceChildren();

    const heading = document.createElement('header');
    heading.className = 'wiki-header';
    const title = document.createElement('h1');
    title.className = 'wiki-title';
    title.textContent = `${weaponClass.name} Weapons`;
    const lead = document.createElement('p');
    lead.className = 'wiki-lead';
    lead.textContent = `${weapons.length} unique weapon cards, sorted by rarity.`;
    heading.append(title, lead);
    gallery.appendChild(heading);

    const form = document.createElement('form');
    form.className = 'weapon-gallery-controls';
    form.setAttribute('role', 'search');
    const input = document.createElement('input');
    input.type = 'search';
    input.id = 'weapon-search';
    input.name = 'weapon';
    input.placeholder = 'Search weapon names';
    input.setAttribute('aria-label', 'Search weapon names');
    const button = document.createElement('button');
    button.type = 'submit';
    button.textContent = 'Search';
    form.append(input, button);
    gallery.appendChild(form);

    const status = document.createElement('p');
    status.className = 'weapon-gallery-status';
    status.setAttribute('aria-live', 'polite');
    gallery.appendChild(status);

    const results = document.createElement('div');
    results.className = 'weapon-gallery-results';
    gallery.appendChild(results);

    const cards = [];
    for (const rarity of WEAPON_RARITY_ORDER) {
        const rarityWeapons = weapons.filter(([, tier]) => tier === rarity);
        if (rarityWeapons.length === 0) continue;

        const section = document.createElement('section');
        section.className = 'weapon-rarity-section';
        const rarityHeading = document.createElement('h2');
        rarityHeading.className = 'wiki-section-title';
        rarityHeading.textContent = rarity;
        const grid = document.createElement('div');
        grid.className = 'weapon-gallery-grid';

        for (const [, tier, imageName, name, isScreenshot] of rarityWeapons) {
            const card = document.createElement('article');
            card.className = 'weapon-gallery-card';
            if (isScreenshot) card.classList.add('weapon-gallery-card-screenshot');
            card.dataset.weaponName = name.toLocaleLowerCase();

            const image = document.createElement('img');
            image.src = `images/weapons/${imageName}.${isScreenshot ? 'png' : 'jpg'}`;
            image.alt = isScreenshot
                ? `${tier} ${name}, ${weaponClass.name} ${weaponClass.weaponType} weapon card`
                : `${tier} ${name}, ${weaponClass.name} ${weaponClass.weaponType}`;
            image.loading = 'lazy';
            image.decoding = 'async';

            card.appendChild(image);
            if (isScreenshot) {
                grid.appendChild(card);
                cards.push(card);
                continue;
            }

            const caption = document.createElement('div');
            caption.className = 'weapon-gallery-caption';
            const rarityLabel = document.createElement('p');
            rarityLabel.className = 'weapon-gallery-rarity';
            rarityLabel.textContent = tier;
            const weaponName = document.createElement('h3');
            weaponName.textContent = name;
            caption.append(rarityLabel, weaponName);
            card.appendChild(caption);
            grid.appendChild(card);
            cards.push(card);
        }

        section.append(rarityHeading, grid);
        results.appendChild(section);
    }

    const empty = document.createElement('p');
    empty.className = 'weapon-gallery-empty';
    empty.textContent = 'No weapons match that name.';
    empty.hidden = true;
    results.appendChild(empty);

    const applySearch = () => {
        const query = input.value.trim().toLocaleLowerCase();
        let visibleCount = 0;

        for (const card of cards) {
            const matches = card.dataset.weaponName.includes(query);
            card.hidden = !matches;
            if (matches) visibleCount++;
        }

        for (const section of results.querySelectorAll('.weapon-rarity-section')) {
            section.hidden = !section.querySelector('.weapon-gallery-card:not([hidden])');
        }

        empty.hidden = visibleCount > 0;
        status.textContent = query
            ? `Showing ${visibleCount} of ${weapons.length} weapons matching "${input.value.trim()}".`
            : `Showing all ${weapons.length} weapons.`;
    };

    input.addEventListener('input', applySearch);
    form.addEventListener('submit', event => {
        event.preventDefault();
        applySearch();
    });
    applySearch();
};
