// Every question in Trivia Night. One question per line:
//   Question | right answer | wrong answer | wrong answer | wrong answer
// Each category has two lists: questions (easier) and hard (worth double points). The game shuffles the answers. To add a question, add a line. To add a category, copy a whole { ... } block.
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
Who wrote the music and lyrics for Wicked?|Stephen Schwartz|Stephen Sondheim|Alan Menken|Marc Shaiman
Who wrote Rent?|Jonathan Larson|Jason Robert Brown|Adam Guettel|Tom Kitt
In which New York neighborhood is Rent set?|The East Village|Harlem|The Upper West Side|Tribeca
Who wrote the music for West Side Story?|Leonard Bernstein|George Gershwin|Richard Rodgers|Jule Styne
Who wrote the lyrics for West Side Story?|Stephen Sondheim|Oscar Hammerstein II|Alan Jay Lerner|Ira Gershwin
Which choreographer directed the original West Side Story?|Jerome Robbins|Bob Fosse|Agnes de Mille|Gower Champion
Which songwriting team wrote Chicago and Cabaret?|Kander and Ebb|Rodgers and Hart|Lerner and Loewe|Bock and Harnick
Which songwriting team wrote My Fair Lady and Camelot?|Lerner and Loewe|Rodgers and Hammerstein|Kander and Ebb|Comden and Green
Who wrote the music for Gypsy and Funny Girl?|Jule Styne|Jerry Herman|Cy Coleman|Harold Arlen
Who wrote the music and lyrics for Hello, Dolly! and Mame?|Jerry Herman|Cole Porter|Frank Loesser|Meredith Willson
Who wrote the music and lyrics for Annie Get Your Gun?|Irving Berlin|Cole Porter|Frank Loesser|Jerome Kern
Who wrote the music and lyrics for Guys and Dolls?|Frank Loesser|Irving Berlin|Meredith Willson|Jerry Herman
Who wrote the music and lyrics for The Music Man?|Meredith Willson|Frank Loesser|Cole Porter|Jule Styne
Who wrote the music and lyrics for Kiss Me, Kate and Anything Goes?|Cole Porter|Irving Berlin|Noël Coward|George Gershwin
Kiss Me, Kate is built around a production of which Shakespeare play?|The Taming of the Shrew|The Comedy of Errors|As You Like It|The Tempest
What is Dolly Levi's main profession in Hello, Dolly!?|Matchmaker|Dressmaker|Actress|Teacher
Which star created the role of Dolly in Hello, Dolly! on Broadway?|Carol Channing|Ethel Merman|Angela Lansbury|Mary Martin
Which star created the role of Mama Rose in Gypsy?|Ethel Merman|Patti LuPone|Bernadette Peters|Tyne Daly
Which star created the role of Fanny Brice in Funny Girl?|Barbra Streisand|Liza Minnelli|Chita Rivera|Carol Burnett
Which star first played Elphaba in Wicked on Broadway?|Idina Menzel|Sutton Foster|Kristin Chenoweth|Audra McDonald
Which star first played Glinda in Wicked on Broadway?|Kristin Chenoweth|Kelli O'Hara|Idina Menzel|Laura Benanti
Which star created the role of Eliza Doolittle in My Fair Lady on Broadway?|Julie Andrews|Audrey Hepburn|Mary Martin|Barbara Cook
Which star first played Mrs. Lovett in Sweeney Todd on Broadway?|Angela Lansbury|Patti LuPone|Bernadette Peters|Elaine Stritch
What does Mrs. Lovett sell in Sweeney Todd?|Meat pies|Flowers|Wigs|Fish
On which street is Sweeney Todd's barber shop?|Fleet Street|Baker Street|Drury Lane|Downing Street
Who directed and choreographed the original Pippin?|Bob Fosse|Jerome Robbins|Michael Bennett|Tommy Tune
Who conceived, directed and choreographed A Chorus Line?|Michael Bennett|Bob Fosse|Gower Champion|Hal Prince
Which musical is set at Rydell High?|Grease|Hairspray|Bye Bye Birdie|Zombie Prom
In Bye Bye Birdie, what is about to happen to Conrad Birdie?|He is being drafted|He is getting married|He is going to jail|He is moving to France
Which musical is about the wife of Argentine president Juan Perón?|Evita|Aida|Carmen Jones|Kiss of the Spider Woman
Which musical is set during the Vietnam War and inspired by Madama Butterfly?|Miss Saigon|South Pacific|Pacific Overtures|Hair
Which rock musical is known for its hippies and its protest against the Vietnam War?|Hair|Godspell|Pippin|Tommy
Which musical is based on the Gospel of Matthew?|Godspell|Jesus Christ Superstar|Children of Eden|Pippin
Which musical tells the biblical story of a brother with a famous coat?|Joseph and the Amazing Technicolor Dreamcoat|Children of Eden|Godspell|The Prince of Egypt
Starlight Express is performed on what?|Roller skates|Ice skates|Stilts|Trampolines
Which musical is based on the comic strip Peanuts?|You're a Good Man, Charlie Brown|Li'l Abner|Annie|Doonesbury
Which musical follows factory workers fighting for a raise of seven and a half cents?|The Pajama Game|Pins and Needles|Newsies|Working
Newsies is based on an 1899 strike by which workers?|Newspaper sellers|Dock workers|Coal miners|Train conductors
Kinky Boots is about saving what kind of factory?|A shoe factory|A hat factory|A candy factory|A glove factory
Who wrote the songs for Kinky Boots?|Cyndi Lauper|Elton John|Dolly Parton|Sara Bareilles
Who wrote the songs for Waitress?|Sara Bareilles|Carole King|Cyndi Lauper|Alanis Morissette
What does Jenna bake in Waitress?|Pies|Cupcakes|Bread|Cookies
Who wrote the music for Billy Elliot the Musical?|Elton John|Phil Collins|Sting|Andrew Lloyd Webber
What does Billy Elliot want to do?|Dance ballet|Play the violin|Become a boxer|Sing opera
Beautiful is a musical about which songwriter?|Carole King|Joni Mitchell|Carly Simon|Laura Nyro
Ain't Too Proud tells the story of which group?|The Temptations|The Four Tops|The Drifters|The Miracles
Which August Wilson play follows the Maxson family and a former baseball player?|Fences|The Piano Lesson|Jitney|Two Trains Running
Who wrote A Streetcar Named Desire?|Tennessee Williams|Arthur Miller|Eugene O'Neill|Edward Albee
Who wrote Death of a Salesman?|Arthur Miller|Tennessee Williams|Thornton Wilder|August Wilson
Who wrote A Raisin in the Sun?|Lorraine Hansberry|Lillian Hellman|Lynn Nottage|Ntozake Shange
Who wrote Angels in America?|Tony Kushner|Terrence McNally|Larry Kramer|Neil Simon
Who wrote The Odd Couple and Barefoot in the Park?|Neil Simon|Moss Hart|Woody Allen|George S. Kaufman
Who wrote Our Town?|Thornton Wilder|Eugene O'Neill|William Inge|Arthur Miller
Who wrote Long Day's Journey into Night?|Eugene O'Neill|Edward Albee|Tennessee Williams|Clifford Odets
Which founding father narrates much of Hamilton and shoots its hero?|Aaron Burr|Thomas Jefferson|James Madison|John Adams
Which musical is about the signing of the Declaration of Independence?|1776|Hamilton|Assassins|Parade
Which Gershwin opera is set on Catfish Row?|Porgy and Bess|Of Thee I Sing|Lady, Be Good|Girl Crazy
In The Phantom of the Opera, in which city is the opera house?|Paris|Vienna|Milan|London
`,hard:`
Which musical won the first Tony Award for Best Musical, in 1949?|Kiss Me, Kate|South Pacific|Brigadoon|Finian's Rainbow
Which 1927 show by Kern and Hammerstein is set on a Mississippi riverboat?|Show Boat|Sunny|Sweet Adeline|Big River
Which was the first musical to win the Pulitzer Prize for Drama?|Of Thee I Sing|Oklahoma!|South Pacific|Fiorello!
Which musical about New York mayor La Guardia won a Pulitzer Prize?|Fiorello!|Tenderloin|Wonderful Town|The Rothschilds
Sunday in the Park with George is about which painter?|Georges Seurat|Georges Braque|Paul Signac|Claude Monet
Pacific Overtures is about the opening of which country to the West?|Japan|China|Korea|Hawaii
Sondheim's A Little Night Music is based on a film by which director?|Ingmar Bergman|Federico Fellini|Jean Renoir|François Truffaut
The musical Nine is based on which Fellini film?|8½|La Dolce Vita|Amarcord|La Strada
Sweet Charity is based on which Fellini film?|Nights of Cabiria|La Strada|Juliet of the Spirits|I Vitelloni
The musical Carousel is based on which play?|Liliom|Green Grow the Lilacs|Anna Christie|The Matchmaker
Oklahoma! is based on which play?|Green Grow the Lilacs|Liliom|Picnic|The Rainmaker
Hello, Dolly! is based on which Thornton Wilder play?|The Matchmaker|Our Town|The Skin of Our Teeth|The Long Christmas Dinner
She Loves Me and the film You've Got Mail share which source play?|Parfumerie|Liliom|Tovarich|The Guardsman
The Most Happy Fella was written by which composer?|Frank Loesser|Jule Styne|Burton Lane|Harold Rome
Who composed the musical The Light in the Piazza?|Adam Guettel|Michael John LaChiusa|Jason Robert Brown|Craig Carnelia
Adam Guettel is the grandson of which Broadway composer?|Richard Rodgers|Jerome Kern|Kurt Weill|Harold Arlen
Who composed the musical Parade?|Jason Robert Brown|Adam Guettel|Stephen Flaherty|Frank Wildhorn
Parade dramatizes the trial of which factory manager?|Leo Frank|Alfred Dreyfus|Nicola Sacco|Julius Rosenberg
Who composed Caroline, or Change?|Jeanine Tesori|Lucy Simon|Mary Rodgers|Tom Kitt
Fun Home is based on a graphic memoir by whom?|Alison Bechdel|Marjane Satrapi|Lynda Barry|Roz Chast
Which musical is about a mother living with bipolar disorder?|Next to Normal|Falsettos|Grey Gardens|A New Brain
Who composed Falsettos?|William Finn|Stephen Flaherty|Jonathan Larson|David Yazbek
Who composed The Band's Visit?|David Yazbek|William Finn|Dave Malloy|Michael Friedman
Natasha, Pierre & The Great Comet of 1812 adapts part of which novel?|War and Peace|Anna Karenina|Eugene Onegin|Doctor Zhivago
Hadestown was written by which singer-songwriter?|Anaïs Mitchell|Regina Spektor|Ingrid Michaelson|Aimee Mann
Ragtime is based on a novel by which author?|E. L. Doctorow|John Dos Passos|Sinclair Lewis|Theodore Dreiser
What was the longest-running musical in Broadway history when it closed in 2023?|The Phantom of the Opera|Cats|Les Misérables|A Chorus Line
Which musical ran off-Broadway for 42 years from 1960?|The Fantasticks|The Threepenny Opera|Nunsense|Forever Plaid
Which was the first play by a Black woman produced on Broadway?|A Raisin in the Sun|Trouble in Mind|For Colored Girls|The Colored Museum
Which August Wilson play in his Century Cycle is set in the 1920s?|Ma Rainey's Black Bottom|Seven Guitars|Jitney|King Hedley II
In which city are most of August Wilson's Century Cycle plays set?|Pittsburgh|Chicago|Detroit|Cleveland
Who wrote Glengarry Glen Ross?|David Mamet|Sam Shepard|John Guare|Lanford Wilson
Who wrote Six Degrees of Separation?|John Guare|David Mamet|A. R. Gurney|Donald Margulies
Who wrote August: Osage County?|Tracy Letts|Adam Rapp|Bruce Norris|Neil LaBute
Which playwright has won Pulitzers for both Ruined and Sweat?|Lynn Nottage|Suzan-Lori Parks|Paula Vogel|Annie Baker
Who wrote Topdog/Underdog?|Suzan-Lori Parks|Lynn Nottage|Katori Hall|Jackie Sibblies Drury
Who wrote The Heidi Chronicles?|Wendy Wasserstein|Beth Henley|Marsha Norman|Paula Vogel
Which caricaturist hid his daughter Nina's name in his theater drawings?|Al Hirschfeld|Sam Norkin|Edward Gorey|David Levine
Which theater hosted the original run of Hamilton on Broadway?|Richard Rodgers Theatre|Majestic Theatre|Gershwin Theatre|Shubert Theatre
Which performer has won the most competitive Tony Awards for acting?|Audra McDonald|Angela Lansbury|Julie Harris|Patti LuPone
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
Who directed Star Wars, released in 1977?|George Lucas|Steven Spielberg|Ridley Scott|Irvin Kershner
What is the name of Han Solo's ship?|Millennium Falcon|Star Destroyer|Slave I|Nostromo
What species is Chewbacca?|Wookiee|Ewok|Hutt|Jawa
Who is Luke Skywalker's father?|Darth Vader|Obi-Wan Kenobi|Han Solo|Emperor Palpatine
Who played Indiana Jones in Raiders of the Lost Ark?|Harrison Ford|Tom Selleck|Kurt Russell|Mel Gibson
What animal does Indiana Jones famously fear?|Snakes|Spiders|Rats|Bats
Who directed Titanic and Avatar?|James Cameron|Peter Jackson|Michael Bay|Ron Howard
Who directed The Lord of the Rings film trilogy?|Peter Jackson|Guillermo del Toro|Sam Raimi|Chris Columbus
In which country was The Lord of the Rings trilogy filmed?|New Zealand|Ireland|Iceland|Canada
Who directed Inception and Interstellar?|Christopher Nolan|Denis Villeneuve|David Fincher|Darren Aronofsky
Who played Neo in The Matrix?|Keanu Reeves|Will Smith|Nicolas Cage|Tom Cruise
Who played the Terminator?|Arnold Schwarzenegger|Sylvester Stallone|Dolph Lundgren|Jean-Claude Van Damme
Who played Rocky Balboa?|Sylvester Stallone|Robert De Niro|Al Pacino|Burt Reynolds
In which city does Rocky live?|Philadelphia|New York|Boston|Chicago
Who starred in Pretty Woman with Richard Gere?|Julia Roberts|Meg Ryan|Sandra Bullock|Demi Moore
Who played Clarice Starling in The Silence of the Lambs?|Jodie Foster|Julianne Moore|Sigourney Weaver|Michelle Pfeiffer
Who played Ellen Ripley in Alien?|Sigourney Weaver|Linda Hamilton|Jamie Lee Curtis|Carrie Fisher
Who played Mary Poppins in the 1964 film?|Julie Andrews|Audrey Hepburn|Debbie Reynolds|Angela Lansbury
Who played Holly Golightly in Breakfast at Tiffany's?|Audrey Hepburn|Grace Kelly|Marilyn Monroe|Elizabeth Taylor
Who directed and starred in Citizen Kane?|Orson Welles|Charlie Chaplin|John Huston|Laurence Olivier
What is the famous final word linked with Charles Foster Kane?|Rosebud|Xanadu|Goodbye|Mother
Who played the Little Tramp in silent films?|Charlie Chaplin|Buster Keaton|Harold Lloyd|Stan Laurel
What was Disney's first full-length animated feature?|Snow White and the Seven Dwarfs|Pinocchio|Fantasia|Bambi
Which Disney film features a lion cub named Simba?|The Lion King|The Jungle Book|Madagascar|Tarzan
What kind of animal is Baloo in The Jungle Book?|Bear|Panther|Tiger|Wolf
Which Pixar film is about a rat who loves to cook?|Ratatouille|Up|Coco|Brave
In Up, what lifts Carl's house into the air?|Balloons|A tornado|A helicopter|Rockets
Which Pixar film takes place mostly inside a girl's mind?|Inside Out|Turning Red|Soul|Luca
What color is Shrek?|Green|Blue|Purple|Orange
Who voiced Donkey in Shrek?|Eddie Murphy|Mike Myers|Chris Rock|Martin Lawrence
What holiday does Coco celebrate?|Day of the Dead|Halloween|Cinco de Mayo|Three Kings Day
Which film is about a weatherman reliving the same day?|Groundhog Day|Click|Edge of Tomorrow|Palm Springs
Who starred in Groundhog Day?|Bill Murray|Steve Martin|Chevy Chase|Dan Aykroyd
Which film features ghost hunters working out of a New York firehouse?|Ghostbusters|Beetlejuice|Poltergeist|Men in Black
Which film is set in a prison and stars Tim Robbins and Morgan Freeman?|The Shawshank Redemption|The Green Mile|Escape from Alcatraz|Cool Hand Luke
Which film made Best Director history for Kathryn Bigelow?|The Hurt Locker|Zero Dark Thirty|Point Break|Detroit
Which film tells the story of the creation of Facebook?|The Social Network|Steve Jobs|The Imitation Game|Snowden
Which 2016 musical film stars Emma Stone and Ryan Gosling?|La La Land|Moulin Rouge!|The Greatest Showman|Begin Again
Which film beat La La Land after the wrong winner was read at the Oscars?|Moonlight|Arrival|Fences|Lion
What is the nickname of the Academy Award statuette?|Oscar|Emmy|Tony|Grammy
Which awards honor American television?|The Emmys|The Tonys|The Grammys|The Obies
Which spy is known by the number 007?|James Bond|Jason Bourne|Ethan Hunt|Jack Ryan
Who was the first actor to play James Bond in the official film series?|Sean Connery|Roger Moore|George Lazenby|David Niven
In Seinfeld, what is Kramer's first name?|Cosmo|Newman|Morty|Elliott
Which actor played Monica in Friends?|Courteney Cox|Jennifer Aniston|Lisa Kudrow|Christina Applegate
What is Ross's profession in Friends?|Paleontologist|Chef|Actor|Architect
Which sitcom stars Kelsey Grammer as a radio psychiatrist?|Frasier|Wings|Becker|Mad About You
Which series is about a New Jersey mob boss who sees a therapist?|The Sopranos|The Wire|Boardwalk Empire|Ozark
Which series is set in the fictional land of Westeros?|Game of Thrones|The Witcher|Vikings|The Last Kingdom
Which house in Game of Thrones has a direwolf sigil?|Stark|Lannister|Targaryen|Baratheon
Which series follows advertising executives in 1960s New York?|Mad Men|Suits|The Marvelous Mrs. Maisel|Pan Am
In The Simpsons, what is the name of Homer's boss?|Mr. Burns|Mr. Skinner|Mr. Flanders|Mr. Smithers
Which cartoon character lives in a pineapple under the sea?|SpongeBob SquarePants|Squidward Tentacles|Patrick Star|Sandy Cheeks
What kind of dog is Scooby-Doo?|Great Dane|Bloodhound|Labrador|Mastiff
Which British series follows a time traveler in a blue police box?|Doctor Who|Red Dwarf|Blake's 7|The Prisoner
Which series follows Leslie Knope in Pawnee, Indiana?|Parks and Recreation|The Middle|Veep|Community
Which comedy show opens live from Studio 8H in New York?|Saturday Night Live|The Tonight Show|MADtv|In Living Color
Who hosted a self-titled talk show that ran from 1986 to 2011?|Oprah Winfrey|Ellen DeGeneres|Phil Donahue|Rosie O'Donnell
Which puppeteer created the Muppets?|Jim Henson|Frank Oz|Shari Lewis|Fred Rogers
On Sesame Street, where does Oscar the Grouch live?|In a trash can|In a cave|Under a bridge|In a tree
`,hard:`
Who directed The Seventh Seal?|Ingmar Bergman|Andrei Tarkovsky|Carl Theodor Dreyer|Luis Buñuel
Who directed Seven Samurai?|Akira Kurosawa|Yasujirō Ozu|Kenji Mizoguchi|Masaki Kobayashi
Who directed Tokyo Story?|Yasujirō Ozu|Akira Kurosawa|Mikio Naruse|Kenji Mizoguchi
Who directed Bicycle Thieves?|Vittorio De Sica|Roberto Rossellini|Luchino Visconti|Federico Fellini
Who directed Breathless in 1960?|Jean-Luc Godard|François Truffaut|Claude Chabrol|Éric Rohmer
Who directed The 400 Blows?|François Truffaut|Jean-Luc Godard|Alain Resnais|Louis Malle
Who directed Metropolis in 1927?|Fritz Lang|F. W. Murnau|G. W. Pabst|Robert Wiene
Who directed the silent vampire film Nosferatu?|F. W. Murnau|Fritz Lang|Tod Browning|Paul Leni
Who directed Battleship Potemkin?|Sergei Eisenstein|Dziga Vertov|Vsevolod Pudovkin|Alexander Dovzhenko
Who directed Solaris and Stalker?|Andrei Tarkovsky|Sergei Parajanov|Aleksandr Sokurov|Elem Klimov
Which was the first film to win all five major Academy Awards?|It Happened One Night|Gone with the Wind|Casablanca|One Flew Over the Cuckoo's Nest
Who was the first Black performer to win an Academy Award?|Hattie McDaniel|Sidney Poitier|Dorothy Dandridge|Butterfly McQueen
Who has won the most Academy Awards for acting?|Katharine Hepburn|Meryl Streep|Ingrid Bergman|Jack Nicholson
Who was the first woman nominated for the Best Director Oscar?|Lina Wertmüller|Jane Campion|Agnès Varda|Ida Lupino
Which film won Best Picture over Citizen Kane?|How Green Was My Valley|The Maltese Falcon|Sergeant York|Suspicion
Who was the cinematographer of Citizen Kane?|Gregg Toland|James Wong Howe|Freddie Young|Conrad Hall
Who edited Raging Bull and many other Scorsese films?|Thelma Schoonmaker|Verna Fields|Dede Allen|Anne V. Coates
Who composed the score for Psycho?|Bernard Herrmann|Max Steiner|Franz Waxman|Miklós Rózsa
Who composed the score for The Good, the Bad and the Ugly?|Ennio Morricone|Nino Rota|Luis Bacalov|Riz Ortolani
Who composed the score for The Godfather?|Nino Rota|Ennio Morricone|Henry Mancini|Elmer Bernstein
Yojimbo was remade without permission as which Western?|A Fistful of Dollars|High Plains Drifter|Django Unchained|The Magnificent Seven
What is the name of the spaceship in Alien?|Nostromo|Sulaco|Discovery One|Event Horizon
What is the name of the computer in 2001: A Space Odyssey?|HAL 9000|WOPR|Skynet|Mother
What is the test used to spot replicants in Blade Runner?|Voight-Kampff|Turing-Kasparov|Rorschach-Dent|Tyrell-Bryant
Blade Runner is based on a novel by which author?|Philip K. Dick|William Gibson|Harlan Ellison|Alfred Bester
In which city is The Third Man set?|Vienna|Berlin|Prague|Budapest
Who played Harry Lime in The Third Man?|Orson Welles|Joseph Cotten|Trevor Howard|James Mason
Who played the title role in Lawrence of Arabia?|Peter O'Toole|Omar Sharif|Alec Guinness|Albert Finney
Which film was the first to receive an NC-17 rating?|Henry & June|Showgirls|Crash|Bad Lieutenant
Which film movement did Lars von Trier and Thomas Vinterberg launch in 1995?|Dogme 95|French New Wave|Mumblecore|Italian neorealism
Who created The Twilight Zone?|Rod Serling|Gene Roddenberry|Irwin Allen|Alfred Hitchcock
Who created The Wire?|David Simon|David Chase|David Milch|Steven Bochco
In which city is The Wire set?|Baltimore|Philadelphia|Detroit|Washington, D.C.
Which 1983 TV finale set a US record for viewers of a scripted episode?|M*A*S*H|Dallas|The Fugitive|Happy Days
Who shot J.R. on Dallas?|Kristin Shepard|Sue Ellen Ewing|Cliff Barnes|Dusty Farlow
In Twin Peaks, whose murder does Agent Cooper investigate?|Laura Palmer|Audrey Horne|Donna Hayward|Maddy Ferguson
What is the name of the ship in the series Firefly?|Serenity|Rocinante|Galactica|Moya
Which show was a spin-off of Happy Days, set in Milwaukee?|Laverne & Shirley|Mork & Mindy|Joanie Loves Chachi|Three's Company
In I Love Lucy, what is Lucy's maiden name?|McGillicuddy|MacGuffin|Mertz|O'Malley
Who created The Prisoner and starred as Number Six?|Patrick McGoohan|Patrick Macnee|Roger Moore|Leo McKern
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
Which city were the Beatles from?|Liverpool|Manchester|London|Birmingham
Who was the drummer for the Beatles from 1962?|Ringo Starr|Pete Best|Keith Moon|Charlie Watts
Who is the longtime lead singer of the Rolling Stones?|Mick Jagger|Keith Richards|Roger Daltrey|Rod Stewart
Which guitarist is known for playing the national anthem at Woodstock?|Jimi Hendrix|Eric Clapton|Carlos Santana|Pete Townshend
Which singer lived at Graceland?|Elvis Presley|Johnny Cash|Jerry Lee Lewis|Buddy Holly
In which city is Graceland?|Memphis|Nashville|Tupelo|Atlanta
Which singer is known as the Material Girl?|Madonna|Cher|Cyndi Lauper|Janet Jackson
Which singer is known as the Queen of Country and starred in a self-titled sitcom?|Reba McEntire|Dolly Parton|Shania Twain|Faith Hill
Which country star founded a Tennessee theme park?|Dolly Parton|Loretta Lynn|Tammy Wynette|Patsy Cline
Who was lead singer of the Doors?|Jim Morrison|Van Morrison|Robert Plant|Jim Croce
Which band is made up of brothers named Gibb?|The Bee Gees|The Osmonds|The Jacksons|Hanson
Which band's guitarist wears a schoolboy uniform on stage?|AC/DC|Kiss|Van Halen|Def Leppard
Which band is famous for black and white face paint?|Kiss|Mötley Crüe|Twisted Sister|Poison
Which band made the album Rumours?|Fleetwood Mac|Eagles|Heart|Foreigner
Which band made the album Hotel California?|Eagles|The Doobie Brothers|America|Steely Dan
Who released the album Thriller?|Michael Jackson|Prince|Lionel Richie|Stevie Wonder
Who released the album Back to Black?|Amy Winehouse|Adele|Joss Stone|Duffy
Who released the album Jagged Little Pill?|Alanis Morissette|Sheryl Crow|Fiona Apple|Tori Amos
Which singer was a member of the Fugees before going solo?|Lauryn Hill|Mary J. Blige|Erykah Badu|Missy Elliott
Which rapper's real name is Marshall Mathers?|Eminem|Macklemore|Vanilla Ice|Mac Miller
Which rapper's real name is Shawn Carter?|Jay-Z|Nas|Kanye West|50 Cent
Which singer's real name is Stefani Germanotta?|Lady Gaga|Pink|Kesha|Gwen Stefani
Which singer was born Reginald Dwight?|Elton John|David Bowie|George Michael|Sting
Which singer was born Farrokh Bulsara?|Freddie Mercury|Cat Stevens|Boy George|Billy Idol
Which country is Björk from?|Iceland|Finland|Norway|Sweden
Which country is Celine Dion from?|Canada|France|Belgium|Switzerland
Which country is Shakira from?|Colombia|Mexico|Spain|Argentina
Which country is Rihanna from?|Barbados|Jamaica|The Bahamas|Trinidad and Tobago
Which country is the band BTS from?|South Korea|Japan|China|Thailand
Who was Bob Marley's backing group?|The Wailers|The Maytals|The Heptones|The Melodians
Which instrument does Yo-Yo Ma play?|Cello|Violin|Piano|Flute
Which instrument did John Coltrane mainly play?|Saxophone|Trumpet|Piano|Guitar
Which instrument did Duke Ellington play while leading his band?|Piano|Clarinet|Trombone|Drums
Which instrument did Charlie Parker play?|Alto saxophone|Trumpet|Piano|Vibraphone
Which instrument did Ravi Shankar make famous worldwide?|Sitar|Tabla|Oud|Koto
Which singer was called the First Lady of Song?|Ella Fitzgerald|Billie Holiday|Sarah Vaughan|Nina Simone
Who was nicknamed Ol' Blue Eyes?|Frank Sinatra|Dean Martin|Bing Crosby|Tony Bennett
Who was nicknamed the Godfather of Soul?|James Brown|Otis Redding|Ray Charles|Sam Cooke
Who composed the Brandenburg Concertos?|Bach|Handel|Vivaldi|Telemann
Who composed the oratorio Messiah?|Handel|Bach|Haydn|Purcell
Who composed The Rite of Spring?|Stravinsky|Prokofiev|Ravel|Shostakovich
Who composed Boléro?|Ravel|Debussy|Satie|Bizet
Who composed the opera Carmen?|Bizet|Gounod|Puccini|Verdi
Who composed the opera Aida?|Verdi|Puccini|Rossini|Donizetti
Who composed the Ring cycle of operas?|Wagner|Strauss|Weber|Beethoven
Who composed The Planets?|Holst|Elgar|Vaughan Williams|Britten
Which composer is known as the Waltz King?|Johann Strauss II|Chopin|Brahms|Liszt
Which composer wrote mostly for solo piano and was born in Poland?|Chopin|Dvořák|Liszt|Grieg
Which composer wrote the music for Star Wars and Jaws?|John Williams|Hans Zimmer|Danny Elfman|James Horner
Who wrote ragtime pieces such as the Maple Leaf Rag?|Scott Joplin|Jelly Roll Morton|Fats Waller|Eubie Blake
How many symphonies did Beethoven complete?|9|5|12|41
What is a group of eight musicians called?|Octet|Sextet|Septet|Nonet
What is the lowest standard male singing voice?|Bass|Tenor|Baritone|Countertenor
What does the term "a cappella" mean?|Without instruments|Very fast|With great emotion|In two parts
What does "allegro" tell a musician to do?|Play fast|Play softly|Play slowly|Stop
What symbol raises a note by a half step?|Sharp|Flat|Natural|Clef
Which instrument is the largest in the violin family?|Double bass|Cello|Viola|Harp
Which wind instrument has a double reed and tunes the orchestra?|Oboe|Flute|Clarinet|French horn
Which instrument is played by moving a slide in and out?|Trombone|Trumpet|Tuba|Bugle
Which Scottish instrument uses a bag of air and pipes?|Bagpipes|Accordion|Concertina|Hurdy-gurdy
`,hard:`
Which composer wrote the Goldberg Variations?|Bach|Handel|Scarlatti|Couperin
Which composer wrote the Enigma Variations?|Elgar|Holst|Vaughan Williams|Delius
Which composer wrote Peer Gynt's incidental music?|Grieg|Sibelius|Nielsen|Svendsen
Which composer wrote Finlandia?|Sibelius|Grieg|Nielsen|Rautavaara
Which composer wrote the opera Peter Grimes?|Benjamin Britten|Michael Tippett|William Walton|Ralph Vaughan Williams
Which composer wrote the opera Wozzeck?|Alban Berg|Arnold Schoenberg|Anton Webern|Paul Hindemith
Which composer wrote Pictures at an Exhibition?|Mussorgsky|Borodin|Rimsky-Korsakov|Balakirev
Who made the best-known orchestral version of Pictures at an Exhibition?|Ravel|Debussy|Rimsky-Korsakov|Stravinsky
Which composer wrote Scheherazade?|Rimsky-Korsakov|Borodin|Glinka|Mussorgsky
Which composer wrote the piano pieces called Gymnopédies?|Erik Satie|Claude Debussy|Francis Poulenc|Gabriel Fauré
Which composer wrote the Quartet for the End of Time in a prison camp?|Olivier Messiaen|Darius Milhaud|Francis Poulenc|Pierre Boulez
Which composer is famous for 4′33″?|John Cage|Philip Glass|Steve Reich|Morton Feldman
Who composed the minimalist work In C?|Terry Riley|Steve Reich|La Monte Young|John Adams
Who composed the opera Einstein on the Beach?|Philip Glass|John Adams|Steve Reich|Meredith Monk
Which composer originally dedicated his Third Symphony to Napoleon?|Beethoven|Schubert|Haydn|Berlioz
Which composer wrote the Symphonie fantastique?|Berlioz|Saint-Saëns|Franck|Bizet
Who completed Mozart's Requiem?|Franz Süssmayr|Antonio Salieri|Joseph Haydn|Johann Hummel
What does the K in a Mozart K number stand for?|Köchel|Klavier|Kapelle|Köln
Which mode is played on the white keys from D to D?|Dorian|Phrygian|Lydian|Mixolydian
What interval was nicknamed the devil in music?|Tritone|Minor second|Perfect fourth|Major seventh
How many sharps are in the key of A major?|3|2|4|5
What is the relative minor of C major?|A minor|E minor|D minor|C minor
Which clef do violas usually read?|Alto clef|Treble clef|Bass clef|Tenor clef
Which 1959 Miles Davis album opens with So What?|Kind of Blue|Bitches Brew|Birth of the Cool|Sketches of Spain
Which 1965 John Coltrane album is a four-part suite?|A Love Supreme|Giant Steps|Blue Train|My Favorite Things
Who wrote the jazz standard Take Five?|Paul Desmond|Dave Brubeck|Gerry Mulligan|Joe Morello
Which pianist wrote Round Midnight?|Thelonious Monk|Bud Powell|Bill Evans|Art Tatum
Which guitarist was known for playing with two working left-hand fingers?|Django Reinhardt|Charlie Christian|Wes Montgomery|Les Paul
Which bluesman is said to have sold his soul at a crossroads?|Robert Johnson|Charley Patton|Son House|Blind Lemon Jefferson
Who produced most of the Beatles' recordings?|George Martin|Phil Spector|Glyn Johns|Joe Meek
Who was the bassist of the Who?|John Entwistle|John Paul Jones|Bill Wyman|Jack Bruce
Which rock band is named after an 18th-century farming pioneer?|Jethro Tull|Uriah Heep|Steely Dan|Mott the Hoople
Which Manchester band became New Order after its singer died?|Joy Division|The Smiths|Buzzcocks|The Fall
Which producer is known for the Wall of Sound?|Phil Spector|Brian Wilson|Joe Meek|Quincy Jones
Which Beach Boys album was released in May 1966?|Pet Sounds|Surf's Up|Smiley Smile|Today!
What was the first music video shown on MTV?|Video Killed the Radio Star|You Better Run|Rapture|Money for Nothing
Which country singer's real name was Virginia Hensley?|Patsy Cline|Kitty Wells|Tammy Wynette|June Carter
Which instrument is played without being touched?|Theremin|Ondes Martenot|Glass harmonica|Mellotron
Which rapper won the Pulitzer Prize for Music in 2018?|Kendrick Lamar|Jay-Z|J. Cole|Nas
Which Nigerian musician pioneered Afrobeat?|Fela Kuti|King Sunny Adé|Youssou N'Dour|Manu Dibango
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
What is the chemical symbol for iron?|Fe|Ir|In|I
What is the chemical symbol for silver?|Ag|Si|Au|Sv
What is the chemical symbol for potassium?|K|P|Po|Pt
What is the chemical symbol for lead?|Pb|Le|Ld|Pd
What is the chemical formula for water?|H2O|CO2|HO2|H2O2
Which element does the symbol O stand for?|Oxygen|Osmium|Gold|Oganesson
Which gas makes balloons float and voices squeaky?|Helium|Neon|Nitrogen|Argon
Which element do diamonds and pencil graphite share?|Carbon|Silicon|Lead|Boron
Who created an early version of the periodic table in 1869?|Dmitri Mendeleev|Marie Curie|John Dalton|Antoine Lavoisier
What charge does an electron have?|Negative|Positive|Neutral|It changes
What charge does a neutron have?|None|Positive|Negative|Double positive
What particle has a positive charge in an atom's nucleus?|Proton|Electron|Neutron|Photon
What is the center of an atom called?|Nucleus|Orbital|Shell|Core shell
What is the process of a liquid turning into a gas?|Evaporation|Condensation|Sublimation|Freezing
What is the process of a gas turning into a liquid?|Condensation|Evaporation|Melting|Deposition
What is the process of a solid turning directly into a gas?|Sublimation|Evaporation|Condensation|Fusion
What is water vapor cooled into tiny droplets in the sky called?|A cloud|A comet|An aurora|A mirage
Which layer of the atmosphere do we live in?|Troposphere|Stratosphere|Mesosphere|Thermosphere
Which atmospheric layer holds most of the ozone layer?|Stratosphere|Troposphere|Mesosphere|Exosphere
What lies at the very center of Earth?|The inner core|The mantle|The crust|The outer core
What is molten rock called when it is underground?|Magma|Lava|Basalt|Ash
What is molten rock called once it reaches the surface?|Lava|Magma|Obsidian|Pumice
Which type of rock forms from cooled magma?|Igneous|Sedimentary|Metamorphic|Fossil
Which type of rock is limestone?|Sedimentary|Igneous|Metamorphic|Volcanic
Which instrument records earthquakes?|Seismograph|Barometer|Thermometer|Anemometer
Which instrument measures air pressure?|Barometer|Seismograph|Hygrometer|Altimeter
Which instrument measures wind speed?|Anemometer|Barometer|Odometer|Hygrometer
Which planet is known as the Red Planet?|Mars|Venus|Jupiter|Mercury
Which planet has the Great Red Spot?|Jupiter|Mars|Saturn|Neptune
Which planet spins on its side?|Uranus|Neptune|Saturn|Venus
Which planet is farthest from the Sun?|Neptune|Uranus|Saturn|Jupiter
Which body was reclassified as a dwarf planet in 2006?|Pluto|Ceres|Titan|Europa
What is the largest moon of Saturn?|Titan|Europa|Ganymede|Io
What is the largest moon in the solar system?|Ganymede|Titan|The Moon|Callisto
Where is the main asteroid belt?|Between Mars and Jupiter|Between Earth and Mars|Beyond Neptune|Between Jupiter and Saturn
What do we call a scientist who studies stars and planets?|Astronomer|Astrologer|Geologist|Botanist
What do we call it when the Moon blocks the Sun?|Solar eclipse|Lunar eclipse|Equinox|Solstice
What mainly causes ocean tides on Earth?|The Moon's gravity|Wind|Earthquakes|Ocean salt
Which unit is about 5.9 trillion miles long?|Light-year|Parsec|Astronomical unit|Nautical mile
What is a region with gravity so strong that light cannot escape?|A black hole|A nebula|A quasar|A supernova
What is the explosion of a massive star called?|Supernova|Pulsar|Nebula|Solar flare
Which scientist's laws describe motion and universal gravitation?|Isaac Newton|Galileo Galilei|Johannes Kepler|Robert Hooke
Which astronomer used a telescope to discover four moons of Jupiter in 1610?|Galileo Galilei|Nicolaus Copernicus|Tycho Brahe|Edmond Halley
Who put the Sun at the center of the solar system in a 1543 book?|Nicolaus Copernicus|Ptolemy|Galileo Galilei|Johannes Kepler
Who developed the first widely used polio vaccine?|Jonas Salk|Edward Jenner|Louis Pasteur|Alexander Fleming
Who is known for experiments on heredity with pea plants?|Gregor Mendel|Charles Darwin|Robert Hooke|Francis Crick
Whose X-ray image helped reveal the structure of DNA?|Rosalind Franklin|Marie Curie|Barbara McClintock|Lise Meitner
What shape is a DNA molecule?|Double helix|Circle|Triangle|Single line
How many chromosomes do most human cells have?|46|23|44|48
What is the longest bone in the human body?|Femur|Tibia|Humerus|Fibula
Where is the smallest bone in the human body?|The ear|The nose|The little toe|The wrist
Which organ pumps blood around the body?|Heart|Liver|Kidney|Lung
Which organ filters waste from the blood to make urine?|Kidneys|Pancreas|Stomach|Spleen
Which organ makes insulin?|Pancreas|Liver|Gallbladder|Thyroid
Which mineral keeps bones strong and is found in milk?|Calcium|Iron|Zinc|Iodine
Lack of which vitamin causes scurvy?|Vitamin C|Vitamin D|Vitamin A|Vitamin K
What green pigment lets plants capture light?|Chlorophyll|Melanin|Keratin|Hemoglobin
Which part of a plant takes in water from soil?|Roots|Leaves|Petals|Stamens
What is the unit of electric current?|Ampere|Volt|Ohm|Watt
What kind of lens is thicker in the middle than at the edges?|Convex|Concave|Flat|Prismatic
`,hard:`
Which element is named after the creator of the periodic table?|Mendelevium|Einsteinium|Nobelium|Curium
Which element has the highest melting point of any metal?|Tungsten|Osmium|Titanium|Platinum
Which element is named after the Greek word for stranger?|Xenon|Krypton|Argon|Neon
Which Swedish village gave its name to four elements?|Ytterby|Uppsala|Kiruna|Falun
What is the chemical symbol for tungsten?|W|Tu|Tg|T
What is the chemical symbol for antimony?|Sb|An|At|Am
What is the atomic number of uranium?|92|88|94|90
What is the most abundant element in Earth's crust?|Oxygen|Silicon|Aluminum|Iron
What is the most abundant metal in Earth's crust?|Aluminum|Iron|Calcium|Magnesium
What is the acid in ant stings, named for the insect?|Formic acid|Lactic acid|Citric acid|Oxalic acid
What is the common name for nitrous oxide?|Laughing gas|Marsh gas|Tear gas|Mustard gas
What is Avogadro's number approximately?|6.02 × 10²³|3.14 × 10²³|9.81 × 10²³|1.60 × 10²³
What does the P stand for in ATP?|Phosphate|Protein|Potassium|Phenol
Which cell structure makes proteins?|Ribosome|Lysosome|Golgi apparatus|Centriole
Which base does RNA use in place of thymine?|Uracil|Guanine|Cytosine|Adenine
Which phase of mitosis lines chromosomes up at the cell's middle?|Metaphase|Prophase|Anaphase|Telophase
What is the study of fungi called?|Mycology|Phycology|Bryology|Entomology
Which bone in the neck is not joined directly to any other bone?|Hyoid|Atlas|Clavicle|Axis
What is the medical name for the shoulder blade?|Scapula|Clavicle|Sternum|Ulna
What is the medical name for the voice box?|Larynx|Pharynx|Trachea|Epiglottis
Which part of the brain controls balance and coordination?|Cerebellum|Hippocampus|Amygdala|Thalamus
Which part of the brain is shaped like a seahorse and helps form memories?|Hippocampus|Amygdala|Hypothalamus|Cerebellum
Which blood type is the universal red cell donor?|O negative|AB positive|A positive|O positive
What is a deficiency of vitamin B1 called?|Beriberi|Pellagra|Rickets|Scurvy
What is a deficiency of niacin called?|Pellagra|Beriberi|Goiter|Rickets
What is the boundary around a black hole called?|Event horizon|Roche limit|Photosphere|Ergosphere
What is the maximum mass of a stable white dwarf called?|Chandrasekhar limit|Roche limit|Eddington limit|Hayashi limit
Which moon of Jupiter is the most volcanically active body known?|Io|Europa|Callisto|Ganymede
Which moon of Neptune orbits backward?|Triton|Nereid|Proteus|Charon
What is the largest volcano in the solar system?|Olympus Mons|Mauna Loa|Maat Mons|Arsia Mons
Who discovered Uranus in 1781?|William Herschel|Johann Galle|Clyde Tombaugh|Giovanni Cassini
Who discovered Pluto in 1930?|Clyde Tombaugh|Percival Lowell|Edwin Hubble|Gerard Kuiper
Who discovered pulsars as a graduate student in 1967?|Jocelyn Bell Burnell|Vera Rubin|Cecilia Payne|Henrietta Leavitt
What is the SI unit of magnetic flux density?|Tesla|Weber|Henry|Gauss
What is the SI unit of electrical capacitance?|Farad|Henry|Siemens|Coulomb
Which law says pressure and volume of a gas are inversely related?|Boyle's law|Charles's law|Hooke's law|Ohm's law
Which law relates the stretch of a spring to the force on it?|Hooke's law|Boyle's law|Snell's law|Faraday's law
Which particle carries the strong force between quarks?|Gluon|Photon|W boson|Graviton
In which geological period did the dinosaurs other than birds die out?|Cretaceous|Jurassic|Triassic|Permian
Which supercontinent began to break apart about 175 million years ago?|Pangaea|Gondwana|Laurasia|Rodinia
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
What is the capital of Spain?|Madrid|Barcelona|Seville|Valencia
What is the capital of Portugal?|Lisbon|Porto|Braga|Faro
What is the capital of Germany?|Berlin|Munich|Frankfurt|Hamburg
What is the capital of Austria?|Vienna|Salzburg|Graz|Innsbruck
What is the capital of Hungary?|Budapest|Bucharest|Prague|Bratislava
What is the capital of Romania?|Bucharest|Budapest|Sofia|Belgrade
What is the capital of Poland?|Warsaw|Kraków|Gdańsk|Łódź
What is the capital of Norway?|Oslo|Bergen|Stockholm|Trondheim
What is the capital of Finland?|Helsinki|Tampere|Tallinn|Turku
What is the capital of Iceland?|Reykjavík|Akureyri|Nuuk|Tórshavn
What is the capital of Ireland?|Dublin|Cork|Belfast|Galway
What is the capital of Scotland?|Edinburgh|Glasgow|Aberdeen|Inverness
What is the capital of Wales?|Cardiff|Swansea|Newport|Bangor
What is the capital of Egypt?|Cairo|Alexandria|Luxor|Giza
What is the capital of Kenya?|Nairobi|Mombasa|Kampala|Kisumu
What is the capital of Ethiopia?|Addis Ababa|Asmara|Khartoum|Djibouti
What is the capital of Nigeria?|Abuja|Lagos|Kano|Ibadan
What is the capital of India?|New Delhi|Mumbai|Kolkata|Bengaluru
What is the capital of Pakistan?|Islamabad|Karachi|Lahore|Peshawar
What is the capital of Nepal?|Kathmandu|Pokhara|Thimphu|Lhasa
What is the capital of China?|Beijing|Shanghai|Guangzhou|Xi'an
What is the capital of South Korea?|Seoul|Busan|Incheon|Pyongyang
What is the capital of Thailand?|Bangkok|Chiang Mai|Phuket|Vientiane
What is the capital of the Philippines?|Manila|Cebu City|Davao City|Baguio
What is the capital of Argentina?|Buenos Aires|Córdoba|Rosario|Montevideo
What is the capital of Chile?|Santiago|Valparaíso|Lima|Concepción
What is the capital of Peru?|Lima|Cusco|Arequipa|Quito
What is the capital of Colombia?|Bogotá|Medellín|Cali|Cartagena
What is the capital of Cuba?|Havana|Santiago de Cuba|Kingston|San Juan
What is the capital of Jamaica?|Kingston|Montego Bay|Nassau|Ocho Rios
What is the capital of Florida?|Tallahassee|Miami|Orlando|Jacksonville
What is the capital of Illinois?|Springfield|Chicago|Peoria|Rockford
What is the capital of Washington State?|Olympia|Seattle|Spokane|Tacoma
What is the capital of Hawaii?|Honolulu|Hilo|Lahaina|Kailua
What is the capital of Alaska?|Juneau|Anchorage|Fairbanks|Sitka
What is the capital of Louisiana?|Baton Rouge|New Orleans|Shreveport|Lafayette
What is the capital of Massachusetts?|Boston|Worcester|Salem|Springfield
In which US state is Mount Rushmore?|South Dakota|North Dakota|Wyoming|Montana
In which US state is most of Yellowstone National Park?|Wyoming|Montana|Idaho|Colorado
In which US state is the Grand Canyon?|Arizona|Utah|Nevada|New Mexico
In which US state is Yosemite National Park?|California|Oregon|Washington|Nevada
How many US states border the Pacific Ocean?|5|3|4|6
Which US state borders only one other state?|Maine|Florida|Rhode Island|Washington
Which river empties into the Gulf near New Orleans?|Mississippi|Rio Grande|Hudson|Potomac
What is the longest river in South America?|Amazon|Orinoco|Paraná|Magdalena
Which river runs through Cairo?|Nile|Congo|Niger|Zambezi
Which river flows through Vienna, Budapest and Belgrade?|Danube|Rhine|Elbe|Volga
What is the longest river in Asia?|Yangtze|Mekong|Ganges|Indus
Which waterfall lies on the border of Zambia and Zimbabwe?|Victoria Falls|Iguazu Falls|Angel Falls|Niagara Falls
Which country has the world's tallest waterfall, Angel Falls?|Venezuela|Brazil|Guyana|Colombia
The Taj Mahal is in which Indian city?|Agra|Jaipur|Delhi|Varanasi
The Acropolis overlooks which city?|Athens|Rome|Istanbul|Corinth
In which country is the Great Barrier Reef?|Australia|Indonesia|Fiji|Philippines
In which country is Mount Fuji?|Japan|China|South Korea|Taiwan
In which country is Mount Etna?|Italy|Greece|Spain|Turkey
Which mountain range includes Mount Everest?|Himalayas|Andes|Rockies|Alps
Which mountain range runs along South America's west coast?|Andes|Rockies|Atlas|Appalachians
Which desert covers part of Mongolia and northern China?|Gobi|Sahara|Atacama|Kalahari
Which very dry desert is in northern Chile?|Atacama|Patagonian|Sonoran|Namib
Which country is made up of more than 17,000 islands?|Indonesia|Maldives|New Zealand|Cuba
`,hard:`
What is the capital of Kazakhstan?|Astana|Almaty|Bishkek|Shymkent
What is the capital of Myanmar?|Naypyidaw|Yangon|Mandalay|Bago
What is the capital of Burkina Faso?|Ouagadougou|Bamako|Niamey|Lomé
What is the capital of Bhutan?|Thimphu|Paro|Kathmandu|Punakha
What is the capital of Mongolia?|Ulaanbaatar|Astana|Ulan-Ude|Bishkek
What is the capital of Slovenia?|Ljubljana|Bratislava|Zagreb|Maribor
What is the capital of Moldova?|Chișinău|Tiraspol|Minsk|Skopje
What is the capital of Eritrea?|Asmara|Djibouti|Massawa|Mogadishu
What is the capital of Madagascar?|Antananarivo|Toamasina|Maputo|Moroni
What is the capital of Suriname?|Paramaribo|Georgetown|Cayenne|Willemstad
What is the capital of Belize?|Belmopan|Belize City|San Ignacio|Orange Walk
What is the capital of Liechtenstein?|Vaduz|Schaan|Bern|Andorra la Vella
What is the capital of Papua New Guinea?|Port Moresby|Lae|Honiara|Suva
What is the capital of Vanuatu?|Port Vila|Suva|Apia|Nukuʻalofa
What is the capital of Azerbaijan?|Baku|Yerevan|Tbilisi|Ganja
What is the capital of Montenegro?|Podgorica|Kotor|Sarajevo|Pristina
What is the capital of Ivory Coast?|Yamoussoukro|Abidjan|Accra|Bouaké
What is the capital of Tanzania?|Dodoma|Dar es Salaam|Arusha|Zanzibar City
What is the capital of South Dakota?|Pierre|Rapid City|Sioux Falls|Bismarck
What is the capital of Vermont?|Montpelier|Burlington|Rutland|Concord
What is the capital of Kentucky?|Frankfort|Louisville|Lexington|Bowling Green
What is the capital of Nevada?|Carson City|Las Vegas|Reno|Henderson
Which two countries are doubly landlocked?|Liechtenstein and Uzbekistan|Laos and Bhutan|Austria and Chad|Andorra and Nepal
Which country is completely surrounded by South Africa?|Lesotho|Eswatini|Botswana|Malawi
What is the only country crossed by both the equator and the Tropic of Capricorn?|Brazil|Indonesia|Kenya|Australia
Which country has the most time zones, counting its overseas territories?|France|Russia|United States|United Kingdom
What is the deepest lake in the world?|Lake Baikal|Lake Tanganyika|Caspian Sea|Crater Lake
What is the largest lake in Africa by area?|Lake Victoria|Lake Tanganyika|Lake Malawi|Lake Chad
Which seat of national government sits at the highest altitude?|La Paz|Quito|Bogotá|Addis Ababa
What is the longest river in Europe?|Volga|Danube|Dnieper|Rhine
Which river forms much of the border between China and Russia?|Amur|Lena|Ob|Yenisei
Which strait separates Spain and Morocco?|Strait of Gibraltar|Strait of Messina|Bosporus|Dardanelles
Which strait separates Sicily from mainland Italy?|Strait of Messina|Strait of Bonifacio|Strait of Otranto|Strait of Gibraltar
Which strait separates Tasmania from mainland Australia?|Bass Strait|Cook Strait|Torres Strait|Foveaux Strait
Which strait divides New Zealand's North and South Islands?|Cook Strait|Bass Strait|Foveaux Strait|Tasman Strait
What is the only national flag that is not a rectangle or a square?|Nepal|Bhutan|Qatar|Switzerland
Which country was formerly called Ceylon?|Sri Lanka|Myanmar|Maldives|Bangladesh
Which country was formerly called Upper Volta?|Burkina Faso|Mali|Benin|Niger
Which country was formerly called Dahomey?|Benin|Togo|Ghana|Burkina Faso
On which island is Mount Erebus?|Ross Island|Heard Island|South Georgia|Deception Island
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
Who was the second president of the United States?|John Adams|Thomas Jefferson|James Madison|James Monroe
Who was US president during most of World War II?|Franklin D. Roosevelt|Harry S. Truman|Herbert Hoover|Dwight D. Eisenhower
Who became US president after John F. Kennedy was killed?|Lyndon B. Johnson|Richard Nixon|Gerald Ford|Hubert Humphrey
Which US president resigned in 1974?|Richard Nixon|Gerald Ford|Lyndon B. Johnson|Jimmy Carter
Who was the first Black president of the United States?|Barack Obama|Jesse Jackson|Colin Powell|Frederick Douglass
Which US president served two terms that were not back to back in the 1800s?|Grover Cleveland|Benjamin Harrison|Andrew Jackson|James Garfield
Which president bought the Louisiana Territory?|Thomas Jefferson|John Adams|James Monroe|Andrew Jackson
From which country was the Louisiana Territory bought?|France|Spain|Britain|Mexico
In what year was the US Declaration of Independence adopted?|1776|1783|1765|1789
In what year did the American Civil War begin?|1861|1845|1865|1870
Which general led the Union Army at the end of the Civil War?|Ulysses S. Grant|Robert E. Lee|Stonewall Jackson|George Meade
Which general led the Army of Northern Virginia?|Robert E. Lee|Ulysses S. Grant|William T. Sherman|George McClellan
Where did Lee surrender to Grant?|Appomattox Court House|Gettysburg|Richmond|Fort Sumter
Which 1773 protest saw colonists dump cargo into a harbor?|Boston Tea Party|The Whiskey Rebellion|Shays' Rebellion|The Stamp Act Riots
Which 1803 to 1806 expedition explored the American West?|Lewis and Clark|Burke and Wills|Mason and Dixon|Cook and Banks
Which Shoshone woman joined the Lewis and Clark expedition?|Sacagawea|Pocahontas|Wilma Mankiller|Nanyehi
What attack brought the United States into World War II?|Pearl Harbor|D-Day|The Battle of Midway|The sinking of the Lusitania
On what date in 1944 was D-Day?|June 6|May 8|July 4|December 7
What was the code name for the Normandy invasion?|Operation Overlord|Operation Barbarossa|Operation Torch|Operation Market Garden
What treaty formally ended World War I with Germany?|Treaty of Versailles|Treaty of Paris|Treaty of Ghent|Treaty of Tordesillas
Whose assassination in Sarajevo helped spark World War I?|Archduke Franz Ferdinand|Kaiser Wilhelm II|Tsar Nicholas II|Emperor Franz Joseph
Who was the last tsar of Russia?|Nicholas II|Alexander II|Peter the Great|Ivan the Terrible
Who led the Bolsheviks in the 1917 October Revolution?|Vladimir Lenin|Joseph Stalin|Leon Trotsky|Alexander Kerensky
Which crisis brought the US and Soviet Union close to nuclear war in 1962?|The Cuban Missile Crisis|The Suez Crisis|The Berlin Airlift|The Bay of Tonkin incident
What was the first artificial satellite, launched in 1957?|Sputnik 1|Explorer 1|Vostok 1|Apollo 1
Who was the first American woman in space?|Sally Ride|Mae Jemison|Kathryn Sullivan|Eileen Collins
Who was the first American to orbit Earth?|John Glenn|Alan Shepard|Neil Armstrong|Gus Grissom
Who gave a famous 1963 speech about a dream at the Lincoln Memorial?|Martin Luther King Jr.|Malcolm X|John Lewis|Thurgood Marshall
Who was the first Black justice on the US Supreme Court?|Thurgood Marshall|Clarence Thomas|Earl Warren|Louis Brandeis
Who was the first woman on the US Supreme Court?|Sandra Day O'Connor|Ruth Bader Ginsburg|Sonia Sotomayor|Elena Kagan
Which 1954 case ended legal school segregation in the US?|Brown v. Board of Education|Plessy v. Ferguson|Marbury v. Madison|Miranda v. Arizona
Who was Britain's first woman prime minister?|Margaret Thatcher|Theresa May|Liz Truss|Barbara Castle
Which British monarch reigned for 70 years until 2022?|Elizabeth II|Victoria|George III|Elizabeth I
Which English king broke with the Roman Catholic Church to end his marriage?|Henry VIII|Henry V|Edward VI|James I
Who was the mother of Elizabeth I?|Anne Boleyn|Catherine of Aragon|Jane Seymour|Catherine Parr
Who won the Battle of Hastings in 1066?|William the Conqueror|Harold Godwinson|Alfred the Great|Richard the Lionheart
What was the fleet sent to invade England in 1588 called?|The Spanish Armada|The Treasure Fleet|The White Fleet|The Santa Maria
Who tried to blow up Parliament in the 1605 Gunpowder Plot?|Guy Fawkes|Oliver Cromwell|Walter Raleigh|Thomas More
Who ruled England as Lord Protector in the 1650s?|Oliver Cromwell|Charles I|Thomas Cromwell|William III
Which French heroine led troops against the English in the 1400s?|Joan of Arc|Eleanor of Aquitaine|Marie Antoinette|Charlotte Corday
Which Paris prison was stormed on July 14, 1789?|The Bastille|The Conciergerie|The Tower|Devil's Island
To which island was Napoleon sent after Waterloo?|Saint Helena|Elba|Corsica|Malta
Which explorer's fleet was the first to sail around the world?|Ferdinand Magellan|Christopher Columbus|Vasco da Gama|James Cook
In what year did Columbus first reach the Americas?|1492|1482|1512|1520
Who sailed from Portugal around Africa to India in the 1490s?|Vasco da Gama|Ferdinand Magellan|Hernán Cortés|Marco Polo
Which Venetian traveler wrote about his journeys to China?|Marco Polo|Amerigo Vespucci|Giovanni Caboto|Niccolò Machiavelli
Who conquered the Aztec Empire for Spain?|Hernán Cortés|Francisco Pizarro|Ponce de León|Hernando de Soto
Who conquered the Inca Empire for Spain?|Francisco Pizarro|Hernán Cortés|Vasco Núñez de Balboa|Diego Velázquez
What was the capital of the Aztec Empire?|Tenochtitlan|Cusco|Chichén Itzá|Tikal
Which ancient city-state was known for its warriors and strict training?|Sparta|Athens|Corinth|Thebes
Who taught Alexander the Great?|Aristotle|Plato|Socrates|Homer
Which general crossed the Alps with elephants?|Hannibal|Scipio|Pyrrhus|Attila
Which wars did Rome and Carthage fight?|The Punic Wars|The Persian Wars|The Peloponnesian War|The Gallic Wars
Which stone helped scholars read Egyptian hieroglyphs?|The Rosetta Stone|The Blarney Stone|The Moabite Stone|The Stone of Scone
Which young pharaoh's tomb was found in 1922?|Tutankhamun|Khufu|Akhenaten|Ramses II
Which code of laws came from a king of Babylon?|The Code of Hammurabi|The Twelve Tables|The Justinian Code|The Napoleonic Code
Which Chinese emperor was buried with the Terracotta Army?|Qin Shi Huang|Kublai Khan|Puyi|Emperor Wu
What were Japan's warrior nobles called?|Samurai|Ninja|Ronin|Shogun
In what year did the Soviet Union dissolve?|1991|1989|1985|1995
Which system of racial separation ended in South Africa in the 1990s?|Apartheid|Feudalism|Partition|Prohibition
`,hard:`
Which treaty ended the Thirty Years' War?|Peace of Westphalia|Peace of Augsburg|Treaty of Utrecht|Treaty of Tilsit
Which treaty divided new lands between Spain and Portugal in 1494?|Treaty of Tordesillas|Treaty of Zaragoza|Treaty of Utrecht|Treaty of Madrid
Which treaty ended the War of 1812?|Treaty of Ghent|Jay's Treaty|Treaty of Paris|Treaty of Fort Wayne
Which treaty ended the Russo-Japanese War?|Treaty of Portsmouth|Treaty of Shimonoseki|Treaty of Kanagawa|Treaty of Nerchinsk
Which 1555 agreement let German princes choose Lutheranism or Catholicism?|Peace of Augsburg|Edict of Nantes|Peace of Westphalia|Edict of Worms
Which French king issued the Edict of Nantes?|Henry IV|Louis XIII|Francis I|Louis XIV
In what year did the Western Roman Empire traditionally fall?|476|410|527|395
In what year did Constantinople fall to the Ottomans?|1453|1204|1492|1389
Which sultan captured Constantinople?|Mehmed II|Suleiman I|Selim I|Bayezid I
Which Byzantine emperor had the Hagia Sophia rebuilt?|Justinian I|Constantine XI|Heraclius|Basil II
Which Roman emperor made Christianity legal with the Edict of Milan?|Constantine|Diocletian|Marcus Aurelius|Hadrian
Which emperor wrote the Meditations?|Marcus Aurelius|Hadrian|Trajan|Julian
Which emperor split Roman rule among four men, the Tetrarchy?|Diocletian|Constantine|Aurelian|Septimius Severus
At which battle did Alexander defeat Darius III for the last time?|Gaugamela|Issus|Granicus|Hydaspes
At which 480 BC naval battle did the Greeks beat Persia?|Salamis|Marathon|Plataea|Thermopylae
Which battle saw Hannibal destroy a huge Roman army in 216 BC?|Cannae|Zama|Lake Trasimene|Trebia
At which battle was Hannibal finally defeated?|Zama|Cannae|Metaurus|Ilipa
Which Frankish leader won the Battle of Tours in 732?|Charles Martel|Pepin the Short|Charlemagne|Clovis I
Which dynasty built most of the Great Wall seen today?|Ming|Qin|Han|Tang
What was the last imperial dynasty of China?|Qing|Ming|Song|Yuan
Which Chinese admiral led treasure voyages in the early 1400s?|Zheng He|Koxinga|Sun Tzu|Li Bai
Which Mughal emperor built the Taj Mahal?|Shah Jahan|Akbar|Aurangzeb|Babur
Which Indian emperor embraced Buddhism after the Kalinga War?|Ashoka|Chandragupta Maurya|Harsha|Kanishka
Which Mali ruler made a famously rich pilgrimage to Mecca in 1324?|Mansa Musa|Sundiata Keita|Askia the Great|Sonni Ali
Which Ethiopian emperor defeated Italy at Adwa in 1896?|Menelik II|Haile Selassie|Tewodros II|Yohannes IV
Which shogun founded the Tokugawa shogunate?|Tokugawa Ieyasu|Oda Nobunaga|Toyotomi Hideyoshi|Minamoto no Yoritomo
Which battle in 1815 took place after the War of 1812's peace treaty was signed?|Battle of New Orleans|Battle of Lake Erie|Battle of Baltimore|Battle of Plattsburgh
Who was US president for only 31 days?|William Henry Harrison|Zachary Taylor|James Garfield|John Tyler
Which US president was killed by Leon Czolgosz?|William McKinley|James Garfield|Abraham Lincoln|Warren Harding
Who shot US president James Garfield?|Charles Guiteau|Leon Czolgosz|John Schrank|Giuseppe Zangara
Which US president never married?|James Buchanan|Martin Van Buren|Chester Arthur|Franklin Pierce
Who was the first US vice president to resign?|John C. Calhoun|Spiro Agnew|Aaron Burr|Hannibal Hamlin
Which 1920s scandal involved oil leases in Wyoming?|Teapot Dome|Whiskey Ring|Crédit Mobilier|XYZ Affair
Who was the first woman elected to the US Congress?|Jeannette Rankin|Margaret Chase Smith|Hattie Caraway|Shirley Chisholm
Which revolutionary was murdered in his bath by Charlotte Corday?|Jean-Paul Marat|Georges Danton|Camille Desmoulins|Louis de Saint-Just
Who unified Germany as its first chancellor in 1871?|Otto von Bismarck|Helmuth von Moltke|Klemens von Metternich|Leo von Caprivi
Which country lost the War of the Triple Alliance in 1870?|Paraguay|Uruguay|Bolivia|Peru
Which revolution created the first free Black republic, in 1804?|Haitian Revolution|Cuban Revolution|Jamaican Revolt|Liberian Revolution
Who was the first woman in space?|Valentina Tereshkova|Sally Ride|Svetlana Savitskaya|Helen Sharman
Which general led Vietnamese forces at Dien Bien Phu?|Vo Nguyen Giap|Ho Chi Minh|Le Duan|Ngo Dinh Diem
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
What is the main ingredient in falafel?|Chickpeas|Potatoes|Rice|Eggplant
What is the main ingredient in baba ghanoush?|Eggplant|Chickpeas|Zucchini|Red pepper
What is tahini made from?|Sesame seeds|Sunflower seeds|Peanuts|Cashews
What is the main vegetable in sauerkraut?|Cabbage|Turnip|Cucumber|Onion
What vegetable are pickles usually made from in the US?|Cucumber|Zucchini|Cabbage|Celery
What is the main ingredient in an omelet?|Eggs|Flour|Milk|Potatoes
What is polenta made from?|Cornmeal|Wheat|Rice|Barley
What grain is used to make traditional couscous?|Wheat|Corn|Rice|Oats
What grain is used to make sake?|Rice|Barley|Wheat|Millet
What are the noodles in traditional soba made from?|Buckwheat|Rice|Corn|Potato
Which thick white Japanese noodles are made from wheat?|Udon|Soba|Ramen|Somen
What is raw sliced fish served without rice called?|Sashimi|Nigiri|Tempura|Teriyaki
What is the green paste served with sushi?|Wasabi|Pesto|Matcha|Chutney
What seaweed is wrapped around sushi rolls?|Nori|Kombu|Dulse|Wakame
Pho is a noodle soup from which country?|Vietnam|Thailand|Japan|Malaysia
Pad thai comes from which country?|Thailand|Vietnam|China|India
Goulash is a stew from which country?|Hungary|Poland|Germany|Russia
Moussaka is most closely linked with which country?|Greece|Italy|Morocco|Portugal
Pierogi are dumplings from which country?|Poland|Italy|Turkey|Sweden
Ceviche is most closely linked with which country?|Peru|Cuba|Spain|Argentina
Feijoada is a bean stew from which country?|Brazil|Chile|Colombia|Mexico
Haggis comes from which country?|Scotland|Ireland|Wales|England
Injera is a spongy flatbread from which country?|Ethiopia|Nigeria|Egypt|South Africa
Jerk seasoning comes from which country?|Jamaica|Haiti|Cuba|Brazil
Gouda cheese comes from which country?|Netherlands|Switzerland|France|Denmark
Brie cheese comes from which country?|France|Italy|Switzerland|Spain
Manchego cheese comes from which country?|Spain|Italy|Portugal|Mexico
Which Italian city is known as the birthplace of modern pizza?|Naples|Rome|Milan|Florence
What toppings are on a Margherita pizza?|Tomato, mozzarella and basil|Ham and pineapple|Four cheeses|Mushrooms and olives
Which fruit goes on a Hawaiian pizza?|Pineapple|Mango|Papaya|Banana
In which country was Hawaiian pizza created?|Canada|United States|Italy|Australia
Which pasta sauce is made with eggs, cheese, pork and black pepper?|Carbonara|Marinara|Alfredo|Puttanesca
Which small round pasta filled with meat or cheese looks like a ring?|Tortellini|Ravioli|Gnocchi|Ziti
What are gnocchi most often made with?|Potato|Corn|Lentils|Oats
Which chocolate contains no cocoa solids, only cocoa butter?|White chocolate|Milk chocolate|Dark chocolate|Ruby chocolate
What bean is chocolate made from?|Cacao|Coffee|Vanilla|Soy
What is the chocolate and hazelnut mixture from Turin called?|Gianduja|Ganache|Praline|Nougat
What is chocolate melted with cream called?|Ganache|Meringue|Custard|Fondant
What French dessert has a caramelized sugar crust over custard?|Crème brûlée|Mille-feuille|Tarte Tatin|Profiterole
What fruit is used in a traditional tarte Tatin?|Apple|Pear|Plum|Apricot
What fruit is used in Key lime pie?|Lime|Lemon|Orange|Kiwi
What nut is used in a traditional Southern pie with corn syrup?|Pecan|Walnut|Almond|Cashew
What pastry is baklava made with?|Phyllo|Puff pastry|Shortcrust|Choux
What pastry is used for éclairs?|Choux|Phyllo|Shortcrust|Puff pastry
What are the two main ingredients in a classic roux?|Flour and fat|Eggs and sugar|Milk and salt|Water and yeast
What are the three vegetables in a French mirepoix?|Onion, carrot and celery|Tomato, garlic and basil|Potato, leek and turnip|Pepper, onion and corn
Which sauce is made from egg yolks, butter and lemon?|Hollandaise|Béchamel|Velouté|Espagnole
What is mayonnaise mostly made of besides egg?|Oil|Cream|Butter|Milk
Which spice comes from tree bark?|Cinnamon|Nutmeg|Clove|Cumin
Which spice gives curry powder its yellow color?|Turmeric|Paprika|Cumin|Coriander
Which spice is made from ground dried red peppers?|Paprika|Saffron|Sumac|Allspice
What is the seed of the cilantro plant called?|Coriander|Cumin|Caraway|Fennel
What is another name for garbanzo beans?|Chickpeas|Lima beans|Black-eyed peas|Navy beans
What is another name for eggplant in Britain?|Aubergine|Courgette|Rocket|Swede
What is another name for zucchini in Britain?|Courgette|Aubergine|Marrowfat|Chicory
What fruit is a nectarine closest to?|Peach|Orange|Apple|Mango
What drink is made from fermented honey?|Mead|Cider|Perry|Ale
What drink is made from fermented apples?|Cider|Mead|Sake|Port
What tea is flavored with bergamot?|Earl Grey|Darjeeling|Oolong|Chamomile
What is the base spirit in a classic daiquiri?|Rum|Vodka|Gin|Brandy
`,hard:`
What gives saffron most of its color?|Crocin|Curcumin|Capsaicin|Lycopene
What compound makes chili peppers hot?|Capsaicin|Piperine|Allicin|Gingerol
What compound makes black pepper pungent?|Piperine|Capsaicin|Allicin|Eugenol
Which spice is the lacy covering of the nutmeg seed?|Mace|Allspice|Cardamom|Star anise
Which spice blend from Egypt mixes nuts, seeds and spices?|Dukkah|Za'atar|Ras el hanout|Berbere
Which spice mix is a base of Ethiopian cooking?|Berbere|Baharat|Garam masala|Shichimi
Which tart red spice is usually mixed into za'atar?|Sumac|Paprika|Annatto|Cayenne
Which French mother sauce is made from milk and white roux?|Béchamel|Velouté|Espagnole|Hollandaise
Which mother sauce is made from light stock and roux?|Velouté|Béchamel|Tomate|Mornay
Which sauce is béchamel with cheese added?|Mornay|Soubise|Nantua|Suprême
Which sauce is like hollandaise but flavored with tarragon and shallot?|Béarnaise|Choron|Mousseline|Ravigote
Which chef organized the modern kitchen brigade system?|Auguste Escoffier|Marie-Antoine Carême|Paul Bocuse|Fernand Point
What does julienne mean when cutting vegetables?|Thin matchsticks|Tiny cubes|Rough chunks|Round slices
What is a chiffonade?|Leaves cut in thin ribbons|Whipped egg whites|A layered cake|A clear soup
What is a clear soup clarified with egg whites called?|Consommé|Bisque|Velouté|Potage
What is meat cooked slowly in its own fat called?|Confit|Rillettes|Galantine|Carpaccio
Osso buco is made with which cut?|Veal shank|Lamb neck|Beef cheek|Pork belly
What is guanciale made from?|Pork jowl|Pork belly|Pork loin|Beef shin
Which cheese is traditionally used in cacio e pepe?|Pecorino Romano|Parmesan|Asiago|Provolone
Which cheese from Cyprus is often grilled or fried?|Halloumi|Kasseri|Myzithra|Kefalotyri
Which Swiss dish is scraped melted cheese over potatoes?|Raclette|Rösti|Fondue|Aligot
Which Norwegian brown cheese has a caramel taste?|Brunost|Jarlsberg|Gamalost|Havarti
Which blue cheese comes from Italy's Lombardy and Piedmont?|Gorgonzola|Stilton|Cabrales|Danablu
What is the Japanese art of multi-course seasonal dining?|Kaiseki|Omakase|Izakaya|Teppanyaki
What is mochi made from?|Glutinous rice|Buckwheat|Sweet potato|Tapioca
Which microbe is used to make miso, soy sauce and sake?|Kōji mold|Baker's yeast|Blue mold|Kefir grains
What is tempeh made from?|Fermented soybeans|Wheat gluten|Chickpeas|Mung beans
What is seitan made from?|Wheat gluten|Soybeans|Jackfruit|Mushrooms
What is gochujang?|Korean chili paste|Japanese fish stock|Chinese plum sauce|Thai curry powder
Rendang comes from which country?|Indonesia|Thailand|Philippines|India
Khachapuri is a cheese bread from which country?|Georgia|Armenia|Turkey|Azerbaijan
Lángos is a fried dough from which country?|Hungary|Poland|Austria|Serbia
Bobotie is a baked meat dish from which country?|South Africa|Nigeria|Kenya|Morocco
Smørrebrød is an open sandwich from which country?|Denmark|Finland|Netherlands|Iceland
What grape is used in Barolo wine?|Nebbiolo|Sangiovese|Barbera|Dolcetto
What grape is the main one in Chianti?|Sangiovese|Nebbiolo|Montepulciano|Primitivo
Which grape joins Chardonnay and Pinot Noir as one of the three main Champagne grapes?|Pinot Meunier|Pinot Gris|Gamay|Chenin Blanc
Which cocktail mixes gin, Campari and sweet vermouth?|Negroni|Manhattan|Boulevardier|Aviation
Which cocktail mixes whiskey, sweet vermouth and bitters?|Manhattan|Negroni|Sidecar|Sazerac
At what temperature in Celsius does sugar reach the soft-ball stage?|About 115 degrees|About 75 degrees|About 150 degrees|About 180 degrees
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
How many players from one team are on an ice hockey rink, counting the goalie?|6|5|7|8
How many players from one team are on an indoor volleyball court?|6|5|7|9
How many players are on the field for one American football team?|11|10|12|9
How many players are on a rugby union team on the field?|15|13|11|17
How many players are on a cricket team on the field?|11|9|10|13
How many strikes make an out in baseball?|3|2|4|5
How many balls earn a walk in baseball?|4|3|5|6
How many innings are in a regulation major league game?|9|7|8|10
What is a home run with the bases loaded called?|Grand slam|Triple play|Full count|Clean sweep
What do you call a game where a pitcher lets no batter reach base?|A perfect game|A shutout|A save|A quality start
How many points is a field goal in American football?|3|1|2|6
How many points is a safety in American football?|2|1|3|6
How many yards are needed for a first down?|10|5|15|20
How long is an American football field between the goal lines?|100 yards|90 yards|110 yards|120 yards
How many points is a free throw worth in basketball?|1|2|3|4
How high is a regulation basketball hoop?|10 feet|9 feet|11 feet|12 feet
How long is an NBA quarter?|12 minutes|10 minutes|15 minutes|20 minutes
How long is a regulation soccer match?|90 minutes|60 minutes|80 minutes|100 minutes
What card sends a soccer player off the field?|Red|Yellow|Black|Blue
Which soccer player may handle the ball in the penalty area?|The goalkeeper|The striker|The captain|The sweeper
In tennis, what is the score called at 40 to 40?|Deuce|Love|Advantage|Tiebreak
In tennis, what is an unreturned legal serve called?|An ace|A let|A fault|A volley
Which city hosts the Australian Open tennis tournament?|Melbourne|Sydney|Brisbane|Perth
Which sport awards a green jacket at Augusta?|Golf|Horse racing|Tennis|Polo
What is one stroke over par called in golf?|Bogey|Birdie|Eagle|Mulligan
What team golf event pits Europe against the United States?|Ryder Cup|Davis Cup|Walker Trophy|Solheim Shield
Which international team trophy belongs to men's tennis?|Davis Cup|Ryder Cup|Stanley Cup|Claret Jug
Which trophy goes to college football's most outstanding player?|Heisman Trophy|Lombardi Trophy|Cy Young Award|Hart Trophy
Which award goes to the best pitcher in each major league?|Cy Young Award|Gold Glove|Silver Slugger|Heisman Trophy
Which baseball player was known as the Sultan of Swat?|Babe Ruth|Ty Cobb|Lou Gehrig|Mickey Mantle
Which player holds MLB's career record of 2,632 consecutive games?|Cal Ripken Jr.|Lou Gehrig|Derek Jeter|Pete Rose
Which team plays home games at Fenway Park?|Boston Red Sox|New York Yankees|Chicago Cubs|Philadelphia Phillies
Which team plays home games at Wrigley Field?|Chicago Cubs|Chicago White Sox|St. Louis Cardinals|Milwaukee Brewers
Which team plays at Lambeau Field?|Green Bay Packers|Chicago Bears|Minnesota Vikings|Detroit Lions
Which team won the first Super Bowl?|Green Bay Packers|Kansas City Chiefs|New York Jets|Baltimore Colts
Which quarterback won seven Super Bowls?|Tom Brady|Joe Montana|Peyton Manning|Terry Bradshaw
Which hockey player was nicknamed the Great One?|Wayne Gretzky|Mario Lemieux|Bobby Orr|Gordie Howe
Which soccer star from Brazil won three World Cups as a player?|Pelé|Ronaldo|Zico|Garrincha
Which country does Lionel Messi play for?|Argentina|Spain|Uruguay|Portugal
Which country does Cristiano Ronaldo play for?|Portugal|Spain|Brazil|Italy
Which country did sprinter Usain Bolt represent?|Jamaica|Trinidad and Tobago|Bahamas|United States
Which athlete won four gold medals at the 1936 Berlin Olympics?|Jesse Owens|Carl Lewis|Jim Thorpe|Wilma Rudolph
Which gymnast scored the first perfect 10 at the Olympics in 1976?|Nadia Comaneci|Olga Korbut|Mary Lou Retton|Larisa Latynina
Which city hosted the 2012 Summer Olympics?|London|Beijing|Athens|Sydney
Which city hosted the 2008 Summer Olympics?|Beijing|Tokyo|Seoul|Shanghai
How often are the Summer Olympics normally held?|Every 4 years|Every 2 years|Every 3 years|Every 5 years
What color is the medal for third place?|Bronze|Silver|Gold|Copper
Which three sports make up a triathlon?|Swimming, cycling and running|Running, rowing and skiing|Swimming, shooting and running|Cycling, rowing and running
Which two sports make up the biathlon?|Cross-country skiing and shooting|Skating and skiing|Luge and bobsled|Running and swimming
How many events are in a heptathlon?|7|5|8|10
Which sport uses a foil, an épée and a saber?|Fencing|Archery|Kendo|Javelin
Which sport uses a pommel horse?|Gymnastics|Equestrian|Polo|Wrestling
Which sport is played on horseback with mallets?|Polo|Croquet|Lacrosse|Hurling
Which country is the home of the martial art taekwondo?|South Korea|Japan|China|Thailand
Muay Thai comes from which country?|Thailand|Vietnam|Cambodia|Philippines
What is New Zealand's national rugby union team called?|The All Blacks|The Wallabies|The Springboks|The Kiwis
What is South Africa's national rugby union team called?|The Springboks|The All Blacks|The Pumas|The Wallabies
In which sport can you be out leg before wicket?|Cricket|Baseball|Softball|Rounders
What is the highest score with one dart at a standard dartboard?|60|50|100|180
How many balls, counting the cue ball, are used in a game of eight-ball pool?|16|15|22|10
`,hard:`
Who won the first modern Olympic marathon in 1896?|Spyridon Louis|Dorando Pietri|Emil Zátopek|Abebe Bikila
Which runner won the 1960 Olympic marathon barefoot?|Abebe Bikila|Mamo Wolde|Haile Gebrselassie|Emil Zátopek
Who won the 5,000 m, 10,000 m and marathon at the 1952 Olympics?|Emil Zátopek|Paavo Nurmi|Lasse Virén|Hannes Kolehmainen
Who first ran a mile in under four minutes?|Roger Bannister|John Landy|Sebastian Coe|Herb Elliott
Whose 1968 long jump of 8.90 meters stood as a record for 23 years?|Bob Beamon|Carl Lewis|Ralph Boston|Mike Powell
Who beat Bob Beamon's long jump world record in 1991?|Mike Powell|Carl Lewis|Larry Myricks|Iván Pedroso
Which high jumper made the backward "flop" style famous in 1968?|Dick Fosbury|Valeriy Brumel|Javier Sotomayor|Dwight Stones
Which city hosted the first Winter Olympics in 1924?|Chamonix|St. Moritz|Lake Placid|Oslo
Which city hosted the 1936 Winter Olympics?|Garmisch-Partenkirchen|St. Moritz|Innsbruck|Cortina d'Ampezzo
Which city hosted the 1956 Summer Olympics?|Melbourne|Helsinki|London|Rome
Who scored the most goals at a single men's World Cup, with 13 in 1958?|Just Fontaine|Pelé|Gerd Müller|Sándor Kocsis
Who scored a hat trick in the 1966 World Cup final?|Geoff Hurst|Bobby Charlton|Roger Hunt|Martin Peters
Which country won the first European Championship in soccer in 1960?|Soviet Union|Yugoslavia|France|Spain
Which team won the first five European Cups?|Real Madrid|AC Milan|Benfica|Ajax
Which goalkeeper is the only one to win the Ballon d'Or?|Lev Yashin|Gianluigi Buffon|Dino Zoff|Oliver Kahn
Who hit in 56 straight major league games in 1941?|Joe DiMaggio|Ted Williams|Stan Musial|Lou Gehrig
Who batted .406 in the 1941 major league season?|Ted Williams|Joe DiMaggio|Stan Musial|Hank Greenberg
Who pitched the only perfect game in World Series history?|Don Larsen|Sandy Koufax|Bob Gibson|Whitey Ford
Who holds the career strikeout record for MLB pitchers?|Nolan Ryan|Randy Johnson|Roger Clemens|Steve Carlton
Who has the most career wins by an MLB pitcher?|Cy Young|Walter Johnson|Christy Mathewson|Warren Spahn
Who hit the 1951 home run called the Shot Heard 'Round the World?|Bobby Thomson|Willie Mays|Monte Irvin|Gil Hodges
Who scored 100 points in an NBA game in 1962?|Wilt Chamberlain|Elgin Baylor|Bill Russell|Jerry West
Which player won 11 NBA championships?|Bill Russell|Sam Jones|Kareem Abdul-Jabbar|Robert Horry
Whose silhouette is widely said to be the NBA logo?|Jerry West|Bob Cousy|Pete Maravich|John Havlicek
Which team did the 1972 Dolphins beat in the Super Bowl to finish undefeated?|Washington|Minnesota Vikings|Dallas Cowboys|Pittsburgh Steelers
Which NFL team lost four straight Super Bowls in the 1990s?|Buffalo Bills|Denver Broncos|Minnesota Vikings|New England Patriots
Who holds the NFL record for career rushing yards?|Emmitt Smith|Walter Payton|Barry Sanders|Frank Gore
Which horse won the 1973 Triple Crown with a 31-length Belmont win?|Secretariat|Seattle Slew|Affirmed|Citation
Which horse was the first to win the US Triple Crown?|Sir Barton|Gallant Fox|Man o' War|War Admiral
Who won the tennis Grand Slam in both 1962 and 1969?|Rod Laver|Roy Emerson|Ken Rosewall|Don Budge
Who was the first player to win the calendar-year tennis Grand Slam, in 1938?|Don Budge|Fred Perry|Bill Tilden|Jack Kramer
Who won a Golden Slam in tennis in 1988?|Steffi Graf|Martina Navratilova|Chris Evert|Monica Seles
Who has won the most men's major golf championships?|Jack Nicklaus|Tiger Woods|Walter Hagen|Ben Hogan
Who won golf's original Grand Slam in 1930?|Bobby Jones|Walter Hagen|Gene Sarazen|Francis Ouimet
Which boxer retired undefeated as heavyweight champion at 49 and 0?|Rocky Marciano|Joe Louis|Jack Dempsey|Gene Tunney
In which country was the Rumble in the Jungle held?|Zaire|Nigeria|Kenya|Uganda
Which cricketer had a Test batting average of 99.94?|Don Bradman|Sachin Tendulkar|Garfield Sobers|Brian Lara
Which trophy do England and Australia contest in Test cricket?|The Ashes|The Bledisloe Cup|The Calcutta Cup|The Webb Ellis Cup
What is the men's Rugby World Cup trophy called?|Webb Ellis Cup|Calcutta Cup|Bledisloe Cup|Heineken Cup
Which cyclist nicknamed the Cannibal won five Tours de France?|Eddy Merckx|Bernard Hinault|Jacques Anquetil|Miguel Induráin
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
What is the largest land animal?|African elephant|White rhinoceros|Hippopotamus|Giraffe
What is the largest fish?|Whale shark|Great white shark|Manta ray|Ocean sunfish
What is the largest big cat?|Tiger|Lion|Jaguar|Leopard
What is the largest rodent?|Capybara|Beaver|Porcupine|Marmot
What is the smallest bird?|Bee hummingbird|Wren|Goldcrest|Finch
Which bird is fastest in a dive?|Peregrine falcon|Golden eagle|Swift|Osprey
Which fish is often named the fastest in the sea?|Sailfish|Salmon|Barracuda|Cod
Which bird lays the largest eggs?|Ostrich|Emu|Swan|Eagle
Which bird is a symbol of the United States?|Bald eagle|Red-tailed hawk|Turkey vulture|Snowy owl
Which flightless bird is a symbol of New Zealand?|Kiwi|Emu|Rhea|Penguin
Which extinct flightless bird lived on Mauritius?|Dodo|Moa|Great auk|Elephant bird
Which bird is known for its huge colorful tail display?|Peacock|Parrot|Toucan|Flamingo
Why are many flamingos pink?|Their food|Sunburn|The water temperature|Their age
Which bird is known for mimicking human speech?|Parrot|Pigeon|Penguin|Pelican
What is a male chicken called?|Rooster|Drake|Gander|Tom
What is a male goose called?|Gander|Drake|Cob|Ram
What is a male deer usually called?|Buck|Boar|Bull|Ram
What is a male sheep called?|Ram|Billy|Buck|Boar
What is a male horse that can breed called?|Stallion|Gelding|Mare|Billy
What is an adult female horse called?|Mare|Filly|Ewe|Doe
What is a female sheep called?|Ewe|Doe|Sow|Nanny
What is a female pig called?|Sow|Ewe|Cow|Mare
What is a female lion called?|Lioness|Vixen|Tigress|Queen
What is a baby horse called?|Foal|Calf|Kid|Lamb
What is a baby cow called?|Calf|Foal|Kid|Fawn
What is a baby deer called?|Fawn|Foal|Cub|Leveret
What is a baby bear called?|Cub|Pup|Kit|Calf
What is a baby seal called?|Pup|Cub|Kit|Fry
What is a baby elephant called?|Calf|Foal|Cub|Pup
What is a baby owl called?|Owlet|Eyas|Squab|Poult
What is a group of fish called?|A school|A herd|A flock|A litter
What is a group of bees living together called?|A colony|A pack|A pride|A school
What is a group of wild elephants called?|A herd|A pack|A pride|A flock
What is a group of flying birds called?|A flock|A herd|A pack|A litter
What is a group of puppies born together called?|A litter|A brood|A clutch|A pod
Which bear is native to China and is black and white?|Giant panda|Sun bear|Sloth bear|Spectacled bear
What kind of animal is a Komodo dragon?|Lizard|Crocodile|Snake|Dinosaur
What kind of animal is a killer whale?|A dolphin|A shark|A seal|A fish
What kind of animal is a dolphin?|Mammal|Fish|Reptile|Amphibian
What kind of animal is a salamander?|Amphibian|Reptile|Fish|Mammal
What kind of animal is a spider?|Arachnid|Insect|Crustacean|Mollusk
What kind of animal is a crab?|Crustacean|Arachnid|Insect|Mollusk
What do we call mammals that carry babies in a pouch?|Marsupials|Rodents|Primates|Monotremes
Which of these is a marsupial?|Wombat|Hedgehog|Otter|Badger
Which marsupial lives in the wild in the United States?|Opossum|Raccoon|Armadillo|Skunk
On which island are lemurs found in the wild?|Madagascar|Sri Lanka|Borneo|Tasmania
Which great ape is known for its orange-red hair?|Orangutan|Gorilla|Chimpanzee|Bonobo
Which great ape is the largest?|Gorilla|Orangutan|Chimpanzee|Bonobo
How many humps does a dromedary camel have?|1|2|3|None
How many humps does a Bactrian camel have?|2|1|3|None
Which animal has black and white stripes and lives in Africa?|Zebra|Okapi|Skunk|Badger
Which animal sprays a smelly liquid to defend itself?|Skunk|Porcupine|Armadillo|Hedgehog
Which animal is known for its sharp quills?|Porcupine|Armadillo|Mole|Beaver
Which animal's body is covered in overlapping keratin scales and eats ants?|Pangolin|Armadillo|Aardvark|Echidna
What do silkworms eat?|Mulberry leaves|Cotton|Grass|Oak bark
What do bees collect from flowers to make honey?|Nectar|Sap|Dew|Seeds
What is a honeybee's home built by people called?|A hive|A den|A lodge|A warren
What is a beaver's home called?|A lodge|A sett|A den|A holt
What is a network of rabbit burrows called?|A warren|A lodge|A roost|A drey
Which insect glows at night by making its own light?|Firefly|Moth|Cricket|Ladybug
`,hard:`
What is a group of ravens traditionally called?|An unkindness|A charm|A siege|A covey
What is a group of goldfinches called?|A charm|A murmuration|A gaggle|A covey
What is a group of starlings in flight called?|A murmuration|A charm|A skein|A parliament
What is a group of ferrets called?|A business|A clowder|A skulk|A prickle
What is a group of foxes called?|A skulk|A sleuth|A clowder|A charm
What is a baby platypus or echidna called?|Puggle|Joey|Kit|Pup
What is a baby hare called?|Leveret|Kit|Fawn|Whelp
What is a baby eel at the see-through stage called?|Glass eel|Fry eel|Silver eel|Parr
What is a fox's den called?|An earth|A holt|A form|A drey
What is an otter's den called?|A holt|A sett|An earth|A form
What is a badger's den called?|A sett|A holt|A lodge|A warren
What is a squirrel's nest called?|A drey|A form|A holt|A roost
What is the closest living relative of the okapi?|Giraffe|Zebra|Antelope|Horse
Which animals are the closest living relatives of whales?|Hippos|Elephants|Seals|Pigs
Which small mammal is a close living relative of the elephant?|Hyrax|Tapir|Capybara|Pika
What color is a horseshoe crab's blood when exposed to air?|Blue|Green|Purple|Yellow
What metal is in the oxygen carrier of octopus blood?|Copper|Iron|Zinc|Cobalt
Which mammal has the longest known pregnancy?|African elephant|Blue whale|Giraffe|Sperm whale
Which shark is known to live for centuries?|Greenland shark|Whale shark|Tiger shark|Nurse shark
Which jellyfish is nicknamed the immortal jellyfish?|Turritopsis dohrnii|Aurelia aurita|Chironex fleckeri|Cyanea capillata
What microscopic animals are known as water bears?|Tardigrades|Rotifers|Nematodes|Copepods
Which bird makes the longest yearly migration?|Arctic tern|Wandering albatross|Barn swallow|Snow goose
Which living bird has the largest wingspan?|Wandering albatross|Andean condor|Marabou stork|Great white pelican
Which is the only parrot that cannot fly?|Kākāpō|Kea|Galah|Macaw
Which crested bird has the scientific name Upupa epops?|Hoopoe|Cockatiel|Kingfisher|Waxwing
Which penguin lives nearest the equator?|Galápagos penguin|African penguin|Humboldt penguin|Little penguin
Which lizard can squirt blood from its eyes?|Horned lizard|Thorny devil|Frilled lizard|Basilisk
Which reptile of New Zealand is not a lizard despite its looks?|Tuatara|Skink|Gecko|Iguana
What is the longest venomous snake?|King cobra|Black mamba|Inland taipan|Bushmaster
Which snake is the heaviest?|Green anaconda|Reticulated python|Burmese python|King cobra
Which crustacean smashes prey with club-like front limbs?|Mantis shrimp|Pistol shrimp|Coconut crab|Horseshoe crab
What is the largest living land arthropod?|Coconut crab|Goliath beetle|Emperor scorpion|Giant centipede
Which deer species has no antlers, only tusks?|Water deer|Roe deer|Muntjac|Pudu
In which deer species do females also grow antlers?|Reindeer|Moose|Red deer|Fallow deer
What is the only big cat that cannot roar?|Snow leopard|Jaguar|Leopard|Tiger
Which wild cat has the scientific name Acinonyx jubatus?|Cheetah|Caracal|Serval|Ocelot
What is the scientific name of the gray wolf?|Canis lupus|Canis latrans|Vulpes vulpes|Lycaon pictus
How many stomach chambers does a cow have?|4|2|3|1
What is the study of birds called?|Ornithology|Herpetology|Ichthyology|Entomology
What is the study of reptiles and amphibians called?|Herpetology|Ichthyology|Ornithology|Malacology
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
Who wrote the Harry Potter books?|J. K. Rowling|Philip Pullman|Rick Riordan|Suzanne Collins
Who wrote The Hunger Games?|Suzanne Collins|Veronica Roth|Stephenie Meyer|Cassandra Clare
Who wrote the Percy Jackson books?|Rick Riordan|Jeff Kinney|Eoin Colfer|Lemony Snicket
Who wrote Alice's Adventures in Wonderland?|Lewis Carroll|J. M. Barrie|Edward Lear|Kenneth Grahame
Who wrote Peter Pan?|J. M. Barrie|Lewis Carroll|A. A. Milne|Rudyard Kipling
Who wrote The Jungle Book?|Rudyard Kipling|Jack London|H. Rider Haggard|Robert Louis Stevenson
Who wrote Treasure Island?|Robert Louis Stevenson|Daniel Defoe|Jules Verne|Walter Scott
Who wrote Robinson Crusoe?|Daniel Defoe|Jonathan Swift|Henry Fielding|Robert Louis Stevenson
Who wrote Gulliver's Travels?|Jonathan Swift|Daniel Defoe|Samuel Johnson|Laurence Sterne
Who wrote Winnie-the-Pooh?|A. A. Milne|Beatrix Potter|Kenneth Grahame|E. B. White
Who wrote The Tale of Peter Rabbit?|Beatrix Potter|A. A. Milne|Margaret Wise Brown|Enid Blyton
Who wrote The Cat in the Hat?|Dr. Seuss|Shel Silverstein|Maurice Sendak|Eric Carle
Who wrote Where the Wild Things Are?|Maurice Sendak|Eric Carle|Dr. Seuss|Chris Van Allsburg
Who wrote The Very Hungry Caterpillar?|Eric Carle|Maurice Sendak|Leo Lionni|Richard Scarry
Who wrote The Giving Tree?|Shel Silverstein|Dr. Seuss|Eric Carle|Jack Prelutsky
Who wrote Little Women?|Louisa May Alcott|Laura Ingalls Wilder|L. M. Montgomery|Frances Hodgson Burnett
Who wrote Anne of Green Gables?|L. M. Montgomery|Louisa May Alcott|Johanna Spyri|Eleanor H. Porter
Who wrote Little House on the Prairie?|Laura Ingalls Wilder|Willa Cather|Louisa May Alcott|Beverly Cleary
Who wrote A Wrinkle in Time?|Madeleine L'Engle|Ursula K. Le Guin|Lois Lowry|Susan Cooper
Who wrote The Giver?|Lois Lowry|Madeleine L'Engle|Katherine Paterson|Judy Blume
Who wrote Adventures of Huckleberry Finn?|Mark Twain|Herman Melville|Stephen Crane|Bret Harte
What was Mark Twain's real name?|Samuel Clemens|Charles Dodgson|Eric Blair|William Porter
What was George Orwell's real name?|Eric Blair|Samuel Clemens|Charles Dodgson|David Cornwell
Who wrote The Scarlet Letter?|Nathaniel Hawthorne|Herman Melville|Washington Irving|Henry James
Who wrote The Old Man and the Sea?|Ernest Hemingway|John Steinbeck|Jack London|William Faulkner
Who wrote The Grapes of Wrath?|John Steinbeck|Ernest Hemingway|Upton Sinclair|Sinclair Lewis
Who wrote The Catcher in the Rye?|J. D. Salinger|John Updike|Jack Kerouac|Philip Roth
Who wrote On the Road?|Jack Kerouac|Allen Ginsberg|Ken Kesey|William S. Burroughs
Who wrote Fahrenheit 451?|Ray Bradbury|Isaac Asimov|George Orwell|Arthur C. Clarke
Who wrote Brave New World?|Aldous Huxley|George Orwell|H. G. Wells|Anthony Burgess
Who wrote The War of the Worlds?|H. G. Wells|Jules Verne|Ray Bradbury|Isaac Asimov
Who wrote Twenty Thousand Leagues Under the Seas?|Jules Verne|H. G. Wells|Victor Hugo|Alexandre Dumas
Who wrote The Three Musketeers?|Alexandre Dumas|Victor Hugo|Jules Verne|Honoré de Balzac
Who wrote Madame Bovary?|Gustave Flaubert|Émile Zola|Guy de Maupassant|Marcel Proust
Who wrote The Stranger?|Albert Camus|Jean-Paul Sartre|Franz Kafka|Samuel Beckett
Who wrote The Metamorphosis, about a man who wakes as an insect?|Franz Kafka|Albert Camus|Hermann Hesse|Thomas Mann
Who wrote Dune?|Frank Herbert|Isaac Asimov|Robert Heinlein|Larry Niven
Who wrote The Hitchhiker's Guide to the Galaxy?|Douglas Adams|Terry Pratchett|Neil Gaiman|Arthur C. Clarke
Who wrote The Shining and It?|Stephen King|Dean Koontz|Peter Straub|Clive Barker
Who wrote The Da Vinci Code?|Dan Brown|John Grisham|James Patterson|Michael Crichton
Who wrote Jurassic Park?|Michael Crichton|Stephen King|Tom Clancy|Robin Cook
Who wrote The Color Purple?|Alice Walker|Toni Morrison|Zora Neale Hurston|Maya Angelou
Who wrote I Know Why the Caged Bird Sings?|Maya Angelou|Alice Walker|Gwendolyn Brooks|Toni Morrison
Who wrote Their Eyes Were Watching God?|Zora Neale Hurston|Nella Larsen|Alice Walker|Toni Morrison
Who wrote Invisible Man, published in 1952?|Ralph Ellison|Richard Wright|James Baldwin|H. G. Wells
Who wrote Things Fall Apart?|Chinua Achebe|Wole Soyinka|Ngũgĩ wa Thiong'o|Ben Okri
Who wrote The Kite Runner?|Khaled Hosseini|Salman Rushdie|Orhan Pamuk|Mohsin Hamid
Who wrote Great Expectations and Oliver Twist?|Charles Dickens|Thomas Hardy|William Thackeray|Anthony Trollope
Who wrote The Picture of Dorian Gray?|Oscar Wilde|Bram Stoker|Henry James|George Bernard Shaw
Who wrote the ancient Greek epic the Odyssey?|Homer|Virgil|Sophocles|Ovid
Who wrote The Divine Comedy?|Dante Alighieri|Petrarch|Giovanni Boccaccio|Virgil
Who wrote The Canterbury Tales?|Geoffrey Chaucer|William Langland|John Milton|Edmund Spenser
Who wrote Paradise Lost?|John Milton|John Donne|William Blake|Alexander Pope
Which American poet lived quietly in Amherst, Massachusetts?|Emily Dickinson|Sylvia Plath|Walt Whitman|Robert Frost
Which poet published Leaves of Grass?|Walt Whitman|Robert Frost|Emily Dickinson|Carl Sandburg
Who wrote the poem The Raven?|Edgar Allan Poe|Walt Whitman|Lord Byron|William Blake
In which Shakespeare play is Shylock a moneylender?|The Merchant of Venice|Othello|Measure for Measure|Julius Caesar
In which Shakespeare play does a king divide his realm among his daughters?|King Lear|Macbeth|Henry V|Richard III
In which Shakespeare play is a weaver given a donkey's head?|A Midsummer Night's Dream|The Tempest|As You Like It|Twelfth Night
What is a book of maps called?|Atlas|Thesaurus|Almanac|Glossary
`,hard:`
Who wrote Middlemarch?|George Eliot|Elizabeth Gaskell|Anthony Trollope|Thomas Hardy
What was George Eliot's real name?|Mary Ann Evans|Aurore Dupin|Elizabeth Stevenson|Emily Ellis
Who wrote Tristram Shandy?|Laurence Sterne|Henry Fielding|Tobias Smollett|Samuel Richardson
Who wrote Vanity Fair?|William Thackeray|Charles Dickens|Anthony Trollope|Wilkie Collins
Who wrote The Master and Margarita?|Mikhail Bulgakov|Boris Pasternak|Vladimir Nabokov|Isaac Babel
Who wrote Dead Souls?|Nikolai Gogol|Ivan Goncharov|Ivan Turgenev|Mikhail Lermontov
Who wrote Fathers and Sons?|Ivan Turgenev|Leo Tolstoy|Anton Chekhov|Nikolai Gogol
Who wrote The Tin Drum?|Günter Grass|Heinrich Böll|Thomas Mann|Bertolt Brecht
Who wrote The Magic Mountain?|Thomas Mann|Hermann Hesse|Robert Musil|Stefan Zweig
Who wrote The Name of the Rose?|Umberto Eco|Italo Calvino|Primo Levi|Alberto Moravia
Who wrote Invisible Cities?|Italo Calvino|Umberto Eco|Jorge Luis Borges|Dino Buzzati
Who wrote The Leopard, about a Sicilian prince?|Giuseppe Tomasi di Lampedusa|Luigi Pirandello|Leonardo Sciascia|Giovanni Verga
Who wrote Snow Country?|Yasunari Kawabata|Yukio Mishima|Kenzaburō Ōe|Natsume Sōseki
Who wrote The Tale of Genji?|Murasaki Shikibu|Sei Shōnagon|Matsuo Bashō|Izumi Shikibu
Who wrote Season of Migration to the North?|Tayeb Salih|Naguib Mahfouz|Tahar Ben Jelloun|Ghassan Kanafani
Who wrote the Cairo Trilogy?|Naguib Mahfouz|Taha Hussein|Alaa Al Aswany|Tayeb Salih
Who wrote Pedro Páramo?|Juan Rulfo|Carlos Fuentes|Octavio Paz|Julio Cortázar
Who wrote Hopscotch, a novel whose chapters can be read out of order?|Julio Cortázar|Jorge Luis Borges|Roberto Bolaño|Carlos Fuentes
Who wrote Wide Sargasso Sea, a prequel to Jane Eyre?|Jean Rhys|Daphne du Maurier|Doris Lessing|Muriel Spark
Who wrote Rebecca?|Daphne du Maurier|Agatha Christie|Elizabeth Bowen|Barbara Pym
Who wrote The Prime of Miss Jean Brodie?|Muriel Spark|Iris Murdoch|Penelope Fitzgerald|Elizabeth Taylor
Who wrote The Remains of the Day?|Kazuo Ishiguro|Ian McEwan|Julian Barnes|Graham Swift
Who wrote Midnight's Children?|Salman Rushdie|Vikram Seth|Arundhati Roy|V. S. Naipaul
Who wrote Gravity's Rainbow?|Thomas Pynchon|Don DeLillo|William Gaddis|John Barth
Who wrote White Noise?|Don DeLillo|Thomas Pynchon|Paul Auster|Raymond Carver
Who wrote Blood Meridian?|Cormac McCarthy|Larry McMurtry|Wallace Stegner|Denis Johnson
Who wrote The Sound and the Fury?|William Faulkner|Thomas Wolfe|Robert Penn Warren|Erskine Caldwell
What is the fictional county in many Faulkner novels?|Yoknapatawpha|Maycomb|Castle Rock|Winesburg
Who wrote The House of Mirth?|Edith Wharton|Henry James|Kate Chopin|Willa Cather
Who was the first woman to win the Pulitzer Prize for the Novel?|Edith Wharton|Willa Cather|Pearl S. Buck|Edna Ferber
Who was the first American to win the Nobel Prize in Literature?|Sinclair Lewis|Eugene O'Neill|William Faulkner|Ernest Hemingway
Which writer declined the 1964 Nobel Prize in Literature?|Jean-Paul Sartre|Samuel Beckett|Albert Camus|André Gide
On what date is James Joyce's Ulysses set?|June 16, 1904|May 1, 1910|March 17, 1900|July 4, 1899
Who is the main character of Ulysses?|Leopold Bloom|Gabriel Conroy|Finn McCool|Paul Morel
Which poet wrote The Waste Land?|T. S. Eliot|Ezra Pound|W. H. Auden|Wallace Stevens
Which poet guides Dante through Hell?|Virgil|Homer|Ovid|Horace
What is the meter of most Shakespeare verse?|Iambic pentameter|Trochaic tetrameter|Dactylic hexameter|Anapestic trimeter
What is a 19-line poem with two repeating rhymes and refrains called?|Villanelle|Sestina|Rondeau|Pantoum
What is a novel told through letters called?|Epistolary|Picaresque|Bildungsroman|Roman à clef
Which literary term means a coming-of-age novel?|Bildungsroman|Roman à clef|Novella|Pastiche
`}];
for(const c of TRIVIA)for(const k of['questions','hard'])c[k]=c[k].trim().split('\n').map(l=>{const[q,...a]=l.split('|').map(s=>s.trim());return{q,a}});
