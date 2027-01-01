// Listas de partida: [título, autor, país, extensión c|m|l, de qué va]
const LISTAS={
clasicos:['Clásicos obligatorios','Cuarenta clásicos de amor, misterio, familias e ideas, ordenados de menos a más exigentes. Cada uno avisa si trata algo duro.',[
['Cuento de Navidad','Charles Dickens','Reino Unido','c','Tres espíritus visitan en una noche al hombre más tacaño de Londres. Muy fácil para empezar.'],
['El principito','Antoine de Saint-Exupéry','Francia','c','Un piloto perdido en el desierto conoce a un niño que viene de otro planeta. Aviso: final triste.'],
['Noches blancas','Fiódor Dostoievski','Rusia','c','Un soñador solitario se enamora en cuatro noches de San Petersburgo. La forma más amable de conocer al autor.'],
['Carta de una desconocida','Stefan Zweig','Austria','c','Un escritor recibe la carta de una mujer que lo ha amado siempre y a la que no recuerda. Aviso: muerte de un niño.'],
['Ana de las Tejas Verdes','L. M. Montgomery','Canadá','m','Una huérfana charlatana llega por error a una granja y lo cambia todo. Muy reconfortante. Aviso: una muerte en la familia.'],
['Rebelión en la granja','George Orwell','Reino Unido','c','Los animales echan al granjero y montan su propio gobierno, que acaba pareciéndose al de antes. Fácil y afilado.'],
['El extraño caso del doctor Jekyll y el señor Hyde','Robert Louis Stevenson','Reino Unido','c','Un abogado investiga qué une a un médico respetable con un hombre siniestro. Aviso: violencia y suicidio.'],
['Estudio en escarlata','Arthur Conan Doyle','Reino Unido','c','El primer caso de Sherlock Holmes y el doctor Watson. Aviso: asesinatos y un matrimonio forzado.'],
['Leyendas','Gustavo Adolfo Bécquer','España','m','Relatos de fantasmas, amores imposibles y ruinas de noche. Se pueden leer sueltos.'],
['La metamorfosis','Franz Kafka','Chequia','c','Un hombre despierta convertido en un insecto y su familia no sabe qué hacer. Se lee en una tarde. Aviso: trato cruel.'],
['La casa de Bernarda Alba','Federico García Lorca','España','c','Una madre encierra a sus cinco hijas durante un luto de ocho años. Es teatro. Aviso: suicidio.'],
['La muerte de Iván Ilich','Lev Tolstói','Rusia','c','Un juez enfermo se pregunta si ha vivido bien. Aviso: enfermedad y muerte.'],
['El gran Gatsby','F. Scott Fitzgerald','Estados Unidos','c','Un millonario da fiestas enormes para recuperar a una sola mujer. Aviso: asesinato y suicidio.'],
['Nada','Carmen Laforet','España','m','Una chica llega a la Barcelona de posguerra para estudiar y encuentra una casa asfixiante. Aviso: maltrato y suicidio.'],
['Rebeca','Daphne du Maurier','Reino Unido','l','Una recién casada vive a la sombra de la primera esposa en una mansión junto al mar. Engancha mucho. Aviso: violencia en la pareja e incitación al suicidio.'],
['Matar a un ruiseñor','Harper Lee','Estados Unidos','m','Una niña cuenta cómo su padre defiende a un hombre negro acusado injustamente. Aviso: racismo y una acusación de violación.'],
['Orgullo y prejuicio','Jane Austen','Reino Unido','l','Elizabeth y Darcy se juzgan mal desde el primer baile. Más divertida de lo que parece.'],
['Persuasión','Jane Austen','Reino Unido','m','Ocho años después de rechazar al hombre que quería, Anne Elliot vuelve a encontrárselo.'],
['El fantasma de la ópera','Gaston Leroux','Francia','m','Alguien vive bajo la Ópera de París y se ha obsesionado con una cantante. Aviso: secuestro y asesinatos.'],
['Frankenstein','Mary Shelley','Reino Unido','m','Un científico da vida a una criatura y la abandona. Triste y más profunda que las películas. Aviso: asesinatos.'],
['El retrato de Dorian Gray','Oscar Wilde','Irlanda','m','Un joven no envejece, pero su retrato sí, y carga con todo lo que hace. Aviso: asesinato y suicidio.'],
['1984','George Orwell','Reino Unido','m','Un hombre intenta pensar por sí mismo en un país que lo vigila todo. Aviso: tortura.'],
['Un mundo feliz','Aldous Huxley','Reino Unido','m','Una sociedad sin dolor, sin familias y sin libertad para estar triste. Aviso: suicidio.'],
['Una habitación propia','Virginia Woolf','Reino Unido','c','Qué necesita una mujer para poder escribir. Es un ensayo corto, con mucha ironía.'],
['La edad de la inocencia','Edith Wharton','Estados Unidos','m','Un abogado a punto de casarse se enamora de la prima de su prometida en el Nueva York elegante.'],
['Mujercitas','Louisa May Alcott','Estados Unidos','l','Cuatro hermanas crecen durante la guerra de Secesión. Larga, pero amable. Aviso: una muerte en la familia.'],
['Jane Eyre','Charlotte Brontë','Reino Unido','l','Una huérfana entra de institutriz en una casa con un secreto. Amor y misterio a la vez. Aviso: maltrato infantil.'],
['Drácula','Bram Stoker','Irlanda','l','Cartas y diarios siguen al conde desde Transilvania hasta Londres. Aviso: sangre y terror.'],
['Cumbres borrascosas','Emily Brontë','Reino Unido','l','Un amor obsesivo destroza a dos familias en los páramos. Aviso: maltrato.'],
['Los pazos de Ulloa','Emilia Pardo Bazán','España','m','Un cura joven llega a una casa noble en ruinas de la Galicia rural. Aviso: maltrato.'],
['Grandes esperanzas','Charles Dickens','Reino Unido','l','Un huérfano pobre recibe una fortuna y no sabe de quién. Aviso: maltrato infantil.'],
['Madame Bovary','Gustave Flaubert','Francia','l','Una mujer aburrida de su matrimonio busca la vida de las novelas que lee. Aviso: suicidio.'],
['Pedro Páramo','Juan Rulfo','México','c','Un hijo busca a su padre en un pueblo lleno de voces. Breve, pero exigente. Aviso: incesto y violencia.'],
['Cien años de soledad','Gabriel García Márquez','Colombia','l','Siete generaciones de una familia en un pueblo donde todo puede pasar. Ten a mano un árbol genealógico. Aviso: incesto, abuso de menores y guerra.'],
['Crimen y castigo','Fiódor Dostoievski','Rusia','l','Un estudiante mata a una usurera y no consigue vivir con ello. Aviso: asesinatos, prostitución y suicidio.'],
['Ana Karenina','Lev Tolstói','Rusia','l','Una mujer casada se enamora de otro y la sociedad se lo cobra. Muy larga, pero fácil de seguir. Aviso: suicidio.'],
['Los miserables','Victor Hugo','Francia','l','Un expresidiario intenta rehacer su vida mientras un policía lo persigue. Larguísima. Aviso: miseria, prostitución y suicidio.'],
['Fortunata y Jacinta','Benito Pérez Galdós','España','l','Dos mujeres, el mismo hombre y todo Madrid alrededor. La obra más grande del novelista canario. Aviso: muertes y enfermedad mental.'],
['La Regenta','Leopoldo Alas, Clarín','España','l','Una mujer casada, su confesor y un seductor, en una ciudad que lo cotillea todo. Exigente. Aviso: acoso.'],
['Don Quijote de la Mancha','Miguel de Cervantes','España','l','Un hidalgo se cree caballero andante y arrastra a su vecino Sancho. El más exigente, y muy divertido. Mejor a ratos.']]],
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
// Nombres que se sugieren al escribir el país en la ficha
const PAISES=`Afganistán, Albania, Alemania, Andorra, Angola, Antigua y Barbuda, Arabia Saudí, Argelia, Argentina, Armenia, Australia, Austria, Azerbaiyán, Bahamas, Bangladés, Barbados, Baréin, Belice, Benín, Bielorrusia, Birmania, Bolivia, Bosnia y Herzegovina, Botsuana, Brasil, Brunéi, Bulgaria, Burkina Faso, Burundi, Bután, Bélgica, Cabo Verde, Camboya, Camerún, Canadá, Catar, Chad, Chequia, Chile, China, Chipre, Ciudad del Vaticano, Colombia, Comoras, Corea del Norte, Corea del Sur, Costa Rica, Costa de Marfil, Croacia, Cuba, Dinamarca, Dominica, Ecuador, Egipto, El Salvador, Emiratos Árabes Unidos, Eritrea, Eslovaquia, Eslovenia, España, Estados Unidos, Estonia, Esuatini, Etiopía, Filipinas, Finlandia, Fiyi, Francia, Gabón, Gambia, Georgia, Ghana, Granada, Grecia, Guatemala, Guinea, Guinea Ecuatorial, Guinea-Bisáu, Guyana, Haití, Honduras, Hungría, India, Indonesia, Irak, Irlanda, Irán, Islandia, Islas Marshall, Islas Salomón, Israel, Italia, Jamaica, Japón, Jordania, Kazajistán, Kenia, Kirguistán, Kiribati, Kosovo, Kuwait, Laos, Lesoto, Letonia, Liberia, Libia, Liechtenstein, Lituania, Luxemburgo, Líbano, Macedonia del Norte, Madagascar, Malasia, Malaui, Maldivas, Mali, Malta, Marruecos, Mauricio, Mauritania, Micronesia, Moldavia, Mongolia, Montenegro, Mozambique, México, Mónaco, Namibia, Nauru, Nepal, Nicaragua, Nigeria, Noruega, Nueva Zelanda, Níger, Omán, Pakistán, Palaos, Palestina, Panamá, Papúa Nueva Guinea, Paraguay, Países Bajos, Perú, Polonia, Portugal, Reino Unido, República Centroafricana, República Democrática del Congo, República Dominicana, República del Congo, Ruanda, Rumanía, Rusia, Samoa, San Cristóbal y Nieves, San Marino, San Vicente y las Granadinas, Santa Lucía, Santo Tomé y Príncipe, Senegal, Serbia, Seychelles, Sierra Leona, Singapur, Siria, Somalia, Sri Lanka, Sudáfrica, Sudán, Sudán del Sur, Suecia, Suiza, Surinam, Tailandia, Taiwán, Tanzania, Tayikistán, Timor Oriental, Togo, Tonga, Trinidad y Tobago, Turkmenistán, Turquía, Tuvalu, Túnez, Ucrania, Uganda, Uruguay, Uzbekistán, Vanuatu, Venezuela, Vietnam, Yemen, Yibuti, Zambia, Zimbabue`.split(', ');

LISTAS.podcast=['The Book Club','Primero los próximos episodios, luego los que ya salieron. Las páginas son aproximadas: pon las de tu edición.',PODCAST.split('\n').map(l=>{const [ti,au,pa,ex,pg,de,fl]=l.split('|');return{ti,au,pa,ex,pg:+pg,de,mo:[],pod:true,...(fl>=new Date().toLocaleDateString('sv')?{fl}:{})}})];
