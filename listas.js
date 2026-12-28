// Listas de partida: [título, autor, país, extensión c|m|l, de qué va]
const LISTAS={
paises:['Un libro por país','Dieciséis países: ocho clásicos y ocho novelas de este siglo.',[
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
autoras:['Una autora por país','Dieciséis autoras de dieciséis países.',[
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
for(const k in LISTAS)LISTAS[k][2]=LISTAS[k][2].map(([ti,au,pa,ex,de])=>({ti,au,pa,ex,de,mo:k==='ligera'?['Ligero']:[]}));
// Los 193 países de la ONU, más Ciudad del Vaticano, Palestina, Taiwán y Kosovo
const MAPA={
'África':'Angola, Argelia, Benín, Botsuana, Burkina Faso, Burundi, Cabo Verde, Camerún, Chad, Comoras, Costa de Marfil, Egipto, Eritrea, Esuatini, Etiopía, Gabón, Gambia, Ghana, Guinea, Guinea-Bisáu, Guinea Ecuatorial, Kenia, Lesoto, Liberia, Libia, Madagascar, Malaui, Mali, Marruecos, Mauricio, Mauritania, Mozambique, Namibia, Níger, Nigeria, República Centroafricana, República del Congo, República Democrática del Congo, Ruanda, Santo Tomé y Príncipe, Senegal, Seychelles, Sierra Leona, Somalia, Sudáfrica, Sudán, Sudán del Sur, Tanzania, Togo, Túnez, Uganda, Yibuti, Zambia, Zimbabue',
'América':'Antigua y Barbuda, Argentina, Bahamas, Barbados, Belice, Bolivia, Brasil, Canadá, Chile, Colombia, Costa Rica, Cuba, Dominica, Ecuador, El Salvador, Estados Unidos, Granada, Guatemala, Guyana, Haití, Honduras, Jamaica, México, Nicaragua, Panamá, Paraguay, Perú, República Dominicana, San Cristóbal y Nieves, San Vicente y las Granadinas, Santa Lucía, Surinam, Trinidad y Tobago, Uruguay, Venezuela',
'Asia':'Afganistán, Arabia Saudí, Armenia, Azerbaiyán, Bangladés, Baréin, Birmania, Brunéi, Bután, Camboya, Catar, China, Corea del Norte, Corea del Sur, Emiratos Árabes Unidos, Filipinas, Georgia, India, Indonesia, Irak, Irán, Israel, Japón, Jordania, Kazajistán, Kirguistán, Kuwait, Laos, Líbano, Malasia, Maldivas, Mongolia, Nepal, Omán, Pakistán, Palestina, Singapur, Siria, Sri Lanka, Tailandia, Taiwán, Tayikistán, Timor Oriental, Turkmenistán, Turquía, Uzbekistán, Vietnam, Yemen',
'Europa':'Albania, Alemania, Andorra, Austria, Bélgica, Bielorrusia, Bosnia y Herzegovina, Bulgaria, Chequia, Chipre, Ciudad del Vaticano, Croacia, Dinamarca, Eslovaquia, Eslovenia, España, Estonia, Finlandia, Francia, Grecia, Hungría, Irlanda, Islandia, Italia, Kosovo, Letonia, Liechtenstein, Lituania, Luxemburgo, Macedonia del Norte, Malta, Moldavia, Mónaco, Montenegro, Noruega, Países Bajos, Polonia, Portugal, Reino Unido, Rumanía, Rusia, San Marino, Serbia, Suecia, Suiza, Ucrania',
'Oceanía':'Australia, Fiyi, Islas Marshall, Islas Salomón, Kiribati, Micronesia, Nauru, Nueva Zelanda, Palaos, Papúa Nueva Guinea, Samoa, Tonga, Tuvalu, Vanuatu'};
for(const k in MAPA)MAPA[k]=MAPA[k].split(', ');
