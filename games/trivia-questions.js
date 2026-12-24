// Every question in Trivia Night. One question per line:
//   Question | right answer | wrong answer | wrong answer | wrong answer
// The game shuffles the answers. To add a question, add a line. To add a category, copy a whole { ... } block.
const TRIVIA=[
{id:'broadway',name:'Broadway shows',color:'#c2255c',questions:`
Who wrote the music, lyrics and book for Hamilton?|Lin-Manuel Miranda|Stephen Schwartz|Jason Robert Brown|Robert Lopez
Which musical is based on T. S. Eliot's poems about felines?|Cats|The Lion King|Honk!|Seussical
Wicked tells the backstory of characters from which book?|The Wonderful Wizard of Oz|Alice's Adventures in Wonderland|Peter Pan|The Snow Queen
What is the name of the green-skinned witch in Wicked?|Elphaba|Glinda|Nessarose|Morrible
Which Puccini opera inspired Rent?|La bohème|Tosca|Turandot|Madama Butterfly
Who composed The Phantom of the Opera?|Andrew Lloyd Webber|Claude-Michel Schönberg|Stephen Sondheim|Alan Menken
Les Misérables is based on a novel by which author?|Victor Hugo|Alexandre Dumas|Émile Zola|Gustave Flaubert
What is the stolen item that sends Jean Valjean to prison in Les Misérables?|A loaf of bread|A silver candlestick|A horse|A gold watch
West Side Story is a modern retelling of which play?|Romeo and Juliet|Othello|Much Ado About Nothing|Twelfth Night
What are the two rival gangs in West Side Story?|The Jets and the Sharks|The Aces and the Kings|The T-Birds and the Scorpions|The Lions and the Tigers
Which show features a barber who takes revenge with his razors?|Sweeney Todd|The Barber of Seville|Assassins|Little Shop of Horrors
What kind of creature is Audrey II in Little Shop of Horrors?|A man-eating plant|A giant spider|A vampire bat|A talking snake
Which musical is set in the fictional village of Anatevka?|Fiddler on the Roof|The Music Man|Brigadoon|Oklahoma!
What is Tevye's job in Fiddler on the Roof?|Milkman|Tailor|Butcher|Innkeeper
Which musical features the songs of ABBA?|Mamma Mia!|Jersey Boys|Rock of Ages|Xanadu
Jersey Boys tells the story of which group?|The Four Seasons|The Beach Boys|The Temptations|The Drifters
Which musical follows two murderous women in the Jazz Age?|Chicago|Cabaret|Thoroughly Modern Millie|Guys and Dolls
What is the name of the nightclub in Cabaret?|The Kit Kat Klub|The Hot Box|The Blue Angel|The Copacabana
In which city is Cabaret set?|Berlin|Paris|Vienna|New York
Which awards honor the best of Broadway each year?|The Tony Awards|The Obie Awards|The Olivier Awards|The Emmy Awards
Who directed The Lion King on Broadway and designed its costumes?|Julie Taymor|Susan Stroman|Harold Prince|Bob Fosse
Which musical was created by the makers of South Park with Robert Lopez?|The Book of Mormon|Avenue Q|Spamalot|Something Rotten!
In The Book of Mormon, to which country are the missionaries sent?|Uganda|Kenya|Nigeria|Ghana
Which musical uses puppets to explore grown-up life in New York?|Avenue Q|Sesame Street Live|Shrek the Musical|Hand to God
Spamalot is lovingly adapted from which film?|Monty Python and the Holy Grail|The Princess Bride|Excalibur|Robin Hood: Men in Tights
Which musical is about dancers auditioning for a show?|A Chorus Line|42nd Street|Dancin'|On Your Toes
Who wrote both the music and lyrics for Company, Follies and Into the Woods?|Stephen Sondheim|Cole Porter|Irving Berlin|Jerry Herman
Into the Woods weaves together stories from which source?|Classic fairy tales|Greek myths|Shakespeare's comedies|Aesop's fables
What was the first musical Rodgers and Hammerstein wrote together?|Oklahoma!|Carousel|South Pacific|The King and I
Which Rodgers and Hammerstein show follows the von Trapp family?|The Sound of Music|Carousel|Flower Drum Song|State Fair
My Fair Lady is based on which play by George Bernard Shaw?|Pygmalion|Major Barbara|Saint Joan|Man and Superman
What does Eliza Doolittle sell at the start of My Fair Lady?|Flowers|Matches|Oranges|Newspapers
Hairspray is set in which American city?|Baltimore|Philadelphia|Detroit|Cleveland
Dear Evan Hansen has music and lyrics by which team?|Pasek and Paul|Kander and Ebb|Lerner and Loewe|Ahrens and Flaherty
Come From Away takes place in which part of Canada?|Newfoundland|Nova Scotia|Quebec|British Columbia
Hadestown retells the myth of Eurydice and whom?|Orpheus|Perseus|Theseus|Odysseus
Six is about the wives of which king?|Henry VIII|Louis XIV|Charles II|Richard III
In Annie, which billionaire takes the orphan into his home?|Oliver Warbucks|Horace Vandergelder|Harold Hill|Max Bialystock
In The Producers, what do the two leads try to put on?|A guaranteed flop|A royal wedding|A circus|A beauty pageant
Which Manhattan street has the nickname "The Deuce"?|42nd Street|34th Street|57th Street|14th Street
In Guys and Dolls, what is Nathan Detroit trying to find a place for?|A floating craps game|A new nightclub|A boxing match|A poker school
In The Music Man, what does Harold Hill claim he will start?|A boys' band|A barbershop|A newspaper|A baseball team
`},
{id:'screen',name:'Movies & TV',color:'#5f3dc4',questions:`
Who directed Jaws and E.T.?|Steven Spielberg|George Lucas|Ridley Scott|Robert Zemeckis
Which movie features a sinking ship and a necklace called the Heart of the Ocean?|Titanic|The Poseidon Adventure|A Night to Remember|Cast Away
What was Pixar's first feature film?|Toy Story|A Bug's Life|Finding Nemo|Monsters, Inc.
What kind of fish is Nemo?|Clownfish|Angelfish|Blue tang|Goldfish
Which film won the first Academy Award for Best Picture?|Wings|Sunrise|The Jazz Singer|Metropolis
In The Wizard of Oz film, what color are Dorothy's slippers?|Ruby red|Silver|Emerald green|Gold
What is the coffee shop in Friends called?|Central Perk|Café Nervosa|The Max|Monk's
Which show is set at Dunder Mifflin?|The Office|Parks and Recreation|30 Rock|Superstore
In which city does The Office (US) take place?|Scranton|Allentown|Pittsburgh|Albany
Who played Jack in Titanic?|Leonardo DiCaprio|Brad Pitt|Matt Damon|Johnny Depp
Which 1994 film features a man telling his life story from a bench?|Forrest Gump|Pulp Fiction|The Shawshank Redemption|Speed
Who voiced the Genie in Disney's 1992 Aladdin?|Robin Williams|Eddie Murphy|Jim Carrey|Billy Crystal
Which film series features a character named Katniss Everdeen?|The Hunger Games|Divergent|The Maze Runner|Twilight
What is the name of the kingdom in Frozen?|Arendelle|Corona|DunBroch|Genovia
Who directed Psycho and Vertigo?|Alfred Hitchcock|Orson Welles|Billy Wilder|Stanley Kubrick
Which classic film includes a piano player named Sam at Rick's Café?|Casablanca|Citizen Kane|The Maltese Falcon|Gilda
Which movie musical stars Gene Kelly splashing in puddles?|Singin' in the Rain|An American in Paris|On the Town|Top Hat
In Back to the Future, what car is the time machine?|DeLorean|Corvette|Mustang|Camaro
What speed must the car reach in Back to the Future?|88 miles per hour|77 miles per hour|99 miles per hour|100 miles per hour
In The Matrix, which color pill does Neo take?|Red|Blue|Green|White
What is the name of the toy cowboy in Toy Story?|Woody|Buzz|Rex|Stinky Pete
Which TV family lives on Evergreen Terrace?|The Simpsons|The Griffins|The Belchers|The Jetsons
What instrument does Lisa Simpson play?|Saxophone|Trumpet|Clarinet|Violin
Which actor played the title role in Iron Man?|Robert Downey Jr.|Chris Evans|Chris Hemsworth|Mark Ruffalo
Which 2018 Marvel film is set largely in the nation of Wakanda?|Black Panther|Captain Marvel|Doctor Strange|Thor: Ragnarok
Which South Korean film won Best Picture at the 2020 Oscars?|Parasite|Oldboy|Minari|Train to Busan
In Breaking Bad, what subject did Walter White teach?|Chemistry|Physics|Biology|Math
Which series follows the Crawley family and their servants?|Downton Abbey|Bridgerton|The Crown|Upstairs, Downstairs
Which show is set in Hawkins, Indiana?|Stranger Things|Riverdale|Twin Peaks|The X-Files
Who created Star Trek?|Gene Roddenberry|Rod Serling|George Lucas|Isaac Asimov
In which city is the sitcom Cheers set?|Boston|Chicago|Philadelphia|New York
Which game show has contestants answer in the form of a question?|Jeopardy!|Wheel of Fortune|Family Feud|The Price Is Right
Who played the Joker in The Dark Knight?|Heath Ledger|Jack Nicholson|Joaquin Phoenix|Jared Leto
Which 1993 film brought dinosaurs back to life in a theme park?|Jurassic Park|The Lost World|Godzilla|King Kong
Which film includes a volleyball named Wilson?|Cast Away|Top Gun|Life of Pi|The Beach
Who directed Pulp Fiction?|Quentin Tarantino|Martin Scorsese|David Fincher|Guy Ritchie
Which studio made Spirited Away?|Studio Ghibli|Toei Animation|Madhouse|Aardman
In Home Alone, what city is Kevin's family flying to?|Paris|London|Rome|Miami
What is the name of the hotel in The Shining?|The Overlook Hotel|The Bates Motel|The Grand Budapest|The Stanley Lodge
Which film has the most famous line about an offer that can't be refused?|The Godfather|Goodfellas|Scarface|Casino
`},
{id:'music',name:'Music',color:'#d9480f',questions:`
How many keys does a standard piano have?|88|76|92|100
Which band recorded Abbey Road?|The Beatles|The Rolling Stones|The Who|The Kinks
Who is known as the King of Pop?|Michael Jackson|Prince|Elvis Presley|Stevie Wonder
Who is known as the Queen of Soul?|Aretha Franklin|Diana Ross|Etta James|Tina Turner
Which composer went deaf later in life but kept writing symphonies?|Beethoven|Mozart|Bach|Haydn
Who composed The Four Seasons violin concertos?|Vivaldi|Handel|Corelli|Paganini
How many strings does a standard guitar have?|6|4|5|8
How many strings does a violin have?|4|5|6|3
Which band was fronted by Freddie Mercury?|Queen|Led Zeppelin|Genesis|Aerosmith
Which singer released the album 21?|Adele|Amy Winehouse|Duffy|Dido
Which singer released the album 1989?|Taylor Swift|Katy Perry|Lorde|Ariana Grande
What country is the band U2 from?|Ireland|England|Scotland|Australia
What country is the group ABBA from?|Sweden|Norway|Denmark|Germany
Which instrument did Louis Armstrong famously play?|Trumpet|Saxophone|Piano|Trombone
Which instrument did Miles Davis play?|Trumpet|Double bass|Drums|Clarinet
Which music term means "getting gradually louder"?|Crescendo|Staccato|Legato|Adagio
Which music term means "short and detached"?|Staccato|Legato|Vibrato|Rubato
What does "forte" tell a musician to do?|Play loudly|Play softly|Play quickly|Play slowly
Which family of instruments does the clarinet belong to?|Woodwind|Brass|String|Percussion
Which family of instruments does the tuba belong to?|Brass|Woodwind|String|Percussion
Who wrote the opera The Magic Flute?|Mozart|Verdi|Wagner|Rossini
Who composed the ballet Swan Lake?|Tchaikovsky|Stravinsky|Prokofiev|Debussy
Which American city is the home of the Grand Ole Opry?|Nashville|Memphis|Austin|Branson
Which record label is known as Hitsville U.S.A.?|Motown|Stax|Atlantic|Sun
Which city is considered the birthplace of jazz?|New Orleans|Chicago|Kansas City|St. Louis
Reggae music comes from which country?|Jamaica|Cuba|Trinidad and Tobago|Brazil
Which rock star was known as The Boss?|Bruce Springsteen|Tom Petty|Bob Seger|Billy Joel
Which singer played Ziggy Stardust?|David Bowie|Marc Bolan|Elton John|Lou Reed
Who recorded the album Purple Rain?|Prince|Rick James|Michael Jackson|George Clinton
Which band made The Dark Side of the Moon?|Pink Floyd|Yes|Deep Purple|Black Sabbath
Which band did Kurt Cobain lead?|Nirvana|Pearl Jam|Soundgarden|Alice in Chains
Who released the album Lemonade in 2016?|Beyoncé|Rihanna|Solange|Alicia Keys
Which songwriter won the Nobel Prize in Literature in 2016?|Bob Dylan|Leonard Cohen|Paul Simon|Joni Mitchell
How many musicians are in a quartet?|4|3|5|8
How many lines are on a standard music staff?|5|4|6|7
Who is known as the Man in Black?|Johnny Cash|Roy Orbison|Willie Nelson|Waylon Jennings
Which festival took place on a farm in Bethel, New York, in 1969?|Woodstock|Monterey Pop|Altamont|Newport Folk
Which composer wrote Rhapsody in Blue?|George Gershwin|Aaron Copland|Leonard Bernstein|Duke Ellington
What is the highest female singing voice?|Soprano|Alto|Mezzo-soprano|Contralto
Which plucked instrument usually has 47 strings and seven pedals?|Concert harp|Sitar|Lute|Zither
`},
{id:'science',name:'Science',color:'#1971c2',questions:`
What is the chemical symbol for gold?|Au|Ag|Go|Gd
What is the chemical symbol for sodium?|Na|So|Sd|S
Which planet is the largest in our solar system?|Jupiter|Saturn|Neptune|Uranus
Which planet is closest to the Sun?|Mercury|Venus|Mars|Earth
Which planet is the hottest in our solar system?|Venus|Mercury|Mars|Jupiter
What gas do plants take in for photosynthesis?|Carbon dioxide|Oxygen|Nitrogen|Hydrogen
What gas makes up most of Earth's atmosphere?|Nitrogen|Oxygen|Carbon dioxide|Argon
How many bones are in the adult human body?|206|186|226|256
What is the largest organ of the human body?|Skin|Liver|Lungs|Brain
Which blood cells carry oxygen?|Red blood cells|White blood cells|Platelets|Plasma cells
What part of the cell is called its powerhouse?|Mitochondrion|Nucleus|Ribosome|Vacuole
What is the hardest natural substance on Earth?|Diamond|Quartz|Topaz|Granite
What does DNA stand for?|Deoxyribonucleic acid|Dinitrogen acid|Dual nucleic acid|Deoxyribose nitrate
What is the lightest element?|Hydrogen|Helium|Lithium|Oxygen
What is the atomic number of carbon?|6|12|8|14
What force pulls objects toward Earth?|Gravity|Friction|Magnetism|Inertia
Who developed the theory of general relativity?|Albert Einstein|Isaac Newton|Niels Bohr|Max Planck
Who proposed evolution by natural selection in On the Origin of Species?|Charles Darwin|Gregor Mendel|Louis Pasteur|Carl Linnaeus
Who discovered penicillin?|Alexander Fleming|Jonas Salk|Louis Pasteur|Edward Jenner
Who was the first person to win two Nobel Prizes?|Marie Curie|Linus Pauling|Albert Einstein|Ernest Rutherford
At what temperature does water boil at sea level, in Celsius?|100 degrees|90 degrees|112 degrees|212 degrees
At what temperature does water freeze, in Fahrenheit?|32 degrees|0 degrees|10 degrees|40 degrees
What is the unit of electrical resistance?|Ohm|Volt|Watt|Ampere
What is the unit of force?|Newton|Joule|Pascal|Hertz
About how long does sunlight take to reach Earth?|8 minutes|8 seconds|1 hour|1 day
What is the name of our galaxy?|The Milky Way|Andromeda|The Whirlpool|The Sombrero
What is the closest star to Earth?|The Sun|Proxima Centauri|Sirius|Polaris
Which scale measures how acidic something is?|pH scale|Richter scale|Kelvin scale|Mohs scale
Which scale measures the hardness of minerals?|Mohs scale|Beaufort scale|Scoville scale|pH scale
What do you call a scientist who studies fossils?|Paleontologist|Archaeologist|Meteorologist|Seismologist
What is the study of weather called?|Meteorology|Geology|Astronomy|Ecology
Which vitamin does skin make in sunlight?|Vitamin D|Vitamin A|Vitamin C|Vitamin K
Which metal is liquid at room temperature?|Mercury|Lead|Tin|Zinc
What is frozen carbon dioxide called?|Dry ice|Black ice|Permafrost|Slush
What is table salt's chemical name?|Sodium chloride|Potassium chloride|Calcium carbonate|Sodium bicarbonate
Which part of the eye controls how much light gets in?|Iris|Retina|Cornea|Optic nerve
How many chambers does the human heart have?|4|2|3|6
Which space telescope launched in December 2021?|James Webb|Hubble|Kepler|Spitzer
Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|John Glenn
What are the three common states of matter?|Solid, liquid and gas|Hot, warm and cold|Rock, water and wind|Acid, base and salt
`},
{id:'geography',name:'Geography',color:'#2b8a3e',questions:`
What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth
What is the capital of Canada?|Ottawa|Toronto|Montreal|Vancouver
What is the capital of Brazil?|Brasília|Rio de Janeiro|São Paulo|Salvador
What is the capital of Turkey?|Ankara|Istanbul|Izmir|Antalya
What is the capital of New Zealand?|Wellington|Auckland|Christchurch|Dunedin
What is the capital of Switzerland?|Bern|Zurich|Geneva|Basel
What is the capital of Morocco?|Rabat|Casablanca|Marrakesh|Fez
What is the capital of Vietnam?|Hanoi|Ho Chi Minh City|Da Nang|Hue
Which is the largest country by area?|Russia|Canada|China|United States
Which is the smallest country in the world?|Vatican City|Monaco|San Marino|Liechtenstein
Which is the largest ocean?|Pacific|Atlantic|Indian|Arctic
Which is the largest hot desert?|Sahara|Gobi|Kalahari|Mojave
What is the tallest mountain above sea level?|Mount Everest|K2|Kilimanjaro|Denali
What is the tallest mountain in Africa?|Kilimanjaro|Mount Kenya|Mount Elgon|Table Mountain
What is the highest mountain in North America?|Denali|Mount Logan|Mount Whitney|Pikes Peak
Which river flows through Paris?|Seine|Loire|Rhône|Thames
Which river flows through London?|Thames|Severn|Avon|Mersey
Which river flows through the Grand Canyon?|Colorado|Rio Grande|Missouri|Snake
Which continent has the most countries?|Africa|Asia|Europe|South America
Which country is shaped like a boot?|Italy|Greece|Portugal|Croatia
Machu Picchu is in which country?|Peru|Bolivia|Ecuador|Chile
Angkor Wat is in which country?|Cambodia|Thailand|Laos|Vietnam
The ancient city of Petra is in which country?|Jordan|Egypt|Lebanon|Syria
Which US state is the largest by area?|Alaska|Texas|California|Montana
Which US state is the smallest by area?|Rhode Island|Delaware|Connecticut|Hawaii
What is the capital of New York State?|Albany|Buffalo|New York City|Syracuse
What is the capital of California?|Sacramento|Los Angeles|San Francisco|San Diego
What is the capital of Texas?|Austin|Houston|Dallas|San Antonio
Which Great Lake lies entirely within the United States?|Lake Michigan|Lake Superior|Lake Erie|Lake Ontario
Which strait separates Alaska and Russia?|Bering Strait|Strait of Magellan|Strait of Hormuz|Davis Strait
Which sea is so salty that swimmers float easily?|The Dead Sea|The Red Sea|The Black Sea|The North Sea
Which canal connects the Mediterranean and Red Seas?|Suez Canal|Panama Canal|Kiel Canal|Corinth Canal
What is the largest island in the world?|Greenland|Madagascar|Borneo|New Guinea
Which country has a maple leaf on its flag?|Canada|Lebanon|Cyprus|Norway
Which country's flag is a red circle on white?|Japan|Bangladesh|South Korea|Poland
Which European city is known for its canals and gondolas?|Venice|Bruges|Amsterdam|Porto
The Faroe Islands are a self-governing part of which kingdom?|Denmark|Norway|The United Kingdom|Sweden
On which continent is the country of Suriname?|South America|Africa|Asia|Europe
Which mountain range separates France and Spain?|Pyrenees|Alps|Carpathians|Apennines
Which imaginary line sits at zero degrees latitude?|The equator|The prime meridian|The Tropic of Cancer|The Arctic Circle
`},
{id:'history',name:'History',color:'#8a5a19',questions:`
In what year did World War II end?|1945|1943|1947|1950
In what year did World War I begin?|1914|1912|1916|1918
Who was the first president of the United States?|George Washington|John Adams|Thomas Jefferson|Benjamin Franklin
Who was the main author of the Declaration of Independence?|Thomas Jefferson|James Madison|Alexander Hamilton|John Hancock
Which US president issued the Emancipation Proclamation?|Abraham Lincoln|Ulysses S. Grant|Andrew Johnson|James Buchanan
In what year did the Titanic sink?|1912|1905|1915|1921
In what year did the Berlin Wall fall?|1989|1985|1991|1979
Which civilization built Machu Picchu?|The Inca|The Maya|The Aztec|The Olmec
Which ancient people built the pyramids at Giza?|Egyptians|Persians|Romans|Phoenicians
Who was the last active pharaoh of ancient Egypt?|Cleopatra VII|Nefertiti|Hatshepsut|Ramses II
Which Roman city was buried by Mount Vesuvius in the year 79?|Pompeii|Carthage|Ostia|Ravenna
Which leader was assassinated on the Ides of March?|Julius Caesar|Augustus|Nero|Caligula
Who was the first emperor of Rome?|Augustus|Julius Caesar|Tiberius|Trajan
What document did King John of England seal in 1215?|Magna Carta|Bill of Rights|Domesday Book|Act of Union
Which plague swept Europe in the 1340s?|The Black Death|Cholera|Smallpox|Yellow fever
Who painted the ceiling of the Sistine Chapel?|Michelangelo|Raphael|Leonardo da Vinci|Botticelli
Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Titian|Rembrandt
Which empire did Genghis Khan found?|Mongol|Ottoman|Persian|Mughal
Which French leader was defeated at Waterloo?|Napoleon Bonaparte|Louis XVI|Charles de Gaulle|Robespierre
Which queen was executed during the French Revolution?|Marie Antoinette|Catherine de' Medici|Anne Boleyn|Mary, Queen of Scots
Who led nonviolent resistance to British rule in India?|Mahatma Gandhi|Indira Gandhi|Rajiv Gandhi|Muhammad Ali Jinnah
Who became South Africa's president in 1994?|Nelson Mandela|Desmond Tutu|F. W. de Klerk|Thabo Mbeki
Who refused to give up her bus seat in Montgomery in 1955?|Rosa Parks|Harriet Tubman|Coretta Scott King|Ruby Bridges
Who guided people to freedom on the Underground Railroad?|Harriet Tubman|Sojourner Truth|Ida B. Wells|Clara Barton
Who was the first woman to fly solo across the Atlantic?|Amelia Earhart|Bessie Coleman|Sally Ride|Harriet Quimby
Where did the Wright brothers make their first powered flight?|Kitty Hawk area, North Carolina|Dayton, Ohio|Long Island, New York|San Diego, California
Who was the first human in space?|Yuri Gagarin|Alan Shepard|Neil Armstrong|Valentina Tereshkova
In what year did humans first land on the Moon?|1969|1965|1972|1959
Which country gave the Statue of Liberty to the United States?|France|England|Italy|Spain
From which country did the United States buy Alaska?|Russia|Canada|Britain|Japan
Which wall was built across northern England by the Romans?|Hadrian's Wall|Offa's Dyke|The Aurelian Wall|The Long Wall
Which ship carried the Pilgrims to Plymouth in 1620?|Mayflower|Santa Maria|Endeavour|Beagle
Who was British prime minister for most of World War II?|Winston Churchill|Neville Chamberlain|Clement Attlee|Anthony Eden
Which US state was the last to join the union?|Hawaii|Alaska|Arizona|New Mexico
What was Istanbul called before it was Istanbul?|Constantinople|Alexandria|Antioch|Thessalonica
Which trade route linked China with the Mediterranean?|The Silk Road|The Amber Road|The Appian Way|The Spice Trail
Which invention is Johannes Gutenberg known for?|Movable-type printing press in Europe|The telescope|The steam engine|The telegraph
Who invented the telephone patented in 1876?|Alexander Graham Bell|Thomas Edison|Nikola Tesla|Samuel Morse
What did the 19th Amendment to the US Constitution protect?|Women's right to vote|Freedom of speech|The right to a jury|The income tax
What did Prohibition ban in the United States?|Alcohol sales|Tobacco|Gambling|Jazz clubs
`},
{id:'food',name:'Food & drink',color:'#e03131',questions:`
What is the main ingredient in guacamole?|Avocado|Tomato|Cucumber|Green pepper
What is the main ingredient in hummus?|Chickpeas|Lentils|White beans|Eggplant
Which country did sushi as we know it come from?|Japan|China|Korea|Thailand
Which country is most closely linked with the baguette?|France|Italy|Spain|Belgium
What is tofu made from?|Soybeans|Rice|Milk|Peas
Which spice is the most expensive by weight?|Saffron|Vanilla|Cardamom|Cinnamon
Which flower does saffron come from?|Crocus|Lily|Orchid|Marigold
What plant does vanilla come from?|Orchid|Lily|Mint|Palm
Which nut is used in traditional marzipan?|Almond|Walnut|Pistachio|Cashew
Which nut is in classic pesto alla genovese?|Pine nut|Almond|Hazelnut|Pecan
What is the main herb in classic pesto?|Basil|Parsley|Cilantro|Mint
What cheese is traditionally used in tiramisu?|Mascarpone|Ricotta|Mozzarella|Gorgonzola
What cheese is traditionally used in Greek salad?|Feta|Brie|Cheddar|Gouda
Traditional Roquefort cheese is made from which animal's milk?|Sheep|Cow|Goat|Water buffalo
What is the Italian phrase for pasta cooked firm to the bite?|Al dente|Al fresco|Al forno|Al pesto
Which pasta's name means "little worms"?|Vermicelli|Farfalle|Penne|Orzo
Which pasta is shaped like bow ties?|Farfalle|Rigatoni|Fusilli|Linguine
What is the rice in risotto usually called?|Arborio|Basmati|Jasmine|Sticky rice
What is kimchi usually made from?|Napa cabbage|Carrots|Bean sprouts|Lotus root
What gives beets their red color?|Betalains|Chlorophyll|Carotene|Iron
What are dried grapes called?|Raisins|Prunes|Dates|Figs
What are dried plums called?|Prunes|Raisins|Currants|Sultanas
Which fruit has its seeds on the outside?|Strawberry|Blueberry|Kiwi|Raspberry
Which fruit is known for its very strong smell in Southeast Asia?|Durian|Lychee|Mangosteen|Rambutan
What is the base spirit in a mojito?|Rum|Vodka|Gin|Tequila
What is the base spirit in a margarita?|Tequila|Rum|Gin|Whiskey
What plant is tequila made from?|Blue agave|Corn|Sugar cane|Barley
What fruit is wine usually made from?|Grapes|Apples|Pears|Plums
Which drink is made by forcing hot water through finely ground coffee?|Espresso|Cold brew|Chai|Matcha
What is matcha?|Powdered green tea|Roasted barley|Ground coffee|Dried seaweed
Oktoberfest began in which country?|Germany|Austria|Poland|Netherlands
Paella comes from which country?|Spain|Portugal|Mexico|Italy
Poutine, fries with gravy and cheese curds, comes from which country?|Canada|France|Belgium|Ireland
What scale measures how hot a chili pepper is?|Scoville|Richter|Mohs|Kelvin
What is the main ingredient in a traditional meringue besides sugar?|Egg whites|Cream|Butter|Flour
What makes bread rise?|Yeast|Salt|Butter|Gluten powder
What is a baker's dozen?|13|12|14|10
Which food never really spoils when sealed and kept dry?|Honey|Butter|Bread|Yogurt
Which spirit gets its main flavor from juniper berries?|Gin|Rum|Bourbon|Brandy
What is the Japanese soup base made from kelp and bonito flakes called?|Dashi|Mirin|Ponzu|Teriyaki
`},
{id:'sports',name:'Sports',color:'#0b7285',questions:`
How many players from one team are on a soccer field?|11|10|9|12
How many players from one team are on a basketball court?|5|6|7|4
How many players from one baseball team play in the field?|9|8|10|11
How many points is a touchdown worth in American football?|6|7|3|5
How many holes are in a standard round of golf?|18|9|12|21
What is one stroke under par called in golf?|Birdie|Eagle|Bogey|Albatross
What is two strokes under par called in golf?|Eagle|Birdie|Bogey|Ace
What is a score of zero called in tennis?|Love|Nil|Duck|Blank
Which Grand Slam tennis event is played on grass?|Wimbledon|French Open|US Open|Australian Open
Which Grand Slam tennis event is played on clay?|French Open|Wimbledon|US Open|Australian Open
How many Grand Slam tennis tournaments are there each year?|4|3|5|6
What is a perfect score in ten-pin bowling?|300|200|250|400
What are three strikes in a row called in bowling?|A turkey|A hat trick|A triple|A clover
What are three goals by one hockey player called?|A hat trick|A turkey|A triple crown|A natural
What is hit in ice hockey?|A puck|A ball|A shuttlecock|A disc
What is hit in badminton?|A shuttlecock|A puck|A tennis ball|A quoit
How long is a marathon, to the nearest mile?|26 miles|20 miles|24 miles|30 miles
How many rings are on the Olympic flag?|5|4|6|7
Which city hosted the first modern Olympics in 1896?|Athens|Paris|London|Rome
Which country hosted the 2016 Summer Olympics?|Brazil|China|Japan|Greece
Who has won the most Olympic gold medals?|Michael Phelps|Usain Bolt|Carl Lewis|Mark Spitz
Which country has won the most men's soccer World Cups?|Brazil|Germany|Italy|Argentina
Which country won the 2022 men's soccer World Cup?|Argentina|France|Croatia|Brazil
Which country won the first men's soccer World Cup, in 1930?|Uruguay|Brazil|Argentina|Italy
Which jersey color does the Tour de France leader wear?|Yellow|Green|Red|White
Which swimming stroke is done on your back?|Backstroke|Butterfly|Breaststroke|Freestyle
What martial art's name means "gentle way"?|Judo|Karate|Kendo|Taekwondo
Which country did sumo wrestling come from?|Japan|China|Mongolia|Korea
Which sport was Muhammad Ali famous for?|Boxing|Wrestling|Track|Basketball
Which sport is Serena Williams famous for?|Tennis|Golf|Soccer|Swimming
Which sport is Simone Biles famous for?|Gymnastics|Figure skating|Diving|Track
Which player broke Major League Baseball's color barrier in 1947?|Jackie Robinson|Hank Aaron|Willie Mays|Satchel Paige
Which team did Michael Jordan win six NBA titles with?|Chicago Bulls|Washington Wizards|Boston Celtics|Los Angeles Lakers
What trophy goes to the NHL champion?|Stanley Cup|Lombardi Trophy|Claret Jug|Ryder Cup
What trophy goes to the Super Bowl winner?|Lombardi Trophy|Stanley Cup|Heisman Trophy|Davis Cup
Who invented basketball?|James Naismith|Abner Doubleday|Walter Camp|William Morgan
Which race joins the Preakness and Belmont Stakes in horse racing's US Triple Crown?|Kentucky Derby|Breeders' Cup|Grand National|Royal Ascot
In which sport do teams sweep the ice in front of a stone?|Curling|Bandy|Luge|Broomball
How many events are in a decathlon?|10|7|5|12
In which sport would you perform a slam dunk?|Basketball|Volleyball|Water polo|Handball
`},
{id:'animals',name:'Animals',color:'#5c7f16',questions:`
What is the largest animal ever known to have lived?|Blue whale|African elephant|Megalodon|Colossal squid
What is the fastest land animal?|Cheetah|Lion|Pronghorn|Greyhound
What is the tallest animal?|Giraffe|Elephant|Ostrich|Moose
What is the largest living bird?|Ostrich|Emu|Albatross|Condor
Which bird can fly backward?|Hummingbird|Swallow|Robin|Kingfisher
How many hearts does an octopus have?|3|1|2|8
How many legs does a spider have?|8|6|10|12
How many legs does an insect have?|6|8|4|10
What is a group of lions called?|A pride|A pack|A herd|A troop
What is a group of crows called?|A murder|A gaggle|A parliament|A charm
What is a group of owls called?|A parliament|A murder|A pride|A colony
What is a group of geese on the ground called?|A gaggle|A pod|A swarm|A pack
What is a baby kangaroo called?|Joey|Cub|Kit|Pup
What is a baby swan called?|Cygnet|Gosling|Duckling|Eaglet
What is a baby goat called?|Kid|Lamb|Calf|Foal
What is a female fox called?|Vixen|Doe|Sow|Hen
What do giant pandas mostly eat?|Bamboo|Fish|Berries|Honey
What do koalas mostly eat?|Eucalyptus leaves|Bamboo|Grass|Acacia bark
Which mammal can truly fly?|Bat|Flying squirrel|Sugar glider|Colugo
Which mammals lay eggs?|Platypuses and echidnas|Koalas and wombats|Otters and beavers|Sloths and anteaters
What is a male duck called?|Drake|Gander|Cob|Buck
Which penguin species is the largest?|Emperor|King|Adélie|Macaroni
On which continent do wild tigers live?|Asia|Africa|South America|Australia
In which big cat do most adult males grow a mane?|Lion|Leopard|Jaguar|Tiger
What color is a polar bear's skin?|Black|White|Pink|Gray
What is the only continent with no native ants?|Antarctica|Australia|Europe|South America
Which animal is known for building dams?|Beaver|Otter|Badger|Muskrat
What is a wolf's family group called?|A pack|A pride|A pod|A flock
What is a group of dolphins called?|A pod|A gaggle|A herd|A colony
Which sea creature is known for regrowing lost arms?|Starfish|Jellyfish|Seahorse|Dolphin
Which parent seahorse carries the babies?|The father|The mother|Both take turns|Neither
What does a caterpillar turn into?|A butterfly or moth|A beetle|A dragonfly|A grasshopper
What does a tadpole turn into?|A frog or toad|A lizard|A fish|A turtle
What do you call an animal that eats only plants?|Herbivore|Carnivore|Omnivore|Insectivore
What do you call an animal that is active at night?|Nocturnal|Diurnal|Migratory|Dormant
Which reptile is famous for changing its skin color?|Chameleon|Crocodile|Komodo dragon|Tortoise
What is the largest living lizard?|Komodo dragon|Green iguana|Gila monster|Water monitor
Which dog breed is known for its spots?|Dalmatian|Beagle|Boxer|Poodle
Which cat breed is known for having almost no fur?|Sphynx|Siamese|Persian|Maine Coon
What substance are rhinoceros horns made of?|Keratin|Bone|Ivory|Cartilage
`},
{id:'books',name:'Books & words',color:'#364fc7',questions:`
Who wrote Pride and Prejudice?|Jane Austen|Charlotte Brontë|George Eliot|Mary Shelley
Who wrote Frankenstein?|Mary Shelley|Bram Stoker|Edgar Allan Poe|H. G. Wells
Who wrote Dracula?|Bram Stoker|Mary Shelley|Robert Louis Stevenson|Oscar Wilde
Who wrote 1984?|George Orwell|Aldous Huxley|Ray Bradbury|Philip K. Dick
Who wrote Moby-Dick?|Herman Melville|Nathaniel Hawthorne|Mark Twain|Jack London
Who wrote The Great Gatsby?|F. Scott Fitzgerald|Ernest Hemingway|John Steinbeck|William Faulkner
Who wrote To Kill a Mockingbird?|Harper Lee|Truman Capote|Flannery O'Connor|Eudora Welty
Who wrote The Hobbit?|J. R. R. Tolkien|C. S. Lewis|Terry Pratchett|Philip Pullman
Who wrote The Lion, the Witch and the Wardrobe?|C. S. Lewis|J. R. R. Tolkien|Lewis Carroll|Roald Dahl
Who wrote Charlie and the Chocolate Factory?|Roald Dahl|Dr. Seuss|E. B. White|A. A. Milne
Who wrote Charlotte's Web?|E. B. White|Beverly Cleary|Roald Dahl|Judy Blume
Who wrote Don Quixote?|Miguel de Cervantes|Gabriel García Márquez|Jorge Luis Borges|Lope de Vega
Who wrote War and Peace?|Leo Tolstoy|Fyodor Dostoevsky|Anton Chekhov|Ivan Turgenev
Who wrote Crime and Punishment?|Fyodor Dostoevsky|Leo Tolstoy|Nikolai Gogol|Boris Pasternak
Who wrote One Hundred Years of Solitude?|Gabriel García Márquez|Isabel Allende|Pablo Neruda|Mario Vargas Llosa
Who wrote Beloved?|Toni Morrison|Alice Walker|Maya Angelou|Zora Neale Hurston
Who wrote The Handmaid's Tale?|Margaret Atwood|Ursula K. Le Guin|Doris Lessing|Alice Munro
Who wrote Jane Eyre?|Charlotte Brontë|Emily Brontë|Anne Brontë|Jane Austen
Who wrote Wuthering Heights?|Emily Brontë|Charlotte Brontë|Jane Austen|George Eliot
Who wrote A Christmas Carol?|Charles Dickens|Thomas Hardy|Washington Irving|Wilkie Collins
Who created Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Dorothy L. Sayers|G. K. Chesterton
Who created the detective Hercule Poirot?|Agatha Christie|Arthur Conan Doyle|Raymond Chandler|P. D. James
Which Shakespeare play features three witches?|Macbeth|Hamlet|King Lear|The Tempest
Which Shakespeare play is about the Prince of Denmark?|Hamlet|Macbeth|Othello|Richard II
In Shakespeare's Twelfth Night, who disguises herself as Cesario?|Viola|Olivia|Rosalind|Portia
Who is the captain hunting the white whale in Moby-Dick?|Ahab|Ishmael|Nemo|Flint
How many lines are in a sonnet?|14|10|12|16
How many syllables are in a traditional English-style haiku?|17|14|21|12
What is a word that reads the same forward and backward?|Palindrome|Anagram|Synonym|Acronym
What is a word that means the opposite of another?|Antonym|Synonym|Homonym|Pronoun
What do you call words that sound the same but are spelled differently?|Homophones|Synonyms|Antonyms|Acronyms
What do you call a word formed by rearranging another word's letters?|Anagram|Palindrome|Portmanteau|Oxymoron
"Brunch" blends two words. What is that kind of word called?|Portmanteau|Oxymoron|Anagram|Simile
What do you call a comparison that uses "like" or "as"?|Simile|Metaphor|Alliteration|Irony
What do you call repeating the same starting sound, as in "busy bees"?|Alliteration|Rhyme|Assonance|Hyperbole
Which word is an example of onomatopoeia?|Buzz|Table|Quickly|Yellow
What is the most common letter in English?|E|A|T|S
Which language has the most native speakers?|Mandarin Chinese|English|Spanish|Hindi
What is a person's account of their own life called?|Autobiography|Biography|Anthology|Almanac
Which punctuation mark joins two closely related sentences?|Semicolon|Apostrophe|Hyphen|Ellipsis
`}];
for(const c of TRIVIA)c.questions=c.questions.trim().split('\n').map(l=>{const[q,...a]=l.split('|').map(s=>s.trim());return{q,a}});
