const CAT=[
['animaux','🐾','Animaux','Animals'],
['fruits','🍓','Fruits et légumes','Fruit & vegetables'],
['transport','🚀','Transports','Transport'],
['pays','🌍','Pays et drapeaux','Countries & flags'],
['liban','🇱🇧','Découverte du Liban','Discover Lebanon'],
['france','🇫🇷','Découverte de la France','Discover France'],
['science','🪐','Sciences et espace','Science & space'],
['contes','📚','Contes et légendes','Tales & legends'],
['sport','⚽','Sports','Sports'],
['musique','🎵','Musique','Music'],
['math','🔢','Mathématiques','Mathematics'],
['objets','🧸','Objets du quotidien','Everyday objects'],
['libanais','🗣️','Parler libanais','Speak Lebanese']
];
// Each line is a curated level; entries are French~English~illustration.
const BANK={
animaux:[
"chat~cat~🐱|chien~dog~🐶|lion~lion~🦁|ours~bear~🐻|loup~wolf~🐺|rat~rat~🐀|poule~hen~🐔|lapin~rabbit~🐰|singe~monkey~🐵|âne~donkey~🫏",
"girafe~giraffe~🦒|zèbre~zebra~🦓|éléphant~elephant~🐘|dauphin~dolphin~🐬|tortue~turtle~🐢|renard~fox~🦊|hibou~owl~🦉|papillon~butterfly~🦋|grenouille~frog~🐸|kangourou~kangaroo~🦘",
"ornithorynque~platypus~🦆|caméléon~chameleon~🦎|hippopotame~hippopotamus~🦛|rhinocéros~rhinoceros~🦏|chimpanzé~chimpanzee~🐒|étoile de mer~starfish~⭐|chauve-souris~bat~🦇|mille-pattes~centipede~🐛|perroquet~parrot~🦜|ours polaire~polar bear~🐻‍❄️"],
fruits:[
"pomme~apple~🍎|poire~pear~🍐|kiwi~kiwi~🥝|raisin~grape~🍇|citron~lemon~🍋|melon~melon~🍈|fraise~strawberry~🍓|pêche~peach~🍑|olive~olive~🫒|noix~walnut~🌰",
"banane~banana~🍌|orange~orange~🍊|carotte~carrot~🥕|tomate~tomato~🍅|ananas~pineapple~🍍|cerise~cherry~🍒|pastèque~watermelon~🍉|avocat~avocado~🥑|brocoli~broccoli~🥦|concombre~cucumber~🥒",
"pomme de terre~potato~🥔|chou-fleur~cauliflower~🥦|fruit du dragon~dragon fruit~🐉|champignon~mushroom~🍄|clémentine~clementine~🍊|framboise~raspberry~🫐|aubergine~eggplant~🍆|grenade~pomegranate~🔴|patate douce~sweet potato~🍠|haricot vert~green bean~🫛"],
transport:[
"bus~bus~🚌|auto~car~🚗|vélo~bicycle~🚲|train~train~🚆|moto~motorbike~🏍️|avion~plane~✈️|taxi~taxi~🚕|tram~tram~🚊|luge~sled~🛷|barque~boat~🛶",
"bateau~ship~🚢|fusée~rocket~🚀|tracteur~tractor~🚜|camion~truck~🚚|métro~subway~🚇|péniche~barge~🛥️|voilier~sailboat~⛵|scooter~scooter~🛵|ambulance~ambulance~🚑|trottinette~kick scooter~🛴",
"hélicoptère~helicopter~🚁|montgolfière~hot air balloon~🎈|sous-marin~submarine~🌊|camion de pompiers~fire engine~🚒|train à grande vitesse~high speed train~🚄|téléphérique~cable car~🚡|porte-avions~aircraft carrier~🚢|navette spatiale~space shuttle~🚀|locomotive~locomotive~🚂|vélo électrique~electric bicycle~🚲"],
pays:[
"France~France~🇫🇷|Liban~Lebanon~🇱🇧|Canada~Canada~🇨🇦|Italie~Italy~🇮🇹|Chine~China~🇨🇳|Japon~Japan~🇯🇵|Inde~India~🇮🇳|Grèce~Greece~🇬🇷|Maroc~Morocco~🇲🇦|Suisse~Switzerland~🇨🇭",
"Espagne~Spain~🇪🇸|Allemagne~Germany~🇩🇪|Belgique~Belgium~🇧🇪|Portugal~Portugal~🇵🇹|Mexique~Mexico~🇲🇽|Brésil~Brazil~🇧🇷|Egypte~Egypt~🇪🇬|Norvège~Norway~🇳🇴|Turquie~Turkey~🇹🇷|Australie~Australia~🇦🇺",
"Nouvelle-Zélande~New Zealand~🇳🇿|Afrique du Sud~South Africa~🇿🇦|Corée du Sud~South Korea~🇰🇷|Royaume-Uni~United Kingdom~🇬🇧|États-Unis~United States~🇺🇸|Argentine~Argentina~🇦🇷|Philippines~Philippines~🇵🇭|Indonésie~Indonesia~🇮🇩|Madagascar~Madagascar~🇲🇬|Côte d’Ivoire~Ivory Coast~🇨🇮"],
liban:[
"cèdre~cedar~🌲|Beyrouth~Beirut~🏙️|Byblos~Byblos~🏛️|Tyr~Tyre~⚓|Anfeh~Anfeh~🌊|Koura~Koura~🫒|Kelhat~Kelhat~🏡|houmous~hummus~🫘|zaatar~zaatar~🌿|taboulé~tabbouleh~🥗",
"Tripoli~Tripoli~🏰|Baalbek~Baalbek~🏛️|Sidon~Sidon~🏰|Batroun~Batroun~🌊|Jeita~Jeita~🪨|Harissa~Harissa~⛪|Ehden~Ehden~🌳|manouché~manoushe~🫓|labné~labneh~🥣|baklava~baklava~🍯",
"alphabet phénicien~Phoenician alphabet~🔠|grotte de Jeita~Jeita grotto~🪨|temples de Baalbek~Baalbek temples~🏛️|vallée de la Qadisha~Qadisha valley~⛰️|cèdres de Dieu~Cedars of God~🌲|rocher des Pigeons~Pigeon Rocks~🌊|château de la mer~Sea Castle~🏰|port de Byblos~Byblos harbour~⚓|mont Liban~Mount Lebanon~⛰️|place des Martyrs~Martyrs Square~🏙️"],
france:[
"Paris~Paris~🗼|Lyon~Lyon~🏙️|Nice~Nice~🌴|Lille~Lille~🏙️|Seine~Seine~🌉|Loire~Loire~🏞️|Louvre~Louvre~🖼️|crêpe~crepe~🥞|Alpes~Alps~⛰️|pain~bread~🥖",
"Marseille~Marseille~⚓|Bordeaux~Bordeaux~🏙️|Toulouse~Toulouse~🏙️|Versailles~Versailles~🏰|Bretagne~Brittany~🌊|Normandie~Normandy~🍎|Alsace~Alsace~🏘️|croissant~croissant~🥐|mont Blanc~Mont Blanc~🏔️|Provence~Provence~🌻",
"tour Eiffel~Eiffel Tower~🗼|arc de Triomphe~Arc de Triomphe~🏛️|mont Saint-Michel~Mont Saint-Michel~🏰|château de Chambord~Chambord Castle~🏰|Notre-Dame de Paris~Notre Dame of Paris~⛪|musée du Louvre~Louvre Museum~🖼️|pont du Gard~Pont du Gard~🌉|palais de Versailles~Palace of Versailles~👑|côte d’Azur~French Riviera~🏖️|grotte de Lascaux~Lascaux cave~🪨"],
science:[
"lune~moon~🌙|terre~Earth~🌍|soleil~sun~☀️|mars~Mars~🔴|eau~water~💧|feu~fire~🔥|vent~wind~💨|neige~snow~❄️|glace~ice~🧊|étoile~star~⭐",
"planète~planet~🪐|comète~comet~☄️|Jupiter~Jupiter~🪐|Saturne~Saturn~🪐|Mercure~Mercury~☿️|Vénus~Venus~🌕|volcan~volcano~🌋|aimant~magnet~🧲|cristal~crystal~💎|squelette~skeleton~🦴",
"constellation~constellation~🌌|système solaire~solar system~☀️|voie lactée~Milky Way~🌌|éclipse solaire~solar eclipse~🌘|astronaute~astronaut~🧑‍🚀|microscope~microscope~🔬|télescope~telescope~🔭|cycle de l’eau~water cycle~💧|arc-en-ciel~rainbow~🌈|gravitation~gravity~🍎"],
contes:[
"fée~fairy~🧚|roi~king~👑|ogre~ogre~👹|lutin~elf~🧝|géant~giant~🗻|dragon~dragon~🐉|génie~genie~🧞|pirate~pirate~🏴‍☠️|sirène~mermaid~🧜‍♀️|loup~wolf~🐺",
"Aladin~Aladdin~🪔|Simbad~Sinbad~⛵|Ali Baba~Ali Baba~💎|licorne~unicorn~🦄|château~castle~🏰|trésor~treasure~💰|princesse~princess~👸|chevalier~knight~⚔️|sorcier~wizard~🧙|Cendrillon~Cinderella~👠",
"tapis volant~flying carpet~🪄|lampe magique~magic lamp~🪔|petit poucet~Tom Thumb~👣|petit chaperon rouge~Little Red Riding Hood~🧺|belle au bois dormant~Sleeping Beauty~🏰|chemin secret~secret path~🌲|coffre au trésor~treasure chest~💎|les trois petits cochons~the three little pigs~🐷|haricot magique~magic bean~🫘|royaume enchanté~enchanted kingdom~✨"],
sport:[
"foot~football~⚽|ski~ski~⛷️|judo~judo~🥋|golf~golf~⛳|vélo~cycling~🚲|boxe~boxing~🥊|surf~surfing~🏄|danse~dance~💃|course~running~🏃|nage~swimming~🏊",
"tennis~tennis~🎾|basket~basketball~🏀|rugby~rugby~🏉|escrime~fencing~🤺|patinage~skating~⛸️|karaté~karate~🥋|hockey~hockey~🏒|volley~volleyball~🏐|handball~handball~🤾|aviron~rowing~🚣",
"gymnastique~gymnastics~🤸|badminton~badminton~🏸|tennis de table~table tennis~🏓|tir à l’arc~archery~🏹|saut en hauteur~high jump~🏃|course de relais~relay race~🏃|ski de fond~cross country skiing~🎿|équitation~horse riding~🏇|plongée sous-marine~scuba diving~🤿|jeux olympiques~Olympic Games~🏅"],
musique:[
"note~note~🎵|chant~song~🎤|piano~piano~🎹|flûte~flute~🪈|harpe~harp~🎶|oud~oud~🪕|solo~solo~🎤|duo~duet~👥|do~do~🎼|mi~mi~🎼",
"guitare~guitar~🎸|violon~violin~🎻|tambour~drum~🥁|cloche~bell~🔔|trompette~trumpet~🎺|saxophone~saxophone~🎷|chanson~song~🎤|rythme~rhythm~🥁|chorale~choir~🎶|concert~concert~🎫",
"accordéon~accordion~🪗|violoncelle~cello~🎻|contrebasse~double bass~🎻|chef d’orchestre~conductor~🎼|clé de sol~treble clef~🎼|instrument à vent~wind instrument~🎺|note de musique~musical note~🎵|piano à queue~grand piano~🎹|percussion~percussion~🥁|métronome~metronome~⏱️"],
math:[
"un~one~1️⃣|deux~two~2️⃣|trois~three~3️⃣|quatre~four~4️⃣|cinq~five~5️⃣|six~six~6️⃣|sept~seven~7️⃣|huit~eight~8️⃣|neuf~nine~9️⃣|dix~ten~🔟",
"carré~square~🟦|rond~circle~🔴|triangle~triangle~🔺|cube~cube~🧊|moitié~half~🍕|double~double~✌️|addition~addition~➕|nombre~number~🔢|zéro~zero~0️⃣|symétrie~symmetry~🦋",
"multiplication~multiplication~✖️|soustraction~subtraction~➖|division~division~➗|rectangle~rectangle~▭|périmètre~perimeter~📏|fraction~fraction~🍕|angle droit~right angle~📐|nombre pair~even number~2️⃣|nombre impair~odd number~3️⃣|table de multiplication~multiplication table~🔢"],
objets:[
"lit~bed~🛏️|bol~bowl~🥣|sac~bag~👜|clé~key~🔑|livre~book~📘|porte~door~🚪|jouet~toy~🧸|balle~ball~⚽|table~table~🪑|verre~glass~🥛",
"chaise~chair~🪑|crayon~pencil~✏️|cahier~notebook~📓|brosse~brush~🪮|serviette~towel~🧺|fourchette~fork~🍴|cuillère~spoon~🥄|horloge~clock~🕰️|parapluie~umbrella~☂️|chaussette~sock~🧦",
"brosse à dents~toothbrush~🪥|machine à laver~washing machine~🧺|ordinateur portable~laptop~💻|réfrigérateur~refrigerator~🧊|télécommande~remote control~📺|lampe de chevet~bedside lamp~💡|boîte à outils~toolbox~🧰|paire de lunettes~pair of glasses~👓|appareil photo~camera~📸|bouteille d’eau~water bottle~💧"]
};
const LB=[
['wahad','un','one','واحد','1️⃣'],['tnen','deux','two','تنين','2️⃣'],['tlete','trois','three','تلاتة','3️⃣'],['arbaa','quatre','four','أربعة','4️⃣'],['khamse','cinq','five','خمسة','5️⃣'],['sette','six','six','ستّة','6️⃣'],['sabaa','sept','seven','سبعة','7️⃣'],['tmene','huit','eight','تمانية','8️⃣'],['tesaa','neuf','nine','تسعة','9️⃣'],['aachra','dix','ten','عشرة','🔟'],
['marhaba','bonjour','hello','مرحبا','👋'],['merci','merci','thank you','مرسي','🙏'],['bayt','maison','house','بيت','🏠'],['may','eau','water','ميّ','💧'],['shams','soleil','sun','شمس','☀️'],['amar','lune','moon','قمر','🌙'],['jeddo','grand-père','grandfather','جدّو','👴'],['teta','grand-mère','grandmother','تيتا','👵'],['khobez','pain','bread','خبز','🥖'],['tiffeha','pomme','apple','تفّاحة','🍎'],
['hadaach','onze','eleven','حدعش','1️⃣'],['tnaach','douze','twelve','طنعش','2️⃣'],['talataach','treize','thirteen','تلتعش','3️⃣'],['arbaataach','quatorze','fourteen','أربعتعش','4️⃣'],['khamstaach','quinze','fifteen','خمستعش','5️⃣'],['settaach','seize','sixteen','ستّعش','6️⃣'],['sabaataach','dix-sept','seventeen','سبعتعش','7️⃣'],['tmentaach','dix-huit','eighteen','تمنتعش','8️⃣'],['tesaataach','dix-neuf','nineteen','تسعتعش','9️⃣'],['aichrin','vingt','twenty','عشرين','2️⃣0️⃣'],
['kifak','comment vas-tu ? (masculin)','how are you? (male)','كيفك','😊'],['kifik','comment vas-tu ? (féminin)','how are you? (female)','كيفِك','😊'],['sabah el kheir','bonjour le matin','good morning','صباح الخير','🌅'],['masa el kheir','bonsoir','good evening','مسا الخير','🌆'],['yalla','allons-y','let’s go','يلّا','🚶'],['bhébbak','je t’aime (masculin)','I love you (male)','بحبّك','❤️'],['bhébbik','je t’aime (féminin)','I love you (female)','بحبِّك','❤️'],['allah ykhallik','s’il te plaît','please','الله يخليك','🙏'],['maasalame','au revoir','goodbye','مع السلامة','👋'],['ana mabsout','je suis content','I am happy','أنا مبسوط','😃']
];
const WORDS=Object.entries(BANK).flatMap(([cat,levels])=>levels.flatMap((line,l)=>line.split('|').map(s=>{const [fr,en,emoji]=s.split('~');return {cat,l,fr,en,emoji}}))).concat(LB.map(([word,fr,en,ar,emoji],i)=>({cat:'libanais',l:i<10?0:i<20?1:2,fr:word,en:word,emoji,ar,meaning:{fr,en}})));
