// Listas de partida: [título, autor, país, extensión c|m|l, de qué va]
const LISTAS={
paises:['Un libro por país','Una propuesta para cada país del mundo.',[
['El secreto de sus ojos','Eduardo Sacheri','Argentina','m','Un funcionario judicial jubilado vuelve sobre un crimen que nunca pudo olvidar. Trata la violencia sexual.'],
['Novela de ajedrez','Stefan Zweig','Austria','c','Una partida en un barco destapa el pasado de un prisionero de los nazis.'],
['Arado torcido','Itamar Vieira Junior','Brasil','m','Dos hermanas quedan unidas por un accidente en una comunidad campesina de Bahía.'],
['La metamorfosis','Franz Kafka','Chequia','c','Un hombre despierta convertido en un insecto y su familia no sabe qué hacer.'],
['Crónica de una muerte anunciada','Gabriel García Márquez','Colombia','c','Todo el pueblo sabe que lo van a matar, menos él.'],
['Bari, la princesa abandonada','Hwang Sok-yong','Corea del Sur','m','Una joven huye de Corea del Norte y acaba en Londres, con una leyenda coreana de fondo.'],
['El edificio Yacobián','Alaa al-Aswany','Egipto','m','Los vecinos de un edificio de El Cairo retratan todo el país. Trata la violencia sexual.'],
['Patria','Fernando Aramburu','España','l','Dos familias vascas, antes amigas, quedan separadas por el terrorismo de ETA.'],
['Los chicos de la Nickel','Colson Whitehead','Estados Unidos','m','Dos chicos negros intentan sobrevivir en un reformatorio brutal de los años sesenta. Duro.'],
['El conde de Montecristo','Alexandre Dumas','Francia','l','Un inocente escapa de la cárcel y prepara su venganza. Más de 1.000 páginas.'],
['Las ocho montañas','Paolo Cognetti','Italia','m','Una amistad entre un chico de ciudad y uno de montaña que dura toda la vida.'],
['Los años de peregrinación del chico sin color','Haruki Murakami','Japón','m','Un hombre busca a los amigos que lo abandonaron sin explicación. Trata el suicidio.'],
['Pedro Páramo','Juan Rulfo','México','c','Un hijo busca a su padre en un pueblo lleno de voces. Breve, pero exigente.'],
['Todo se desmorona','Chinua Achebe','Nigeria','m','Un guerrero igbo ve cambiar su mundo con la llegada de los colonos.'],
['Tess, la de los d’Urberville','Thomas Hardy','Reino Unido','l','Una joven campesina frente a la doble moral victoriana. Trata la violencia sexual.'],
['La muerte de Iván Ilich','Lev Tolstói','Rusia','c','Un juez enfermo se pregunta si ha vivido bien.']]],
autoras:['Una autora por país','Escritoras de todo el mundo.',[
['Las cosas que perdimos en el fuego','Mariana Enriquez','Argentina','m','Cuentos de terror con la Argentina real de fondo. Duros.'],
['La hora de la estrella','Clarice Lispector','Brasil','c','La vida mínima de una mecanógrafa pobre en Río de Janeiro.'],
['El cuento de la criada','Margaret Atwood','Canadá','m','Un régimen convierte a las mujeres fértiles en propiedad. Trata la violencia sexual.'],
['La casa de los espíritus','Isabel Allende','Chile','l','Varias generaciones de una familia, entre la magia y la política.'],
['La perra','Pilar Quintana','Colombia','c','Una mujer que no pudo tener hijos adopta una perrita en la costa del Pacífico. Triste.'],
['Kim Ji-young, nacida en 1982','Cho Nam-joo','Corea del Sur','c','La vida corriente de una mujer coreana y el machismo que la va desgastando.'],
['Nada','Carmen Laforet','España','m','Una chica llega a la Barcelona de posguerra para estudiar y encuentra una casa asfixiante.'],
['Mujercitas','Louisa May Alcott','Estados Unidos','l','Cuatro hermanas crecen durante la guerra de Secesión.'],
['Los años','Annie Ernaux','Francia','m','La vida de una mujer y la de toda su generación, contadas a la vez.'],
['El dios de las pequeñas cosas','Arundhati Roy','India','m','Dos gemelos y la tragedia que rompió a su familia en Kerala. Trata el abuso infantil.'],
['Persépolis','Marjane Satrapi','Irán','m','Novela gráfica: crecer en Teherán durante la Revolución islámica.'],
['Gente normal','Sally Rooney','Irlanda','m','Dos jóvenes que se quieren y no saben decírselo.'],
['La amiga estupenda','Elena Ferrante','Italia','m','Una amistad intensa en un barrio pobre de Nápoles. Es la primera de cuatro novelas.'],
['La dependienta','Sayaka Murata','Japón','c','Una mujer feliz trabajando en una tienda, aunque nadie lo entienda.'],
['Americanah','Chimamanda Ngozi Adichie','Nigeria','l','Una nigeriana emigra a Estados Unidos y descubre lo que allí significa ser negra.'],
['Orgullo y prejuicio','Jane Austen','Reino Unido','l','Elizabeth y Darcy se juzgan mal desde el primer baile. Más divertida de lo que parece.']]],
engancha:['Para engancharse','Trece libros que atrapan pronto, para coger el hábito o volver a él.',[
['Crónica de una muerte anunciada','Gabriel García Márquez','Colombia','c','Todo el pueblo sabe que van a matar a Santiago Nasar, y nadie lo impide.'],
['Y no quedó ninguno','Agatha Christie','Reino Unido','m','Diez desconocidos, una isla incomunicada y alguien que los va eliminando uno a uno.'],
['El túnel','Ernesto Sabato','Argentina','c','Un pintor confiesa desde la primera línea a quién mató. Lo que engancha es el porqué.'],
['Guía del autoestopista galáctico','Douglas Adams','Reino Unido','m','Demuelen la Tierra para construir una autopista espacial, y Arthur Dent escapa en bata.'],
['La tregua','Mario Benedetti','Uruguay','c','El diario de un viudo a punto de jubilarse que se enamora cuando ya no lo esperaba.'],
['El marciano','Andy Weir','Estados Unidos','m','Un astronauta abandonado en Marte sobrevive con ingenio, patatas y mucho humor.'],
['El viejo y el mar','Ernest Hemingway','Estados Unidos','c','Un pescador lleva 84 días sin pescar nada. El siguiente pica un pez enorme.'],
['Fahrenheit 451','Ray Bradbury','Estados Unidos','c','Los bomberos queman libros, hasta que uno de ellos empieza a leerlos.'],
['El hombre en busca de sentido','Viktor Frankl','Austria','c','Un psiquiatra cuenta qué ayudaba a seguir adelante en los campos de concentración.'],
['La sombra del viento','Carlos Ruiz Zafón','España','l','Un niño elige una novela en un cementerio de libros y descubre que alguien quema todas las de ese autor.'],
['El infinito en un junco','Irene Vallejo','España','l','La historia de cómo nacieron los libros, contada como una aventura.'],
['Sapiens','Yuval Noah Harari','Israel','l','Cómo una especie animal cualquiera acabó dominando el planeta.'],
['La isla del tesoro','Robert Louis Stevenson','Reino Unido','m','Un chico encuentra un mapa del tesoro y se embarca sin saber que lleva piratas a bordo.']]],
ligera:['Lectura ligera','Nueve libros amables o divertidos, para leer sin esfuerzo.',[
['Sin noticias de Gurb','Eduardo Mendoza','España','c','Un extraterrestre busca a su compañero perdido por Barcelona. Humor puro.'],
['84, Charing Cross Road','Helene Hanff','Estados Unidos','c','Cartas reales entre una lectora de Nueva York y una librería de Londres.'],
['La librería ambulante','Christopher Morley','Estados Unidos','c','Una mujer harta de su rutina compra un carromato lleno de libros y se lanza al camino.'],
['Antes de que se enfríe el café','Toshikazu Kawaguchi','Japón','m','Una cafetería de Tokio permite viajar en el tiempo, pero solo mientras el café siga caliente.'],
['La asombrosa tienda de la señora Yeom','Kim Ho-yeon','Corea del Sur','m','Un hombre sin hogar empieza a trabajar en una tienda de Seúl y cambia a sus vecinos.'],
['Como agua para chocolate','Laura Esquivel','México','m','Amor, familia y recetas en el México de la Revolución.'],
['La sociedad literaria y el pastel de piel de patata de Guernsey','Mary Ann Shaffer y Annie Barrows','Estados Unidos','m','Un club de lectura nacido en una isla ocupada durante la guerra, contado en cartas.'],
['Mi familia y otros animales','Gerald Durrell','Reino Unido','m','La infancia del autor en Corfú, con una familia caótica y muchos bichos.'],
['El club del crimen de los jueves','Richard Osman','Reino Unido','m','Cuatro jubilados investigan un asesinato de verdad.']]]};
// Una propuesta por cada país que no estaba en «Un libro por país»: país|título|autor|extensión|idioma si no hay edición en español conocida (* autora)|de qué va
const RESTO=`Angola|Teoría general del olvido|José Eduardo Agualusa|m||Una mujer se tapia en su piso la víspera de la independencia y pasa décadas encerrada.
Argelia|Meursault, caso revisado|Kamel Daoud|c||El hermano del árabe sin nombre de «El extranjero» cuenta su versión.
Benín|Un piège sans fin|Olympe Bhêly-Quenum|m|fr|Una acusación injusta hunde a un hombre que lo tenía todo para ser feliz.
Botsuana|Nubes de lluvia|Bessie Head|m|*|Un exiliado sudafricano intenta empezar de nuevo en una aldea que lucha contra la sequía.
Burkina Faso|Crépuscule des temps anciens|Nazi Boni|m|fr|La vida del pueblo bwa antes de la llegada de los colonizadores.
Burundi|Pequeño país|Gaël Faye|m||La infancia feliz de un niño se rompe cuando estalla la guerra.
Cabo Verde|Chiquinho|Baltasar Lopes|m|pt|Un chico crece entre la sequía, los estudios y el sueño de emigrar.
Camerún|Les impatientes|Djaïli Amadou Amal|m|fr*|Tres mujeres casadas a la fuerza a las que siempre se les pide paciencia. Trata la violencia machista.
Chad|Au Tchad sous les étoiles|Joseph Brahim Seid|c|fr|Cuentos y leyendas para contar de noche.
Comoras|Anguille sous roche|Ali Zamir|m|fr|Una joven a la deriva en el mar repasa su vida en una sola frase larguísima.
Costa de Marfil|Alá no está obligado|Ahmadou Kourouma|m||Un niño soldado cuenta la guerra con descaro. Muy duro.
Eritrea|Silence Is My Mother Tongue|Sulaiman Addonia|m|en|Una joven y su hermano mudo se abren camino en un campo de refugiados.
Esuatini|Weeding the Flowerbeds|Sarah Mkhonza|m|en*|Recuerdos de unas adolescentes en un internado muy estricto.
Etiopía|El rey en la sombra|Maaza Mengiste|l|*|Las mujeres que lucharon contra la invasión italiana de 1935.
Gabón|Fureurs et cris de femmes|Angèle Rawiri|m|fr*|Una mujer se enfrenta a su familia política por no tener más hijos.
Gambia|Reading the Ceiling|Dayo Forster|m|en*|Una chica cumple dieciocho años y una decisión abre tres vidas distintas.
Ghana|Volver a casa|Yaa Gyasi|m|*|Dos hermanas separadas por la esclavitud y siete generaciones de descendientes.
Guinea|El rey de Kahel|Tierno Monénembo|m||Un aventurero francés del siglo XIX quiere su propio reino en África.
Guinea-Bisáu|A Última Tragédia|Abdulai Sila|m|pt|Una chica con fama de traer mala suerte busca trabajo en casa de los colonos.
Guinea Ecuatorial|Las tinieblas de tu memoria negra|Donato Ndongo|c||Un niño crece entre la tradición de su pueblo y la misión católica. Escrita en español.
Kenia|Un grano de trigo|Ngũgĩ wa Thiong’o|m||Una aldea prepara la fiesta de la independencia y esconde una traición.
Lesoto|Chaka|Thomas Mofolo|c|en|La subida y la caída del rey zulú, contadas como una tragedia.
Liberia|She Would Be King|Wayétu Moore|m|en*|Tres personas con poderes se cruzan en el nacimiento del país.
Libia|El regreso|Hisham Matar|m||El autor vuelve a Libia a buscar qué fue de su padre desaparecido. Memorias.
Madagascar|Au-delà des rizières|Naivo|l|fr|Un esclavo y la hija de sus dueños en el Madagascar del siglo XIX.
Malaui|El niño que domó el viento|William Kamkwamba y Bryan Mealer|m||Un chico construye un molino con chatarra para salvar a su aldea del hambre. Historia real.
Mali|Amkullel, el niño fulbé|Amadou Hampâté Bâ|l||La infancia del autor, llena de cuentos, bromas y tradición oral.
Marruecos|El pan a secas|Mohamed Chukri|m||Una juventud de hambre y calle en Tánger. Muy crudo.
Mauricio|El último hermano|Nathacha Appanah|m|*|En 1944, dos niños se hacen amigos a través de las rejas de un campo de prisioneros.
Mauritania|Le Tambour des larmes|Beyrouk|m|fr|Una joven huye por el desierto con el tambor sagrado de su tribu.
Mozambique|Tierra sonámbula|Mia Couto|m||Un viejo y un niño leen los cuadernos de un muerto mientras dura la guerra.
Namibia|The Purple Violet of Oshaantu|Neshani Andreas|c|en*|La amistad de dos mujeres cuando una de ellas enviuda y no llora.
Níger|Sarraounia|Abdoulaye Mamani|c|fr|Una reina se enfrenta a una columna militar francesa.
República Centroafricana|Le dernier survivant de la caravane|Étienne Goyémidé|c|fr|Un anciano cuenta cómo sobrevivió a una caravana de esclavos.
República del Congo|Memorias de puercoespín|Alain Mabanckou|m||Un puercoespín confiesa los crímenes que cometió por orden de su doble humano.
República Democrática del Congo|Tranvía 83|Fiston Mwanza Mujila|m||Noches de jazz, minas y buscavidas en una ciudad sin ley.
Ruanda|Nuestra Señora del Nilo|Scholastique Mukasonga|m|*|Un internado de chicas anuncia el odio que acabará en genocidio.
Santo Tomé y Príncipe|15 Dias de Regresso|Olinda Beja|m|pt*|Una mujer criada en Portugal vuelve a la isla en la que nació.
Senegal|Mi carta más larga|Mariama Bâ|c|*|Una viuda escribe a su mejor amiga sobre el matrimonio y la poligamia.
Seychelles|Voices|Glynn Burridge|m|en|Relatos de la vida en las islas más apartadas.
Sierra Leona|Un largo camino|Ishmael Beah|m||Memorias de un niño soldado que consiguió salir. Duro.
Somalia|Nudos|Nuruddin Farah|l||Una mujer vuelve a Mogadiscio para recuperar su casa, ocupada por un señor de la guerra.
Sudáfrica|Desgracia|J. M. Coetzee|m||Un profesor caído en desgracia se refugia en la granja de su hija. Trata la violencia sexual.
Sudán|Época de migración al norte|Tayeb Salih|c||Un hombre vuelve de Europa a su aldea y conoce a un forastero con un pasado oscuro.
Sudán del Sur|There Is a Country|Varios, edición de Nyuol Lueth Tong|c|en|Relatos de escritores del país más joven de África.
Tanzania|Paraíso|Abdulrazak Gurnah|m||Entregan a un niño a un mercader para pagar una deuda.
Togo|El africano de Groenlandia|Tété-Michel Kpomassie|m||Un chico togolés lee sobre Groenlandia y decide irse a vivir allí. Historia real.
Túnez|La estatua de sal|Albert Memmi|m||Un joven judío y pobre busca su sitio en el Túnez colonial.
Uganda|Kintu|Jennifer Nansubuga Makumbi|l|en*|Una maldición de 1750 persigue a todo un clan hasta hoy.
Yibuti|In the United States of Africa|Abdourahman A. Waberi|c|en|África es rica y los europeos emigran hacia ella. Sátira.
Zambia|La deriva|Namwali Serpell|l|*|Tres familias y más de un siglo de historia junto al río Zambeze.
Zimbabue|Necesitamos nombres nuevos|NoViolet Bulawayo|m|*|Una niña juega entre chabolas y sueña con irse a Estados Unidos.
Antigua y Barbuda|Annie John|Jamaica Kincaid|c|*|Una chica crece y se separa de la madre a la que adoraba.
Bahamas|God’s Angry Babies|Ian Gregory Strachan|m|en|Un chico crece entre la política y la pobreza de Nassau.
Barbados|In the Castle of My Skin|George Lamming|m|en|La infancia en una aldea que empieza a despertar contra el colonialismo.
Belice|Beka Lamb|Zee Edgell|c|en*|Una adolescente aprende a contar la verdad mientras el país busca su independencia.
Bolivia|Nuestro mundo muerto|Liliana Colanzi|c|*|Cuentos extraños entre la selva, los fantasmas y Marte.
Canadá|El quinto en discordia|Robertson Davies|m||Una bola de nieve mal lanzada cambia la vida de tres personas.
Chile|Estrella distante|Roberto Bolaño|c||Un poeta que escribe en el cielo con un avión resulta ser un asesino.
Costa Rica|Mamita Yunai|Carlos Luis Fallas|m||La vida de los trabajadores en las plantaciones bananeras.
Cuba|El reino de este mundo|Alejo Carpentier|c||La revolución de los esclavos en Haití, entre la historia y la magia.
Dominica|Ancho mar de los Sargazos|Jean Rhys|c|*|La historia de la primera mujer de Rochester, la «loca» de «Jane Eyre».
Ecuador|Mandíbula|Mónica Ojeda|m|*|Una profesora secuestra a una alumna. Terror psicológico.
El Salvador|El asco|Horacio Castellanos Moya|c||Un exiliado despotrica sin parar contra todo lo de su país.
Granada|Angel|Merle Collins|m|en*|Una chica crece a la vez que la revolución de su isla.
Guatemala|El señor Presidente|Miguel Ángel Asturias|m||El miedo que siembra un dictador en todos los que lo rodean.
Guyana|Palace of the Peacock|Wilson Harris|c|en|Una tripulación remonta un río de la selva como en un sueño. Exigente.
Haití|Gobernadores del rocío|Jacques Roumain|c||Un hombre vuelve a su aldea y busca agua para reconciliarla.
Honduras|Prisión verde|Ramón Amaya Amador|m||La explotación en las plantaciones de banano.
Jamaica|Breve historia de siete asesinatos|Marlon James|l||El atentado contra Bob Marley contado por decenas de voces. Muy violento.
Nicaragua|La mujer habitada|Gioconda Belli|m|*|Una arquitecta se une a la resistencia, guiada por el espíritu de una guerrera indígena.
Panamá|El ahogado|Tristán Solarte|c||Un médico investiga la muerte de un joven poeta.
Paraguay|Hijo de hombre|Augusto Roa Bastos|m||Rebeldía y dolor de un pueblo a lo largo de varias generaciones.
Perú|Los ríos profundos|José María Arguedas|m||Un chico entre el mundo quechua y el de los señores, en un internado de los Andes.
República Dominicana|La maravillosa vida breve de Óscar Wao|Junot Díaz|m||Un friki enamoradizo carga con la maldición de su familia.
San Cristóbal y Nieves|The Final Passage|Caryl Phillips|m|en|Una joven familia deja el Caribe por la Inglaterra de los años cincuenta.
San Vicente y las Granadinas|Spirits in the Dark|H. Nigel Thomas|m|en|Un hombre repasa su vida durante un retiro espiritual.
Santa Lucía|Omeros|Derek Walcott|l||Los personajes de Homero convertidos en pescadores del Caribe. Poema largo.
Surinam|The Cost of Sugar|Cynthia McLeod|m|en*|Dos hermanastras en las plantaciones de azúcar del siglo XVIII.
Trinidad y Tobago|Una casa para el señor Biswas|V. S. Naipaul|l||Un hombre lucha toda su vida por tener casa propia.
Uruguay|La tregua|Mario Benedetti|c||El diario de un viudo a punto de jubilarse que vuelve a enamorarse.
Venezuela|Doña Bárbara|Rómulo Gallegos|m||Un abogado se enfrenta a la mujer que manda en los llanos.
Afganistán|Cometas en el cielo|Khaled Hosseini|m||Un hombre vuelve a Kabul para reparar una traición de la infancia. Trata la violencia sexual.
Arabia Saudí|Chicas de Riad|Rajaa Alsanea|m|*|Cuatro amigas y sus amores, contados por correo electrónico.
Armenia|Y del cielo cayeron tres manzanas|Narine Abgarián|m|*|Un pueblo aislado en la montaña, lleno de ternura y pequeños milagros.
Azerbaiyán|Alí y Nino|Kurban Said|m||Un musulmán y una cristiana se enamoran en Bakú.
Bangladés|A Golden Age|Tahmima Anam|m|en*|Una madre protege a sus hijos durante la guerra de independencia.
Baréin|Yummah|Sarah A. Al Shafei|m|en*|La vida de una mujer desde que la casan de niña hasta la vejez.
Birmania|Cartas desde Birmania|Aung San Suu Kyi|m|*|Escenas de la vida y la política del país. No es novela.
Brunéi|Written in Black|K. H. Lim|m|en|Un niño se escapa del funeral de su abuelo para buscar a su hermano.
Bután|The Circle of Karma|Kunzang Choden|m|en*|Una mujer recorre los caminos de Bután y la India buscando su lugar.
Camboya|Se lo llevaron: recuerdos de una niña en Camboya|Loung Ung|m|*|Una niña sobrevive a los Jemeres Rojos. Memorias muy duras.
Catar|The Corsair|Abdulaziz Al Mahmoud|m|en|Piratas, ingleses y tribus en el Golfo del siglo XIX.
China|¡Vivir!|Yu Hua|m||Un hombre lo pierde todo y sigue adelante en la China del siglo XX.
Corea del Norte|La acusación|Bandi|m||Relatos sacados del país a escondidas.
Emiratos Árabes Unidos|The Sand Fish|Maha Gargash|m|en*|Casan a una joven de las montañas con un rico mercader de perlas.
Filipinas|Noli me tangere|José Rizal|l||Un joven vuelve a casa y choca con el poder de los frailes. Escrita en español.
Georgia|La octava vida|Nino Haratischwili|l|*|Una familia, un siglo y una receta de chocolate maldita. Más de 1.000 páginas.
India|Tigre blanco|Aravind Adiga|m||Un chófer confiesa cómo se hizo rico, crimen incluido.
Indonesia|Tierra humana|Pramoedya Ananta Toer|l||Un estudiante javanés se enamora y descubre la injusticia colonial.
Irak|Frankenstein en Bagdad|Ahmed Saadawi|m||Un chatarrero cose restos de víctimas y el cuerpo cobra vida.
Irán|La lechuza ciega|Sadeq Hedayat|c||La confesión febril de un hombre obsesionado. Oscuro.
Israel|Una historia de amor y oscuridad|Amos Oz|l||La infancia del autor en Jerusalén y el suicidio de su madre.
Jordania|Pillars of Salt|Fadia Faqir|m|en*|Dos mujeres comparten habitación en un hospital psiquiátrico y se cuentan la vida.
Kazajistán|The Silent Steppe|Mukhamet Shayakhmetov|m|en|Memorias de un niño nómada durante la hambruna de Stalin.
Kirguistán|Yamilia|Chinguiz Aitmátov|c||Un chico ve cómo su cuñada se enamora de otro en plena guerra.
Kuwait|The Bamboo Stalk|Saud Alsanousi|m|en|El hijo de un kuwaití y una criada filipina no encaja en ningún país.
Laos|Mother’s Beloved|Outhine Bounyavong|c|en|Cuentos sencillos sobre la vida corriente y la bondad.
Líbano|Los desorientados|Amin Maalouf|l||Un grupo de amigos separados por la guerra planea reencontrarse.
Malasia|El jardín de las brumas|Tan Twan Eng|m||Una superviviente de un campo japonés aprende jardinería con un maestro japonés.
Maldivas|Dhon Hiyala and Ali Fulhu|Abdullah Sadiq|c|en|La gran historia de amor de la tradición maldiva.
Mongolia|Cielo azul|Galsan Tschinag|c||La infancia de un pastor nómada y su perro en la estepa.
Nepal|Palpasa Café|Narayan Wagle|m|en|Un pintor busca el amor y el sentido de la guerra civil.
Omán|Celestial Bodies|Jokha Alharthi|m|en*|Tres hermanas y un país que cambia muy deprisa.
Pakistán|El fundamentalista reticente|Mohsin Hamid|c||Un hombre cuenta a un desconocido por qué dejó Nueva York.
Palestina|Un detalle menor|Adania Shibli|c|*|Una mujer investiga un crimen de 1949. Trata la violencia sexual.
Singapur|Locos, ricos y asiáticos|Kevin Kwan|l||Una profesora descubre que la familia de su novio es riquísima. Muy divertida.
Siria|Elogio del odio|Khaled Khalifa|m||Una joven se radicaliza en la Alepo de los años ochenta.
Sri Lanka|Las siete lunas de Maali Almeida|Shehan Karunatilaka|l||Un fotógrafo muerto tiene siete lunas para averiguar quién lo mató.
Tailandia|The Blind Earthworm in the Labyrinth|Veeraporn Nitiprapha|m|en*|Dos hermanas y un huérfano en un melodrama de amor y fatalidad.
Taiwán|The Man with the Compound Eyes|Wu Ming-Yi|m|en|Una isla de basura choca contra la costa y une a dos desconocidos.
Tayikistán|Hurramabad|Andrei Volos|m|en|Relatos de los rusos que tienen que dejar el país tras la guerra civil.
Timor Oriental|The Crossing|Luís Cardoso|c|en|Memorias de un timorense entre la isla y el exilio en Lisboa.
Turkmenistán|The Tale of Aypi|Ak Welsapar|m|en|Unos pescadores del mar Caspio se resisten a dejar su aldea.
Turquía|Me llamo Rojo|Orhan Pamuk|l||Un asesinato entre los pintores de miniaturas del sultán.
Uzbekistán|The Railway|Hamid Ismailov|m|en|Los habitantes de un pueblo junto a la vía del tren, entre la risa y la leyenda.
Vietnam|El dolor de la guerra|Bao Ninh|m||Un excombatiente del Norte no puede dejar atrás lo que vio.
Yemen|The Hostage|Zayd Mutee Dammaj|c|en|Un niño rehén vive en el palacio de un gobernador.
Albania|Abril quebrado|Ismaíl Kadaré|m||Un joven tiene un mes de vida por culpa de una venganza entre familias.
Alemania|Sin novedad en el frente|Erich Maria Remarque|m||La Primera Guerra Mundial vista por un soldado de diecinueve años.
Andorra|El maestro de Keops|Albert Salvadó|m||Un esclavo llega a ser maestro del futuro faraón. El autor es andorrano.
Bélgica|Estupor y temblores|Amélie Nothomb|c|*|Una joven belga va de humillación en humillación en una empresa japonesa. Muy divertida.
Bielorrusia|Voces de Chernóbil|Svetlana Alexiévich|m|*|Los testimonios de quienes vivieron la catástrofe. No es novela.
Bosnia y Herzegovina|Un puente sobre el Drina|Ivo Andrić|l||Cuatro siglos de historia alrededor de un puente.
Bulgaria|Las tempestálidas|Gueorgui Gospodínov|l||Una clínica recrea décadas pasadas para enfermos de alzhéimer.
Chipre|Closed Doors|Costas Montis|c|en|Una familia durante la lucha contra los británicos.
Ciudad del Vaticano|Las sandalias del pescador|Morris West|m||Eligen papa a un ruso que pasó años preso. Está ambientada allí; el autor es australiano.
Croacia|El museo de la rendición incondicional|Dubravka Ugrešić|m|*|Fotos, recuerdos y exilio tras la ruptura de Yugoslavia.
Dinamarca|Trilogía de Copenhague|Tove Ditlevsen|l|*|Una niña pobre quiere ser poeta. Memorias; trata la adicción.
Eslovaquia|Rivers of Babylon|Peter Pišťanek|m|en|El calefactor de un hotel se convierte en mafioso. Humor muy negro.
Eslovenia|Necrópolis|Boris Pahor|m||Un superviviente vuelve como visitante al campo donde estuvo preso.
Estonia|El hombre que hablaba serpiente|Andrus Kivirähk|l||El último que conoce la lengua de las serpientes ve desaparecer su mundo.
Finlandia|El año de la liebre|Arto Paasilinna|c||Un periodista deja su vida para viajar con una liebre herida. Muy divertida.
Grecia|Zorba el griego|Nikos Kazantzakis|m||Un intelectual aprende a vivir junto a un hombre sin miedo a nada.
Hungría|El último encuentro|Sándor Márai|c||Dos viejos amigos se ven tras cuarenta años con una pregunta pendiente.
Irlanda|Dublineses|James Joyce|m||Quince cuentos sobre la vida corriente en Dublín.
Islandia|Gente independiente|Halldór Laxness|l||Un granjero terco quiere no deberle nada a nadie.
Kosovo|Mi gato Yugoslavia|Pajtim Statovci|m||Un joven refugiado, una serpiente y un gato que habla.
Letonia|Leche materna|Nora Ikstena|m|*|Tres generaciones de mujeres bajo el régimen soviético.
Liechtenstein|Rapids|Patrick Boltshauser|c|en|Un estudiante a la deriva y un amor que debe ser secreto. El autor creció allí.
Lituania|Vilnius Poker|Ričardas Gavelis|l|en|Paranoia y delirio en la Vilna soviética. Exigente.
Luxemburgo|Mrs Haroy ou la mémoire de la baleine|Jean Portante|m|fr|La memoria de una familia de emigrantes italianos.
Macedonia del Norte|La hermana de Freud|Goce Smilevski|m||La vida de Adolfine, a la que Freud dejó en Viena.
Malta|In the Name of the Father (and of the Son)|Immanuel Mifsud|c|en|Un hijo lee el diario de soldado de su padre.
Moldavia|El verano en que mi madre tuvo los ojos verdes|Tatiana Țîbuleac|m|*|Un chico que odia a su madre pasa con ella su último verano. Muy emotivo.
Mónaco|El que pierde gana|Graham Greene|c||Una luna de miel y una racha en el casino de Montecarlo. Está ambientada allí; el autor es inglés.
Montenegro|Hansen’s Children|Ognjen Spahić|c|en|Dos enfermos planean huir de una leprosería en la Rumanía de 1989.
Noruega|Los pájaros|Tarjei Vesaas|m||Dos hermanos viven solos junto a un lago hasta que llega un leñador.
Países Bajos|El asalto|Harry Mulisch|m||Una noche de 1945 marca a un niño para siempre.
Polonia|Sobre los huesos de los muertos|Olga Tokarczuk|m|*|Una anciana amante de los animales investiga unas muertes muy raras.
Portugal|Ensayo sobre la ceguera|José Saramago|m||Una epidemia deja ciega a toda una ciudad. Trata la violencia sexual.
Rumanía|El ruletista|Mircea Cărtărescu|c||Un hombre sin suerte gana siempre a la ruleta rusa.
San Marino|The Republic of San Marino|Giuseppe Rossi|c|en|Breve historia de la república. No es novela: no he encontrado ninguna traducida.
Serbia|Diccionario jázaro|Milorad Pavić|m||Una novela en forma de diccionario que se lee en cualquier orden.
Suecia|El abuelo que saltó por la ventana y se largó|Jonas Jonasson|l||Un hombre se escapa de su fiesta de cien años. Muy divertida.
Suiza|El juez y su verdugo|Friedrich Dürrenmatt|c||Un comisario enfermo resuelve su último caso.
Ucrania|Muerte con pingüino|Andréi Kurkov|m||Un escritor de necrológicas vive con un pingüino y sus muertos empiezan a cumplirse.
Australia|Picnic en Hanging Rock|Joan Lindsay|m|*|Unas alumnas desaparecen durante una excursión en 1900.
Fiyi|Kava in the Blood|Peter Thomson|m|en|Memorias personales y políticas alrededor de los golpes de 1987.
Islas Marshall|Iep Jāltok|Kathy Jetñil-Kijiner|c|en*|Poemas sobre las pruebas nucleares y la subida del mar.
Islas Salomón|The Alternative|John Saunana|c|en|Un alumno se rebela en un internado colonial.
Kiribati|Searching for Nei Nim’anoa|Teresia Teaiwa|c|en*|Poemas sobre raíces, viajes y el Pacífico.
Micronesia|My Urohs|Emelihter Kihleng|c|en*|Poemas sobre la isla de Pohnpei y la emigración.
Nauru|Stories from Nauru|Ben Bam Solomon y otros|c|en|Relatos y tradiciones de la isla.
Nueva Zelanda|Fiesta en el jardín|Katherine Mansfield|m|*|Cuentos delicados en los que todo cambia en un instante.
Palaos|The Edge of Paradise|P. F. Kluge|m|en|Un viaje por la Micronesia que conoció el autor. Trata de Palaos; el autor es estadounidense.
Papúa Nueva Guinea|Maiba|Russell Soaba|c|en|La última hija de un jefe intenta mantener unido a su pueblo.
Samoa|Where We Once Belonged|Sia Figiel|m|en*|Una adolescente crece en una aldea en la que nadie dice «yo».
Tonga|Tales of the Tikongs|Epeli Hauʻofa|c|en|Relatos cómicos sobre una isla que se resiste al desarrollo.
Tuvalu|Tuvalu: A History|Simati Faaniu y otros|c|en|La historia del país contada por su gente. No es novela.
Vanuatu|Black Stone|Grace Mera Molisa|c|en*|Poemas sobre la independencia y las mujeres.`;
// Podcast The Book Club (Goalhanger): título|autor|país|extensión|páginas aproximadas|de qué va|día del episodio, si está anunciado
const PODCAST=`La naranja mecánica|Anthony Burgess|Reino Unido|c|200|Un adolescente violento se somete a una cura que le quita la libertad de elegir. Muy duro.|2027-01-05
El conde de Montecristo|Alexandre Dumas|Francia|l|1200|Un hombre encarcelado injustamente escapa, se hace rico y prepara su venganza. Tiene dos episodios: 12 y 19 de enero.|2027-01-19
Desayuno en Tiffany’s|Truman Capote|Estados Unidos|c|120|Un escritor recuerda a Holly Golightly, su vecina encantadora e imposible de atrapar.|2027-01-26
Muerte en el Nilo|Agatha Christie|Reino Unido|m|330|Poirot investiga un asesinato en un crucero por Egipto.|2027-02-09
El padrino|Mario Puzo|Estados Unidos|l|550|El hijo que no quería saber nada de los negocios de su familia mafiosa acaba al frente. Violento.|2027-02-16
Dinero|Martin Amis|Reino Unido|l|450|Un director de anuncios se hunde entre excesos en el Londres y el Nueva York de los ochenta.
Cumbres borrascosas|Emily Brontë|Reino Unido|l|400|Un amor obsesivo y destructivo en los páramos de Yorkshire.
Nunca me abandones|Kazuo Ishiguro|Reino Unido|m|350|Tres amigos crecen en un internado que les oculta para qué existen.
El gran Gatsby|F. Scott Fitzgerald|Estados Unidos|c|200|Un millonario misterioso da fiestas para recuperar a la mujer que perdió.
Frankenstein|Mary Shelley|Reino Unido|m|280|Un científico crea vida y abandona a su criatura.
Gente normal|Sally Rooney|Irlanda|m|256|Dos jóvenes que se quieren y no saben decírselo.
Al este del Edén|John Steinbeck|Estados Unidos|l|700|Dos familias de California repiten la historia de Caín y Abel.
La señora Dalloway|Virginia Woolf|Reino Unido|m|250|Un solo día en Londres, dentro de la cabeza de una mujer que prepara una fiesta.
Los juegos del hambre|Suzanne Collins|Estados Unidos|m|400|Veinticuatro adolescentes luchan a muerte en directo por televisión.
El retrato de Dorian Gray|Oscar Wilde|Irlanda|m|270|Un joven no envejece: lo hace su retrato, junto con sus pecados.
Mujercitas|Louisa May Alcott|Estados Unidos|l|550|Cuatro hermanas crecen durante la guerra de Secesión.
El gatopardo|Giuseppe Tomasi di Lampedusa|Italia|m|320|Un príncipe siciliano ve desaparecer su mundo.
Circe|Madeline Miller|Estados Unidos|l|440|La hechicera de la «Odisea» cuenta su propia vida.
Los treinta y nueve escalones|John Buchan|Reino Unido|c|160|Un hombre inocente huye por Escocia de la policía y de unos espías.
La amiga estupenda|Elena Ferrante|Italia|m|390|Una amistad intensa en un barrio pobre de Nápoles.
Rebeca|Daphne du Maurier|Reino Unido|l|416|Una recién casada vive a la sombra de la primera mujer de su marido.
Lolita|Vladimir Nabokov|Estados Unidos|l|390|Un narrador seductor intenta justificar lo injustificable. Trata el abuso infantil.
El señor de las moscas|William Golding|Reino Unido|m|270|Unos niños solos en una isla se vuelven salvajes.
Beloved|Toni Morrison|Estados Unidos|m|360|A una mujer que escapó de la esclavitud la persigue su hija muerta. Duro.
La dama de blanco|Wilkie Collins|Reino Unido|l|750|Una mujer huida, una herencia y uno de los primeros misterios de la novela inglesa.
Goldfinger|Ian Fleming|Reino Unido|m|300|James Bond contra un hombre obsesionado con el oro.
Jane Eyre|Charlotte Brontë|Reino Unido|l|620|Una institutriz se enamora del dueño de una casa con un secreto.
Dune|Frank Herbert|Estados Unidos|l|700|Dos familias se disputan un planeta desértico y la especia que solo hay allí.
El topo|John le Carré|Reino Unido|l|420|Un espía jubilado busca al traidor dentro del servicio secreto.
Capitán de mar y guerra|Patrick O’Brian|Reino Unido|l|480|Un capitán y su médico se hacen amigos en las guerras napoleónicas.
Tess la de los d’Urberville|Thomas Hardy|Reino Unido|l|500|Una joven pobre paga por lo que otros le hicieron. Trata la violencia sexual.
Harry Potter y la piedra filosofal|J. K. Rowling|Reino Unido|m|260|Un huérfano descubre que es mago y entra en Hogwarts.`;
for(const k in LISTAS)LISTAS[k][2]=LISTAS[k][2].map(([ti,au,pa,ex,de])=>({ti,au,pa,ex,de,mo:k==='ligera'?['Ligero']:[]}));
{const IDI={en:'inglés',fr:'francés',pt:'portugués'},R=RESTO.split('\n').map(l=>{const [pa,ti,au,ex,i,de]=l.split('|'),id=IDI[i.replace('*','')];return{ti,au,pa,ex,de:de+(id?` En ${id}.`:''),mo:[],ella:i.includes('*')}}),P=LISTAS.paises[2],A=LISTAS.autoras[2];
R.forEach(({ella,...b})=>{P.push(b);if(ella&&!A.some(x=>x.pa===b.pa))A.push(b)});for(const l of [P,A])l.sort((a,b)=>a.pa.localeCompare(b.pa,'es'))}
// Los 193 países de la ONU, más Ciudad del Vaticano, Palestina, Taiwán y Kosovo
const MAPA={
'África':'Angola, Argelia, Benín, Botsuana, Burkina Faso, Burundi, Cabo Verde, Camerún, Chad, Comoras, Costa de Marfil, Egipto, Eritrea, Esuatini, Etiopía, Gabón, Gambia, Ghana, Guinea, Guinea-Bisáu, Guinea Ecuatorial, Kenia, Lesoto, Liberia, Libia, Madagascar, Malaui, Mali, Marruecos, Mauricio, Mauritania, Mozambique, Namibia, Níger, Nigeria, República Centroafricana, República del Congo, República Democrática del Congo, Ruanda, Santo Tomé y Príncipe, Senegal, Seychelles, Sierra Leona, Somalia, Sudáfrica, Sudán, Sudán del Sur, Tanzania, Togo, Túnez, Uganda, Yibuti, Zambia, Zimbabue',
'América':'Antigua y Barbuda, Argentina, Bahamas, Barbados, Belice, Bolivia, Brasil, Canadá, Chile, Colombia, Costa Rica, Cuba, Dominica, Ecuador, El Salvador, Estados Unidos, Granada, Guatemala, Guyana, Haití, Honduras, Jamaica, México, Nicaragua, Panamá, Paraguay, Perú, República Dominicana, San Cristóbal y Nieves, San Vicente y las Granadinas, Santa Lucía, Surinam, Trinidad y Tobago, Uruguay, Venezuela',
'Asia':'Afganistán, Arabia Saudí, Armenia, Azerbaiyán, Bangladés, Baréin, Birmania, Brunéi, Bután, Camboya, Catar, China, Corea del Norte, Corea del Sur, Emiratos Árabes Unidos, Filipinas, Georgia, India, Indonesia, Irak, Irán, Israel, Japón, Jordania, Kazajistán, Kirguistán, Kuwait, Laos, Líbano, Malasia, Maldivas, Mongolia, Nepal, Omán, Pakistán, Palestina, Singapur, Siria, Sri Lanka, Tailandia, Taiwán, Tayikistán, Timor Oriental, Turkmenistán, Turquía, Uzbekistán, Vietnam, Yemen',
'Europa':'Albania, Alemania, Andorra, Austria, Bélgica, Bielorrusia, Bosnia y Herzegovina, Bulgaria, Chequia, Chipre, Ciudad del Vaticano, Croacia, Dinamarca, Eslovaquia, Eslovenia, España, Estonia, Finlandia, Francia, Grecia, Hungría, Irlanda, Islandia, Italia, Kosovo, Letonia, Liechtenstein, Lituania, Luxemburgo, Macedonia del Norte, Malta, Moldavia, Mónaco, Montenegro, Noruega, Países Bajos, Polonia, Portugal, Reino Unido, Rumanía, Rusia, San Marino, Serbia, Suecia, Suiza, Ucrania',
'Oceanía':'Australia, Fiyi, Islas Marshall, Islas Salomón, Kiribati, Micronesia, Nauru, Nueva Zelanda, Palaos, Papúa Nueva Guinea, Samoa, Tonga, Tuvalu, Vanuatu'};
for(const k in MAPA)MAPA[k]=MAPA[k].split(', ');

LISTAS.podcast=['The Book Club','Primero los próximos episodios, luego los que ya salieron. Las páginas son aproximadas: pon las de tu edición.',PODCAST.split('\n').map(l=>{const [ti,au,pa,ex,pg,de,fl]=l.split('|');return{ti,au,pa,ex,pg:+pg,de,mo:[],pod:true,...(fl>=new Date().toLocaleDateString('sv')?{fl}:{})}})];
