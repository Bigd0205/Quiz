'use strict';
const POOLS = {
 animal:{q:'Which animal is this?',pic:1,t:['Lion','Tiger','Giraffe','Red panda','Platypus','Axolotl','Capybara','Meerkat','Okapi','Narwhal','Walrus','Koala','Sloth','Pangolin','Aardvark','Wombat','Tasmanian devil','Snow leopard','Cheetah','Polar bear','Emperor penguin','Atlantic puffin','Flamingo','Toucan','Barn owl','Peregrine falcon','Highland cattle','Alpaca','Llama','Bactrian camel','Hippopotamus','Red squirrel','Hedgehog','European badger','Pine marten','Komodo dragon','Seahorse','Manta ray','Blue whale','Orca','Lemur','Gorilla','Orangutan','Armadillo','Porcupine','Moose','Reindeer','Wolverine','Raccoon','Cassowary','Kiwi (bird)','Kookaburra','Quokka','Tapir','Warthog']},
 landmark:{q:'Which landmark is this?',pic:1,geo:1,t:['Eiffel Tower','Taj Mahal','Colosseum','Stonehenge','Machu Picchu','Great Sphinx of Giza','Petra','Angkor Wat','Sydney Opera House','Statue of Liberty','Golden Gate Bridge','Mount Rushmore','Christ the Redeemer (statue)','Sagrada Família','Leaning Tower of Pisa','Neuschwanstein Castle','Burj Khalifa','Big Ben','Tower Bridge','Edinburgh Castle','Forth Bridge','The Kelpies','Hagia Sophia','Acropolis of Athens','Saint Basil\'s Cathedral','Alhambra','Mont-Saint-Michel','Brandenburg Gate','Chichen Itza','Uluru','Mount Fuji','Matterhorn','Niagara Falls','Victoria Falls','Table Mountain','Giant\'s Causeway','Mount Kilimanjaro','Easter Island','Burj Al Arab','Space Needle','Empire State Building','Trevi Fountain','Angel of the North','Eilean Donan','Gateway Arch','Hollywood Sign','Atomium','Little Mermaid (statue)','Glenfinnan Viaduct','Blackpool Tower']},
 food:{q:'Which food or drink is this?',pic:1,t:['Haggis','Paella','Sushi','Croissant','Baklava','Pavlova (dessert)','Tiramisu','Kimchi','Hummus','Falafel','Guacamole','Ramen','Pretzel','Scotch egg','Cornish pasty','Black pudding','Trifle','Crème brûlée','Poutine','Churro','Dim sum','Moussaka','Bagel','Macaron','Jackfruit','Durian','Dragon fruit','Artichoke','Okra','Halloumi','Mozzarella','Gnocchi','Couscous','Naan','Biryani','Pad thai','Shortbread','Banoffee pie','Sticky toffee pudding','Eton mess','Gazpacho','Tempura']},
 famous:{q:'Who is this?',pic:1,t:['Albert Einstein','Marie Curie','Charles Darwin','Nelson Mandela','Mahatma Gandhi','Winston Churchill','Queen Victoria','Abraham Lincoln','Martin Luther King Jr.','Amelia Earhart','Neil Armstrong','Frida Kahlo','Pablo Picasso','Vincent van Gogh','Charlie Chaplin','Marilyn Monroe','Audrey Hepburn','Elvis Presley','Freddie Mercury','David Bowie','Dolly Parton','Elton John','Muhammad Ali','Pelé','Usain Bolt','Serena Williams','Andy Murray','Lionel Messi','David Attenborough','Stephen Hawking','Florence Nightingale','Alexander Graham Bell','Robert Burns','Charles Dickens','Mark Twain','Agatha Christie','Oscar Wilde','Barack Obama','Oprah Winfrey','Sean Connery','Emma Thompson','Billy Connolly','Judi Dench','Tom Hanks','Meryl Streep','Taylor Swift','Adele','Lewis Hamilton']},
 instrument:{q:'Which musical instrument is this?',pic:1,t:['Bagpipes','Accordion','Harp','Banjo','Ukulele','Sitar','Didgeridoo','Bassoon','Oboe','French horn','Tuba','Trombone','Xylophone','Theremin','Hurdy-gurdy','Balalaika','Mandolin','Harpsichord','Cello','Saxophone','Clarinet','Steelpan','Djembe','Alphorn','Bodhrán','Lute']},
 dog:{q:'Which dog breed is this?',pic:1,t:['Border Collie','Scottish Terrier','West Highland White Terrier','Dachshund','Dalmatian (dog)','Pug','Poodle','Greyhound','Chihuahua (dog)','Siberian Husky','Beagle','Bulldog','Old English Sheepdog','Afghan Hound','Shiba Inu','Great Dane','St. Bernard (dog breed)','Irish Wolfhound','Shar Pei','Basset Hound','Pembroke Welsh Corgi','Bernese Mountain Dog','Rottweiler','Chow Chow']},
 painting:{q:'Which work of art is this?',pic:1,t:['Mona Lisa','The Starry Night','Girl with a Pearl Earring','The Birth of Venus','The Last Supper (Leonardo)','The Night Watch','American Gothic','The Great Wave off Kanagawa','Whistler\'s Mother','The Hay Wain','The Fighting Temeraire','Las Meninas','The Arnolfini Portrait','A Sunday Afternoon on the Island of La Grande Jatte','The Kiss (Klimt)','The Scream','The Laughing Cavalier','The Monarch of the Glen (painting)','Wanderer above the Sea of Fog','The Creation of Adam','Bayeux Tapestry','The Thinker','Venus de Milo','David (Michelangelo)']},
 film:{q:'Which film is this?',t:['Jaws (film)','Titanic (1997 film)','Back to the Future','Jurassic Park (film)','The Lion King','Toy Story','Braveheart','Trainspotting (film)','The Matrix','Gladiator (2000 film)','Home Alone','Die Hard','E.T. the Extra-Terrestrial','Raiders of the Lost Ark','Mary Poppins (film)','The Sound of Music (film)','Grease (film)','Dirty Dancing','Ghostbusters','The Full Monty','Mrs. Doubtfire','Forrest Gump','Finding Nemo','Shrek','Frozen (2013 film)','Chicken Run','Love Actually','The Italian Job','Elf (film)','Gravity (2013 film)','Inception','Paddington (film)','Casablanca (film)','Psycho (1960 film)','Top Gun','Pulp Fiction','Avatar (2009 film)','Four Weddings and a Funeral','Mamma Mia! (film)','The Wizard of Oz']},
 tv:{q:'Which TV show is this?',t:['Doctor Who','Fawlty Towers','Only Fools and Horses','Friends','The Simpsons','Still Game','Blackadder','Monty Python\'s Flying Circus','Coronation Street','EastEnders','The Great British Bake Off','Strictly Come Dancing','Countdown (game show)','Mastermind (British game show)','University Challenge','Blue Peter','Thunderbirds (TV series)','Sherlock (TV series)','Downton Abbey','Peaky Blinders (TV series)','Line of Duty','Taggart','Bluey (TV series)','Peppa Pig','Top Gear (2002 TV series)','Red Dwarf','Father Ted','Dad\'s Army','Game of Thrones','Breaking Bad','Stranger Things','Gladiators (1992 British TV series)']},
 book:{q:'Which book or play is this?',t:['Nineteen Eighty-Four','Pride and Prejudice','Dracula','Frankenstein','Treasure Island','Charlie and the Chocolate Factory','The Hobbit','The Lion, the Witch and the Wardrobe','The Hitchhiker\'s Guide to the Galaxy (novel)','Macbeth','Hamlet','Romeo and Juliet','A Christmas Carol','Oliver Twist','Great Expectations','To Kill a Mockingbird','Animal Farm','Lord of the Flies','Moby-Dick','The Great Gatsby','Jane Eyre','Wuthering Heights','Black Beauty','The Gruffalo','Matilda (novel)','Watership Down','The Da Vinci Code','And Then There Were None','Brave New World','Strange Case of Dr Jekyll and Mr Hyde','The Very Hungry Caterpillar','Winnie-the-Pooh (book)']},
 invention:{q:'Which invention or object is this?',t:['Telephone','Television','Bicycle','Penicillin','Velcro','Post-it note','Rubik\'s Cube','Lego','Microwave oven','Sewing machine','Typewriter','Zipper','Ballpoint pen','Slinky','Barcode','World Wide Web','Jet engine','Light bulb','Compass','Umbrella','Tin can','Pneumatic tire','Vacuum flask','Steam engine','Parachute','Yo-yo','Frisbee','Etch A Sketch','Monopoly (game)','Scrabble','Toothbrush','Paper clip']},
 sport:{q:'Which sport or game is this?',t:['Curling','Shinty','Rugby union','Cricket','Snooker','Darts','Badminton','Squash (sport)','Lacrosse','Croquet','Water polo','Sumo','Biathlon','Bobsleigh','Judo','Fencing','Triathlon','Caber toss','Polo','Handball','Netball','Hurling','Volleyball','Archery','Skeleton (sport)','Kabaddi','Bowls','Synchronized swimming','Pole vault','Table tennis']},
 space:{q:'What is being described?',t:['Mercury (planet)','Venus','Mars','Jupiter','Saturn','Uranus','Neptune','Pluto','Moon','Sun','Halley\'s Comet','Hubble Space Telescope','International Space Station','Apollo 11','Voyager 1','Milky Way','Black hole','Titan (moon)','Europa (moon)','Betelgeuse','Asteroid belt','Curiosity (rover)','Sputnik 1','Northern Lights']}
};
const FAMILY_SKIP = new Set(['Trainspotting (film)','Pulp Fiction','Psycho (1960 film)','Breaking Bad','Game of Thrones','Line of Duty','Peaky Blinders (TV series)','The Birth of Venus','Dracula','Nineteen Eighty-Four','Die Hard','Venus de Milo','David (Michelangelo)','Taggart','Las Meninas','The Full Monty','Brave New World','Lord of the Flies','Dirty Dancing']);

const MUSIC = {
 '60s and 70s':['The Beatles','ABBA','Queen','The Rolling Stones','Elton John','David Bowie','Fleetwood Mac','Bee Gees','Stevie Wonder','Elvis Presley','The Beach Boys','Rod Stewart','Slade','T. Rex','The Kinks','Diana Ross','The Jackson 5','Bay City Rollers','Status Quo','Electric Light Orchestra','Tina Turner','The Supremes','Gloria Gaynor','Blondie'],
 '80s':['Madonna','Michael Jackson','Wham!','Duran Duran','Eurythmics','Simple Minds','The Proclaimers','Culture Club','Bon Jovi','Whitney Houston','Prince','Kate Bush','The Human League','Tears for Fears','a-ha','Rick Astley','Bananarama','Pet Shop Boys','Cyndi Lauper','U2','The Police','Phil Collins','Spandau Ballet','Dexys Midnight Runners','Erasure','Soft Cell'],
 '90s':['Oasis','Blur','Spice Girls','Take That','Backstreet Boys','Britney Spears','Shania Twain','Texas','Wet Wet Wet','Deacon Blue','The Cranberries','No Doubt','Robbie Williams','Celine Dion','Pulp','Nirvana','TLC','All Saints','Boyzone','Steps','Aqua','Travis','The Corrs','Natalie Imbruglia','Garbage','Vengaboys'],
 '00s':['Coldplay','Kylie Minogue','Beyoncé','Rihanna','Amy Winehouse','The Killers','Girls Aloud','Sugababes','Westlife','Franz Ferdinand','Snow Patrol','Kaiser Chiefs','Arctic Monkeys','Lady Gaga','P!nk','Christina Aguilera','Busted','McFly','Scissor Sisters','KT Tunstall','Paolo Nutini','Shakira','Avril Lavigne','James Blunt','Natasha Bedingfield','Black Eyed Peas'],
 '10s to now':['Adele','Ed Sheeran','Taylor Swift','Harry Styles','Dua Lipa','Lewis Capaldi','Bruno Mars','Katy Perry','One Direction','Little Mix','Sam Smith','Olivia Rodrigo','Billie Eilish','Ellie Goulding','CHVRCHES','Imagine Dragons','Sabrina Carpenter','Justin Bieber','Ariana Grande','George Ezra','Emeli Sandé','Calvin Harris','Maroon 5','Miley Cyrus']
};

const EVENTS = [[1066,'The Battle of Hastings is fought'],[1215,'King John seals Magna Carta'],[1297,'William Wallace wins the Battle of Stirling Bridge'],[1314,'Robert the Bruce wins the Battle of Bannockburn'],[1492,'Christopher Columbus first reaches the Americas'],[1564,'William Shakespeare is born'],[1605,'The Gunpowder Plot is foiled'],[1666,'The Great Fire of London breaks out'],[1707,'The Acts of Union join Scotland and England'],[1759,'Robert Burns is born in Alloway'],[1776,'The US Declaration of Independence is adopted'],[1783,'People first fly in an untethered hot air balloon'],[1815,'The Battle of Waterloo is fought'],[1825,'The Stockton and Darlington Railway opens'],[1837,'Queen Victoria comes to the throne'],[1840,'The Penny Black stamp goes on sale'],[1851,'The Great Exhibition opens in the Crystal Palace'],[1859,'Charles Darwin publishes On the Origin of Species'],[1863,'The first London Underground line opens'],[1872,'Scotland and England play the first official football international'],[1876,'Alexander Graham Bell patents the telephone'],[1886,'The Statue of Liberty is dedicated'],[1889,'The Eiffel Tower opens'],[1890,'The Forth Bridge opens'],[1896,'The first modern Olympic Games are held in Athens'],[1901,'The first Nobel Prizes are awarded'],[1903,'The Wright brothers make their first powered flight'],[1908,'Ford launches the Model T'],[1911,'Roald Amundsen reaches the South Pole'],[1912,'RMS Titanic sinks'],[1922,'Howard Carter finds the tomb of Tutankhamun'],[1926,'John Logie Baird demonstrates television in London'],[1928,'Alexander Fleming discovers penicillin'],[1930,'The first football World Cup is held'],[1935,'Penguin publishes its first paperbacks'],[1937,'Disney releases Snow White and the Seven Dwarfs'],[1947,'The first Edinburgh International Festival is held'],[1948,'The National Health Service begins'],[1953,'Edmund Hillary and Tenzing Norgay reach the summit of Everest'],[1954,'Roger Bannister runs a mile in under four minutes'],[1955,'Disneyland opens in California'],[1957,'Sputnik 1 is launched'],[1959,'The Mini car goes on sale'],[1960,'Coronation Street is first broadcast'],[1961,'Yuri Gagarin becomes the first human in space'],[1963,'Doctor Who is first broadcast'],[1966,'England win the football World Cup'],[1967,'Celtic win the European Cup in Lisbon'],[1969,'Apollo 11 lands people on the Moon'],[1971,'Decimal currency arrives in the UK'],[1972,'Rangers win the European Cup Winners\' Cup'],[1974,'ABBA win Eurovision with Waterloo'],[1976,'Concorde begins passenger flights'],[1977,'The first Star Wars film is released'],[1979,'Margaret Thatcher becomes prime minister'],[1981,'The first London Marathon is run'],[1982,'Channel 4 begins broadcasting'],[1985,'Live Aid concerts are held'],[1986,'The Channel Tunnel treaty is signed in Canterbury'],[1989,'The Berlin Wall opens'],[1990,'Nelson Mandela is released from prison'],[1991,'The World Wide Web becomes publicly available'],[1994,'The Channel Tunnel opens'],[1996,'Dolly the sheep is born near Edinburgh'],[1997,'The first Harry Potter book is published'],[1999,'The Scottish Parliament meets for the first time in the modern era'],[2001,'Wikipedia launches'],[2004,'Facebook launches'],[2005,'YouTube launches'],[2007,'Apple releases the first iPhone'],[2009,'Barack Obama becomes US president'],[2012,'London hosts the Summer Olympics for the third time'],[2013,'Andy Murray wins his first Wimbledon singles title'],[2014,'Glasgow hosts the Commonwealth Games'],[2017,'The Queensferry Crossing opens'],[2021,'The delayed Tokyo Summer Olympics are held'],[2022,'Queen Elizabeth II celebrates her Platinum Jubilee'],[2023,'King Charles III is crowned']];

const FACTS = [
 ['How many bones are in a typical adult human body?',206,100,400,1,'bones'],['How many keys does a standard piano have?',88,40,140,1,'keys'],['How tall is Ben Nevis, in metres?',1345,500,3000,5,'metres'],['How tall is Mount Everest, in metres?',8849,5000,12000,1,'metres'],['How many squares are on a Scrabble board?',225,100,400,1,'squares'],['How many tiles are in a standard English Scrabble set?',100,40,200,1,'tiles'],['How many cards are in a standard Uno deck, before the newer extra cards?',108,40,200,1,'cards'],['How many dots are on a standard pair of dice?',42,10,90,1,'dots'],['How many Munros are on the current list?',282,100,500,1,'Munros'],['How many chemical elements are in the periodic table?',118,60,200,1,'elements'],['How many sonnets were in Shakespeare\'s 1609 collection?',154,20,300,1,'sonnets'],['How many steps lead to the top of the Scott Monument in Edinburgh?',287,100,600,1,'steps'],['How many minutes are in a week?',10080,2000,20000,10,'minutes'],['How long is a marathon, in kilometres?',42.2,20,80,0.1,'km'],['How many teeth does an adult human normally have, including wisdom teeth?',32,10,60,1,'teeth'],['What is the highest possible break in snooker without a free ball?',147,80,220,1,'points'],['How many dominoes are in a standard double-six set?',28,10,60,1,'dominoes'],['How many countries are members of the United Nations?',193,100,300,1,'countries'],['At what temperature do the Celsius and Fahrenheit scales meet?',-40,-100,100,1,'degrees'],['How many players are on the pitch at the start of a rugby union match, counting both teams?',30,10,50,1,'players'],['How many hearts does an octopus have?',3,1,12,1,'hearts'],['How many days does Mercury take to orbit the Sun?',88,20,300,1,'days'],['How many keys are black on a standard piano?',36,10,70,1,'keys'],['How many holes are there on a Chinese checkers board?',121,40,250,1,'holes'],['What is the standard height of a football goal, in centimetres?',244,150,400,1,'cm'],['How deep is Loch Ness at its deepest, in metres?',230,50,600,1,'metres'],['How many symphonies did Beethoven complete?',9,1,60,1,'symphonies'],['How many pieces are on a chess board at the start of a game?',32,10,64,1,'pieces'],['How many Oscars did Titanic win?',11,0,20,1,'Oscars'],['How many seconds are in a day?',86400,20000,150000,100,'seconds']
];

const CAPITALS = {'London':[51.51,-0.13],'Edinburgh':[55.95,-3.19],'Dublin':[53.35,-6.26],'Paris':[48.86,2.35],'Madrid':[40.42,-3.7],'Lisbon':[38.72,-9.14],'Rome':[41.9,12.5],'Berlin':[52.52,13.4],'Vienna':[48.21,16.37],'Athens':[37.98,23.73],'Oslo':[59.91,10.75],'Stockholm':[59.33,18.07],'Helsinki':[60.17,24.94],'Copenhagen':[55.68,12.57],'Reykjavik':[64.15,-21.94],'Warsaw':[52.23,21.01],'Prague':[50.08,14.44],'Budapest':[47.5,19.04],'Moscow':[55.76,37.62],'Cairo':[30.04,31.24],'Nairobi':[-1.29,36.82],'New Delhi':[28.61,77.21],'Beijing':[39.9,116.4],'Tokyo':[35.68,139.69],'Seoul':[37.57,126.98],'Bangkok':[13.76,100.5],'Canberra':[-35.28,149.13],'Wellington':[-41.29,174.78],'Ottawa':[45.42,-75.7],'Washington, D.C.':[38.91,-77.04],'Mexico City':[19.43,-99.13],'Havana':[23.11,-82.37],'Lima':[-12.05,-77.04],'Buenos Aires':[-34.6,-58.38],'Santiago':[-33.45,-70.67],'Brasília':[-15.79,-47.88],'Jakarta':[-6.2,106.85],'Manila':[14.6,120.98],'Dakar':[14.72,-17.47],'Addis Ababa':[9.03,38.74],'Ankara':[39.93,32.86],'Riyadh':[24.71,46.68],'Kathmandu':[27.72,85.32],'Ulaanbaatar':[47.89,106.91],'Bogotá':[4.71,-74.07],'Accra':[5.6,-0.19],'Rabat':[34.02,-6.84],'Antananarivo':[-18.88,47.51]};

const EMOJI = {
 film:[['🦈🏊‍♀️🚤','Jaws'],['🚢🧊💔','Titanic'],['🦁👑','The Lion King'],['🧸🤠🚀','Toy Story'],['👻🚫🔫','Ghostbusters'],['🐠🔍🌊','Finding Nemo'],['⏰🚗⚡','Back to the Future'],['🏠👦🎄','Home Alone'],['❄️👭⛄','Frozen'],['🐷🧑‍🌾🐑','Babe'],['🦖🏞️🚙','Jurassic Park'],['👽🚲🌕','E.T. the Extra-Terrestrial'],['🎈🏠👴','Up'],['🐼🥋','Kung Fu Panda'],['🐀👨‍🍳🇫🇷','Ratatouille'],['🌪️👠🦁🤖','The Wizard of Oz'],['🕷️👦🏙️','Spider-Man'],['🧜‍♀️🦀🌊','The Little Mermaid'],['🐔🏃‍♀️🥧','Chicken Run'],['☂️👜🧹','Mary Poppins'],['🍫🏭🎫','Charlie and the Chocolate Factory'],['🐻🧳🍊','Paddington'],['🕺💃🇬🇷👰','Mamma Mia!'],['🏴󠁧󠁢󠁳󠁣󠁴󠁿⚔️🔵','Braveheart']],
 saying:[['🐱👜','Let the cat out of the bag'],['🌧️🐱🐶','Raining cats and dogs'],['🍰🚶','A piece of cake'],['🐘🛋️','The elephant in the room'],['🥛😭🚫','No use crying over spilt milk'],['🐦🐦🪨','Kill two birds with one stone'],['🔥🐟','Bigger fish to fry'],['🧊🔨','Break the ice'],['🥚🧺☝️','All your eggs in one basket'],['🍎👁️','The apple of my eye'],['🐝🦵','The bee\'s knees'],['🦋🤢','Butterflies in your stomach'],['🌕🔵☝️','Once in a blue moon'],['🐺🐑👕','A wolf in sheep\'s clothing'],['🫖⛈️','A storm in a teacup'],['🐎🎁👄','Never look a gift horse in the mouth'],['🐔🔢🥚','Don\'t count your chickens before they hatch'],['👨‍🍳👩‍🍳👨‍🍳🍲','Too many cooks spoil the broth'],['☁️9️⃣','On cloud nine'],['🐂🏺🏪','A bull in a china shop']],
 book:[['👓⚡🧙','Harry Potter'],['🐛🍎🍐','The Very Hungry Caterpillar'],['🦁🧙‍♀️🚪','The Lion, the Witch and the Wardrobe'],['👻🎄💰','A Christmas Carol'],['🏴‍☠️🗺️💰','Treasure Island'],['🐷🐑🐴✊','Animal Farm'],['🐇🕳️👧','Alice\'s Adventures in Wonderland'],['🧛🏰🩸','Dracula'],['🐳⚓👨','Moby-Dick'],['👦🥣🙏','Oliver Twist'],['🧟⚡👨‍🔬','Frankenstein'],['💍🌋🧝','The Lord of the Rings'],['🍯🐻🐷','Winnie-the-Pooh'],['🧑‍⚕️🧪👹','Strange Case of Dr Jekyll and Mr Hyde']],
 place:[['🗽🍎🚕','New York'],['🗼🥐🥖','Paris'],['🍕🏛️🛵','Rome'],['🎰🏜️💒','Las Vegas'],['🦘🎭🌉','Sydney'],['🌷🚲🧀','Amsterdam'],['💂🚌☕','London'],['🏖️🎉⛰️🇧🇷','Rio de Janeiro'],['🐪🔺🏜️','Cairo'],['🏰🎭🎆🏴󠁧󠁢󠁳󠁣󠁴󠁿','Edinburgh'],['🚣🎭🍝','Venice'],['🍣🗼🚅','Tokyo']]
};
const DRAW = {easy:['Snowman','Bagpipes','Penguin','Umbrella','Pizza','Rocket','Octopus','Castle','Birthday cake','Guitar','Dragon','Bicycle','Lighthouse','Football','Rainbow','Spider','Christmas tree','Giraffe','Ice cream','Submarine','Crown','Butterfly','Pirate','Dinosaur','Volcano','Robot','Mermaid','Helicopter','Windmill','Sandcastle','Teapot','Ladder','Snail','Kite','Cactus','Elephant','Anchor','Treasure map','Sunglasses','Toothbrush','Hot air balloon','Scarecrow','Kilt','Banana','Hedgehog','Fishing','Tent','Wellies','Candle','Drum'],
 hard:['Hangover','Traffic warden','Loch Ness Monster','Time travel','Speed dating','Karaoke','Queue','Haunted house','Midge','Tug of war','Parking ticket','Caber toss','Sunburn','Bagpipes','Three legged race','Wedding speech','Penalty shootout','Escape room','Flat pack furniture','Lost luggage','Fish supper','Sleepwalking','Hide and seek','Deep fried Mars bar','Roundabout','Ceilidh','Weather forecast','Hot tub','Jenga','Self checkout','Dentist','Stag do','Pub crawl','Dominoes','Sat nav','Hogmanay','Bungee jump','Golf bunker','Tattoo','Zombie','Crossword','Limbo','Juggling','Magnet','Whisky','Photo bomb','Power cut','Burnt toast','Yoga','Moonwalk']};
const WORDS = [['Borborygmus','the rumbling sound a stomach makes'],['Gongoozler','someone who idly watches canal boats'],['Griffonage','handwriting nobody can read'],['Zarf','a holder for a cup with no handle'],['Philtrum','the groove between your nose and top lip'],['Lunula','the pale half moon at the base of a fingernail'],['Aglet','the tip on the end of a shoelace'],['Nudiustertian','relating to the day before yesterday'],['Ultracrepidarian','someone who gives opinions on things they know nothing about'],['Jentacular','relating to breakfast'],['Clinomania','an excessive desire to stay in bed'],['Gargalesis','heavy tickling that makes you laugh'],['Scurryfunge','to rush around tidying before visitors arrive'],['Groke','to stare at someone eating in the hope of getting some'],['Tartle','to hesitate because you have forgotten someone\'s name'],['Curglaff','the shock of plunging into cold water'],['Clishmaclaver','idle gossip or silly talk'],['Whigmaleerie','a fanciful ornament or gadget'],['Forfochen','completely worn out'],['Smirr','very fine, light rain'],['Snollygoster','a clever person with no principles'],['Tittynope','a small amount left over'],['Vagitus','the first cry of a newborn baby'],['Tatterdemalion','a person in ragged clothes'],['Tmesis','splitting a word by putting another word in the middle'],['Punt','the dent in the bottom of a wine bottle'],['Nurdle','a wave of toothpaste on a brush'],['Crapulous','feeling ill from too much eating or drinking'],['Quidnunc','a person who always wants to know the latest gossip'],['Callipygian','having well shaped buttocks'],['Pogonotrophy','the growing of a beard'],['Absquatulate','to leave suddenly'],['Mumpsimus','someone who sticks to a mistake after being corrected'],['Bibble','to eat or drink noisily'],['Cacophemism','a deliberately rude way of saying something'],['Defenestration','throwing someone or something out of a window'],['Taradiddle','a small or petty lie'],['Xertz','to gulp something down quickly'],['Flibbertigibbet','a flighty person who talks too much'],['Lamprophony','loudness and clearness of voice'],['Oxter','an armpit'],['Fipple','the plug in the mouthpiece of a recorder'],['Erinaceous','like a hedgehog'],['Rasorial','constantly scratching around for food, like a chicken']];
const WORDS_ADULT = new Set(['Crapulous','Callipygian','Tittynope']);
const ODD = ['Emu War','Tarrare','Wojtek','Unsinkable Sam','Nuclear Gandhi','Pig War (1859)','Extreme ironing','Bog snorkelling','Great Molasses Flood','London Beer Flood','Dancing plague of 1518','Max Headroom signal hijackings','Spaghetti-tree hoax','Mike the Headless Chicken','Toast sandwich','Buttered cat paradox','Bir Tawil','Boaty McBoatface','Greyfriars Bobby','Stotting','Gävle goat','Lawnchair Larry flight','Bubbly Creek','Cow tipping','Centralia, Pennsylvania','Old Man of Hoy','Ig Nobel Prize','Jenny Haniver','Vegetable Lamb of Tartary','Fiji mermaid','Principality of Sealand','Gombe Chimpanzee War','Hexakosioihexekontahexaphobia','Lloyds Bank coprolite','Rat king','Ampelmännchen','Phantom island','Stone skipping','Stone of Scone','Shopping trolley','Snipe hunt','Tree That Owns Itself','Kentucky meat shower','Tanganyika laughter epidemic','Bielefeld conspiracy','Pitcairn Islands'];

const GEO={"FJI":[[1781,-175,1784,-173,1787,-176,1786,-182,1779,-183,1774,-182,1773,-177,1777,-174,1781,-175],[-1800,-161,-1798,-160,-1799,-165,-1800,-166,1794,-168,1787,-170,1786,-166,1791,-164,1794,-164,1800,-161,-1800,-161]],"TZA":[[339,-10,341,-11,377,-31,378,-37,392,-47,387,-59,388,-65,394,-68,395,-71,392,-77,393,-80,392,-85,395,-91,400,-101,403,-103,395,-109,384,-113,378,-113,375,-116,368,-116,365,-117,353,-114,346,-115,343,-102,339,-97,337,-94,328,-92,322,-89,316,-88,312,-86,307,-83,302,-71,296,-65,294,-59,295,-54,293,-45,298,-45,301,-41,305,-36,308,-34,307,-30,305,-28,305,-24,308,-23,308,-17,304,-11,308,-10,319,-10,339,-10]],"ESH":[[-87,277,-87,276,-87,274,-87,259,-120,259,-119,234,-129,233,-131,228,-129,213,-168,213,-171,210,-170,214,-148,215,-146,219,-142,223,-139,237,-125,248,-120,260,-117,261,-114,269,-105,270,-102,269,-97,269,-94,271,-88,271,-88,277,-87,277]],"CAN":[[-1228,490,-1230,490,-1249,500,-1256,504,-1274,508,-1280,517,-1278,523,-1291,528,-1293,536,-1305,543,-1305,548,-1300,553,-1300,559,-1317,566,-1327,577,-1334,584,-1343,589,-1349,593,-1355,598,-1365,595,-1375,589,-1383,596,-1390,600,-1400,603,-1410,603,-1410,660,-1410,697,-1391,695,-1375,690,-1365,689,-1356,693,-1344,696,-1329,695,-1314,699,-1298,702,-1291,698,-1284,700,-1281,705,-1274,704,-1258,695,-1244,702,-1243,694,-1231,696,-1227,699,-1215,698,-1199,694,-1176,690,-1162,688,-1152,689,-1139,684,-1153,679,-1135,677,-1108,678,-1099,680,-1089,674,-1078,679,-1088,683,-1082,687,-1070,687,-1061,688,-1053,686,-1043,680,-1032,681,-1015,676,-999,678,-984,678,-986,684,-977,686,-961,682,-961,673,-955,681,-947,681,-942,691,-953,697,-965,701,-964,712,-952,719,-939,718,-929,713,-915,702,-924,697,-905,695,-905,685,-892,693,-880,686,-883,679,-873,672,-863,679,-856,688,-855,699,-841,698,-826,697,-813,692,-812,687,-820,681,-813,676,-814,671,-833,664,-847,663,-858,666,-861,661,-870,652,-873,648,-885,641,-899,640,-907,636,-908,630,-919,628,-932,620,-942,609,-946,601,-947,589,-932,588,-928,578,-923,571,-909,573,-890,569,-880,565,-873,560,-861,557,-850,553,-834,552,-823,551,-824,543,-821,533,-814,522,-799,512,-791,515,-786,526,-791,541,-798,547,-782,551,-771,558,-765,565,-766,572,-773,581,-785,588,-773,599,-778,608,-781,623,-774,626,-757,623,-747,622,-738,624,-729,621,-717,615,-714,611,-696,611,-696,602,-693,590,-684,588,-677,582,-662,588,-652,599,-646,603,-638,594,-625,582,-614,570,-618,563,-605,558,-596,552,-580,549,-573,546,-569,538,-562,536,-558,533,-557,521,-564,518,-571,514,-588,511,-600,502,-617,501,-639,503,-654,503,-664,502,-672,495,-685,491,-700,477,-711,468,-703,470,-687,483,-666,491,-651,492,-642,487,-651,481,-648,470,-645,462,-632,457,-615,459,-605,470,-605,463,-598,459,-610,453,-633,447,-642,443,-654,435,-661,436,-662,445,-644,453,-660,453,-671,451,-678,457,-678,471,-682,474,-689,472,-692,474,-700,467,-703,459,-707,455,-711,453,-714,453,-715,450,-733,450,-749,450,-753,448,-764,441,-765,440,-768,436,-777,436,-787,436,-792,435,-790,433,-789,430,-789,429,-802,424,-813,422,-824,417,-827,417,-830,418,-831,420,-831,421,-829,424,-824,430,-821,436,-823,444,-826,453,-836,458,-835,460,-836,461,-839,461,-841,463,-841,465,-843,464,-846,464,-845,465,-848,466,-849,469,-857,472,-865,476,-874,479,-884,483,-893,480,-896,480,-908,483,-916,481,-926,485,-936,486,-943,487,-946,488,-948,494,-952,494,-952,490,-972,490,-1007,490,-1041,490,-1070,490,-1101,490,-1130,490,-1160,490,-1170,490,-1200,490,-1228,490],[-840,625,-832,629,-819,629,-819,627,-831,622,-838,622,-840,625],[-798,728,-809,733,-808,737,-804,738,-781,737,-763,731,-763,728,-773,729,-784,729,-795,727,-798,728],[-803,621,-799,624,-795,624,-793,622,-797,616,-801,617,-804,620,-803,621],[-936,750,-942,746,-956,747,-968,749,-963,754,-949,756,-940,753,-936,750],[-938,775,-943,775,-962,776,-964,778,-944,778,-937,776,-938,775],[-968,788,-956,784,-958,781,-973,778,-981,781,-986,785,-986,789,-973,788,-968,788],[-881,744,-898,745,-924,748,-928,754,-929,759,-939,763,-960,764,-971,768,-967,772,-947,771,-936,768,-916,768,-907,765,-910,761,-898,758,-892,756,-878,756,-864,755,-848,757,-828,758,-811,757,-801,753,-798,749,-805,747,-819,744,-832,746,-861,744,-881,744],[-1113,782,-1099,780,-1102,777,-1121,774,-1135,777,-1127,781,-1113,782],[-1110,788,-1097,786,-1109,784,-1125,784,-1125,786,-1115,789,-1110,788],[-556,513,-561,507,-568,498,-561,501,-555,499,-558,496,-549,493,-545,496,-535,492,-538,485,-531,487,-530,482,-526,475,-531,467,-535,466,-542,468,-540,476,-542,478,-554,469,-560,469,-553,474,-563,476,-573,476,-593,476,-594,479,-588,483,-592,485,-584,491,-574,507,-567,513,-559,516,-554,516,-556,513],[-839,651,-828,648,-816,645,-816,640,-808,641,-801,637,-810,634,-825,637,-831,641,-841,636,-855,631,-859,636,-872,635,-864,640,-862,648,-859,657,-852,657,-850,652,-845,654,-839,651],[-788,724,-778,728,-756,722,-742,718,-741,713,-722,716,-712,709,-688,705,-679,701,-670,692,-688,687,-665,681,-649,678,-634,669,-619,669,-622,662,-639,650,-651,654,-667,664,-680,663,-681,657,-671,651,-657,646,-653,644,-647,634,-650,627,-663,629,-688,637,-674,629,-663,623,-662,619,-689,623,-710,629,-722,634,-719,637,-734,642,-748,647,-748,644,-777,642,-786,646,-779,653,-760,653,-740,655,-743,658,-739,663,-727,673,-729,677,-733,681,-748,686,-769,689,-762,691,-773,698,-782,698,-790,702,-795,699,-813,697,-849,700,-871,703,-887,704,-895,708,-885,712,-899,712,-902,722,-894,731,-884,735,-858,738,-866,732,-858,725,-849,733,-823,738,-806,727,-808,721,-788,724],[-945,741,-924,741,-905,739,-920,730,-932,728,-943,720,-954,721,-960,729,-960,734,-955,739,-945,741],[-1229,761,-1212,769,-1191,775,-1176,775,-1162,776,-1163,769,-1171,765,-1180,765,-1199,761,-1215,759,-1229,761],[-1327,540,-1317,541,-1321,530,-1312,522,-1316,522,-1322,526,-1326,531,-1331,534,-1332,539,-1332,542,-1327,540],[-1055,793,-1035,792,-1008,788,-1001,783,-997,779,-1013,780,-1029,783,-1052,784,-1042,787,-1054,789,-1055,793],[-1235,485,-1240,484,-1257,488,-1260,492,-1268,495,-1270,498,-1281,500,-1284,505,-1284,508,-1273,506,-1267,504,-1258,503,-1254,499,-1249,495,-1239,491,-1235,485],[-1215,744,-1201,742,-1176,742,-1166,739,-1155,735,-1168,732,-1192,725,-1205,718,-1205,714,-1231,709,-1236,713,-1259,719,-1255,723,-1248,730,-1239,737,-1249,743,-1215,744],[-1078,758,-1069,760,-1059,760,-1057,755,-1063,750,-1097,749,-1122,744,-1137,744,-1139,747,-1118,752,-1163,750,-1177,752,-1163,762,-1154,765,-1126,761,-1108,755,-1091,755,-1105,764,-1096,768,-1086,767,-1082,762,-1078,758],[-1065,731,-1054,727,-1048,717,-1045,710,-1028,705,-1010,700,-1011,696,-1027,695,-1021,691,-1024,688,-1042,689,-1060,692,-1071,691,-1090,688,-1115,686,-1133,685,-1139,690,-1152,693,-1161,692,-1173,700,-1167,701,-1151,702,-1137,702,-1124,704,-1143,706,-1165,705,-1179,705,-1184,709,-1161,713,-1177,713,-1194,716,-1186,723,-1179,727,-1152,733,-1142,731,-1147,727,-1124,730,-1111,725,-1099,730,-1090,726,-1082,717,-1077,721,-1084,731,-1075,732,-1065,731],[-1004,727,-1015,734,-1004,738,-992,736,-974,738,-971,735,-981,730,-965,726,-967,717,-984,713,-993,714,-1000,717,-1025,725,-1025,728,-1004,727],[-1066,736,-1053,736,-1045,734,-1054,728,-1069,735,-1066,736],[-985,767,-977,763,-977,757,-982,750,-998,749,-1009,751,-1009,756,-1025,756,-1026,763,-1015,763,-1000,766,-986,766,-985,767],[-960,806,-953,809,-943,810,-947,812,-924,813,-911,807,-894,805,-878,803,-870,797,-858,793,-872,790,-890,783,-908,782,-929,783,-940,788,-939,791,-931,794,-950,794,-961,797,-967,802,-960,806],[-916,819,-901,821,-889,821,-870,823,-855,827,-843,826,-832,823,-824,829,-811,830,-793,831,-763,832,-757,831,-728,832,-707,832,-685,831,-658,830,-637,829,-619,826,-619,824,-643,819,-668,817,-677,815,-655,815,-678,809,-695,806,-712,798,-732,796,-739,794,-769,793,-755,792,-762,790,-754,785,-763,782,-779,779,-784,775,-798,772,-796,770,-779,770,-779,768,-806,762,-832,765,-861,763,-876,764,-895,765,-896,770,-878,772,-883,779,-876,780,-850,775,-863,782,-880,784,-872,788,-854,790,-851,793,-865,797,-869,803,-842,802,-834,801,-818,805,-841,806,-876,805,-894,809,-902,813,-914,816,-916,819],[-752,674,-759,671,-770,671,-772,676,-768,681,-759,683,-751,680,-751,676,-752,674],[-963,695,-956,691,-963,688,-976,691,-984,690,-998,694,-989,697,-982,701,-972,699,-966,697,-963,695],[-645,499,-642,500,-629,497,-618,493,-618,491,-623,491,-636,494,-645,499],[-640,470,-637,465,-629,464,-620,464,-625,460,-629,460,-641,464,-644,467,-640,470]],"USA":[[-1228,490,-1200,490,-1170,490,-1160,490,-1130,490,-1101,490,-1070,490,-1041,490,-1007,490,-972,490,-952,490,-952,494,-948,494,-946,488,-943,487,-936,486,-926,485,-916,481,-908,483,-896,480,-893,480,-884,483,-874,479,-865,476,-857,472,-849,469,-848,466,-845,465,-846,464,-843,464,-841,465,-841,463,-839,461,-836,461,-835,460,-836,458,-826,453,-823,444,-821,436,-824,430,-829,424,-831,421,-831,420,-830,418,-827,417,-824,417,-813,422,-802,424,-789,429,-789,430,-790,433,-792,435,-787,436,-777,436,-768,436,-765,440,-764,441,-753,448,-749,450,-733,450,-715,450,-714,453,-711,453,-707,455,-703,459,-700,467,-692,474,-689,472,-682,474,-678,471,-678,457,-671,451,-670,448,-680,443,-691,440,-701,437,-706,431,-708,429,-708,423,-705,418,-701,418,-702,421,-699,419,-700,416,-706,415,-711,415,-719,413,-723,413,-729,412,-737,409,-722,411,-719,409,-733,406,-740,406,-740,408,-743,405,-740,404,-742,397,-749,389,-750,392,-752,392,-755,395,-753,390,-751,388,-751,384,-754,380,-759,372,-760,373,-757,379,-762,383,-764,391,-765,387,-763,381,-770,382,-763,379,-763,370,-760,369,-759,366,-757,356,-764,348,-774,345,-781,339,-786,339,-791,335,-792,332,-803,325,-809,320,-813,314,-815,307,-813,300,-810,292,-805,285,-805,280,-801,269,-801,262,-801,258,-804,252,-807,251,-812,252,-813,256,-817,259,-822,267,-827,275,-829,279,-827,286,-829,291,-837,299,-841,301,-851,296,-853,297,-858,302,-864,304,-875,303,-884,304,-892,303,-896,302,-894,299,-894,295,-892,293,-894,292,-898,293,-902,291,-909,291,-916,297,-925,296,-932,298,-938,297,-947,295,-956,287,-966,283,-971,278,-974,274,-974,267,-973,262,-971,259,-975,258,-982,261,-990,264,-993,268,-995,275,-1001,281,-1005,287,-1010,294,-1017,298,-1025,298,-1031,290,-1039,293,-1045,296,-1047,301,-1050,306,-1056,311,-1061,314,-1065,318,-1082,318,-1082,313,-1090,313,-1110,313,-1133,320,-1148,325,-1147,327,-1160,326,-1171,325,-1173,330,-1179,336,-1184,337,-1185,340,-1191,341,-1194,343,-1204,344,-1206,346,-1207,352,-1217,362,-1225,376,-1225,378,-1230,381,-1237,390,-1239,398,-1244,403,-1242,411,-1242,420,-1245,428,-1241,437,-1240,446,-1239,455,-1241,469,-1244,477,-1247,482,-1246,484,-1231,480,-1226,471,-1223,474,-1225,482,-1228,490],[-1554,201,-1552,200,-1551,199,-1548,195,-1552,192,-1555,191,-1557,189,-1559,191,-1559,193,-1561,197,-1560,198,-1559,200,-1559,202,-1559,203,-1558,202,-1554,201],[-1560,208,-1561,206,-1564,206,-1566,208,-1567,209,-1566,210,-1563,209,-1560,208],[-1568,212,-1568,211,-1573,211,-1573,212,-1568,212],[-1580,217,-1579,217,-1577,213,-1578,213,-1581,213,-1583,215,-1583,216,-1580,217],[-1594,222,-1593,220,-1595,219,-1598,221,-1597,221,-1596,222,-1594,222],[-1665,604,-1657,603,-1656,599,-1662,598,-1668,599,-1675,602,-1665,604],[-1532,580,-1526,579,-1521,576,-1530,571,-1540,567,-1545,570,-1547,575,-1538,578,-1532,580],[-1410,697,-1410,660,-1410,603,-1400,603,-1390,600,-1383,596,-1375,589,-1365,595,-1355,598,-1349,593,-1343,589,-1334,584,-1327,577,-1317,566,-1300,559,-1300,553,-1305,548,-1311,552,-1320,555,-1322,564,-1335,572,-1341,581,-1350,582,-1366,582,-1378,585,-1399,595,-1408,597,-1426,601,-1440,600,-1459,605,-1471,609,-1482,607,-1480,600,-1486,599,-1497,597,-1506,594,-1517,592,-1519,597,-1514,607,-1503,610,-1506,613,-1519,607,-1526,601,-1540,594,-1533,589,-1542,581,-1553,577,-1563,574,-1566,570,-1581,565,-1584,560,-1596,556,-1603,556,-1612,554,-1622,550,-1631,547,-1648,544,-1649,546,-1638,550,-1629,553,-1618,559,-1606,560,-1601,564,-1587,570,-1585,572,-1577,576,-1576,583,-1570,589,-1582,586,-1585,588,-1591,584,-1597,589,-1600,586,-1604,591,-1614,587,-1620,587,-1621,593,-1619,596,-1625,600,-1638,598,-1647,603,-1653,605,-1654,611,-1661,615,-1657,621,-1649,626,-1646,631,-1638,632,-1631,631,-1623,635,-1615,635,-1608,638,-1610,642,-1615,644,-1608,648,-1614,648,-1625,646,-1628,643,-1635,646,-1650,644,-1664,647,-1668,651,-1681,657,-1667,661,-1645,666,-1637,666,-1638,661,-1617,661,-1625,667,-1637,671,-1644,676,-1654,680,-1668,684,-1662,689,-1644,689,-1632,694,-1629,699,-1619,703,-1609,704,-1590,709,-1581,708,-1566,714,-1551,711,-1543,707,-1539,709,-1522,708,-1523,706,-1507,704,-1497,705,-1476,702,-1457,701,-1449,700,-1436,702,-1421,699,-1410,697],[-1717,638,-1711,636,-1705,637,-1697,634,-1687,633,-1688,632,-1695,630,-1703,632,-1707,634,-1716,633,-1718,634,-1717,638]],"KAZ":[[874,492,866,485,858,485,857,475,852,470,832,473,825,455,819,453,800,449,809,432,802,429,803,424,796,425,791,429,777,430,760,430,756,429,742,433,736,431,735,425,718,428,712,427,710,423,704,421,691,414,686,407,683,407,680,411,667,412,665,420,660,420,661,430,649,437,632,436,620,435,611,444,602,448,587,455,585,456,559,450,560,413,555,413,548,420,541,423,529,421,525,418,524,420,527,424,525,428,513,431,509,440,503,443,503,446,513,445,513,452,522,454,530,453,532,462,530,469,520,468,512,470,500,466,491,464,486,466,487,471,481,477,473,477,465,484,470,492,468,494,476,505,486,499,487,506,508,517,523,517,545,510,557,506,568,510,584,511,596,505,599,508,613,508,616,513,600,520,609,524,607,527,617,530,610,537,614,540,652,544,657,546,682,550,691,554,709,552,712,541,722,544,735,540,734,535,744,535,769,545,765,542,778,534,800,509,806,514,819,508,834,511,839,509,844,503,851,501,855,497,868,498,874,492]],"UZB":[[560,413,559,450,585,456,587,455,602,448,611,444,620,435,632,436,649,437,661,430,660,420,665,420,667,412,680,411,683,407,686,407,691,414,704,421,710,423,713,422,704,415,712,411,719,414,731,409,718,401,710,402,706,402,705,405,707,410,693,407,690,401,685,395,677,396,674,391,682,389,684,382,678,371,671,374,665,374,665,380,652,384,642,389,635,394,624,401,619,411,615,413,605,412,601,414,600,422,586,428,578,422,569,418,571,413,560,413]],"PNG":[[1410,-26,1427,-33,1446,-39,1453,-44,1458,-49,1460,-55,1476,-61,1479,-66,1470,-67,1472,-74,1481,-80,1487,-91,1493,-91,1493,-95,1500,-97,1497,-99,1508,-103,1507,-106,1500,-107,1498,-104,1489,-103,1479,-101,1471,-95,1466,-89,1460,-81,1447,-76,1439,-79,1433,-82,1434,-90,1426,-93,1421,-92,1410,-91,1410,-59,1410,-26],[1526,-37,1530,-40,1531,-45,1528,-48,1526,-42,1524,-38,1520,-35,1514,-30,1507,-27,1509,-25,1515,-28,1518,-30,1522,-32,1526,-37],[1513,-58,1508,-61,1502,-63,1497,-63,1489,-60,1483,-57,1484,-54,1493,-56,1498,-55,1500,-50,1501,-50,1502,-55,1508,-55,1511,-51,1516,-48,1515,-42,1521,-41,1523,-43,1523,-49,1520,-55,1515,-56,1513,-58],[1548,-53,1551,-56,1555,-62,1560,-65,1559,-68,1556,-69,1552,-65,1547,-59,1545,-51,1547,-50,1548,-53]],"IDN":[[1410,-26,1410,-59,1410,-91,1401,-83,1391,-81,1389,-84,1376,-84,1380,-76,1387,-73,1384,-62,1379,-54,1360,-45,1352,-45,1337,-35,1334,-40,1330,-41,1328,-37,1328,-33,1320,-28,1331,-25,1338,-25,1337,-22,1322,-22,1318,-16,1309,-14,1305,-9,1319,-7,1324,-4,1340,-8,1341,-12,1344,-28,1355,-34,1363,-23,1374,-17,1383,-17,1392,-21,1399,-24,1410,-26],[1250,-89,1251,-91,1251,-94,1244,-101,1236,-104,1235,-102,1236,-99,1240,-93,1250,-89],[1342,-69,1341,-61,1343,-58,1345,-54,1347,-57,1347,-62,1342,-69],[1179,41,1173,32,1180,23,1179,18,1190,9,1178,8,1175,1,1175,-8,1166,-15,1165,-25,1161,-40,1160,-37,1149,-41,1145,-35,1138,-34,1133,-31,1121,-35,1117,-30,1110,-30,1102,-29,1101,-16,1096,-13,1091,-5,1090,4,1091,13,1097,20,1098,13,1105,8,1112,10,1118,9,1124,14,1129,15,1138,12,1146,14,1151,28,1155,32,1159,43,1170,43,1179,41],[1294,-28,1305,-31,1308,-39,1300,-34,1292,-34,1286,-34,1279,-34,1281,-28,1294,-28],[1269,-38,1262,-36,1260,-32,1270,-31,1272,-35,1269,-38],[1279,22,1280,16,1286,15,1287,11,1286,3,1281,4,1280,-3,1284,-8,1281,-9,1277,-3,1274,10,1276,18,1279,22],[1229,9,1241,9,1251,16,1252,14,1244,4,1237,2,1227,4,1211,4,1202,2,1200,-5,1209,-14,1215,-10,1233,-6,1233,-11,1228,-9,1224,-15,1215,-19,1225,-32,1223,-35,1232,-47,1232,-53,1226,-56,1222,-53,1227,-45,1217,-49,1215,-46,1216,-42,1209,-36,1210,-26,1203,-29,1204,-41,1204,-55,1198,-57,1194,-54,1197,-45,1195,-35,1191,-35,1188,-28,1192,-21,1193,-14,1198,2,1200,6,1209,13,1217,10,1229,9],[1203,-103,1190,-96,1199,-94,1204,-97,1208,-100,1207,-102,1203,-103],[1213,-85,1220,-85,1229,-81,1228,-87,1213,-89,1199,-88,1199,-84,1207,-82,1213,-85],[1183,-84,1189,-83,1191,-87,1180,-89,1173,-90,1167,-90,1171,-85,1176,-84,1179,-81,1183,-84],[1085,-64,1086,-68,1105,-69,1108,-65,1126,-69,1130,-76,1145,-78,1157,-84,1146,-88,1135,-83,1126,-84,1115,-83,1106,-81,1094,-77,1087,-76,1083,-78,1065,-74,1063,-69,1054,-69,1061,-59,1073,-60,1081,-63,1085,-64],[1044,-11,1045,-18,1049,-23,1056,-24,1061,-31,1059,-43,1058,-59,1047,-59,1039,-50,1026,-42,1022,-36,1014,-28,1009,-21,1001,-7,993,2,990,10,986,18,977,25,972,33,964,39,954,50,953,55,959,54,975,52,984,43,991,36,997,32,1006,21,1017,21,1025,14,1031,6,1038,1,1034,-7,1040,-11,1044,-11]],"ARG":[[-686,-526,-683,-531,-678,-538,-665,-545,-651,-547,-655,-552,-665,-552,-670,-549,-676,-549,-686,-549,-686,-526],[-576,-302,-579,-310,-581,-320,-581,-330,-584,-333,-584,-339,-585,-344,-572,-353,-574,-360,-567,-364,-568,-369,-577,-382,-592,-387,-612,-389,-623,-388,-621,-394,-623,-402,-621,-407,-627,-410,-638,-412,-647,-408,-651,-411,-650,-421,-643,-424,-638,-420,-635,-426,-644,-429,-652,-435,-653,-445,-656,-450,-665,-450,-673,-456,-676,-463,-666,-470,-656,-472,-660,-481,-672,-487,-678,-499,-687,-503,-691,-507,-688,-518,-682,-524,-686,-523,-695,-521,-719,-520,-723,-514,-723,-507,-730,-507,-733,-504,-734,-493,-726,-489,-723,-482,-724,-477,-719,-469,-716,-456,-717,-450,-712,-448,-713,-444,-718,-442,-715,-438,-719,-434,-722,-423,-717,-421,-719,-408,-717,-398,-714,-389,-708,-386,-711,-376,-711,-367,-704,-360,-704,-352,-698,-342,-698,-333,-701,-331,-705,-314,-699,-303,-700,-294,-697,-285,-690,-275,-683,-269,-686,-265,-684,-262,-684,-245,-673,-240,-670,-230,-671,-227,-663,-218,-650,-221,-644,-228,-640,-220,-628,-220,-627,-222,-608,-239,-600,-240,-588,-248,-578,-252,-576,-256,-586,-271,-576,-274,-565,-275,-557,-274,-548,-266,-546,-257,-541,-255,-536,-261,-536,-269,-545,-275,-552,-279,-563,-289,-576,-302]],"CHL":[[-686,-526,-686,-549,-676,-549,-670,-549,-673,-553,-681,-556,-686,-556,-692,-555,-700,-552,-710,-551,-723,-545,-733,-540,-747,-528,-738,-530,-724,-537,-711,-541,-706,-536,-703,-529,-693,-525,-686,-526],[-696,-176,-691,-183,-690,-190,-684,-194,-688,-204,-682,-215,-678,-229,-671,-227,-670,-230,-673,-240,-684,-245,-684,-262,-686,-265,-683,-269,-690,-275,-697,-285,-700,-294,-699,-303,-705,-314,-701,-331,-698,-333,-698,-342,-704,-352,-704,-360,-711,-367,-711,-376,-708,-386,-714,-389,-717,-398,-719,-408,-717,-421,-722,-423,-719,-434,-715,-438,-718,-442,-713,-444,-712,-448,-717,-450,-716,-456,-719,-469,-724,-477,-723,-482,-726,-489,-734,-493,-733,-504,-730,-507,-723,-507,-723,-514,-719,-520,-695,-521,-686,-523,-695,-523,-699,-525,-708,-529,-710,-538,-714,-539,-726,-535,-737,-528,-749,-523,-753,-516,-750,-510,-755,-504,-756,-487,-752,-477,-741,-469,-756,-466,-747,-458,-744,-441,-732,-445,-727,-424,-734,-421,-737,-434,-743,-432,-740,-418,-737,-399,-732,-393,-735,-383,-736,-372,-732,-371,-726,-355,-719,-339,-714,-324,-717,-309,-714,-301,-715,-289,-709,-276,-707,-257,-704,-236,-701,-214,-702,-198,-704,-183,-699,-181,-696,-176]],"COD":[[293,-45,295,-54,294,-59,296,-65,302,-71,307,-83,303,-82,290,-84,287,-85,284,-92,287,-96,285,-108,284,-118,286,-120,293,-124,296,-122,297,-133,289,-132,285,-127,282,-123,274,-121,272,-116,266,-119,258,-118,254,-113,248,-112,243,-113,243,-110,239,-109,235,-109,228,-110,224,-110,222,-111,222,-99,219,-95,218,-89,219,-83,217,-79,217,-73,205,-73,206,-69,201,-69,200,-71,194,-72,192,-77,190,-80,185,-78,181,-80,175,-81,171,-75,169,-72,166,-66,163,-59,134,-59,130,-60,127,-60,123,-61,122,-58,124,-57,125,-52,126,-50,130,-48,133,-49,136,-45,141,-45,142,-48,146,-50,152,-43,158,-39,160,-35,160,-27,164,-17,169,-12,175,-7,176,-4,177,-1,178,3,178,9,179,17,181,24,184,29,185,35,185,42,189,47,195,50,203,47,209,43,217,42,224,40,227,46,228,47,233,46,244,51,248,49,251,49,253,52,257,53,264,52,270,51,274,52,280,44,284,43,287,45,292,44,297,46,300,42,308,35,308,23,312,22,309,18,305,16,301,11,299,6,298,-2,296,-6,296,-13,293,-16,293,-22,291,-23,290,-28,293,-33,293,-45]],"SOM":[[416,-17,410,-9,410,28,419,39,421,42,428,43,437,50,450,50,478,80,485,88,489,95,489,100,489,110,489,114,493,114,497,116,503,117,507,120,511,120,511,117,510,112,510,106,508,103,506,92,501,81,495,68,486,53,477,42,466,29,456,20,441,11,431,3,420,-9,418,-14,416,-17]],"KEN":[[392,-47,378,-37,377,-31,341,-11,339,-10,339,1,342,5,347,12,350,19,346,31,345,36,340,43,346,48,353,55,358,53,358,48,362,44,369,44,381,36,384,36,387,36,389,35,396,34,399,38,408,43,412,39,419,39,410,28,410,-9,416,-17,409,-21,406,-25,403,-26,401,-33,398,-37,396,-43,392,-47]],"SDN":[[246,82,238,87,235,90,234,93,236,97,236,101,230,107,229,111,229,114,225,117,225,123,223,126,219,126,220,130,223,134,222,138,225,141,223,143,226,149,230,157,239,156,238,196,238,200,250,200,250,220,290,220,329,220,369,220,372,210,370,208,371,198,375,186,379,184,384,180,379,174,372,173,369,170,368,163,363,148,364,144,363,136,359,126,353,121,348,113,347,109,343,106,340,96,340,87,340,95,338,95,338,100,337,103,332,107,331,114,332,122,327,122,327,120,321,120,323,117,324,111,319,105,314,98,308,97,300,103,296,101,295,98,290,96,290,94,280,94,278,96,271,96,268,95,265,96,260,101,258,104,251,103,248,98,245,89,242,87,239,86,246,82]],"TCD":[[238,196,239,156,230,157,226,149,223,143,225,141,222,138,223,134,220,130,219,126,223,126,225,123,225,117,229,114,229,111,222,110,217,106,210,95,201,90,191,91,188,90,189,86,184,83,180,79,167,75,165,77,163,78,161,75,153,74,154,77,151,84,150,88,145,90,140,95,142,100,146,99,149,100,155,100,149,109,150,116,149,122,145,129,146,133,140,134,140,140,135,144,140,157,152,166,153,179,157,200,159,204,155,207,155,210,151,213,149,229,159,234,198,215,238,196]],"HTI":[[-717,197,-716,192,-717,188,-719,186,-717,183,-717,180,-724,182,-728,181,-735,182,-739,180,-745,183,-744,187,-734,185,-727,184,-723,187,-728,191,-728,195,-734,196,-732,199,-726,199,-717,197]],"DOM":[[-717,180,-717,183,-719,186,-717,188,-716,192,-717,197,-716,199,-708,199,-702,196,-700,196,-698,193,-692,193,-693,190,-688,190,-683,186,-687,182,-692,184,-696,184,-700,184,-701,182,-705,182,-707,184,-710,183,-714,176,-717,178,-717,180]],"RUS":[[938,810,959,813,979,807,1002,798,999,789,978,788,950,790,933,794,925,801,912,803,938,810],[1028,793,1054,787,1051,783,994,779,1013,792,1021,793,1028,793],[1388,761,1415,761,1451,756,1443,748,1406,748,1390,746,1370,753,1375,759,1388,761],[1482,753,1507,751,1496,747,1480,748,1461,752,1464,755,1482,753],[1399,734,1408,738,1421,739,1435,735,1436,732,1421,732,1400,733,1399,734],[448,806,468,808,483,808,485,805,491,808,500,809,515,807,511,805,498,804,489,803,488,802,476,800,465,802,471,806,448,806],[227,543,209,543,197,544,199,549,213,552,223,550,228,549,226,546,227,543],[535,738,559,746,556,751,579,756,612,763,645,764,662,768,682,769,689,765,682,762,646,757,616,753,585,743,570,733,554,724,556,715,575,707,569,706,537,708,534,712,516,715,515,720,525,722,524,728,544,736,535,738],[1429,537,1433,527,1432,518,1436,507,1447,490,1432,493,1426,479,1435,468,1435,461,1427,467,1421,460,1419,468,1420,478,1419,489,1421,496,1422,510,1416,519,1417,533,1426,538,1422,542,1427,544,1429,537],[1308,422,1306,424,1306,429,1311,429,1313,441,1310,450,1319,453,1331,451,1338,461,1341,472,1345,476,1350,485,1334,482,1325,478,1310,478,1306,487,1294,494,1277,498,1273,507,1269,514,1266,518,1259,528,1251,532,1236,535,1222,534,1210,533,1202,528,1207,525,1207,520,1202,516,1193,506,1193,501,1179,495,1167,499,1155,498,1150,501,1144,502,1129,495,1116,494,1107,491,1094,493,1085,493,1079,498,1069,503,1059,504,1046,503,1037,501,1023,505,1021,513,1009,515,1000,516,989,520,978,510,982,504,973,497,958,500,948,500,941,505,931,505,922,508,907,503,888,495,878,493,874,492,868,498,855,497,851,501,844,503,839,509,834,511,819,508,806,514,800,509,778,534,765,542,769,545,744,535,734,535,735,540,722,544,712,541,709,552,691,554,682,550,657,546,652,544,614,540,610,537,617,530,607,527,609,524,600,520,616,513,613,508,599,508,596,505,584,511,568,510,557,506,545,510,523,517,508,517,487,506,486,499,476,505,468,494,470,492,465,484,473,477,481,477,487,471,486,466,491,464,486,458,477,456,467,446,476,437,475,430,486,418,480,414,478,412,474,412,467,418,464,419,458,421,455,425,445,427,439,426,438,427,424,432,409,434,401,436,400,434,387,443,375,447,367,452,374,454,382,462,377,466,391,470,391,473,382,471,383,475,388,478,397,479,399,482,397,488,401,493,401,496,386,499,380,499,374,504,366,502,354,506,354,508,350,512,342,513,341,516,344,518,338,523,327,522,324,523,322,521,318,521,315,527,313,531,315,532,323,531,327,534,324,536,317,538,318,540,314,542,308,548,310,551,309,556,299,558,294,557,292,559,282,562,279,568,278,572,273,575,277,578,274,587,281,593,280,595,291,600,281,605,302,618,311,624,315,629,300,636,304,642,295,649,302,658,291,669,300,677,284,684,286,691,294,692,311,696,321,699,338,693,365,691,403,679,411,675,411,668,400,663,384,660,339,668,332,666,348,659,349,654,349,644,362,641,370,639,371,643,365,648,372,651,396,645,404,648,398,655,421,665,430,664,440,661,445,668,437,674,442,680,435,686,463,682,468,677,456,676,456,670,463,667,479,669,481,675,502,680,537,689,545,688,535,682,547,681,554,684,573,685,588,689,599,683,611,689,600,695,606,699,635,695,649,692,685,681,692,686,682,691,681,694,669,695,673,699,667,707,667,710,685,719,692,728,699,730,726,728,728,722,718,714,725,711,728,704,726,690,737,684,732,677,713,663,724,662,728,665,739,668,742,673,751,678,745,683,749,690,738,691,736,696,744,706,731,714,749,721,747,728,752,729,757,723,753,713,764,712,759,719,776,723,797,723,815,717,806,726,805,736,822,739,847,738,868,739,860,745,872,751,883,751,903,756,929,758,932,760,959,761,967,759,989,764,1008,764,1010,769,1020,773,1044,777,1061,774,1047,771,1070,770,1072,765,1082,767,1111,767,1133,762,1141,758,1139,753,1128,750,1102,745,1094,742,1106,740,1121,738,1130,740,1135,733,1140,736,1156,738,1188,736,1190,731,1232,730,1233,737,1254,736,1270,736,1286,730,1291,724,1285,720,1297,712,1313,708,1323,718,1339,714,1356,717,1375,713,1382,716,1399,715,1391,724,1405,728,1495,722,1504,716,1530,708,1570,710,1590,709,1598,705,1597,697,1609,694,1623,696,1641,697,1659,695,1678,696,1696,687,1708,690,1700,697,1705,701,1736,698,1757,699,1786,694,-1800,690,-1775,682,-1749,672,-1750,666,-1743,663,-1746,671,-1719,669,-1699,660,-1709,655,-1725,654,-1726,645,-1730,643,-1739,643,-1747,646,-1760,649,-1762,654,-1772,655,-1784,654,-1789,657,-1787,661,-1799,659,-1794,654,-1800,650,1800,650,1787,645,1774,646,1783,641,1789,633,1794,630,1795,626,1792,623,1774,625,1746,618,1737,617,1721,609,1707,603,1703,599,1689,606,1663,598,1658,602,1649,597,1635,599,1632,592,1620,582,1621,578,1632,576,1631,562,1621,561,1617,553,1621,549,1604,543,1600,532,1585,530,1582,519,1568,510,1564,517,1560,532,1554,554,1559,568,1568,574,1568,578,1584,581,1601,593,1619,603,1637,611,1645,626,1633,625,1627,616,1601,605,1593,618,1567,614,1542,598,1550,591,1528,589,1513,588,1513,595,1498,597,1485,592,1455,593,1422,590,1390,571,1351,547,1367,546,1372,540,1382,538,1388,543,1399,542,1413,531,1414,522,1406,512,1405,500,1401,484,1386,470,1382,463,1369,451,1355,440,1349,434,1335,428,1329,428,1323,433,1309,426,1308,422],[-1800,715,-1799,716,-1790,716,-1776,713,-1777,711,-1787,709,-1800,708,1789,708,1787,711,-1800,715],[334,460,337,462,344,460,347,460,349,458,350,457,355,454,365,455,363,451,352,449,339,444,333,446,335,450,325,453,326,455,336,459,334,460]],"BHS":[[-790,268,-785,269,-778,268,-778,266,-789,264,-790,268],[-778,270,-770,266,-772,259,-774,260,-773,265,-778,269,-778,270],[-782,252,-779,252,-775,243,-775,238,-778,237,-780,243,-784,246,-782,252]],"FLK":[[-612,-518,-600,-513,-592,-515,-585,-511,-577,-515,-580,-519,-594,-522,-598,-518,-607,-523,-612,-518]],"NOR":[[151,797,155,800,170,801,183,797,215,790,190,786,185,778,176,776,171,768,159,768,138,774,147,777,132,780,112,789,104,797,132,800,137,797,151,797],[311,696,294,692,286,691,290,698,277,702,262,698,257,691,247,686,237,689,224,688,212,694,206,691,200,691,199,684,180,686,177,680,168,680,161,673,151,662,136,648,139,644,136,640,126,641,119,631,120,618,126,613,123,601,115,594,110,589,104,595,84,583,70,581,57,586,53,597,50,620,59,626,86,635,105,645,124,659,148,678,164,686,192,698,214,703,230,702,245,710,264,710,282,712,313,705,300,702,311,696],[274,801,259,795,230,794,201,796,199,798,185,799,174,803,205,806,219,804,229,807,254,804,274,801],[247,779,225,774,207,777,214,779,208,783,229,785,233,781,247,779]],"GRL":[[-468,826,-434,832,-399,832,-386,835,-351,836,-271,835,-208,827,-227,823,-265,823,-319,822,-314,820,-279,821,-248,818,-229,821,-221,817,-232,812,-206,815,-158,819,-128,817,-122,813,-163,806,-168,803,-200,802,-177,801,-189,794,-197,788,-197,776,-185,770,-200,769,-217,766,-198,761,-196,752,-207,752,-194,743,-216,742,-204,738,-208,735,-222,733,-236,733,-223,726,-223,722,-243,726,-248,723,-234,721,-221,715,-218,707,-235,705,-243,709,-255,714,-252,708,-264,702,-237,702,-223,701,-250,693,-277,685,-307,681,-318,681,-328,677,-342,667,-364,660,-370,659,-384,657,-398,655,-407,648,-407,641,-412,635,-428,627,-424,619,-429,611,-434,601,-448,600,-463,609,-483,609,-492,614,-499,624,-516,636,-521,643,-523,652,-537,661,-533,668,-540,672,-530,684,-515,687,-511,691,-509,699,-520,696,-526,694,-535,693,-547,696,-548,703,-544,708,-534,708,-514,706,-531,712,-540,715,-550,714,-558,717,-547,726,-553,730,-561,737,-573,747,-586,751,-586,755,-613,761,-634,762,-661,761,-685,761,-697,764,-714,770,-688,773,-668,774,-710,776,-733,780,-732,784,-694,789,-657,794,-653,798,-680,801,-671,805,-637,812,-622,813,-626,818,-603,820,-572,822,-541,822,-530,819,-504,824,-480,821,-466,820,-445,817,-469,822,-468,826]],"ATF":[[689,-486,696,-489,705,-491,706,-493,703,-497,687,-498,687,-492,689,-488,689,-486]],"TLS":[[1250,-89,1251,-87,1259,-84,1266,-84,1270,-83,1273,-84,1270,-87,1259,-91,1251,-94,1251,-91,1250,-89]],"ZAF":[[163,-286,168,-281,172,-284,174,-288,178,-289,185,-290,190,-290,199,-285,199,-248,202,-249,208,-259,207,-265,209,-268,216,-267,221,-263,226,-260,228,-255,233,-253,237,-254,242,-257,250,-257,257,-255,258,-252,259,-247,265,-246,268,-242,271,-236,280,-228,294,-221,298,-221,303,-223,307,-222,312,-223,317,-237,319,-244,318,-255,318,-258,313,-257,310,-257,310,-260,307,-264,307,-267,313,-273,319,-272,321,-267,328,-267,326,-275,325,-283,322,-288,315,-293,313,-294,309,-299,306,-304,301,-311,289,-322,282,-328,275,-332,264,-336,259,-337,258,-339,252,-338,247,-340,236,-338,230,-339,226,-339,215,-343,207,-344,201,-348,196,-348,192,-345,189,-344,184,-340,184,-341,182,-339,183,-333,179,-326,182,-324,182,-317,176,-307,171,-299,163,-286]],"LSO":[[290,-290,293,-293,290,-297,288,-301,283,-302,281,-305,278,-306,270,-299,275,-292,281,-289,285,-286,290,-290]],"MEX":[[-1171,325,-1160,326,-1147,327,-1148,325,-1133,320,-1110,313,-1090,313,-1082,313,-1082,318,-1065,318,-1061,314,-1056,311,-1050,306,-1047,301,-1045,296,-1039,293,-1031,290,-1025,298,-1017,298,-1010,294,-1005,287,-1001,281,-995,275,-993,268,-990,264,-982,261,-975,258,-971,259,-975,250,-977,243,-978,229,-979,224,-977,219,-974,214,-972,206,-965,199,-963,193,-959,188,-948,186,-944,181,-935,184,-928,185,-920,187,-914,189,-908,193,-905,199,-905,207,-903,210,-896,213,-885,215,-877,215,-871,215,-868,213,-868,208,-874,203,-876,196,-874,195,-876,190,-878,183,-881,185,-883,185,-885,185,-888,179,-890,180,-891,180,-891,178,-901,178,-910,178,-910,173,-915,173,-911,169,-907,167,-906,165,-904,164,-905,161,-917,161,-922,153,-921,151,-922,148,-922,145,-934,156,-939,159,-947,162,-953,161,-961,158,-966,157,-973,159,-980,161,-989,166,-997,167,-1008,172,-1017,176,-1019,179,-1025,180,-1035,183,-1039,187,-1050,193,-1055,199,-1057,204,-1054,205,-1055,208,-1053,211,-1053,214,-1056,219,-1057,223,-1060,228,-1069,238,-1079,245,-1084,252,-1093,256,-1094,258,-1093,264,-1098,267,-1104,272,-1106,279,-1112,279,-1118,285,-1122,290,-1123,293,-1128,300,-1132,308,-1131,312,-1139,316,-1142,315,-1148,318,-1149,314,-1148,309,-1147,302,-1143,298,-1136,291,-1134,288,-1133,288,-1131,284,-1130,284,-1128,278,-1125,275,-1122,272,-1116,267,-1113,257,-1110,253,-1107,248,-1107,243,-1102,243,-1098,238,-1094,234,-1094,232,-1099,228,-1100,228,-1103,234,-1109,240,-1117,245,-1122,247,-1122,255,-1123,260,-1128,263,-1135,268,-1136,266,-1138,269,-1145,271,-1151,277,-1150,278,-1146,277,-1142,281,-1142,286,-1149,293,-1155,296,-1159,302,-1163,308,-1167,316,-1171,325]],"URY":[[-576,-302,-570,-301,-560,-309,-556,-309,-546,-315,-538,-320,-532,-327,-536,-332,-534,-338,-538,-344,-549,-350,-557,-348,-562,-349,-571,-344,-578,-345,-584,-339,-584,-333,-581,-330,-581,-320,-579,-310,-576,-302]],"BRA":[[-534,-338,-536,-332,-532,-327,-538,-320,-546,-315,-556,-309,-560,-309,-570,-301,-576,-302,-563,-289,-552,-279,-545,-275,-536,-269,-536,-261,-541,-255,-546,-257,-544,-252,-543,-246,-543,-240,-547,-238,-550,-240,-554,-240,-555,-236,-556,-227,-558,-224,-565,-221,-569,-223,-579,-221,-579,-207,-582,-202,-579,-200,-580,-194,-577,-190,-575,-182,-577,-176,-583,-173,-584,-169,-582,-163,-602,-163,-605,-151,-603,-151,-603,-146,-605,-144,-605,-138,-611,-135,-617,-135,-621,-132,-628,-130,-632,-126,-643,-125,-654,-116,-653,-109,-654,-105,-653,-98,-666,-99,-672,-103,-680,-107,-683,-110,-688,-110,-695,-110,-701,-111,-705,-110,-705,-95,-713,-101,-722,-101,-726,-95,-732,-95,-730,-90,-736,-84,-740,-75,-737,-73,-737,-69,-731,-66,-732,-61,-730,-57,-729,-53,-717,-46,-709,-44,-708,-43,-699,-43,-694,-16,-694,-11,-696,-5,-700,-2,-700,5,-695,7,-693,6,-692,10,-698,11,-698,17,-679,17,-675,20,-673,17,-671,11,-669,13,-663,7,-655,8,-654,11,-646,13,-642,15,-641,19,-634,22,-634,24,-643,25,-644,31,-644,38,-648,41,-646,41,-639,40,-631,38,-628,40,-621,42,-610,45,-606,49,-607,52,-602,52,-600,50,-601,46,-598,44,-595,40,-598,36,-600,28,-597,22,-596,18,-590,13,-585,13,-584,15,-581,15,-577,17,-573,19,-568,19,-565,19,-560,18,-559,20,-561,22,-560,25,-556,24,-551,25,-545,23,-541,21,-538,24,-536,23,-534,21,-529,21,-526,25,-522,32,-517,42,-513,42,-511,36,-505,19,-500,17,-499,10,-507,2,-504,-1,-486,-2,-486,-12,-478,-6,-466,-9,-449,-16,-444,-21,-446,-27,-434,-24,-415,-29,-400,-29,-385,-37,-372,-48,-365,-51,-356,-51,-352,-55,-349,-67,-347,-73,-351,-90,-356,-96,-370,-110,-377,-122,-384,-130,-387,-131,-390,-138,-389,-157,-392,-172,-393,-179,-396,-183,-398,-196,-408,-209,-409,-219,-418,-224,-420,-230,-431,-230,-446,-234,-454,-238,-465,-241,-476,-249,-485,-259,-486,-266,-485,-272,-487,-282,-489,-287,-496,-292,-507,-310,-516,-318,-523,-322,-527,-332,-534,-338]],"BOL":[[-695,-110,-688,-110,-683,-110,-680,-107,-672,-103,-666,-99,-653,-98,-654,-105,-653,-109,-654,-116,-643,-125,-632,-126,-628,-130,-621,-132,-617,-135,-611,-135,-605,-138,-605,-144,-603,-146,-603,-151,-605,-151,-602,-163,-582,-163,-584,-169,-583,-173,-577,-176,-575,-182,-577,-190,-580,-194,-579,-200,-582,-202,-582,-199,-591,-194,-600,-193,-618,-196,-623,-205,-623,-211,-627,-222,-628,-220,-640,-220,-644,-228,-650,-221,-663,-218,-671,-227,-678,-229,-682,-215,-688,-204,-684,-194,-690,-190,-691,-183,-696,-176,-690,-165,-694,-157,-692,-153,-693,-150,-689,-145,-689,-136,-689,-129,-687,-126,-695,-110]],"PER":[[-699,-43,-708,-43,-709,-44,-717,-46,-729,-53,-730,-57,-732,-61,-731,-66,-737,-69,-737,-73,-740,-75,-736,-84,-730,-90,-732,-95,-726,-95,-722,-101,-713,-101,-705,-95,-705,-110,-701,-111,-695,-110,-687,-126,-689,-129,-689,-136,-689,-145,-693,-150,-692,-153,-694,-157,-690,-165,-696,-176,-699,-181,-704,-183,-714,-178,-715,-174,-734,-164,-752,-153,-760,-146,-764,-138,-763,-135,-771,-122,-781,-104,-790,-84,-794,-79,-798,-72,-805,-65,-813,-61,-809,-57,-814,-47,-811,-40,-803,-34,-802,-38,-805,-41,-804,-44,-800,-43,-796,-45,-792,-50,-786,-45,-785,-39,-778,-30,-766,-26,-755,-16,-752,-9,-754,-2,-751,-1,-744,-5,-741,-10,-737,-13,-731,-23,-723,-24,-718,-22,-714,-23,-708,-23,-700,-27,-707,-37,-704,-38,-699,-43]],"COL":[[-669,13,-671,11,-673,17,-675,20,-679,17,-698,17,-698,11,-692,10,-693,6,-695,7,-700,5,-700,-2,-696,-5,-694,-11,-694,-16,-699,-43,-704,-38,-707,-37,-700,-27,-708,-23,-714,-23,-718,-22,-723,-24,-731,-23,-737,-13,-741,-10,-744,-5,-751,-1,-754,-2,-758,1,-763,4,-766,3,-774,4,-777,8,-779,8,-789,14,-790,17,-786,18,-787,23,-784,26,-779,27,-775,33,-771,38,-775,41,-773,47,-775,56,-773,58,-775,67,-779,72,-778,77,-774,76,-772,79,-775,85,-774,87,-768,86,-761,93,-757,94,-757,98,-755,106,-749,111,-743,111,-742,113,-734,112,-726,117,-722,120,-718,124,-714,124,-711,121,-713,118,-720,116,-722,111,-726,108,-729,105,-730,97,-733,92,-728,91,-727,86,-724,84,-724,80,-725,76,-724,74,-722,73,-720,70,-707,71,-701,70,-694,61,-690,62,-683,62,-677,63,-673,61,-675,56,-677,52,-678,45,-676,38,-673,35,-673,33,-678,28,-674,26,-672,22,-669,13]],"PAN":[[-774,87,-775,85,-772,79,-774,76,-778,77,-779,72,-782,75,-784,81,-782,83,-784,84,-786,87,-791,90,-796,89,-798,86,-802,83,-804,83,-805,81,-800,75,-803,74,-804,73,-809,72,-811,78,-812,76,-815,77,-817,81,-821,82,-824,83,-828,83,-828,81,-830,82,-829,84,-828,86,-829,88,-827,89,-829,91,-829,95,-825,96,-822,92,-822,90,-818,90,-817,90,-814,88,-809,89,-805,91,-799,93,-796,96,-790,96,-791,95,-785,94,-781,92,-777,89,-774,87]],"CRI":[[-825,96,-829,95,-829,91,-827,89,-829,88,-828,86,-829,84,-830,82,-835,84,-837,87,-836,88,-836,91,-839,93,-843,95,-846,96,-847,99,-850,101,-849,98,-851,96,-853,98,-857,99,-858,101,-858,104,-857,108,-859,109,-857,111,-856,112,-849,110,-847,111,-844,110,-842,108,-839,107,-837,109,-834,104,-830,100,-825,96]],"NIC":[[-837,109,-839,107,-842,108,-844,110,-847,111,-849,110,-856,112,-857,111,-861,114,-865,118,-867,121,-872,125,-877,129,-876,131,-874,129,-873,130,-870,130,-869,133,-867,133,-868,138,-865,138,-863,138,-861,140,-858,138,-857,140,-855,141,-852,144,-851,146,-849,148,-848,148,-846,147,-844,146,-842,147,-840,147,-836,149,-835,150,-831,150,-832,149,-833,147,-832,143,-834,140,-835,136,-836,131,-835,129,-835,124,-836,123,-837,119,-837,116,-839,114,-838,111,-837,109]],"HND":[[-831,150,-835,150,-836,149,-840,147,-842,147,-844,146,-846,147,-848,148,-849,148,-851,146,-852,144,-855,141,-857,140,-858,138,-861,140,-863,138,-865,138,-868,138,-867,133,-869,133,-870,130,-873,130,-875,133,-878,134,-877,138,-879,139,-881,140,-885,138,-885,140,-888,141,-891,143,-894,144,-891,147,-892,149,-892,151,-887,153,-882,157,-881,157,-879,159,-876,159,-875,158,-874,158,-869,158,-864,158,-861,159,-860,160,-857,160,-854,159,-852,159,-850,160,-845,159,-844,158,-841,156,-838,154,-834,153,-831,150]],"SLV":[[-894,144,-891,143,-888,141,-885,140,-885,138,-881,140,-879,139,-877,138,-878,134,-879,131,-885,132,-888,133,-893,135,-898,135,-901,137,-901,139,-897,141,-895,142,-896,144,-894,144]],"GTM":[[-922,145,-922,148,-921,151,-922,153,-917,161,-905,161,-904,164,-906,165,-907,167,-911,169,-915,173,-910,173,-910,178,-901,178,-891,178,-891,170,-892,159,-889,159,-886,157,-885,159,-882,157,-887,153,-892,151,-892,149,-891,147,-894,144,-896,144,-895,142,-897,141,-901,139,-901,137,-906,139,-912,139,-917,141,-922,145]],"BLZ":[[-891,178,-891,180,-890,180,-888,179,-885,185,-883,185,-883,184,-881,183,-881,181,-883,176,-882,175,-883,171,-882,170,-884,165,-886,163,-887,162,-889,159,-892,159,-891,170,-891,178]],"VEN":[[-607,52,-606,49,-610,45,-621,42,-628,40,-631,38,-639,40,-646,41,-648,41,-644,38,-644,31,-643,25,-634,24,-634,22,-641,19,-642,15,-646,13,-654,11,-655,8,-663,7,-669,13,-672,22,-674,26,-678,28,-673,33,-673,35,-676,38,-678,45,-677,52,-675,56,-673,61,-677,63,-683,62,-690,62,-694,61,-701,70,-707,71,-720,70,-722,73,-724,74,-725,76,-724,80,-724,84,-727,86,-728,91,-733,92,-730,97,-729,105,-726,108,-722,111,-720,116,-713,118,-714,115,-719,114,-716,110,-716,104,-721,99,-717,91,-713,91,-710,99,-714,102,-714,110,-702,114,-703,118,-699,122,-696,115,-689,114,-682,109,-682,106,-673,105,-662,106,-657,102,-649,101,-643,104,-643,106,-631,107,-619,107,-627,104,-624,99,-616,99,-608,94,-607,86,-602,86,-598,84,-606,78,-606,74,-603,70,-605,69,-612,67,-611,62,-614,60,-607,52]],"GUY":[[-565,19,-568,19,-573,19,-577,17,-581,15,-584,15,-585,13,-590,13,-596,18,-597,22,-600,28,-598,36,-595,40,-598,44,-601,46,-600,50,-602,52,-607,52,-614,60,-611,62,-612,67,-605,69,-603,70,-606,74,-606,78,-598,84,-591,80,-585,73,-585,68,-581,68,-575,63,-571,60,-573,51,-579,48,-579,46,-580,41,-576,33,-573,33,-571,28,-565,19]],"SUR":[[-545,23,-551,25,-556,24,-560,25,-561,22,-559,20,-560,18,-565,19,-571,28,-573,33,-576,33,-580,41,-579,46,-579,48,-573,51,-571,60,-559,58,-558,60,-550,60,-540,58,-545,49,-544,42,-540,36,-542,32,-543,27,-545,23]],"FRA":[[-517,42,-522,32,-526,25,-529,21,-534,21,-536,23,-538,24,-541,21,-545,23,-543,27,-542,32,-540,36,-544,42,-545,49,-540,58,-536,56,-529,54,-518,46,-517,42],[62,495,67,492,81,490,76,483,75,476,72,474,67,475,68,473,60,467,60,463,65,464,68,460,68,457,71,453,67,450,70,443,76,441,74,437,65,431,46,434,31,431,30,425,18,423,7,428,3,426,-15,430,-19,434,-14,440,-12,460,-22,471,-30,476,-45,480,-46,487,-33,489,-16,486,-19,498,-10,493,13,501,16,509,25,511,27,508,31,508,36,504,43,499,48,500,57,495,59,494,62,495],[87,426,94,430,96,422,92,414,88,416,85,423,87,426]],"ECU":[[-754,-2,-752,-9,-755,-16,-766,-26,-778,-30,-785,-39,-786,-45,-792,-50,-796,-45,-800,-43,-804,-44,-805,-41,-802,-38,-803,-34,-798,-27,-800,-22,-804,-27,-810,-22,-808,-20,-809,-11,-806,-9,-804,-3,-800,4,-801,8,-795,10,-789,14,-779,8,-777,8,-774,4,-766,3,-763,4,-758,1,-754,-2]],"PRI":[[-663,185,-658,184,-656,182,-658,180,-666,180,-672,179,-672,184,-671,185,-663,185]],"JAM":[[-776,185,-769,184,-764,182,-762,179,-769,179,-772,177,-778,179,-783,182,-782,185,-778,185,-776,185]],"CUB":[[-823,232,-814,231,-806,231,-797,228,-793,224,-783,225,-780,223,-771,217,-765,212,-762,212,-756,210,-757,207,-749,207,-742,203,-743,201,-750,199,-756,199,-763,200,-778,199,-771,204,-775,207,-781,207,-785,210,-787,216,-793,216,-802,218,-805,220,-818,222,-822,224,-818,226,-828,227,-835,222,-839,222,-841,219,-845,218,-850,219,-844,222,-842,226,-838,228,-833,230,-825,231,-823,232]],"ZWE":[[312,-223,307,-222,303,-223,298,-221,294,-221,288,-216,280,-215,277,-209,277,-205,273,-204,262,-193,259,-187,256,-185,253,-177,264,-178,267,-180,270,-179,276,-173,285,-165,288,-164,289,-160,295,-156,303,-155,303,-159,312,-159,316,-161,319,-163,323,-164,328,-167,328,-180,327,-187,326,-194,328,-197,327,-203,325,-204,322,-211,312,-223]],"BWA":[[294,-221,280,-228,271,-236,268,-242,265,-246,259,-247,258,-252,257,-255,250,-257,242,-257,237,-254,233,-253,228,-255,226,-260,221,-263,216,-267,209,-268,207,-265,208,-259,202,-249,199,-248,199,-218,209,-218,209,-183,217,-182,232,-179,236,-183,242,-179,245,-179,251,-177,253,-177,256,-185,259,-187,262,-193,273,-204,277,-205,277,-209,280,-215,288,-216,294,-221]],"NAM":[[199,-248,199,-285,190,-290,185,-290,178,-289,174,-288,172,-284,168,-281,163,-286,156,-278,152,-271,150,-261,147,-254,144,-239,144,-227,143,-221,139,-217,134,-209,128,-197,126,-190,118,-181,117,-173,122,-171,128,-169,135,-170,141,-174,142,-174,183,-173,190,-178,214,-179,232,-175,240,-173,247,-174,251,-176,251,-177,245,-179,242,-179,236,-183,232,-179,217,-182,209,-183,209,-218,199,-218,199,-248]],"SEN":[[-167,136,-171,144,-176,147,-172,149,-167,156,-165,161,-161,165,-156,164,-151,166,-146,166,-141,163,-134,160,-128,153,-122,146,-121,140,-119,134,-116,131,-115,128,-115,124,-117,124,-122,125,-123,124,-125,123,-132,126,-137,126,-155,126,-158,125,-161,125,-167,124,-168,132,-159,131,-157,133,-155,133,-151,135,-147,133,-143,133,-138,135,-140,138,-144,136,-147,136,-151,139,-154,139,-156,136,-167,136]],"MLI":[[-115,124,-115,128,-116,131,-119,134,-121,140,-122,146,-118,148,-117,154,-113,154,-107,151,-101,153,-97,153,-95,155,-55,155,-53,162,-55,163,-60,206,-65,250,-49,250,-15,228,18,206,21,201,27,199,31,197,32,191,43,192,43,169,37,162,36,156,27,154,14,153,10,150,4,149,-3,149,-5,151,-11,150,-20,146,-22,142,-30,138,-31,135,-35,133,-40,135,-43,132,-44,125,-52,117,-52,114,-55,110,-54,104,-58,102,-60,101,-62,105,-65,104,-67,104,-68,101,-76,101,-79,103,-80,102,-83,105,-83,108,-84,109,-86,108,-86,111,-84,114,-88,118,-89,121,-91,123,-93,123,-96,122,-99,121,-102,118,-106,119,-109,122,-110,122,-113,121,-115,121,-115,124]],"MRT":[[-171,210,-168,213,-129,213,-131,228,-129,233,-119,234,-120,259,-87,259,-87,274,-49,250,-65,250,-60,206,-55,163,-53,162,-55,155,-95,155,-97,153,-101,153,-107,151,-113,154,-117,154,-118,148,-122,146,-128,153,-134,160,-141,163,-146,166,-151,166,-156,164,-161,165,-165,161,-166,167,-163,172,-161,181,-163,191,-164,196,-163,201,-165,206,-171,210]],"BEN":[[27,63,19,61,16,68,17,91,15,93,14,98,11,102,8,105,9,110,12,111,14,115,19,116,22,119,25,122,28,122,36,117,36,113,38,107,36,103,37,101,32,94,29,91,27,85,27,79,27,63]],"NER":[[149,229,151,213,155,210,155,207,159,204,157,200,153,179,152,166,140,157,135,144,140,140,140,134,146,133,145,129,142,128,142,125,140,125,133,136,131,136,123,130,115,133,110,134,107,132,101,133,95,129,90,128,78,133,73,131,68,131,64,135,54,139,44,137,41,135,40,130,37,126,36,117,28,122,25,122,22,119,22,126,10,129,10,133,4,140,3,144,4,149,10,150,14,153,27,154,36,156,37,162,43,169,43,192,57,196,86,216,120,235,136,230,141,225,149,229]],"NGA":[[27,63,27,79,27,85,29,91,32,94,37,101,36,103,38,107,36,113,36,117,37,126,40,130,41,135,44,137,54,139,64,135,68,131,73,131,78,133,90,128,95,129,101,133,107,132,110,134,115,133,123,130,131,136,133,136,140,125,142,125,146,121,145,119,144,116,136,108,133,102,132,96,130,94,128,87,122,83,121,78,118,74,117,70,111,66,105,71,101,70,95,65,92,64,88,55,85,48,75,44,71,45,67,42,59,43,54,49,50,56,43,63,36,63,27,63]],"CMR":[[145,129,149,122,150,116,149,109,155,100,149,100,146,99,142,100,140,95,145,90,150,88,151,84,154,77,153,74,148,64,145,62,145,55,146,50,145,47,150,42,150,39,154,33,159,30,159,26,160,23,159,17,151,20,143,22,131,23,130,23,124,22,118,23,113,23,96,23,98,31,94,37,89,39,87,44,85,45,85,48,88,55,92,64,95,65,101,70,105,71,111,66,117,70,118,74,121,78,122,83,128,87,130,94,132,96,133,102,136,108,144,116,145,119,146,121,142,125,142,128,145,129]],"TGO":[[9,110,8,105,11,102,14,98,15,93,17,91,16,68,19,61,11,59,8,63,6,69,5,74,7,83,5,87,4,95,4,102,0,107,0,110,9,110]],"GHA":[[0,110,0,107,4,102,4,95,5,87,7,83,5,74,6,69,8,63,11,59,-5,53,-11,50,-20,47,-29,50,-28,54,-32,63,-30,74,-26,82,-28,96,-30,104,-29,110,-12,110,-8,109,-4,111,0,110]],"CIV":[[-80,102,-79,103,-76,101,-68,101,-67,104,-65,104,-62,105,-60,101,-58,102,-54,104,-50,102,-48,98,-43,96,-40,99,-35,99,-28,96,-26,82,-30,74,-32,63,-28,54,-29,50,-33,50,-40,52,-46,52,-58,50,-65,47,-75,43,-77,44,-76,52,-75,53,-76,57,-80,61,-83,62,-86,65,-84,69,-85,74,-84,77,-83,77,-82,81,-83,83,-82,85,-78,86,-81,94,-83,98,-82,101,-80,102]],"GIN":[[-137,126,-132,126,-125,123,-123,124,-122,125,-117,124,-115,124,-115,121,-113,121,-110,122,-109,122,-106,119,-102,118,-99,121,-96,122,-93,123,-91,123,-89,121,-88,118,-84,114,-86,111,-86,108,-84,109,-83,108,-83,105,-80,102,-82,101,-83,98,-81,94,-78,86,-82,85,-83,83,-82,81,-83,77,-84,77,-87,77,-89,73,-92,73,-94,75,-93,79,-98,85,-100,84,-102,84,-105,83,-105,87,-107,90,-106,93,-108,97,-111,100,-119,100,-122,99,-124,98,-126,96,-127,93,-132,89,-137,95,-141,99,-143,100,-146,102,-147,107,-148,109,-151,110,-147,115,-144,115,-141,117,-139,117,-137,118,-138,121,-137,122,-137,126]],"GNB":[[-167,124,-161,125,-158,125,-155,126,-137,126,-137,122,-138,121,-137,118,-139,117,-141,117,-144,115,-147,115,-151,110,-157,115,-161,115,-163,118,-163,120,-166,122,-167,124]],"LBR":[[-84,77,-85,74,-84,69,-86,65,-83,62,-80,61,-76,57,-75,53,-76,52,-77,44,-80,44,-90,48,-99,56,-108,61,-114,68,-112,71,-111,74,-107,79,-102,84,-100,84,-98,85,-93,79,-94,75,-92,73,-89,73,-87,77,-84,77]],"SLE":[[-132,89,-127,93,-126,96,-124,98,-122,99,-119,100,-111,100,-108,97,-106,93,-107,90,-105,87,-105,83,-102,84,-107,79,-111,74,-112,71,-114,68,-117,69,-124,73,-129,78,-131,82,-132,89]],"BFA":[[-54,104,-55,110,-52,114,-52,117,-44,125,-43,132,-40,135,-35,133,-31,135,-30,138,-22,142,-20,146,-11,150,-5,151,-3,149,4,149,3,144,4,140,10,133,10,129,22,126,22,119,19,116,14,115,12,111,9,110,0,110,-4,111,-8,109,-12,110,-29,110,-30,104,-28,96,-35,99,-40,99,-43,96,-48,98,-50,102,-54,104]],"CAF":[[274,52,270,51,264,52,257,53,253,52,251,49,248,49,244,51,233,46,228,47,227,46,224,40,217,42,209,43,203,47,195,50,189,47,185,42,185,35,178,36,171,37,165,32,160,23,159,26,159,30,154,33,150,39,150,42,145,47,146,50,145,55,145,62,148,64,153,74,161,75,163,78,165,77,167,75,180,79,184,83,189,86,188,90,191,91,201,90,210,95,217,106,222,110,229,111,230,107,236,101,236,97,234,93,235,90,238,87,246,82,251,78,251,75,258,70,262,65,265,59,272,56,274,52]],"COG":[[185,35,184,29,181,24,179,17,178,9,178,3,177,-1,176,-4,175,-7,169,-12,164,-17,160,-27,160,-35,158,-39,152,-43,146,-50,142,-48,141,-45,136,-45,133,-49,130,-48,126,-44,123,-46,119,-50,111,-40,119,-34,115,-28,118,-25,125,-24,126,-19,131,-24,140,-25,143,-20,144,-13,143,-6,138,0,143,12,140,14,133,13,130,18,131,23,143,22,151,20,159,17,160,23,165,32,171,37,178,36,185,35]],"GAB":[[113,23,118,23,124,22,130,23,131,23,130,18,133,13,140,14,143,12,138,0,143,-6,144,-13,143,-20,140,-25,131,-24,126,-19,125,-24,118,-25,115,-28,119,-34,111,-40,101,-30,94,-21,88,-11,88,-8,90,-5,93,3,95,10,98,11,113,11,113,23]],"GNQ":[[96,23,113,23,113,11,98,11,95,10,93,12,96,23]],"ZMB":[[307,-83,312,-86,316,-88,322,-89,328,-92,332,-97,335,-105,333,-108,331,-116,333,-124,330,-128,327,-137,332,-140,302,-148,303,-155,295,-156,289,-160,288,-164,285,-165,276,-173,270,-179,267,-180,264,-178,253,-177,251,-177,251,-176,247,-174,240,-173,232,-175,226,-169,219,-161,219,-129,240,-129,239,-126,241,-122,239,-117,240,-112,239,-109,243,-110,243,-113,248,-112,254,-113,258,-118,266,-119,272,-116,274,-121,282,-123,285,-127,289,-132,297,-133,296,-122,293,-124,286,-120,284,-118,285,-108,287,-96,284,-92,287,-85,290,-84,303,-82,307,-83]],"MWI":[[328,-92,337,-94,339,-97,343,-102,346,-115,343,-123,346,-136,349,-136,353,-139,357,-146,358,-159,353,-161,350,-168,344,-162,343,-155,345,-150,345,-146,341,-144,338,-145,332,-140,327,-137,330,-128,333,-124,331,-116,333,-108,335,-105,332,-97,328,-92]],"MOZ":[[346,-115,353,-114,365,-117,368,-116,375,-116,378,-113,384,-113,395,-109,403,-103,405,-108,404,-118,406,-126,406,-142,408,-147,405,-154,401,-161,395,-167,385,-171,374,-176,363,-187,359,-188,352,-196,348,-198,347,-205,352,-213,354,-218,354,-221,356,-221,355,-231,354,-235,356,-237,355,-241,350,-245,342,-248,330,-254,326,-257,327,-261,329,-262,328,-267,321,-267,320,-263,318,-258,318,-255,319,-244,317,-237,312,-223,322,-211,325,-204,327,-203,328,-197,326,-194,327,-187,328,-180,328,-167,323,-164,319,-163,316,-161,312,-159,303,-159,303,-155,302,-148,332,-140,338,-145,341,-144,345,-146,345,-150,343,-155,344,-162,350,-168,353,-161,358,-159,357,-146,353,-139,349,-136,346,-136,343,-123,346,-115]],"SWZ":[[321,-267,319,-272,313,-273,307,-267,307,-264,310,-260,310,-257,313,-257,318,-258,320,-263,321,-267]],"AGO":[[130,-48,126,-50,125,-52,124,-57,122,-58,119,-50,123,-46,126,-44,130,-48],[123,-61,127,-60,130,-60,134,-59,163,-59,166,-66,169,-72,171,-75,175,-81,181,-80,185,-78,190,-80,192,-77,194,-72,200,-71,201,-69,206,-69,205,-73,217,-73,217,-79,219,-83,218,-89,219,-95,222,-99,222,-111,224,-110,228,-110,235,-109,239,-109,240,-112,239,-117,241,-122,239,-126,240,-129,219,-129,219,-161,226,-169,232,-175,214,-179,190,-178,183,-173,142,-174,141,-174,135,-170,128,-169,122,-171,117,-173,116,-167,118,-158,121,-149,122,-144,125,-135,127,-131,133,-125,136,-120,137,-113,137,-107,134,-104,131,-98,129,-92,129,-90,132,-86,129,-76,127,-69,122,-63,123,-61]],"BDI":[[305,-24,305,-28,307,-30,308,-34,305,-36,301,-41,298,-45,293,-45,293,-33,290,-28,296,-29,299,-23,305,-24]],"ISR":[[357,327,355,324,352,325,350,319,352,318,350,316,349,314,354,315,354,311,349,295,348,298,343,312,346,315,345,316,348,321,350,328,351,331,355,331,356,333,358,333,358,329,357,327]],"LBN":[[358,333,356,333,355,331,351,331,355,339,360,346,364,346,366,342,361,338,358,333]],"MDG":[[495,-125,498,-129,501,-136,502,-148,505,-152,504,-157,502,-160,499,-154,497,-157,499,-165,498,-169,495,-171,494,-180,490,-191,485,-205,479,-224,475,-238,471,-249,463,-252,454,-256,448,-253,440,-250,438,-245,437,-236,433,-228,433,-221,434,-213,439,-212,439,-208,444,-201,445,-194,442,-190,440,-183,440,-174,443,-169,444,-162,449,-162,455,-160,459,-158,463,-158,469,-152,477,-146,480,-141,479,-137,483,-138,488,-131,489,-125,492,-120,495,-125]],"PSE":[[354,315,349,314,350,316,352,318,350,319,352,325,355,324,355,318,354,315]],"GMB":[[-167,136,-156,136,-154,139,-151,139,-147,136,-144,136,-140,138,-138,135,-143,133,-147,133,-151,135,-155,133,-157,133,-159,131,-168,132,-167,136]],"TUN":[[95,303,91,321,84,325,84,327,76,333,75,341,81,347,84,355,82,364,84,369,95,374,102,372,102,367,110,371,111,369,106,364,106,359,109,357,108,348,102,343,103,338,109,338,111,333,115,331,114,324,109,321,106,318,99,314,101,310,100,305,95,303]],"DZA":[[-87,274,-87,276,-87,277,-87,288,-71,296,-61,297,-52,300,-49,305,-37,309,-36,316,-31,317,-26,321,-13,323,-11,327,-14,329,-17,339,-18,345,-22,352,-12,357,-1,359,5,363,15,366,32,368,48,369,53,367,63,371,73,371,77,369,84,369,82,364,84,355,81,347,75,341,76,333,84,327,84,325,91,321,95,303,98,294,99,290,97,281,98,277,96,271,97,265,93,261,99,254,99,249,103,244,108,246,116,241,120,235,86,216,57,196,43,192,32,191,31,197,27,199,21,201,18,206,-15,228,-49,250,-87,274]],"JOR":[[355,324,357,327,368,323,388,334,392,322,390,320,370,315,380,305,377,303,375,300,367,299,365,295,361,292,350,294,349,295,354,311,354,315,355,318,355,324]],"ARE":[[516,242,518,243,518,240,526,242,534,242,540,241,547,248,554,254,561,261,563,257,564,249,559,249,558,243,560,241,555,239,555,235,552,231,552,227,550,225,520,230,516,240,516,242]],"QAT":[[508,248,507,255,510,260,513,261,516,258,516,252,514,246,511,246,508,248]],"KWT":[[480,300,482,295,481,293,484,286,477,285,475,290,466,291,473,301,480,300]],"IRQ":[[392,322,388,334,410,344,414,356,413,364,418,366,423,372,428,374,439,373,443,370,448,372,454,360,461,357,462,351,457,347,454,340,461,330,473,325,478,317,477,310,480,310,480,305,486,299,480,300,473,301,466,291,447,292,419,312,404,319,392,322]],"OMN":[[552,227,552,231,555,235,555,239,560,241,558,243,559,249,564,249,568,242,574,239,581,237,587,236,592,230,594,227,598,225,598,223,594,217,593,214,589,211,585,204,580,205,578,202,577,197,578,191,577,189,572,189,566,186,565,181,563,179,557,179,553,176,553,172,548,169,542,170,536,167,531,167,528,173,520,190,550,200,557,220,552,227],[563,257,561,261,564,264,565,263,564,259,563,257]],"VUT":[[1672,-159,1678,-165,1675,-166,1672,-162,1672,-159],[1668,-157,1667,-154,1666,-146,1671,-149,1673,-157,1670,-156,1668,-157]],"KHM":[[1026,122,1023,134,1030,142,1043,144,1052,143,1060,139,1065,146,1074,142,1076,135,1075,123,1058,116,1062,110,1052,109,1043,105,1035,106,1031,112,1026,122]],"THA":[[1052,143,1043,144,1030,142,1023,134,1026,122,1017,126,1008,126,1010,134,1001,134,1000,123,995,108,992,100,992,92,999,92,1003,83,1005,74,1010,69,1016,67,1021,62,1018,58,1012,57,1011,62,1003,66,1001,65,997,68,995,73,990,79,985,84,983,78,981,83,983,90,986,99,990,110,996,119,992,128,992,133,991,138,984,146,982,151,985,153,989,162,985,168,979,176,974,184,978,186,983,197,990,198,995,202,1001,204,1005,201,1006,195,1013,195,1010,184,1011,175,1021,181,1024,179,1030,180,1032,183,1040,182,1047,174,1048,164,1056,156,1055,147,1052,143]],"LAO":[[1074,142,1065,146,1060,139,1052,143,1055,147,1056,156,1048,164,1047,174,1040,182,1032,183,1030,180,1024,179,1021,181,1011,175,1010,184,1013,195,1006,195,1005,201,1001,204,1003,208,1012,214,1013,212,1018,212,1017,223,1022,225,1028,217,1032,208,1044,208,1048,199,1042,196,1039,193,1051,187,1059,175,1066,166,1073,159,1076,152,1074,142]],"MMR":[[1001,204,995,202,990,198,983,197,978,186,974,184,979,176,985,168,989,162,985,153,982,151,984,146,991,138,992,133,992,128,996,119,990,110,986,99,985,107,988,114,984,120,985,131,981,136,978,148,976,161,972,169,965,164,954,157,948,158,942,160,945,173,943,182,935,194,937,197,931,199,924,207,923,215,927,213,927,220,932,223,931,227,933,230,933,241,941,239,946,247,946,252,952,260,951,266,964,273,971,271,971,277,974,279,973,283,979,283,982,277,987,275,987,267,987,259,977,251,976,239,987,241,989,231,995,229,992,221,1000,217,1004,216,1011,218,1012,214,1003,208,1001,204]],"VNM":[[1043,105,1052,109,1062,110,1058,116,1075,123,1076,135,1074,142,1076,152,1073,159,1066,166,1059,175,1051,187,1039,193,1042,196,1048,199,1044,208,1032,208,1028,217,1022,225,1027,227,1035,227,1045,228,1053,234,1058,230,1067,228,1066,222,1070,218,1080,216,1067,207,1059,198,1057,191,1064,180,1074,167,1083,161,1089,153,1093,134,1092,117,1084,110,1072,104,1064,95,1052,86,1048,92,1051,99,1043,105]],"PRK":[[1308,422],[1306,424,1308,422,1304,423,1300,419,1297,416,1297,409,1292,407,1290,405,1286,402,1280,400,1275,398,1275,393,1274,392,1278,391,1284,386,1282,384,1278,383,1271,383,1267,378,1262,378,1262,377,1257,379,1256,378,1253,377,1252,379,1250,379,1247,381,1250,385,1252,387,1251,388,1254,394,1253,396,1247,397,1243,399,1251,406,1262,411,1269,418,1273,415,1282,415,1281,420,1296,424,1300,430,1306,424]],"KOR":[[1262,377,1262,378,1267,378,1271,383,1278,383,1282,384,1284,386,1292,374,1295,368,1295,356,1291,351,1282,349,1274,345,1265,344,1264,349,1266,357,1261,367,1269,369,1262,377]],"MNG":[[878,493,888,495,907,503,922,508,931,505,941,505,948,500,958,500,973,497,982,504,978,510,989,520,1000,516,1009,515,1021,513,1023,505,1037,501,1046,503,1059,504,1069,503,1079,498,1085,493,1094,493,1107,491,1116,494,1129,495,1144,502,1150,501,1155,498,1167,499,1162,491,1155,481,1157,477,1163,479,1173,477,1181,481,1189,477,1198,470,1197,467,1189,468,1174,467,1167,464,1160,457,1145,453,1135,448,1124,450,1119,451,1113,445,1117,441,1118,437,1111,434,1104,429,1092,425,1077,425,1061,421,1050,416,1045,419,1033,419,1018,425,1008,427,995,425,975,427,963,427,958,433,953,442,947,444,935,450,921,451,909,453,906,457,910,469,903,477,889,481,880,486,878,493]],"IND":[[973,283,974,279,971,277,971,271,964,273,951,266,952,260,946,252,946,247,941,239,933,241,933,230,931,227,932,223,927,220,921,236,919,236,917,230,912,235,915,241,919,241,924,250,918,251,909,251,899,253,898,260,894,260,886,264,882,258,889,252,883,249,881,245,887,242,885,236,889,229,890,221,889,217,882,217,870,215,870,207,865,202,851,195,839,183,832,177,822,170,822,166,817,163,808,160,803,159,800,151,802,138,803,130,799,121,799,104,793,103,789,95,792,92,783,89,779,83,775,80,766,89,761,103,757,113,754,118,749,127,746,140,744,146,735,160,731,179,728,192,728,204,726,214,712,208,705,209,692,221,696,225,693,228,682,237,688,244,710,244,708,252,703,257,702,265,695,269,706,280,718,279,728,290,734,300,744,310,744,317,753,323,745,328,741,334,737,343,742,347,758,345,769,347,778,355,789,343,788,335,792,330,792,325,785,326,787,315,797,309,811,302,805,297,801,288,811,284,820,279,833,274,847,272,853,267,860,266,872,264,881,264,882,268,880,274,881,279,887,281,888,273,888,271,897,267,904,269,912,268,920,268,921,275,917,278,925,279,934,286,946,293,954,290,961,295,966,288,962,284,973,283]],"BGD":[[927,220,927,213,923,215,924,207,921,212,920,217,918,222,914,228,905,228,906,224,903,218,898,220,897,219,894,220,890,221,889,229,885,236,887,242,881,245,883,249,889,252,882,258,886,264,894,260,898,260,899,253,909,251,918,251,924,250,919,241,915,241,912,235,917,230,919,236,921,236,927,220]],"BTN":[[917,278,921,275,920,268,912,268,904,269,897,267,888,271,888,273,895,280,900,283,907,281,913,280,917,278]],"NPL":[[881,279,880,274,882,268,881,264,872,264,860,266,853,267,847,272,833,274,820,279,811,284,801,288,805,297,811,302,815,304,823,301,833,295,839,293,842,288,850,286,858,282,870,280,881,279]],"PAK":[[778,355,769,347,758,345,742,347,737,343,741,334,745,328,753,323,744,317,744,310,734,300,728,290,718,279,706,280,695,269,702,265,703,257,708,252,710,244,688,244,682,237,674,239,671,247,664,254,645,252,629,252,615,251,619,262,633,268,632,272,628,274,627,283,618,287,614,293,609,298,625,293,635,295,641,293,643,296,650,295,663,299,664,307,669,313,677,313,678,316,686,317,689,316,693,319,693,325,697,331,703,334,699,340,709,340,712,343,711,347,716,352,715,357,713,361,718,365,729,367,741,368,746,370,752,371,759,367,762,359,778,355]],"AFG":[[665,374,671,374,678,371,681,370,689,373,692,372,695,376,701,376,703,377,704,381,708,385,713,383,712,380,715,379,714,371,718,367,722,369,726,370,733,375,740,374,750,374,752,371,746,370,741,368,729,367,718,365,713,361,715,357,716,352,711,347,712,343,709,340,699,340,703,334,697,331,693,325,693,319,689,316,686,317,678,316,677,313,669,313,664,307,663,299,650,295,643,296,641,293,635,295,625,293,609,298,618,307,617,314,609,315,609,322,605,330,610,335,605,337,608,344,612,356,622,353,630,354,632,359,640,360,645,363,647,371,656,373,657,377,662,374,665,374]],"TJK":[[678,371,684,382,682,389,674,391,677,396,685,395,690,401,693,407,707,410,705,405,706,402,710,402,706,399,696,401,695,395,705,396,718,393,737,394,739,385,743,386,749,384,748,380,750,374,740,374,733,375,726,370,722,369,718,367,714,371,715,379,712,380,713,383,708,385,704,381,703,377,701,376,695,376,692,372,689,373,681,370,678,371]],"KGZ":[[710,423,712,427,718,428,735,425,736,431,742,433,756,429,760,430,777,430,791,429,796,425,803,424,801,421,785,416,782,412,769,411,765,404,755,406,748,404,738,399,740,397,737,394,718,393,705,396,695,395,696,401,706,399,710,402,718,401,731,409,719,414,712,411,704,415,713,422,710,423]],"TKM":[[525,418,529,421,541,423,548,420,555,413,560,413,571,413,569,418,578,422,586,428,600,422,601,414,605,412,615,413,619,411,624,401,635,394,642,389,652,384,665,380,665,374,662,374,657,377,656,373,647,371,645,363,640,360,632,359,630,354,622,353,612,356,611,365,604,365,592,374,584,375,573,380,566,381,562,379,555,380,548,374,539,372,537,379,539,390,531,393,534,400,527,400,529,409,539,406,547,410,540,416,537,421,529,419,528,411,525,418]],"IRN":[[486,299,480,305,480,310,477,310,478,317,473,325,461,330,454,340,457,347,462,351,461,357,454,360,448,372,442,380,444,383,441,394,448,397,450,393,455,389,461,387,465,388,477,395,481,396,484,393,480,388,486,383,489,383,492,376,501,374,508,369,523,367,538,370,539,372,548,374,555,380,562,379,566,381,573,380,584,375,592,374,604,365,611,365,612,356,608,344,605,337,610,335,605,330,609,322,609,315,617,314,618,307,609,298,614,293,618,287,627,283,628,274,632,272,633,268,619,262,615,251,596,254,585,256,574,257,570,270,565,271,557,270,547,265,535,268,525,276,515,279,509,288,501,301,496,300,489,303,486,299]],"SYR":[[357,327,358,329,358,333,361,338,366,342,364,346,360,346,359,354,361,358,364,360,367,363,367,368,371,366,382,369,387,367,395,367,407,371,412,371,423,372,418,366,413,364,414,356,410,344,388,334,368,323,357,327]],"ARM":[[465,388,461,387,457,393,457,395,453,395,450,397,448,397,444,400,437,403,438,407,436,411,450,412,452,410,456,408,454,406,459,402,456,399,460,396,465,395,465,388]],"SWE":[[110,589,115,594,123,601,126,613,120,618,119,631,126,641,136,640,139,644,136,648,151,662,161,673,168,680,177,680,180,686,199,684,200,691,206,691,220,686,235,679,236,664,239,660,222,657,212,650,214,644,198,636,178,627,171,613,178,606,188,601,179,590,168,587,164,570,159,561,147,562,141,554,129,554,126,563,118,574,110,589]],"BLR":[[282,562,292,559,294,557,299,558,309,556,310,551,308,548,314,542,318,540,317,538,324,536,327,534,323,531,315,532,313,531,315,527,318,521,309,520,306,518,306,513,302,514,293,514,290,516,286,514,282,516,275,516,263,518,253,519,246,519,240,516,235,516,235,520,232,525,238,527,238,531,235,535,235,539,244,539,255,543,258,548,266,552,265,556,271,558,282,562]],"UKR":[[318,521,322,521,324,523,327,522,338,523,344,518,341,516,342,513,350,512,354,508,354,506,366,502,374,504,380,499,386,499,401,496,401,493,397,488,399,482,397,479,388,478,383,475,382,471,374,470,368,467,358,466,350,463,350,457,349,458,347,460,344,460,337,462,334,460,333,461,317,463,317,467,307,466,304,460,296,453,292,455,287,453,282,455,285,456,287,459,289,463,289,464,291,465,292,464,298,463,300,464,298,465,299,467,296,469,294,473,291,475,291,478,287,481,283,482,275,485,269,484,266,482,262,482,259,480,252,479,249,477,244,480,238,480,231,481,227,479,226,482,221,484,223,488,226,491,228,490,225,495,234,503,239,504,240,507,235,516,240,516,246,519,253,519,263,518,275,516,282,516,286,514,290,516,293,514,302,514,306,513,306,518,309,520,318,521]],"POL":[[235,539,235,535,238,531,238,527,232,525,235,520,235,516,240,507,239,504,234,503,225,495,228,490,226,491,216,495,209,493,204,494,198,492,193,496,189,494,189,495,184,500,176,500,176,504,169,505,167,502,162,504,162,507,155,508,150,511,146,517,147,521,144,526,141,530,144,532,141,538,148,541,164,545,176,549,186,547,187,544,197,544,209,543,227,543,232,542,235,539]],"AUT":[[170,481,169,477,163,477,165,475,162,469,160,467,151,467,146,464,138,465,124,468,122,471,112,469,111,468,104,469,99,469,95,471,96,473,96,475,99,476,104,473,105,476,114,475,121,477,126,477,129,475,130,476,129,483,132,484,136,489,143,486,149,490,153,490,160,487,165,488,170,486,169,485,170,481]],"HUN":[[221,484,226,482,227,479,221,477,216,470,210,463,202,461,196,462,188,459,185,458,176,460,169,464,166,465,164,468,162,469,165,475,163,477,169,477,170,481,175,479,179,478,187,479,188,481,192,481,197,483,198,482,202,483,205,486,208,486,219,483,221,484]],"MDA":[[266,482,269,484,275,485,283,482,287,481,291,478,291,475,294,473,296,469,299,467,298,465,300,464,298,463,292,464,291,465,289,464,289,463,287,459,285,456,282,455,281,459,282,464,281,468,276,474,272,478,269,481,266,482]],"ROU":[[282,455,287,453,292,455,296,453,296,450,291,448,288,449,286,437,280,438,272,442,261,439,256,437,241,437,233,439,229,438,227,442,225,444,227,446,225,447,221,445,216,448,215,452,209,454,208,457,202,461,210,463,216,470,221,477,227,479,231,481,238,480,244,480,249,477,252,479,259,480,262,482,266,482,269,481,272,478,276,474,281,468,282,464,281,459,282,455]],"LTU":[[265,556,266,552,258,548,255,543,244,539,235,539,232,542,227,543,226,546,228,549,223,550,213,552,211,560,222,563,239,563,249,564,250,562,255,561,265,556]],"LVA":[[273,575,278,572,279,568,282,562,271,558,265,556,255,561,250,562,249,564,239,563,222,563,211,560,211,568,216,574,225,578,233,570,241,570,243,578,252,580,256,578,265,575,273,575]],"EST":[[280,595,281,593,274,587,277,578,273,575,265,575,256,578,252,580,243,578,244,584,241,583,234,586,233,592,246,595,259,596,269,594,280,595]],"DEU":[[141,538,144,532,141,530,144,526,147,521,146,517,150,511,146,510,143,511,141,509,133,507,130,505,122,503,124,500,125,495,130,493,136,489,132,484,129,483,130,476,129,475,126,477,121,477,114,475,105,476,104,473,99,476,96,475,85,478,83,476,75,476,76,483,81,490,67,492,62,495,62,499,60,501,62,508,60,519,66,519,68,522,71,531,69,535,71,537,79,537,81,535,88,540,86,544,85,550,93,548,99,550,99,546,109,544,109,540,120,542,125,545,136,541,141,538]],"BGR":[[227,442,229,438,233,439,241,437,256,437,261,439,272,442,280,438,286,437,280,433,277,426,280,420,271,421,261,418,261,413,252,412,245,416,237,413,230,413,229,420,224,423,225,425,224,426,226,429,230,432,225,436,224,440,227,442]],"GRC":[[263,353,262,350,247,349,247,351,235,353,237,357,242,354,250,354,258,354,257,352,263,353],[230,413,237,413,245,416,252,412,261,413,261,418,266,416,263,409,261,408,254,409,249,409,237,407,244,401,239,400,233,400,228,405,226,403,229,397,234,392,230,390,235,385,240,382,240,377,231,379,234,374,228,373,232,364,225,364,217,368,213,376,211,383,207,388,202,393,202,396,206,401,207,404,210,406,210,408,217,409,221,412,226,411,228,413,230,413]],"TUR":[[448,372,443,370,439,373,428,374,423,372,412,371,407,371,395,367,387,367,382,369,371,366,367,368,367,363,364,360,361,358,358,363,362,367,356,366,347,368,340,362,325,361,317,366,306,367,304,363,297,361,287,367,276,367,270,377,263,382,268,390,262,395,273,404,288,405,292,412,311,411,323,417,335,420,352,420,369,413,383,409,395,411,404,410,416,415,426,416,436,411,438,407,437,403,444,400,448,397,441,394,444,383,442,380,448,372],[261,418,271,421,280,420,281,416,290,413,288,411,276,410,272,407,264,402,260,406,261,408,263,409,266,416,261,418]],"ALB":[[210,408,210,406,207,404,206,401,202,396,200,397,200,399,194,403,193,407,194,414,195,417,194,419,193,422,197,427,198,425,201,426,203,423,205,422,206,419,205,415,206,411,210,408]],"HRV":[[166,465,169,464,176,460,185,458,188,459,191,455,194,452,190,449,186,451,179,451,170,452,165,452,163,450,160,452,157,448,162,444,165,440,169,437,173,434,177,430,186,426,184,425,175,428,169,432,160,435,152,442,154,443,149,447,149,451,143,452,140,448,137,451,137,455,144,455,146,456,149,455,153,455,153,457,157,458,158,462,166,465]],"CHE":[[96,475,96,473,95,471,99,469,104,469,104,465,99,463,92,464,90,460,85,460,83,462,78,458,73,458,68,460,65,464,60,463,60,467,68,473,67,475,72,474,75,476,83,476,85,478,96,475]],"LUX":[[60,501,62,499,62,495,59,494,57,495,58,501,60,501]],"BEL":[[62,508,60,501,58,501,57,495,48,500,43,499,36,504,31,508,27,508,25,511,33,513,40,513,50,515,56,510,62,508]],"NLD":[[69,535,71,531,68,522,66,519,60,519,62,508,56,510,50,515,40,513,33,513,38,516,47,531,61,535,69,535]],"PRT":[[-90,419,-87,421,-83,423,-80,418,-74,418,-73,419,-67,419,-64,414,-69,411,-69,403,-70,402,-71,397,-75,396,-71,390,-74,384,-70,381,-72,378,-75,374,-75,371,-79,368,-84,370,-89,369,-87,377,-88,383,-93,384,-95,387,-94,394,-90,398,-90,402,-88,408,-88,412,-90,415,-90,419]],"ESP":[[-75,371,-75,374,-72,378,-70,381,-74,384,-71,390,-75,396,-71,397,-70,402,-69,403,-69,411,-64,414,-67,419,-73,419,-74,418,-80,418,-83,423,-87,421,-90,419,-90,426,-94,430,-80,437,-68,436,-54,436,-43,434,-35,435,-19,434,-15,430,3,426,7,428,18,423,30,425,30,419,21,412,8,410,7,407,1,401,-3,393,1,387,-5,383,-7,376,-14,374,-21,367,-34,367,-44,367,-50,363,-54,359,-59,360,-62,364,-65,369,-75,371]],"IRL":[[-62,539,-60,532,-68,523,-86,517,-100,518,-92,529,-97,539,-83,547,-76,551,-74,546,-76,541,-70,541,-62,539]],"NCL":[[1658,-211,1666,-217,1671,-222,1667,-224,1662,-221,1655,-217,1648,-211,1642,-204,1640,-201,1645,-201,1650,-205,1655,-208,1658,-211]],"SLB":[[1621,-105,1624,-108,1617,-108,1613,-102,1619,-104,1621,-105],[1617,-96,1615,-98,1608,-89,1606,-83,1609,-83,1613,-91,1617,-96],[1609,-99,1605,-99,1599,-98,1596,-96,1597,-92,1604,-94,1607,-96,1609,-99],[1596,-80,1599,-83,1599,-85,1591,-81,1586,-78,1582,-74,1584,-73,1588,-76,1596,-80],[1571,-70,1575,-73,1573,-74,1569,-72,1565,-68,1565,-66,1571,-70]],"NZL":[[1769,-401,1765,-406,1760,-413,1752,-417,1751,-414,1747,-413,1752,-405,1749,-399,1738,-395,1739,-391,1746,-388,1747,-380,1747,-374,1743,-367,1743,-365,1738,-361,1731,-352,1726,-345,1730,-345,1736,-350,1743,-353,1746,-362,1753,-372,1754,-365,1758,-368,1760,-376,1768,-379,1774,-380,1780,-376,1785,-377,1783,-386,1780,-392,1772,-391,1769,-394,1770,-399,1769,-401],[1697,-436,1705,-430,1711,-425,1716,-418,1720,-415,1721,-410,1728,-405,1730,-409,1732,-413,1740,-409,1742,-413,1742,-418,1739,-422,1732,-430,1727,-434,1731,-439,1723,-439,1715,-442,1712,-449,1706,-459,1698,-464,1693,-466,1684,-466,1678,-463,1667,-462,1665,-459,1670,-451,1683,-441,1689,-439,1697,-436]],"AUS":[[1477,-408,1483,-409,1484,-421,1480,-424,1479,-432,1476,-429,1469,-436,1467,-436,1460,-435,1454,-427,1453,-420,1447,-412,1447,-407,1454,-408,1464,-411,1469,-410,1477,-408],[1261,-322,1251,-327,1242,-330,1240,-335,1237,-339,1228,-339,1222,-340,1213,-338,1206,-339,1199,-340,1193,-345,1190,-345,1185,-347,1180,-351,1173,-350,1166,-350,1156,-344,1150,-342,1150,-336,1155,-335,1157,-333,1157,-329,1158,-322,1157,-316,1152,-306,1150,-300,1150,-295,1146,-288,1146,-285,1142,-281,1140,-273,1135,-265,1133,-261,1138,-265,1134,-256,1139,-259,1142,-263,1142,-258,1137,-250,1136,-247,1134,-244,1135,-238,1137,-236,1138,-231,1137,-225,1141,-218,1142,-225,1146,-218,1155,-215,1159,-211,1167,-207,1172,-206,1174,-207,1182,-204,1188,-203,1190,-200,1193,-200,1198,-200,1209,-197,1214,-192,1217,-187,1222,-182,1223,-178,1223,-173,1230,-164,1234,-173,1239,-171,1235,-166,1238,-161,1243,-163,1244,-156,1249,-151,1252,-147,1257,-145,1257,-142,1261,-143,1261,-141,1266,-140,1271,-138,1278,-143,1284,-149,1290,-149,1296,-150,1294,-144,1299,-136,1303,-134,1302,-131,1306,-125,1312,-122,1317,-123,1326,-121,1326,-116,1318,-113,1324,-111,1330,-114,1336,-118,1344,-120,1347,-119,1353,-122,1359,-120,1363,-120,1365,-119,1370,-124,1367,-129,1363,-133,1360,-133,1361,-137,1358,-142,1354,-147,1355,-150,1363,-156,1371,-159,1376,-162,1383,-168,1386,-168,1391,-171,1393,-174,1402,-177,1409,-174,1411,-168,1413,-164,1414,-158,1417,-150,1416,-146,1416,-143,1415,-137,1417,-129,1418,-127,1417,-124,1419,-119,1421,-113,1421,-110,1425,-107,1428,-112,1429,-118,1431,-119,1432,-123,1435,-128,1436,-134,1436,-138,1439,-145,1446,-142,1449,-146,1454,-150,1453,-154,1455,-163,1456,-168,1459,-169,1462,-178,1461,-183,1464,-190,1475,-195,1482,-200,1488,-204,1487,-206,1493,-213,1497,-223,1501,-221,1505,-226,1507,-224,1509,-235,1516,-241,1521,-245,1529,-253,1531,-261,1532,-266,1531,-273,1536,-281,1535,-290,1533,-295,1531,-304,1531,-309,1529,-316,1524,-326,1517,-330,1513,-338,1510,-343,1507,-352,1503,-357,1501,-364,1499,-371,1500,-374,1494,-378,1483,-378,1474,-382,1469,-386,1463,-390,1455,-386,1449,-384,1450,-379,1445,-381,1436,-388,1427,-385,1422,-384,1416,-383,1406,-380,1400,-374,1398,-366,1396,-361,1391,-357,1381,-356,1384,-351,1382,-344,1377,-351,1368,-353,1374,-347,1375,-341,1379,-336,1378,-329,1370,-338,1364,-341,1360,-349,1352,-345,1352,-339,1346,-332,1341,-328,1343,-326,1330,-320,1323,-320,1313,-315,1295,-316,1282,-319,1271,-323,1261,-322]],"LKA":[[818,75,816,65,812,62,803,60,799,68,797,82,801,98,808,93,813,86,818,75]],"CHN":[[1095,182,1087,185,1086,194,1091,198,1102,201,1108,201,1110,197,1106,193,1103,187,1095,182],[803,424,802,429,809,432,800,449,819,453,825,455,832,473,852,470,857,475,858,485,866,485,874,492,878,493,880,486,889,481,903,477,910,469,906,457,909,453,921,451,935,450,947,444,953,442,958,433,963,427,975,427,995,425,1008,427,1018,425,1033,419,1045,419,1050,416,1061,421,1077,425,1092,425,1104,429,1111,434,1118,437,1117,441,1113,445,1119,451,1124,450,1135,448,1145,453,1160,457,1167,464,1174,467,1189,468,1197,467,1198,470,1189,477,1181,481,1173,477,1163,479,1157,477,1155,481,1162,491,1167,499,1179,495,1193,501,1193,506,1202,516,1207,520,1207,525,1202,528,1210,533,1222,534,1236,535,1251,532,1259,528,1266,518,1269,514,1273,507,1277,498,1294,494,1306,487,1310,478,1325,478,1334,482,1350,485,1345,476,1341,472,1338,461,1331,451,1319,453,1310,450,1313,441,1311,429,1306,429,1306,424,1300,430,1296,424,1281,420,1282,415,1273,415,1269,418,1262,411,1251,406,1243,399,1229,396,1221,392,1211,389,1216,394,1214,398,1222,404,1216,409,1208,406,1196,399,1190,393,1180,392,1175,387,1181,381,1189,379,1189,374,1197,372,1208,379,1217,375,1224,375,1225,369,1211,367,1206,361,1197,356,1192,349,1202,344,1206,334,1212,325,1219,317,1219,309,1213,307,1215,301,1221,298,1219,290,1217,282,1211,281,1204,271,1196,257,1187,245,1173,236,1159,228,1148,227,1142,222,1138,225,1132,221,1118,216,1108,214,1104,203,1099,203,1096,210,1099,214,1085,217,1080,216,1070,218,1066,222,1067,228,1058,230,1053,234,1045,228,1035,227,1027,227,1022,225,1017,223,1018,212,1013,212,1012,214,1011,218,1004,216,1000,217,992,221,995,229,989,231,987,241,976,239,977,251,987,259,987,267,987,275,982,277,979,283,973,283,962,284,966,288,961,295,954,290,946,293,934,286,925,279,917,278,913,280,907,281,900,283,895,280,888,273,887,281,881,279,870,280,858,282,850,286,842,288,839,293,833,295,823,301,815,304,811,302,797,309,787,315,785,326,792,325,792,330,788,335,789,343,778,355,762,359,759,367,752,371,750,374,748,380,749,384,743,386,739,385,737,394,740,397,738,399,748,404,755,406,765,404,769,411,782,412,785,416,801,421,803,424]],"TWN":[[1218,244,1212,228,1207,220,1202,228,1201,236,1207,245,1215,253,1220,250,1218,244]],"ITA":[[104,469,111,468,112,469,122,471,124,468,138,465,137,460,139,456,131,457,123,454,124,449,123,446,126,441,135,436,140,428,151,420,159,420,162,417,159,415,168,412,175,409,184,404,185,402,183,398,177,403,169,404,165,398,172,394,171,389,166,388,161,380,157,379,157,382,159,388,161,390,157,395,154,400,150,402,147,406,141,408,136,412,129,413,121,417,112,424,105,429,102,439,97,440,89,444,84,442,78,438,74,437,76,441,70,443,67,450,71,453,68,457,68,460,73,458,78,458,83,462,85,460,90,460,92,464,99,463,104,465,104,469],[148,381,155,382,152,374,153,371,151,366,143,370,138,371,124,376,126,381,137,380,148,381],[87,409,92,412,98,405,97,392,92,392,88,389,84,392,84,404,82,410,87,409]],"DNK":[[99,550,93,548,85,550,81,555,81,565,83,568,85,571,94,572,98,574,106,577,105,572,103,569,104,566,109,565,107,561,104,562,96,555,99,550],[124,561,127,556,121,548,110,554,109,558,124,561]],"GBR":[[-62,539,-70,541,-76,541,-74,546,-76,551,-67,552,-57,546,-62,539],[-31,534,-29,540,-36,546,-48,548,-51,551,-47,555,-50,558,-56,553,-56,563,-62,568,-58,578,-50,586,-42,586,-30,586,-41,576,-31,577,-20,577,-22,569,-31,560,-21,559,-20,558,-11,546,-4,545,2,533,5,529,17,527,16,521,10,518,14,513,5,508,-8,508,-25,505,-30,507,-36,502,-45,503,-52,500,-58,502,-43,512,-34,514,-50,516,-53,520,-42,523,-48,528,-46,535,-31,534]],"ISL":[[-145,665,-147,658,-136,651,-149,644,-178,637,-187,635,-200,636,-228,640,-218,644,-240,649,-222,651,-222,654,-243,656,-237,663,-221,664,-206,657,-191,663,-178,660,-162,665,-145,665]],"AZE":[[464,419,467,418,474,412,478,412,480,414,486,418,491,413,496,406,501,405,504,403,496,402,494,394,492,390,489,388,489,383,486,383,480,388,484,393,481,396,477,395,465,388,465,395,460,396,456,399,459,402,454,406,456,408,452,410,450,412,452,414,460,411,465,411,466,412,461,417,464,419],[461,387,455,389,450,393,448,397,450,397,453,395,457,395,457,393,461,387]],"GEO":[[400,434,401,436,409,434,424,432,438,427,439,426,445,427,455,425,458,421,464,419,461,417,466,412,465,411,460,411,452,414,450,412,436,411,426,416,416,415,417,420,415,426,409,430,403,431,400,434]],"PHL":[[1208,127,1203,135,1212,134,1215,131,1213,122,1208,127],[1226,100,1228,103,1229,109,1235,109,1233,103,1241,112,1240,103,1236,99,1233,93,1230,90,1224,97,1226,100],[1264,84,1265,78,1265,72,1262,63,1258,73,1254,68,1257,60,1254,56,1242,62,1239,69,1242,74,1236,78,1233,74,1228,75,1221,69,1219,72,1223,80,1229,83,1235,87,1238,82,1246,85,1248,90,1255,90,1254,98,1262,93,1263,88,1264,84],[1185,93,1172,84,1177,91,1184,97,1190,104,1195,114,1197,106,1190,100,1185,93],[1223,182,1222,178,1225,171,1223,163,1217,159,1215,151,1217,143,1223,142,1227,143,1240,138,1239,132,1242,130,1241,125,1233,130,1229,136,1227,132,1220,138,1211,136,1206,139,1207,143,1210,145,1207,148,1206,144,1201,150,1199,154,1199,164,1203,160,1204,176,1207,185,1213,185,1219,182,1222,185,1223,182],[1220,114,1219,119,1225,116,1231,116,1231,112,1226,107,1220,104,1220,109,1220,114],[1255,122,1258,110,1250,113,1250,110,1253,104,1248,101,1248,108,1245,109,1243,115,1249,114,1249,118,1243,126,1252,125,1255,122]],"MYS":[[1001,65,1003,66,1011,62,1012,57,1018,58,1021,62,1024,61,1030,55,1034,49,1034,42,1033,37,1034,34,1035,28,1039,25,1042,16,1042,13,1035,12,1026,20,1014,28,1013,33,1007,39,1006,48,1002,53,1003,60,1001,65],[1179,41,1170,43,1159,43,1155,32,1151,28,1146,14,1138,12,1129,15,1124,14,1118,9,1112,10,1105,8,1098,13,1097,20,1104,17,1112,19,1114,27,1118,29,1130,31,1137,39,1142,45,1147,40,1149,43,1153,43,1154,50,1155,54,1162,61,1167,69,1171,69,1176,64,1177,60,1183,57,1192,54,1191,50,1184,50,1186,45,1179,41]],"BRN":[[1155,54,1154,50,1153,43,1149,43,1147,40,1142,45,1146,49,1155,54]],"SVN":[[138,465,146,464,151,467,160,467,162,469,164,468,166,465,158,462,157,458,153,457,153,455,149,455,146,456,144,455,137,455,139,456,137,460,138,465]],"FIN":[[286,691,284,684,300,677,291,669,302,658,295,649,304,642,300,636,315,629,311,624,302,618,281,605,263,604,245,601,229,598,223,604,213,607,215,617,211,626,215,632,224,638,247,649,254,651,253,655,239,660,236,664,235,679,220,686,206,691,212,694,224,688,237,689,247,686,257,691,262,698,277,702,290,698,286,691]],"SVK":[[226,491,223,488,221,484,219,483,208,486,205,486,202,483,198,482,197,483,192,481,188,481,187,479,179,478,175,479,170,481,169,485,170,486,171,488,175,488,179,489,179,490,181,490,182,493,184,493,186,495,189,495,189,494,193,496,198,492,204,494,209,493,216,495,226,491]],"CZE":[[150,511,155,508,162,507,162,504,167,502,169,505,176,504,176,500,184,500,189,495,186,495,184,493,182,493,181,490,179,490,179,489,175,488,171,488,170,486,165,488,160,487,153,490,149,490,143,486,136,489,130,493,125,495,124,500,122,503,130,505,133,507,141,509,143,511,146,510,150,511]],"ERI":[[364,144,363,148,368,163,369,170,372,173,379,174,384,180,390,168,393,159,398,154,412,145,417,139,423,133,426,130,431,127,428,125,424,125,420,129,416,135,412,138,409,141,400,145,393,145,391,147,385,145,379,150,376,142,364,144]],"JPN":[[1419,392,1410,382,1410,371,1406,363,1408,358,1403,351,1390,347,1372,346,1358,335,1351,338,1351,346,1333,344,1322,339,1310,339,1320,331,1313,315,1307,310,1302,314,1304,323,1298,326,1294,333,1304,336,1309,342,1319,348,1326,354,1346,357,1357,355,1367,373,1374,368,1389,378,1394,382,1401,394,1399,406,1403,412,1414,414,1419,400,1419,392],[1446,440,1453,444,1455,433,1441,430,1432,420,1416,427,1411,416,1400,416,1398,426,1403,433,1414,434,1417,448,1420,456,1431,445,1439,442,1446,440],[1324,335,1329,341,1335,339,1339,344,1346,341,1348,338,1342,332,1338,335,1333,333,1330,327,1324,330,1324,335]],"PRY":[[-582,-202,-579,-207,-579,-221,-569,-223,-565,-221,-558,-224,-556,-227,-555,-236,-554,-240,-550,-240,-547,-238,-543,-240,-543,-246,-544,-252,-546,-257,-548,-266,-557,-274,-565,-275,-576,-274,-586,-271,-576,-256,-578,-252,-588,-248,-600,-240,-608,-239,-627,-222,-623,-211,-623,-205,-618,-196,-600,-193,-591,-194,-582,-199,-582,-202]],"YEM":[[520,190,528,173,531,167,524,164,522,159,522,156,512,152,496,147,487,140,482,139,479,140,474,136,467,134,459,133,456,133,454,130,451,130,450,127,445,127,442,126,435,126,432,132,433,138,431,141,429,148,426,152,428,153,427,157,428,159,428,163,432,167,431,171,434,176,438,173,441,174,452,174,454,173,464,172,467,173,470,169,475,171,482,182,491,186,520,190]],"SAU":[[350,294,361,292,365,295,367,299,375,300,377,303,380,305,370,315,390,320,392,322,404,319,419,312,447,292,466,291,475,290,477,285,484,286,488,277,493,275,495,271,502,267,502,263,501,259,502,256,505,253,507,250,508,248,511,246,514,246,516,242,516,240,520,230,550,225,552,227,557,220,550,200,520,190,491,186,482,182,475,171,470,169,467,173,464,172,454,173,452,174,441,174,438,173,434,176,431,171,432,167,428,163,426,168,423,171,423,175,418,178,412,187,409,195,402,202,398,203,391,213,390,220,391,226,385,237,380,241,375,243,372,249,372,251,369,256,366,258,363,266,356,274,351,281,346,281,348,286,348,290,350,294]],"ATA":[[-487,-780,-482,-780,-467,-778,-452,-780,-439,-785,-435,-791,-434,-795,-433,-800,-449,-803,-465,-806,-484,-808,-505,-810,-529,-810,-542,-806,-540,-802,-519,-799,-510,-796,-504,-792,-499,-788,-493,-785,-487,-780],[-663,-803,-640,-803,-619,-804,-611,-800,-606,-796,-596,-800,-599,-805,-602,-810,-623,-809,-645,-809,-657,-806,-657,-805,-663,-803],[-739,-713,-732,-712,-721,-712,-718,-707,-717,-703,-717,-695,-712,-690,-703,-689,-697,-693,-695,-696,-691,-701,-687,-705,-685,-710,-683,-714,-685,-718,-688,-722,-700,-723,-711,-725,-724,-725,-719,-721,-731,-722,-742,-724,-750,-721,-750,-717,-739,-713],[-1023,-719,-1017,-717,-1004,-719,-990,-719,-979,-721,-968,-720,-962,-725,-970,-724,-982,-725,-994,-724,-1008,-725,-1018,-723,-1023,-719],[-1226,-737,-1224,-733,-1212,-735,-1199,-737,-1187,-735,-1193,-738,-1202,-741,-1216,-740,-1226,-737],[-1273,-735,-1266,-732,-1256,-735,-1240,-739,-1246,-738,-1259,-737,-1273,-735],[-1637,-786,-1631,-782,-1612,-784,-1602,-787,-1595,-790,-1592,-795,-1611,-796,-1624,-793,-1630,-789,-1631,-789,-1637,-786],[-1800,-847,-1799,-847,-1791,-841,-1773,-845,-1771,-844,-1761,-841,-1759,-841,-1758,-841,-1744,-845,-1731,-841,-1729,-841,-1700,-839,-1690,-841,-1685,-842,-1670,-846,-1642,-848,-1619,-851,-1581,-854,-1552,-851,-1509,-853,-1485,-856,-1459,-853,-1431,-850,-1429,-846,-1468,-845,-1501,-843,-1509,-839,-1536,-837,-1534,-832,-1530,-828,-1527,-825,-1529,-820,-1545,-818,-1553,-814,-1568,-811,-1544,-812,-1521,-810,-1506,-813,-1489,-810,-1472,-807,-1464,-803,-1468,-799,-1481,-797,-1495,-794,-1516,-793,-1534,-792,-1553,-791,-1560,-787,-1573,-784,-1581,-780,-1584,-769,-1579,-770,-1570,-773,-1553,-772,-1537,-771,-1529,-775,-1513,-774,-1500,-772,-1487,-769,-1476,-766,-1461,-765,-1461,-761,-1465,-757,-1462,-754,-1449,-752,-1443,-755,-1428,-753,-1416,-751,-1402,-751,-1389,-750,-1375,-747,-1364,-745,-1352,-743,-1344,-744,-1337,-744,-1323,-743,-1309,-745,-1296,-745,-1282,-743,-1269,-744,-1254,-745,-1240,-745,-1226,-745,-1211,-745,-1197,-745,-1187,-742,-1175,-740,-1162,-742,-1150,-741,-1139,-737,-1133,-740,-1129,-744,-1123,-747,-1113,-744,-1101,-748,-1087,-749,-1076,-752,-1061,-751,-1049,-749,-1034,-750,-1020,-751,-1006,-753,-1001,-749,-1008,-745,-1013,-742,-1025,-741,-1031,-737,-1033,-734,-1037,-726,-1029,-728,-1016,-728,-1003,-728,-991,-729,-981,-732,-977,-736,-963,-736,-950,-735,-937,-733,-924,-732,-914,-734,-901,-733,-892,-726,-884,-730,-873,-732,-860,-731,-852,-735,-839,-735,-827,-736,-815,-739,-807,-735,-803,-731,-793,-735,-779,-734,-769,-736,-762,-740,-749,-739,-739,-737,-728,-734,-716,-733,-702,-731,-689,-730,-680,-728,-674,-725,-671,-720,-673,-716,-676,-712,-679,-709,-682,-705,-685,-701,-685,-697,-684,-693,-680,-690,-676,-685,-674,-682,-676,-677,-677,-673,-673,-669,-667,-666,-661,-662,-654,-659,-646,-656,-642,-652,-636,-649,-630,-646,-620,-646,-614,-643,-607,-641,-599,-640,-592,-637,-586,-634,-578,-633,-572,-635,-576,-639,-586,-642,-590,-644,-598,-642,-606,-643,-613,-645,-620,-648,-625,-651,-626,-655,-626,-659,-621,-662,-628,-664,-637,-665,-643,-668,-649,-671,-655,-676,-657,-680,-653,-684,-648,-687,-640,-689,-632,-692,-628,-696,-626,-700,-623,-704,-618,-707,-615,-711,-614,-720,-611,-724,-610,-728,-607,-732,-608,-737,-614,-741,-620,-744,-633,-746,-637,-749,-644,-753,-659,-756,-672,-758,-684,-760,-698,-762,-706,-766,-722,-767,-740,-766,-756,-767,-772,-767,-769,-771,-754,-773,-743,-776,-737,-779,-748,-782,-765,-781,-779,-784,-780,-788,-780,-792,-768,-795,-766,-799,-754,-803,-732,-804,-714,-807,-700,-810,-682,-813,-657,-815,-633,-817,-616,-820,-597,-824,-587,-828,-582,-832,-570,-829,-554,-826,-536,-823,-515,-820,-498,-817,-473,-817,-448,-818,-428,-821,-422,-817,-408,-814,-382,-813,-363,-811,-344,-809,-323,-808,-301,-806,-286,-803,-293,-800,-297,-796,-297,-793,-316,-793,-337,-795,-356,-795,-359,-791,-358,-783,-353,-781,-339,-779,-322,-777,-310,-774,-298,-771,-289,-767,-275,-765,-262,-764,-255,-763,-239,-762,-225,-761,-212,-759,-200,-757,-189,-754,-175,-751,-166,-748,-157,-745,-154,-741,-165,-739,-161,-735,-154,-731,-144,-730,-133,-727,-123,-724,-115,-720,-110,-715,-103,-713,-91,-713,-86,-717,-74,-717,-74,-713,-69,-709,-58,-710,-55,-714,-43,-715,-30,-713,-18,-712,-7,-712,-2,-716,9,-713,19,-711,30,-710,41,-709,52,-706,63,-705,71,-702,77,-699,85,-701,95,-700,103,-705,108,-708,120,-706,124,-702,134,-700,147,-700,151,-704,159,-700,170,-699,182,-699,193,-699,204,-700,215,-701,219,-704,226,-707,237,-705,248,-705,260,-705,271,-705,281,-703,292,-702,300,-699,310,-698,320,-697,328,-694,333,-688,339,-685,349,-687,353,-690,362,-692,372,-692,379,-695,386,-698,397,-695,400,-691,409,-689,420,-686,429,-685,441,-683,449,-681,457,-678,465,-676,474,-677,483,-674,490,-671,499,-671,508,-669,509,-665,518,-662,526,-661,536,-659,545,-658,554,-659,564,-660,572,-662,573,-667,581,-670,587,-673,599,-674,606,-677,614,-680,624,-680,632,-678,641,-674,650,-676,660,-677,669,-679,679,-679,689,-679,697,-690,697,-692,696,-697,686,-699,678,-703,679,-707,691,-707,689,-711,684,-714,679,-719,687,-722,699,-723,710,-721,716,-717,719,-713,725,-710,731,-707,733,-704,739,-699,745,-698,756,-697,766,-696,776,-695,781,-691,784,-687,791,-683,801,-681,809,-679,815,-675,821,-674,828,-672,838,-673,847,-672,857,-671,868,-671,875,-669,880,-662,884,-665,888,-670,897,-671,906,-672,916,-671,926,-672,935,-672,942,-671,950,-672,958,-674,967,-672,978,-672,987,-671,997,-672,1004,-669,1009,-666,1016,-663,1028,-656,1035,-657,1042,-660,1049,-663,1062,-669,1072,-670,1081,-670,1092,-668,1102,-667,1111,-664,1117,-661,1129,-661,1136,-659,1144,-661,1149,-664,1156,-667,1167,-667,1174,-669,1186,-672,1198,-673,1209,-672,1217,-669,1223,-666,1232,-665,1241,-666,1252,-667,1261,-666,1270,-666,1279,-667,1288,-668,1297,-666,1308,-664,1318,-664,1329,-664,1339,-663,1348,-662,1350,-657,1351,-653,1357,-656,1359,-660,1362,-664,1366,-668,1375,-670,1386,-669,1399,-669,1408,-668,1421,-668,1431,-668,1444,-668,1455,-669,1462,-672,1460,-676,1466,-679,1477,-681,1488,-684,1501,-686,1515,-687,1525,-689,1536,-689,1543,-686,1552,-688,1559,-691,1568,-694,1580,-695,1592,-696,1597,-700,1608,-702,1616,-706,1627,-707,1638,-707,1649,-708,1661,-708,1673,-708,1684,-710,1695,-712,1705,-714,1712,-717,1711,-721,1706,-724,1701,-729,1698,-732,1693,-737,1680,-738,1674,-742,1661,-744,1656,-748,1650,-751,1642,-755,1638,-759,1636,-762,1635,-767,1635,-771,1641,-775,1643,-778,1647,-782,1666,-783,1670,-788,1652,-789,1637,-791,1618,-792,1609,-797,1607,-802,1603,-806,1598,-809,1611,-813,1616,-817,1625,-821,1637,-824,1651,-827,1666,-830,1689,-833,1694,-838,1723,-840,1725,-841,1732,-844,1760,-842,1783,-845,1800,-847,-1800,-847]],"x1":[[327,351,328,351,329,354,337,354,346,357,339,352,340,351,339,351,337,350,335,350,335,351,334,352,332,352,329,351,327,351]],"CYP":[[327,351,329,351,332,352,334,352,335,351,335,350,337,350,339,351,340,351,340,350,330,346,325,347,323,351,327,351]],"MAR":[[-22,352,-18,345,-17,339,-14,329,-11,327,-13,323,-26,321,-31,317,-36,316,-37,309,-49,305,-52,300,-61,297,-71,296,-87,288,-87,277,-88,277,-88,271,-94,271,-97,269,-102,269,-105,270,-114,269,-117,261,-120,260,-125,248,-139,237,-142,223,-146,219,-148,215,-170,214,-170,219,-166,222,-163,227,-163,230,-160,237,-154,244,-151,245,-148,251,-148,256,-144,263,-138,266,-131,276,-131,277,-126,280,-117,281,-109,288,-104,291,-96,299,-98,312,-94,320,-93,326,-87,332,-77,337,-69,341,-62,351,-59,358,-52,358,-46,353,-36,354,-26,352,-22,352]],"EGY":[[369,220,329,220,290,220,250,220,250,257,250,292,247,300,250,307,248,311,252,316,265,316,275,313,284,310,289,309,297,312,301,315,310,316,317,314,320,309,322,313,330,310,338,310,343,312,348,298,349,295,346,291,344,283,342,278,339,276,336,280,331,284,324,299,323,298,327,287,333,277,341,261,345,256,348,250,357,239,355,238,355,231,367,222,369,220]],"LBY":[[250,220,250,200,238,200,238,196,198,215,159,234,149,229,141,225,136,230,120,235,116,241,108,246,103,244,99,249,99,254,93,261,97,265,96,271,98,277,97,281,99,290,98,294,95,303,100,305,101,310,99,314,106,318,109,321,114,324,115,331,127,328,131,329,139,327,152,323,157,314,166,312,180,308,191,303,196,305,201,310,198,318,201,322,209,327,215,328,229,326,232,322,236,322,239,320,249,319,252,316,248,311,250,307,247,300,250,292,250,257,250,220]],"ETH":[[478,80,450,50,437,50,428,43,421,42,419,39,412,39,408,43,399,38,396,34,389,35,387,36,384,36,381,36,369,44,362,44,358,48,358,53,353,55,347,66,342,68,341,72,336,77,330,78,333,84,338,84,340,87,340,96,343,106,347,109,348,113,353,121,359,126,363,136,364,144,376,142,379,150,385,145,391,147,393,145,400,145,409,141,412,138,416,135,420,129,424,125,420,121,417,116,417,114,418,111,423,110,426,111,428,109,426,106,429,100,433,95,437,92,469,80,478,80]],"DJI":[[424,125,428,125,431,127,433,124,433,120,427,117,431,115,428,109,426,111,423,110,418,111,417,114,417,116,420,121,424,125]],"x2":[[489,114,489,110,489,100,489,95,485,88,478,80,469,80,437,92,433,95,429,100,426,106,428,109,431,115,435,113,437,109,441,104,446,104,456,107,466,108,475,111,480,112,484,114,489,114]],"UGA":[[339,-10,319,-10,308,-10,304,-11,298,-14,296,-13,296,-6,298,-2,299,6,301,11,305,16,309,18,312,22,308,23,308,35,312,38,319,36,327,38,334,38,340,43,345,36,346,31,350,19,347,12,342,5,339,1,339,-10]],"RWA":[[304,-11,308,-17,308,-23,305,-24,299,-23,296,-29,290,-28,291,-23,293,-22,293,-16,296,-13,298,-14,304,-11]],"BIH":[[186,426,177,430,173,434,169,437,165,440,162,444,157,448,160,452,163,450,165,452,170,452,179,451,186,451,190,449,194,449,191,444,196,440,195,436,192,435,190,434,187,432,186,426]],"MKD":[[224,423,229,420,230,413,228,413,226,411,221,412,217,409,210,408,206,411,205,415,206,419,207,418,208,421,214,422,216,422,219,423,224,423]],"SRB":[[188,459,196,462,202,461,208,457,209,454,215,452,216,448,221,445,225,447,227,446,225,444,227,442,224,440,225,436,230,432,226,429,224,426,225,425,224,423,219,423,216,422,215,423,217,424,218,427,216,427,214,429,213,429,211,431,210,431,208,433,206,432,205,429,203,428,203,429,200,431,196,432,195,434,192,435,195,436,196,440,191,444,194,449,190,449,194,452,191,455,188,459]],"MNE":[[201,426,198,425,197,427,193,422,194,419,192,420,189,423,184,425,186,426,187,432,190,434,192,435,195,434,196,432,200,431,203,429,203,428,201,426]],"x3":[[206,419,205,422,203,423,201,426,203,428,205,429,206,432,208,433,210,431,211,431,213,429,214,429,216,427,218,427,217,424,215,423,216,422,214,422,208,421,207,418,206,419]],"TTO":[[-617,108,-611,109,-609,109,-609,101,-618,100,-620,101,-617,104,-617,108]],"SSD":[[308,35,300,42,297,46,292,44,287,45,284,43,280,44,274,52,272,56,265,59,262,65,258,70,251,75,251,78,246,82,239,86,242,87,245,89,248,98,251,103,258,104,260,101,265,96,268,95,271,96,278,96,280,94,290,94,290,96,295,98,296,101,300,103,308,97,314,98,319,105,324,111,323,117,321,120,327,120,327,122,332,122,331,114,332,107,337,103,338,100,338,95,340,95,340,87,338,84,333,84,330,78,336,77,341,72,342,68,347,66,353,55,346,48,340,43,334,38,327,38,319,36,312,38,308,35]]};
const LANDS=[{"id":"AFG","c2":"AF","n":"Afghanistan","cap":"Kabul","reg":"Asia","sub":"Southern Asia","b":["IRN","PAK","TKM","UZB","TJK","CHN"]},{"id":"AGO","c2":"AO","n":"Angola","cap":"Luanda","reg":"Africa","sub":"Middle Africa","b":["COG","COD","ZMB","NAM"]},{"id":"ALB","c2":"AL","n":"Albania","cap":"Tirana","reg":"Europe","sub":"Southeast Europe","b":["MNE","GRC","MKD","UNK"]},{"id":"AND","c2":"AD","n":"Andorra","cap":"Andorra la Vella","reg":"Europe","sub":"Southern Europe","b":["FRA","ESP"]},{"id":"ARE","c2":"AE","n":"United Arab Emirates","cap":"Abu Dhabi","reg":"Asia","sub":"Western Asia","b":["OMN","SAU"]},{"id":"ARG","c2":"AR","n":"Argentina","cap":"Buenos Aires","reg":"Americas","sub":"South America","b":["BOL","BRA","CHL","PRY","URY"]},{"id":"ARM","c2":"AM","n":"Armenia","cap":"Yerevan","reg":"Asia","sub":"Western Asia","b":["AZE","GEO","IRN","TUR"]},{"id":"AUS","c2":"AU","n":"Australia","cap":"Canberra","reg":"Oceania","sub":"Australia and New Zealand","b":[]},{"id":"AUT","c2":"AT","n":"Austria","cap":"Vienna","reg":"Europe","sub":"Central Europe","b":["CZE","DEU","HUN","ITA","LIE","SVK","SVN","CHE"]},{"id":"AZE","c2":"AZ","n":"Azerbaijan","cap":"Baku","reg":"Asia","sub":"Western Asia","b":["ARM","GEO","IRN","RUS","TUR"]},{"id":"BDI","c2":"BI","n":"Burundi","cap":"Gitega","reg":"Africa","sub":"Eastern Africa","b":["COD","RWA","TZA"]},{"id":"BEL","c2":"BE","n":"Belgium","cap":"Brussels","reg":"Europe","sub":"Western Europe","b":["FRA","DEU","LUX","NLD"]},{"id":"BEN","c2":"BJ","n":"Benin","cap":"Porto-Novo","reg":"Africa","sub":"Western Africa","b":["BFA","NER","NGA","TGO"]},{"id":"BFA","c2":"BF","n":"Burkina Faso","cap":"Ouagadougou","reg":"Africa","sub":"Western Africa","b":["BEN","CIV","GHA","MLI","NER","TGO"]},{"id":"BGD","c2":"BD","n":"Bangladesh","cap":"Dhaka","reg":"Asia","sub":"Southern Asia","b":["MMR","IND"]},{"id":"BGR","c2":"BG","n":"Bulgaria","cap":"Sofia","reg":"Europe","sub":"Southeast Europe","b":["GRC","MKD","ROU","SRB","TUR"]},{"id":"BHS","c2":"BS","n":"Bahamas","cap":"Nassau","reg":"Americas","sub":"Caribbean","b":[]},{"id":"BIH","c2":"BA","n":"Bosnia and Herzegovina","cap":"Sarajevo","reg":"Europe","sub":"Southeast Europe","b":["HRV","MNE","SRB"]},{"id":"BLR","c2":"BY","n":"Belarus","cap":"Minsk","reg":"Europe","sub":"Eastern Europe","b":["LVA","LTU","POL","RUS","UKR"]},{"id":"BLZ","c2":"BZ","n":"Belize","cap":"Belmopan","reg":"Americas","sub":"Central America","b":["GTM","MEX"]},{"id":"BOL","c2":"BO","n":"Bolivia","cap":"","reg":"Americas","sub":"South America","b":["ARG","BRA","CHL","PRY","PER"]},{"id":"BRA","c2":"BR","n":"Brazil","cap":"Brasília","reg":"Americas","sub":"South America","b":["ARG","BOL","COL","GUF","GUY","PRY","PER","SUR","URY","VEN"]},{"id":"BRB","c2":"BB","n":"Barbados","cap":"Bridgetown","reg":"Americas","sub":"Caribbean","b":[]},{"id":"BRN","c2":"BN","n":"Brunei","cap":"Bandar Seri Begawan","reg":"Asia","sub":"South-Eastern Asia","b":["MYS"]},{"id":"BTN","c2":"BT","n":"Bhutan","cap":"Thimphu","reg":"Asia","sub":"Southern Asia","b":["CHN","IND"]},{"id":"BWA","c2":"BW","n":"Botswana","cap":"Gaborone","reg":"Africa","sub":"Southern Africa","b":["NAM","ZAF","ZMB","ZWE"]},{"id":"CAF","c2":"CF","n":"Central African Republic","cap":"Bangui","reg":"Africa","sub":"Middle Africa","b":["CMR","TCD","COD","COG","SSD","SDN"]},{"id":"CAN","c2":"CA","n":"Canada","cap":"Ottawa","reg":"Americas","sub":"North America","b":["USA"]},{"id":"CHE","c2":"CH","n":"Switzerland","cap":"Bern","reg":"Europe","sub":"Western Europe","b":["AUT","FRA","ITA","LIE","DEU"]},{"id":"CHL","c2":"CL","n":"Chile","cap":"Santiago","reg":"Americas","sub":"South America","b":["ARG","BOL","PER"]},{"id":"CHN","c2":"CN","n":"China","cap":"Beijing","reg":"Asia","sub":"Eastern Asia","b":["AFG","BTN","MMR","HKG","IND","KAZ","NPL","PRK","KGZ","LAO","MAC","MNG","PAK","RUS","TJK","VNM"]},{"id":"CIV","c2":"CI","n":"Ivory Coast","cap":"Yamoussoukro","reg":"Africa","sub":"Western Africa","b":["BFA","GHA","GIN","LBR","MLI"]},{"id":"CMR","c2":"CM","n":"Cameroon","cap":"Yaoundé","reg":"Africa","sub":"Middle Africa","b":["CAF","TCD","COG","GNQ","GAB","NGA"]},{"id":"COD","c2":"CD","n":"DR Congo","cap":"Kinshasa","reg":"Africa","sub":"Middle Africa","b":["AGO","BDI","CAF","COG","RWA","SSD","TZA","UGA","ZMB"]},{"id":"COG","c2":"CG","n":"Republic of the Congo","cap":"Brazzaville","reg":"Africa","sub":"Middle Africa","b":["AGO","CMR","CAF","COD","GAB"]},{"id":"COL","c2":"CO","n":"Colombia","cap":"Bogotá","reg":"Americas","sub":"South America","b":["BRA","ECU","PAN","PER","VEN"]},{"id":"CRI","c2":"CR","n":"Costa Rica","cap":"San José","reg":"Americas","sub":"Central America","b":["NIC","PAN"]},{"id":"CUB","c2":"CU","n":"Cuba","cap":"Havana","reg":"Americas","sub":"Caribbean","b":[]},{"id":"CYP","c2":"CY","n":"Cyprus","cap":"Nicosia","reg":"Europe","sub":"Southern Europe","b":[]},{"id":"CZE","c2":"CZ","n":"Czechia","cap":"Prague","reg":"Europe","sub":"Central Europe","b":["AUT","DEU","POL","SVK"]},{"id":"DEU","c2":"DE","n":"Germany","cap":"Berlin","reg":"Europe","sub":"Western Europe","b":["AUT","BEL","CZE","DNK","FRA","LUX","NLD","POL","CHE"]},{"id":"DJI","c2":"DJ","n":"Djibouti","cap":"Djibouti","reg":"Africa","sub":"Eastern Africa","b":["ERI","ETH","SOM"]},{"id":"DNK","c2":"DK","n":"Denmark","cap":"Copenhagen","reg":"Europe","sub":"Northern Europe","b":["DEU"]},{"id":"DOM","c2":"DO","n":"Dominican Republic","cap":"Santo Domingo","reg":"Americas","sub":"Caribbean","b":["HTI"]},{"id":"DZA","c2":"DZ","n":"Algeria","cap":"Algiers","reg":"Africa","sub":"Northern Africa","b":["TUN","LBY","NER","ESH","MRT","MLI","MAR"]},{"id":"ECU","c2":"EC","n":"Ecuador","cap":"Quito","reg":"Americas","sub":"South America","b":["COL","PER"]},{"id":"EGY","c2":"EG","n":"Egypt","cap":"Cairo","reg":"Africa","sub":"Northern Africa","b":["ISR","LBY","PSE","SDN"]},{"id":"ERI","c2":"ER","n":"Eritrea","cap":"Asmara","reg":"Africa","sub":"Eastern Africa","b":["DJI","ETH","SDN"]},{"id":"ESP","c2":"ES","n":"Spain","cap":"Madrid","reg":"Europe","sub":"Southern Europe","b":["AND","FRA","GIB","PRT","MAR"]},{"id":"EST","c2":"EE","n":"Estonia","cap":"Tallinn","reg":"Europe","sub":"Northern Europe","b":["LVA","RUS"]},{"id":"ETH","c2":"ET","n":"Ethiopia","cap":"Addis Ababa","reg":"Africa","sub":"Eastern Africa","b":["DJI","ERI","KEN","SOM","SSD","SDN"]},{"id":"FIN","c2":"FI","n":"Finland","cap":"Helsinki","reg":"Europe","sub":"Northern Europe","b":["NOR","SWE","RUS"]},{"id":"FJI","c2":"FJ","n":"Fiji","cap":"Suva","reg":"Oceania","sub":"Melanesia","b":[]},{"id":"FRA","c2":"FR","n":"France","cap":"Paris","reg":"Europe","sub":"Western Europe","b":["AND","BEL","DEU","ITA","LUX","MCO","ESP","CHE"]},{"id":"GAB","c2":"GA","n":"Gabon","cap":"Libreville","reg":"Africa","sub":"Middle Africa","b":["CMR","COG","GNQ"]},{"id":"GBR","c2":"GB","n":"United Kingdom","cap":"London","reg":"Europe","sub":"Northern Europe","b":["IRL"]},{"id":"GEO","c2":"GE","n":"Georgia","cap":"Tbilisi","reg":"Asia","sub":"Western Asia","b":["ARM","AZE","RUS","TUR"]},{"id":"GHA","c2":"GH","n":"Ghana","cap":"Accra","reg":"Africa","sub":"Western Africa","b":["BFA","CIV","TGO"]},{"id":"GIN","c2":"GN","n":"Guinea","cap":"Conakry","reg":"Africa","sub":"Western Africa","b":["CIV","GNB","LBR","MLI","SEN","SLE"]},{"id":"GMB","c2":"GM","n":"Gambia","cap":"Banjul","reg":"Africa","sub":"Western Africa","b":["SEN"]},{"id":"GNB","c2":"GW","n":"Guinea-Bissau","cap":"Bissau","reg":"Africa","sub":"Western Africa","b":["GIN","SEN"]},{"id":"GNQ","c2":"GQ","n":"Equatorial Guinea","cap":"Malabo","reg":"Africa","sub":"Middle Africa","b":["CMR","GAB"]},{"id":"GRC","c2":"GR","n":"Greece","cap":"Athens","reg":"Europe","sub":"Southern Europe","b":["ALB","BGR","TUR","MKD"]},{"id":"GTM","c2":"GT","n":"Guatemala","cap":"Guatemala City","reg":"Americas","sub":"Central America","b":["BLZ","SLV","HND","MEX"]},{"id":"GUY","c2":"GY","n":"Guyana","cap":"Georgetown","reg":"Americas","sub":"South America","b":["BRA","SUR","VEN"]},{"id":"HND","c2":"HN","n":"Honduras","cap":"Tegucigalpa","reg":"Americas","sub":"Central America","b":["GTM","SLV","NIC"]},{"id":"HRV","c2":"HR","n":"Croatia","cap":"Zagreb","reg":"Europe","sub":"Southeast Europe","b":["BIH","HUN","MNE","SRB","SVN"]},{"id":"HTI","c2":"HT","n":"Haiti","cap":"Port-au-Prince","reg":"Americas","sub":"Caribbean","b":["DOM"]},{"id":"HUN","c2":"HU","n":"Hungary","cap":"Budapest","reg":"Europe","sub":"Central Europe","b":["AUT","HRV","ROU","SRB","SVK","SVN","UKR"]},{"id":"IDN","c2":"ID","n":"Indonesia","cap":"Jakarta","reg":"Asia","sub":"South-Eastern Asia","b":["TLS","MYS","PNG"]},{"id":"IND","c2":"IN","n":"India","cap":"New Delhi","reg":"Asia","sub":"Southern Asia","b":["BGD","BTN","MMR","CHN","NPL","PAK"]},{"id":"IRL","c2":"IE","n":"Ireland","cap":"Dublin","reg":"Europe","sub":"Northern Europe","b":["GBR"]},{"id":"IRN","c2":"IR","n":"Iran","cap":"Tehran","reg":"Asia","sub":"Southern Asia","b":["AFG","ARM","AZE","IRQ","PAK","TUR","TKM"]},{"id":"IRQ","c2":"IQ","n":"Iraq","cap":"Baghdad","reg":"Asia","sub":"Western Asia","b":["IRN","JOR","KWT","SAU","SYR","TUR"]},{"id":"ISL","c2":"IS","n":"Iceland","cap":"Reykjavik","reg":"Europe","sub":"Northern Europe","b":[]},{"id":"ISR","c2":"IL","n":"Israel","cap":"","reg":"Asia","sub":"Western Asia","b":["EGY","JOR","LBN","PSE","SYR"]},{"id":"ITA","c2":"IT","n":"Italy","cap":"Rome","reg":"Europe","sub":"Southern Europe","b":["AUT","FRA","SMR","SVN","CHE","VAT"]},{"id":"JAM","c2":"JM","n":"Jamaica","cap":"Kingston","reg":"Americas","sub":"Caribbean","b":[]},{"id":"JOR","c2":"JO","n":"Jordan","cap":"Amman","reg":"Asia","sub":"Western Asia","b":["IRQ","ISR","PSE","SAU","SYR"]},{"id":"JPN","c2":"JP","n":"Japan","cap":"Tokyo","reg":"Asia","sub":"Eastern Asia","b":[]},{"id":"KAZ","c2":"KZ","n":"Kazakhstan","cap":"Astana","reg":"Asia","sub":"Central Asia","b":["CHN","KGZ","RUS","TKM","UZB"]},{"id":"KEN","c2":"KE","n":"Kenya","cap":"Nairobi","reg":"Africa","sub":"Eastern Africa","b":["ETH","SOM","SSD","TZA","UGA"]},{"id":"KGZ","c2":"KG","n":"Kyrgyzstan","cap":"Bishkek","reg":"Asia","sub":"Central Asia","b":["CHN","KAZ","TJK","UZB"]},{"id":"KHM","c2":"KH","n":"Cambodia","cap":"Phnom Penh","reg":"Asia","sub":"South-Eastern Asia","b":["LAO","THA","VNM"]},{"id":"KOR","c2":"KR","n":"South Korea","cap":"Seoul","reg":"Asia","sub":"Eastern Asia","b":["PRK"]},{"id":"KWT","c2":"KW","n":"Kuwait","cap":"Kuwait City","reg":"Asia","sub":"Western Asia","b":["IRQ","SAU"]},{"id":"LAO","c2":"LA","n":"Laos","cap":"Vientiane","reg":"Asia","sub":"South-Eastern Asia","b":["MMR","KHM","CHN","THA","VNM"]},{"id":"LBN","c2":"LB","n":"Lebanon","cap":"Beirut","reg":"Asia","sub":"Western Asia","b":["ISR","SYR"]},{"id":"LBR","c2":"LR","n":"Liberia","cap":"Monrovia","reg":"Africa","sub":"Western Africa","b":["GIN","CIV","SLE"]},{"id":"LBY","c2":"LY","n":"Libya","cap":"Tripoli","reg":"Africa","sub":"Northern Africa","b":["DZA","TCD","EGY","NER","SDN","TUN"]},{"id":"LKA","c2":"LK","n":"Sri Lanka","cap":"Colombo","reg":"Asia","sub":"Southern Asia","b":["IND"]},{"id":"LSO","c2":"LS","n":"Lesotho","cap":"Maseru","reg":"Africa","sub":"Southern Africa","b":["ZAF"]},{"id":"LTU","c2":"LT","n":"Lithuania","cap":"Vilnius","reg":"Europe","sub":"Northern Europe","b":["BLR","LVA","POL","RUS"]},{"id":"LUX","c2":"LU","n":"Luxembourg","cap":"Luxembourg","reg":"Europe","sub":"Western Europe","b":["BEL","FRA","DEU"]},{"id":"LVA","c2":"LV","n":"Latvia","cap":"Riga","reg":"Europe","sub":"Northern Europe","b":["BLR","EST","LTU","RUS"]},{"id":"MAR","c2":"MA","n":"Morocco","cap":"Rabat","reg":"Africa","sub":"Northern Africa","b":["DZA","ESH","ESP"]},{"id":"MCO","c2":"MC","n":"Monaco","cap":"Monaco","reg":"Europe","sub":"Western Europe","b":["FRA"]},{"id":"MDA","c2":"MD","n":"Moldova","cap":"Chișinău","reg":"Europe","sub":"Eastern Europe","b":["ROU","UKR"]},{"id":"MDG","c2":"MG","n":"Madagascar","cap":"Antananarivo","reg":"Africa","sub":"Eastern Africa","b":[]},{"id":"MDV","c2":"MV","n":"Maldives","cap":"Malé","reg":"Asia","sub":"Southern Asia","b":[]},{"id":"MEX","c2":"MX","n":"Mexico","cap":"Mexico City","reg":"Americas","sub":"North America","b":["BLZ","GTM","USA"]},{"id":"MKD","c2":"MK","n":"North Macedonia","cap":"Skopje","reg":"Europe","sub":"Southeast Europe","b":["ALB","BGR","GRC","UNK","SRB"]},{"id":"MLI","c2":"ML","n":"Mali","cap":"Bamako","reg":"Africa","sub":"Western Africa","b":["DZA","BFA","GIN","CIV","MRT","NER","SEN"]},{"id":"MLT","c2":"MT","n":"Malta","cap":"Valletta","reg":"Europe","sub":"Southern Europe","b":[]},{"id":"MMR","c2":"MM","n":"Myanmar","cap":"Naypyidaw","reg":"Asia","sub":"South-Eastern Asia","b":["BGD","CHN","IND","LAO","THA"]},{"id":"MNE","c2":"ME","n":"Montenegro","cap":"Podgorica","reg":"Europe","sub":"Southeast Europe","b":["ALB","BIH","HRV","UNK","SRB"]},{"id":"MNG","c2":"MN","n":"Mongolia","cap":"Ulan Bator","reg":"Asia","sub":"Eastern Asia","b":["CHN","RUS"]},{"id":"MOZ","c2":"MZ","n":"Mozambique","cap":"Maputo","reg":"Africa","sub":"Eastern Africa","b":["MWI","ZAF","SWZ","TZA","ZMB","ZWE"]},{"id":"MRT","c2":"MR","n":"Mauritania","cap":"Nouakchott","reg":"Africa","sub":"Western Africa","b":["DZA","MLI","SEN","ESH"]},{"id":"MUS","c2":"MU","n":"Mauritius","cap":"Port Louis","reg":"Africa","sub":"Eastern Africa","b":[]},{"id":"MWI","c2":"MW","n":"Malawi","cap":"Lilongwe","reg":"Africa","sub":"Eastern Africa","b":["MOZ","TZA","ZMB"]},{"id":"MYS","c2":"MY","n":"Malaysia","cap":"Kuala Lumpur","reg":"Asia","sub":"South-Eastern Asia","b":["BRN","IDN","THA"]},{"id":"NAM","c2":"NA","n":"Namibia","cap":"Windhoek","reg":"Africa","sub":"Southern Africa","b":["AGO","BWA","ZAF","ZMB"]},{"id":"NER","c2":"NE","n":"Niger","cap":"Niamey","reg":"Africa","sub":"Western Africa","b":["DZA","BEN","BFA","TCD","LBY","MLI","NGA"]},{"id":"NGA","c2":"NG","n":"Nigeria","cap":"Abuja","reg":"Africa","sub":"Western Africa","b":["BEN","CMR","TCD","NER"]},{"id":"NIC","c2":"NI","n":"Nicaragua","cap":"Managua","reg":"Americas","sub":"Central America","b":["CRI","HND"]},{"id":"NLD","c2":"NL","n":"Netherlands","cap":"Amsterdam","reg":"Europe","sub":"Western Europe","b":["BEL","DEU"]},{"id":"NOR","c2":"NO","n":"Norway","cap":"Oslo","reg":"Europe","sub":"Northern Europe","b":["FIN","SWE","RUS"]},{"id":"NPL","c2":"NP","n":"Nepal","cap":"Kathmandu","reg":"Asia","sub":"Southern Asia","b":["CHN","IND"]},{"id":"NZL","c2":"NZ","n":"New Zealand","cap":"Wellington","reg":"Oceania","sub":"Australia and New Zealand","b":[]},{"id":"OMN","c2":"OM","n":"Oman","cap":"Muscat","reg":"Asia","sub":"Western Asia","b":["SAU","ARE","YEM"]},{"id":"PAK","c2":"PK","n":"Pakistan","cap":"Islamabad","reg":"Asia","sub":"Southern Asia","b":["AFG","CHN","IND","IRN"]},{"id":"PAN","c2":"PA","n":"Panama","cap":"Panama City","reg":"Americas","sub":"Central America","b":["COL","CRI"]},{"id":"PER","c2":"PE","n":"Peru","cap":"Lima","reg":"Americas","sub":"South America","b":["BOL","BRA","CHL","COL","ECU"]},{"id":"PHL","c2":"PH","n":"Philippines","cap":"Manila","reg":"Asia","sub":"South-Eastern Asia","b":[]},{"id":"PNG","c2":"PG","n":"Papua New Guinea","cap":"Port Moresby","reg":"Oceania","sub":"Melanesia","b":["IDN"]},{"id":"POL","c2":"PL","n":"Poland","cap":"Warsaw","reg":"Europe","sub":"Central Europe","b":["BLR","CZE","DEU","LTU","RUS","SVK","UKR"]},{"id":"PRK","c2":"KP","n":"North Korea","cap":"Pyongyang","reg":"Asia","sub":"Eastern Asia","b":["CHN","KOR","RUS"]},{"id":"PRT","c2":"PT","n":"Portugal","cap":"Lisbon","reg":"Europe","sub":"Southern Europe","b":["ESP"]},{"id":"PRY","c2":"PY","n":"Paraguay","cap":"Asunción","reg":"Americas","sub":"South America","b":["ARG","BOL","BRA"]},{"id":"QAT","c2":"QA","n":"Qatar","cap":"Doha","reg":"Asia","sub":"Western Asia","b":["SAU"]},{"id":"ROU","c2":"RO","n":"Romania","cap":"Bucharest","reg":"Europe","sub":"Southeast Europe","b":["BGR","HUN","MDA","SRB","UKR"]},{"id":"RUS","c2":"RU","n":"Russia","cap":"Moscow","reg":"Europe","sub":"Eastern Europe","b":["AZE","BLR","CHN","EST","FIN","GEO","KAZ","PRK","LVA","LTU","MNG","NOR","POL","UKR"]},{"id":"RWA","c2":"RW","n":"Rwanda","cap":"Kigali","reg":"Africa","sub":"Eastern Africa","b":["BDI","COD","TZA","UGA"]},{"id":"SAU","c2":"SA","n":"Saudi Arabia","cap":"Riyadh","reg":"Asia","sub":"Western Asia","b":["IRQ","JOR","KWT","OMN","QAT","ARE","YEM"]},{"id":"SDN","c2":"SD","n":"Sudan","cap":"Khartoum","reg":"Africa","sub":"Northern Africa","b":["CAF","TCD","EGY","ERI","ETH","LBY","SSD"]},{"id":"SEN","c2":"SN","n":"Senegal","cap":"Dakar","reg":"Africa","sub":"Western Africa","b":["GMB","GIN","GNB","MLI","MRT"]},{"id":"SGP","c2":"SG","n":"Singapore","cap":"Singapore","reg":"Asia","sub":"South-Eastern Asia","b":[]},{"id":"SLB","c2":"SB","n":"Solomon Islands","cap":"Honiara","reg":"Oceania","sub":"Melanesia","b":[]},{"id":"SLE","c2":"SL","n":"Sierra Leone","cap":"Freetown","reg":"Africa","sub":"Western Africa","b":["GIN","LBR"]},{"id":"SLV","c2":"SV","n":"El Salvador","cap":"San Salvador","reg":"Americas","sub":"Central America","b":["GTM","HND"]},{"id":"SOM","c2":"SO","n":"Somalia","cap":"Mogadishu","reg":"Africa","sub":"Eastern Africa","b":["DJI","ETH","KEN"]},{"id":"SRB","c2":"RS","n":"Serbia","cap":"Belgrade","reg":"Europe","sub":"Southeast Europe","b":["BIH","BGR","HRV","HUN","UNK","MKD","MNE","ROU"]},{"id":"SSD","c2":"SS","n":"South Sudan","cap":"Juba","reg":"Africa","sub":"Middle Africa","b":["CAF","COD","ETH","KEN","SDN","UGA"]},{"id":"SUR","c2":"SR","n":"Suriname","cap":"Paramaribo","reg":"Americas","sub":"South America","b":["BRA","GUF","GUY"]},{"id":"SVK","c2":"SK","n":"Slovakia","cap":"Bratislava","reg":"Europe","sub":"Central Europe","b":["AUT","CZE","HUN","POL","UKR"]},{"id":"SVN","c2":"SI","n":"Slovenia","cap":"Ljubljana","reg":"Europe","sub":"Central Europe","b":["AUT","HRV","ITA","HUN"]},{"id":"SWE","c2":"SE","n":"Sweden","cap":"Stockholm","reg":"Europe","sub":"Northern Europe","b":["FIN","NOR"]},{"id":"SWZ","c2":"SZ","n":"Eswatini","cap":"Lobamba","reg":"Africa","sub":"Southern Africa","b":["MOZ","ZAF"]},{"id":"SYR","c2":"SY","n":"Syria","cap":"Damascus","reg":"Asia","sub":"Western Asia","b":["IRQ","ISR","JOR","LBN","TUR"]},{"id":"TCD","c2":"TD","n":"Chad","cap":"N'Djamena","reg":"Africa","sub":"Middle Africa","b":["CMR","CAF","LBY","NER","NGA","SDN"]},{"id":"TGO","c2":"TG","n":"Togo","cap":"Lomé","reg":"Africa","sub":"Western Africa","b":["BEN","BFA","GHA"]},{"id":"THA","c2":"TH","n":"Thailand","cap":"Bangkok","reg":"Asia","sub":"South-Eastern Asia","b":["MMR","KHM","LAO","MYS"]},{"id":"TJK","c2":"TJ","n":"Tajikistan","cap":"Dushanbe","reg":"Asia","sub":"Central Asia","b":["AFG","CHN","KGZ","UZB"]},{"id":"TKM","c2":"TM","n":"Turkmenistan","cap":"Ashgabat","reg":"Asia","sub":"Central Asia","b":["AFG","IRN","KAZ","UZB"]},{"id":"TLS","c2":"TL","n":"Timor-Leste","cap":"Dili","reg":"Asia","sub":"South-Eastern Asia","b":["IDN"]},{"id":"TTO","c2":"TT","n":"Trinidad and Tobago","cap":"Port of Spain","reg":"Americas","sub":"Caribbean","b":[]},{"id":"TUN","c2":"TN","n":"Tunisia","cap":"Tunis","reg":"Africa","sub":"Northern Africa","b":["DZA","LBY"]},{"id":"TUR","c2":"TR","n":"Turkey","cap":"Ankara","reg":"Asia","sub":"Western Asia","b":["ARM","AZE","BGR","GEO","GRC","IRN","IRQ","SYR"]},{"id":"TZA","c2":"TZ","n":"Tanzania","cap":"Dodoma","reg":"Africa","sub":"Eastern Africa","b":["BDI","COD","KEN","MWI","MOZ","RWA","UGA","ZMB"]},{"id":"UGA","c2":"UG","n":"Uganda","cap":"Kampala","reg":"Africa","sub":"Eastern Africa","b":["COD","KEN","RWA","SSD","TZA"]},{"id":"UKR","c2":"UA","n":"Ukraine","cap":"Kyiv","reg":"Europe","sub":"Eastern Europe","b":["BLR","HUN","MDA","POL","ROU","RUS","SVK"]},{"id":"URY","c2":"UY","n":"Uruguay","cap":"Montevideo","reg":"Americas","sub":"South America","b":["ARG","BRA"]},{"id":"USA","c2":"US","n":"United States","cap":"Washington D.C.","reg":"Americas","sub":"North America","b":["CAN","MEX"]},{"id":"UZB","c2":"UZ","n":"Uzbekistan","cap":"Tashkent","reg":"Asia","sub":"Central Asia","b":["AFG","KAZ","KGZ","TJK","TKM"]},{"id":"VAT","c2":"VA","n":"Vatican City","cap":"Vatican City","reg":"Europe","sub":"Southern Europe","b":["ITA"]},{"id":"VEN","c2":"VE","n":"Venezuela","cap":"Caracas","reg":"Americas","sub":"South America","b":["BRA","COL","GUY"]},{"id":"VNM","c2":"VN","n":"Vietnam","cap":"Hanoi","reg":"Asia","sub":"South-Eastern Asia","b":["KHM","CHN","LAO"]},{"id":"VUT","c2":"VU","n":"Vanuatu","cap":"Port Vila","reg":"Oceania","sub":"Melanesia","b":[]},{"id":"YEM","c2":"YE","n":"Yemen","cap":"Sana'a","reg":"Asia","sub":"Western Asia","b":["OMN","SAU"]},{"id":"ZAF","c2":"ZA","n":"South Africa","cap":"","reg":"Africa","sub":"Southern Africa","b":["BWA","LSO","MOZ","NAM","SWZ","ZWE"]},{"id":"ZMB","c2":"ZM","n":"Zambia","cap":"Lusaka","reg":"Africa","sub":"Eastern Africa","b":["AGO","BWA","COD","MWI","MOZ","NAM","TZA","ZWE"]},{"id":"ZWE","c2":"ZW","n":"Zimbabwe","cap":"Harare","reg":"Africa","sub":"Eastern Africa","b":["BWA","MOZ","ZAF","ZMB"]}];

/* ---------- helpers ---------- */
const rnd=n=>Math.floor(Math.random()*n), pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const noBr=t=>t.replace(/ \([^)]*\)$/,'');
const plain=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,'and').replace(/^the /,'').replace(/[^a-z0-9]/g,'');
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const store={get(k,d){try{const v=localStorage.getItem('fullmarks-'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('fullmarks-'+k,JSON.stringify(v))}catch(e){}}};

/* questions already used on this device are skipped until the pool runs low */
let seen=store.get('seen',[]);
const fresh=(list,key)=>{const s=new Map(seen.map((k,i)=>[k,i]));const a=[],b=[];for(const x of shuffle(list))(s.has(key(x))?b:a).push(x);return a.concat(b.sort((x,y)=>s.get(key(x))-s.get(key(y))))}; /* unused first, then longest ago */
const markSeen=k=>{seen.push(k);if(seen.length>15000)seen=seen.slice(-12000);store.set('seen',seen)};

/* ---------- network ---------- */
async function getJSON(url,ms=9000){
  const c=new AbortController(),t=setTimeout(()=>c.abort(),ms);
  try{const r=await fetch(url,{signal:c.signal,cache:'no-store'});if(!r.ok)throw new Error('HTTP '+r.status);return await r.json()}finally{clearTimeout(t)}
}
let jp=0;
function jsonp(url,ms=9000){return new Promise((res,rej)=>{
  const n='__fm'+(++jp),s=document.createElement('script');
  const end=(f,v)=>{clearTimeout(t);window[n]=()=>{};s.remove();f(v)};
  const t=setTimeout(()=>end(rej,new Error('timeout')),ms);
  window[n]=d=>end(res,d);s.onerror=()=>end(rej,new Error('network'));
  s.src=url+(url.includes('?')?'&':'?')+'callback='+n;document.head.appendChild(s)})}
const WAPI='https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*';
async function wikiRun(params){
  const pages={},alias={};let cont={};
  for(let i=0;i<5;i++){
    const d=await getJSON(WAPI+'&'+new URLSearchParams({...params,...cont}));
    const q=d.query||{};
    for(const r of [...(q.normalized||[]),...(q.redirects||[])])alias[r.from]=r.to;
    for(const p of q.pages||[]){if(p.missing||p.invalid)continue;const o=pages[p.title]||(pages[p.title]={});for(const k in p)if(p[k]!==undefined)o[k]=p[k]}
    if(!d.continue)break;cont=d.continue;
  }
  return{pages,alias};
}
async function wiki(titles,props){
  const out={};
  const base={redirects:1,prop:props.join('|')};
  if(props.includes('extracts'))Object.assign(base,{exintro:1,explaintext:1,exlimit:20});
  if(props.includes('pageimages'))Object.assign(base,{piprop:'thumbnail',pithumbsize:640,pilimit:50});
  if(props.includes('coordinates'))base.colimit=50;
  if(props.includes('pageviews'))base.pvipdays=30;
  const jobs=[];
  for(let i=0;i<titles.length;i+=20){const part=titles.slice(i,i+20);
    jobs.push(wikiRun({...base,titles:part.join('|')}).then(({pages,alias})=>{
      for(const t of part){let k=t;for(let j=0;j<3&&alias[k];j++)k=alias[k];if(pages[k])out[t]={...pages[k],label:noBr(t)}}}))}
  await Promise.allSettled(jobs);
  return out;
}
const wlink=t=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_'));
const wsrc=t=>({name:'Wikipedia: '+t,url:wlink(t)});

/* ---------- turning articles into questions ---------- */
const GRIM=/\b(kill|murder|massacre|bomb|attack|terror|suicid|execut|assassin|shot dead|shoot|gunm|crash|genocid|rape|slaughter|hanged|casualt|explo[ds]|explosion|earthquake|holocaust|nazi|hostage|riot|sexual|abus|slave|lynch|behead|disaster|dies|died|dead|death|fatal|victim|war crime|sinks|drown|cancer|overdose|coup|invad|invasion|injur|tsunami|famine|plague|pandemic|shipwreck|torture|prison|troops|army|siege)/i;
function clean(t){
  t=t.replace(/\s+/g,' ');for(let i=0;i<4;i++)t=t.replace(/\s*\([^()]*\)/g,'');
  return t.replace(/\s*\[[^\]]*\]/g,'').replace(/ ([,.;:])/g,'$1').replace(/\s*[—–]\s+/g,', ').trim();
}
function sentences(t){
  const raw=clean(t).split(/(?<=[.!?]["”']?)\s+(?=[A-Z0-9"“'])/),out=[];
  for(const s of raw){const p=out[out.length-1];
    if(p&&/(?:\b(?:[A-Z]|St|Dr|Mr|Mrs|Ms|Jr|Sr|No|vs|Mt|Lt|Col|Gen|Prof|Inc|Ltd|c|ca)\.|\b[A-Z]\.[A-Z]\.)$/.test(p))out[out.length-1]=p+' '+s;else out.push(s)}
  return out;
}
const SMALL=new Set('the and for with from that this into over a an of in on at to by is are de la le du st dr mr mrs film novel game show series'.split(' '));
function redact(text,title){
  const words=title.split(/[\s\-–:,.!]+/).map(w=>w.replace(/['’]s$/,'').replace(/[^\p{L}\p{N}]/gu,'')).filter(w=>w&&!SMALL.has(w.toLowerCase()));
  let t=text;
  const full=noBr(title);
  t=t.replace(new RegExp(reEsc(full)+"(?:['’]?s)?",'giu'),'_____');
  for(const w of words){
    const stem=w.length>4?w.replace(/(ies|es|s|y|e)$/i,''):w;
    const tail=w.length>4?'[\\p{L}]*':"(?:s)?";
    t=t.replace(new RegExp('(?<![\\p{L}\\p{N}])'+reEsc(stem)+tail+"(?:['’]s)?(?![\\p{L}\\p{N}])",'giu'),'_____');
  }
  return t.replace(/_____(?:[\s\-–,]+_____)+/g,'_____').replace(/\b(an?|the) _____/gi,'_____');
}
function clue(p,title,hard){
  const ss=sentences(p.extract||'').filter(s=>s.length>30&&!GRIM.test(s));
  if(!ss.length)return null;
  let i=hard&&ss.length>2?rnd(Math.min(3,ss.length)):0,t=ss[i];
  while(t.length<110&&ss[i+1]&&(t+ss[i+1]).length<300)t+=' '+ss[++i];
  if(t.length>330){const cut=t.slice(0,310);t=cut.slice(0,cut.lastIndexOf(' ')).replace(/[,;:]$/,'')+'…'}
  t=redact(t,title);
  if((t.match(/_____/g)||[]).length>5||t.replace(/_____/g,'').length<60)return null;
  return cap(t);
}
const NOW=new Date().getFullYear();
function yearOpts(y){
  const span=y>1950?[2,3,4,5,7,9,12]:y>1800?[4,7,10,15,20,28]:[15,25,40,60,90];
  const s=new Set([y]);let g=0;while(s.size<4&&g++<80){const v=y+pick(span)*(rnd(2)?1:-1);if(v<=NOW)s.add(v)}
  return[...s].sort((a,b)=>a-b);
}
function cloze(p,title){
  const ok=[];
  for(const s of sentences(p.extract||'')){
    if(s.length<45||s.length>230||GRIM.test(s))continue;
    const m=[...s.matchAll(/(?<![\d,.$£€–\-])(1[0-9]{3}|20[0-2][0-9])(?![\d–\-%]|,\d|\.\d| (?:people|metres|feet|miles|km|tonnes|ft|kg|m\b))/g)];
    if(m.length!==1||(s.match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g)||[]).length!==1)continue;
    if(!/\b(in|on|since|by|of|the|until|from|January|February|March|April|May|June|July|August|September|October|November|December|early|late|mid|summer|spring|winter|autumn|\d,?) ?$/i.test(s.slice(0,m[0].index)))continue;
    if(+m[0][1]>NOW||/\bas of\b/i.test(s))continue;
    ok.push([s,m[0]]);
  }
  if(!ok.length)return null;
  const [s,m]=pick(ok),y=+m[1],o=yearOpts(y);
  return{type:'mc',text:'Which year completes this fact about '+noBr(title)+'?',body:s.slice(0,m.index)+'_____'+s.slice(m.index+4),opts:o.map(String),c:o.indexOf(y),key:'cz:'+title+y,src:wsrc(p.title)};
}
function mc(text,right,wrong,extra){
  const w=[...new Set(wrong)].filter(x=>x!==right).slice(0,3),o=shuffle([right,...w]);
  return{type:'mc',text,opts:o,c:o.indexOf(right),...extra};
}
const others=(pool,t)=>shuffle(pool.filter(x=>x!==t)).map(noBr);
const poolOf=(c,ctx)=>ctx.family?POOLS[c].t.filter(t=>!FAMILY_SKIP.has(t)):POOLS[c].t;

/* ---------- rounds ---------- */
async function genWiki(n,ctx){
  const cats=Object.keys(POOLS).filter(c=>c!=='film'&&(!ctx.family||c!=='painting'));
  const cand=fresh(cats.flatMap(c=>poolOf(c,ctx).map(t=>({c,t}))),x=>'cl:'+x.t).slice(0,Math.max(20,n*3));
  const data=await wiki(cand.map(x=>x.t),['extracts']);
  const out=[],used={};
  for(const {c,t} of cand){
    if(out.length>=n)break;const p=data[t];if(!p||(used[c]||0)>=2)continue;
    let q=out.length%3===2?cloze(p,t):null;
    if(!q){const s=clue(p,t,!ctx.family);if(!s)continue;q=mc(POOLS[c].q,noBr(t),others(poolOf(c,ctx),t),{body:s,key:'cl:'+t,src:wsrc(p.title)})}
    used[c]=(used[c]||0)+1;out.push(q);
  }
  return out;
}
async function genTopic(n,ctx){
  const topic=ctx.topic;if(!topic)throw new Error('no topic');
  const first=await getJSON(WAPI+'&'+new URLSearchParams({list:'search',srsearch:topic,srlimit:3}));
  const hit=((first.query||{}).search||[])[0];if(!hit)throw new Error('nothing found');
  const base={generator:'search',gsrsearch:'morelike:'+hit.title,gsrlimit:20,prop:'extracts|pageimages|description',exintro:1,explaintext:1,exlimit:20,piprop:'thumbnail',pithumbsize:640,pilimit:50};
  const get=async(o,s)=>{const d=await getJSON(WAPI+'&'+new URLSearchParams({...base,gsrsearch:s||base.gsrsearch,gsroffset:o}));return(d.query||{}).pages||[]};
  const sets=await Promise.all([get(0),get(20).catch(()=>[]),get(0,topic).catch(()=>[])]);
  const by={};for(const p of sets.flat())if(p.extract&&p.extract.length>180&&!/^(List of|Lists of|Index of|Outline of|Timeline of)|disambiguation|in other media|bibliography|discography|filmography/i.test(p.title))by[p.title]=p;
  const pages=Object.values(by);if(pages.length<5)throw new Error('too few articles');
  const out=[],titles=pages.map(p=>p.title);
  for(const p of fresh(pages,p=>'tp:'+p.title)){
    if(out.length>=n*2)break;
    const kind=(p.description||'').split(/[ ,(]/).filter(w=>w.length>3);
    const near=shuffle(titles.filter(t=>t!==p.title&&noBr(t)!==noBr(p.title))).sort((a,b)=>score(b)-score(a));
    function score(t){const d=by[t].description||'';return kind.filter(w=>d.includes(w)).length}
    const cz=cloze(p,p.title),cl=clue(p,p.title,true);
    if(cz)out.push(cz);
    if(cl&&near.length>=3)out.push(mc('Topic: '+cap(topic)+'. What is being described?',noBr(p.title),near.map(noBr),{body:cl,key:'tp:'+p.title,src:wsrc(p.title)}));
  }
  const s=shuffle(out),res=[],done=new Set();
  for(const q of s){if(res.length>=n)break;if(done.has(q.src.name))continue;done.add(q.src.name);res.push(q)}
  for(const q of s){if(res.length>=n)break;if(!res.includes(q))res.push(q)}
  return res;
}
async function genTrivia(n,ctx){
  let list=[];
  try{
    const d=await getJSON('https://the-trivia-api.com/v2/questions?'+new URLSearchParams({limit:Math.min(50,n*3),difficulties:ctx.family?'easy':'medium,hard',region:'GB'}));
    list=d.filter(q=>q.type==='text_choice'&&!q.isNiche&&q.incorrectAnswers.length>=3).map(q=>mc(q.question.text,q.correctAnswer,q.incorrectAnswers,{key:'ta:'+q.id,note:q.explanation||'',src:{name:'The Trivia API',url:'https://the-trivia-api.com'}}));
  }catch(e){}
  if(list.length<n){
    const d=await getJSON('https://opentdb.com/api.php?'+new URLSearchParams({amount:Math.min(50,n*3),type:'multiple',encode:'url3986',difficulty:ctx.family?'easy':'medium'}));
    const u=decodeURIComponent;
    list.push(...(d.results||[]).map(q=>mc(u(q.question),u(q.correct_answer),q.incorrect_answers.map(u),{key:'ot:'+q.question.slice(0,60),src:{name:'Open Trivia Database',url:'https://opentdb.com'}})));
  }
  return fresh(list,q=>q.key).slice(0,n);
}
async function pics(n,ctx,mode){
  const cats=Object.keys(POOLS).filter(c=>POOLS[c].pic&&(!ctx.family||c!=='painting'));
  const cand=fresh(cats.flatMap(c=>poolOf(c,ctx).map(t=>({c,t}))),x=>'pic:'+x.t);
  const take=[],cnt={};for(const x of cand){if((cnt[x.c]||0)>=Math.ceil(n/3)+1)continue;cnt[x.c]=(cnt[x.c]||0)+1;take.push(x);if(take.length>=n+8)break}
  const data=await wiki(take.map(x=>x.t),['pageimages','extracts']);
  const out=[],used={};
  for(const {c,t} of take){
    if(out.length>=n)break;const p=data[t];
    if(!p||!p.thumbnail||(used[c]||0)>=Math.ceil(n/3))continue;
    used[c]=(used[c]||0)+1;
    const s=sentences(p.extract||'')[0]||'';
    out.push(mc(POOLS[c].q,noBr(t),others(poolOf(c,ctx),t),{media:{img:p.thumbnail.source,fx:mode},note:s.length<240?s:'',key:'pic:'+t,src:wsrc(p.title)}));
  }
  return out;
}
const BADSONG=/live|remix|karaoke|acoustic|version|mix\b|demo|instrumental|edit|medley|commentary|interview|intro|tribute|session|reprise/i;
const songName=t=>t.replace(/\s*[\(\[][^)\]]*[\)\]]/g,'').replace(/\s+-\s+.*$/,'').trim();
async function tracksFor(artist){
  let list=[];
  try{
    const a=await jsonp('https://api.deezer.com/search/artist?q='+encodeURIComponent(artist)+'&limit=10&output=jsonp');
    const hit=(a.data||[]).filter(x=>plain(x.name)===plain(artist)).sort((x,y)=>(y.nb_fan||0)-(x.nb_fan||0))[0];
    if(hit){const d=await jsonp('https://api.deezer.com/artist/'+hit.id+'/top?limit=40&output=jsonp');
      list=(d.data||[]).filter(t=>t.preview&&!t.explicit_lyrics&&t.artist&&plain(t.artist.name)===plain(artist)).map(t=>({raw:t.title,url:t.preview,art:t.album&&t.album.cover_medium,link:t.link,by:'Deezer'}))}
  }catch(e){}
  if(list.length<4)try{
    const d=await jsonp('https://itunes.apple.com/search?term='+encodeURIComponent(artist)+'&entity=song&attribute=artistTerm&limit=50&country=GB');
    list=list.concat((d.results||[]).filter(t=>t.previewUrl&&t.trackExplicitness!=='explicit'&&plain(t.artistName)===plain(artist)).map(t=>({raw:t.trackName,url:t.previewUrl,art:(t.artworkUrl100||'').replace('100x100','300x300'),link:t.trackViewUrl,by:'iTunes'})));
  }catch(e){}
  const got=new Set(),out=[];
  for(const t of list){const name=songName(t.raw),k=plain(name);if(!k||got.has(k)||BADSONG.test(t.raw.slice(name.length)))continue;got.add(k);out.push({...t,name})}
  return out;
}
async function genMusic(n,ctx){
  const eras=ctx.eras&&ctx.eras.length?ctx.eras:Object.keys(MUSIC);
  const cand=[];const heard=new Set(ctx.used||[]),per=eras.map(e=>fresh(MUSIC[e].filter(a=>!heard.has('mu:'+a)),a=>'mu:'+a));
  for(let i=0;cand.length<n+6&&i<30;i++)eras.forEach((e,j)=>per[j][i]&&cand.push({e,a:per[j][i]}));
  const out=[];
  for(let i=0;i<cand.length&&out.length<n;i+=4){
    const part=cand.slice(i,i+4),res=await Promise.all(part.map(x=>tracksFor(x.a)));
    part.forEach(({e,a},j)=>{const tr=res[j];if(!tr.length||out.length>=n)return;
      const s=pick(tr.slice(0,ctx.family?5:9));
      const media={audio:s.url,art:s.art},x={media,key:'mu:'+a,note:s.name+' by '+a,src:{name:'Preview from '+s.by,url:s.link}};
      const byTitle=tr.length>=4&&out.length%2===1;
      out.push(byTitle?mc('Which '+a+' song is this?',s.name,shuffle(tr.filter(t=>t!==s).slice(0,14)).map(t=>t.name),x):mc('Who is this artist?',a,shuffle(MUSIC[e].filter(b=>b!==a)),x))});
    if(!out.length&&i>=4)throw new Error('no previews');
  }
  return out;
}
const pad=n=>String(n).padStart(2,'0');
let otd=[];
async function liveEvents(ctx){
  if(otd.length<12){
    const days=[0,0].map(()=>[1+rnd(12),1+rnd(28)]);
    const r=await Promise.allSettled(days.map(([m,d])=>getJSON('https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/'+pad(m)+'/'+pad(d),12000)));
    for(const x of r)if(x.status==='fulfilled')for(const e of x.value.events||[]){
      const t=clean(e.text||'');if(!e.year||e.year<1500||t.length>170||t.length<25||GRIM.test(t)||/\b1\d{3}\b|\b20\d\d\b|\bwar\b/i.test(t))continue;
      otd.push([e.year,t.replace(/\.$/,''),e.pages&&e.pages[0]?(e.pages[0].titles?e.pages[0].titles.normalized:e.pages[0].title):null]);
    }
    if(!otd.length)throw new Error('no events');
    otd=shuffle(otd);
  }
  return otd;
}
const yearRange=y=>y>=1900?[1900,NOW]:y>=1700?[1700,NOW]:[1000,NOW];
const evQ=(e)=>{const [min,max]=yearRange(e[0]);return{type:'num',text:'In which year did this happen?',body:String(e[1]).replace(/\.+$/,'')+'.',a:e[0],min,max,step:1,year:1,scale:Math.max(8,(max-min)/14),key:'ev:'+e[1],src:e[2]?wsrc(e[2]):null}};
const miles=(a,b)=>{const r=Math.PI/180,x=Math.sin((b[0]-a[0])*r/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin((b[1]-a[1])*r/2)**2;return 7918*Math.asin(Math.sqrt(Math.min(1,x)))};
async function genClosest(n,ctx){
  let live=[];try{live=await liveEvents(ctx)}catch(e){}
  const own=fresh(EVENTS.filter(e=>e[0]>=(ctx.family?1800:1200)),e=>'ev:'+e[1]);
  const facts=fresh(FACTS,f=>'fa:'+f[0]);
  const out=[];
  for(let i=0;i<n;i++){
    const k=i%4;
    if(k===1&&facts.length){const f=facts.shift();out.push({type:'num',text:f[0],a:f[1],min:f[2],max:f[3],step:f[4],unit:f[5],scale:(f[3]-f[2])/9,key:'fa:'+f[0]})}
    else if(k===2&&live.length)out.push(evQ(live.shift()));
    else if(k===3){const c=shuffle(Object.keys(CAPITALS)).slice(0,2),d=Math.round(miles(CAPITALS[c[0]],CAPITALS[c[1]])/10)*10;
      out.push({type:'num',text:'How far is it from '+c[0]+' to '+c[1]+' in a straight line, in miles?',a:d,min:0,max:12500,step:50,unit:'miles',scale:900,key:'di:'+c.join(),line:c.map(x=>({n:x,lat:CAPITALS[x][0],lon:CAPITALS[x][1]}))})}
    else out.push(evQ(own.shift()));
  }
  return shuffle(out);
}
async function genOrder(n,ctx){
  let live=[];try{live=await liveEvents(ctx)}catch(e){}
  const out=[];let bag=fresh(EVENTS.filter(e=>e[0]>=(ctx.family?1800:1200)),e=>'or:'+e[1]);
  for(let i=0;i<n;i++){
    const set=[];const gap=ctx.family?12:5;
    const from=[...(i%2&&live.length>6?live.splice(0,2):[]),...bag];
    for(const e of from){if(set.length===4)break;if(set.every(x=>Math.abs(x[0]-e[0])>=gap))set.push(e)}
    if(set.length<4)break;bag=bag.filter(e=>!set.includes(e));
    const right=[...set].sort((a,b)=>a[0]-b[0]),show=shuffle(set);
    out.push({type:'order',text:'Put these in order, earliest first',items:show.map(e=>e[1]),years:show.map(e=>e[0]),right:right.map(e=>show.indexOf(e)),key:'or:'+set[0][1]});
  }
  return out;
}
async function genMap(n,ctx){
  const out=[];
  try{
    const c=fresh(POOLS.landmark.t,t=>'mp:'+t).slice(0,n+5),d=await wiki(c,['coordinates','pageimages','description']);
    for(const t of c){const p=d[t];if(!p||!p.coordinates||out.length>=Math.ceil(n*.7))continue;const g=p.coordinates[0];
      out.push({type:'pin',text:'Where in the world is '+(/^(The|Mount|Big|Stone|Uluru|Machu|Petra|Angkor|Chichen|Edinburgh|Eilean|Neusch|Table|Niagara|Victoria|Easter|Christ|Burj|Matter|Mont|Blackpool|Saint|Giant|Tower Bridge)/.test(t)?'':'the ')+noBr(t)+'?',media:p.thumbnail?{img:p.thumbnail.source}:null,lat:g.lat,lon:g.lon,place:noBr(t),note:p.description||'',key:'mp:'+t,src:wsrc(p.title)})}
  }catch(e){}
  for(const c of fresh(Object.keys(CAPITALS),c=>'mp:'+c)){if(out.length>=n)break;out.push({type:'pin',text:'Where in the world is '+c+'?',lat:CAPITALS[c][0],lon:CAPITALS[c][1],place:c,key:'mp:'+c})}
  return shuffle(out);
}
const FAMILY_LAND=new Set('GBR,IRL,FRA,ESP,ITA,DEU,PRT,GRC,NLD,BEL,CHE,NOR,SWE,FIN,DNK,ISL,POL,TUR,USA,CAN,MEX,BRA,ARG,CHL,PER,JAM,CUB,EGY,ZAF,KEN,MAR,NGA,IND,CHN,JPN,KOR,THA,VNM,AUS,NZL,SAU,RUS,UKR,HRV,AUT'.split(','));
function shapeOf(id){
  const polys=(GEO[id]||[]).map(p=>{let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i+=2){x0=Math.min(x0,p[i]);x1=Math.max(x1,p[i]);y0=Math.min(y0,p[i+1]);y1=Math.max(y1,p[i+1])}return{p,x0,x1,y0,y1,a:(x1-x0)*(y1-y0)}}).sort((a,b)=>b.a-a.a);
  if(!polys.length)return null;const m=polys[0],cx=(m.x0+m.x1)/2,cy=(m.y0+m.y1)/2;
  const keep=polys.filter(q=>Math.abs((q.x0+q.x1)/2-cx)<180&&Math.abs((q.y0+q.y1)/2-cy)<180);
  if(keep.reduce((s,q)=>s+q.p.length/2,0)<14)return null;
  const k=Math.cos(cy/10*Math.PI/180);let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9;
  const d=keep.map(q=>{let s='';for(let i=0;i<q.p.length;i+=2){const x=q.p[i]*k,y=-q.p[i+1];X0=Math.min(X0,x);X1=Math.max(X1,x);Y0=Math.min(Y0,y);Y1=Math.max(Y1,y);s+=(i?'L':'M')+x.toFixed(1)+' '+y}return s+'Z'}).join('');
  const w=X1-X0,h=Y1-Y0,pd=Math.max(w,h)*.05;
  return{d,vb:[X0-pd,Y0-pd,w+pd*2,h+pd*2].map(v=>v.toFixed(1)).join(' ')};
}
async function genWorld(n,ctx,noFlags){
  const L=LANDS.filter(c=>!ctx.family||FAMILY_LAND.has(c.id));
  const near=c=>{const a=shuffle(L.filter(x=>x!==c&&x.sub===c.sub)),b=shuffle(L.filter(x=>x!==c&&x.reg===c.reg&&x.sub!==c.sub));return a.concat(b,shuffle(L.filter(x=>x!==c)))};
  const kinds=noFlags?['shape','capital','border']:['flag','shape','capital','flag','border','shape'];
  const out=[];let bag=fresh(L,c=>'wo:'+c.id),i=0,guard=0;
  while(out.length<n&&bag.length&&guard++<400){
    const c=bag.shift(),k=kinds[i%kinds.length],x={key:'wo:'+c.id};let q=null;
    if(k==='flag')q=mc('Whose flag is this?',c.n,near(c).map(y=>y.n),{...x,media:{img:'https://flagcdn.com/w640/'+c.c2.toLowerCase()+'.png',flag:1},src:{name:'Flag from flagcdn.com',url:'https://flagcdn.com'}});
    if(k==='shape'&&!['RUS','USA','FJI','ATA'].includes(c.id)){const s=shapeOf(c.id);if(s)q=mc('Which country is this shape?',c.n,near(c).map(y=>y.n),{...x,media:{shape:s}})}
    if(k==='capital'&&c.cap)q=mc('What is the capital of '+c.n+'?',c.cap,near(c).map(y=>y.cap).filter(Boolean),x);
    if(k==='border'){const b=c.b.map(id=>LANDS.find(l=>l.id===id)).filter(Boolean);
      if(b.length>=2){const three=shuffle(b).slice(0,3),ids=three.map(y=>y.id);
        const dup=LANDS.filter(y=>y!==c&&ids.every(z=>y.b.includes(z)));
        if(!dup.length)q=mc('Which country borders '+three.map(y=>y.n).join(three.length===2?' and ':', ').replace(/, ([^,]*)$/,' and $1')+'?',c.n,near(c).filter(y=>!ids.includes(y.id)).map(y=>y.n),x)}}
    if(q){out.push(q);i++}else bag.push(c);
  }
  return out;
}
async function genEmoji(n){
  const all=Object.entries(EMOJI).flatMap(([k,v])=>v.map(e=>({k,e:e[0],a:e[1]})));
  const name={film:'Which film is this?',saying:'Which saying is this?',book:'Which book is this?',place:'Which city is this?'};
  return fresh(all,x=>'em:'+x.a).slice(0,n).map(x=>mc(name[x.k],x.a,shuffle(EMOJI[x.k]).map(y=>y[1]),{media:{emoji:x.e},key:'em:'+x.a}));
}
async function genViews(n,ctx){
  const cats=shuffle(['famous','tv','animal','food','landmark','dog','sport']);
  const sets=[];for(let i=0;i<n+3;i++){const c=cats[i%cats.length];sets.push({c,t:shuffle(poolOf(c,ctx)).slice(0,4)})}
  const d=await wiki([...new Set(sets.flatMap(s=>s.t))],['pageviews']);
  const sum=t=>d[t]&&d[t].pageviews?Object.values(d[t].pageviews).reduce((a,b)=>a+(b||0),0):0;
  const out=[];
  for(const s of sets){if(out.length>=n)break;const v=s.t.map(t=>[t,sum(t)]).sort((a,b)=>b[1]-a[1]);
    if(v.some(x=>!x[1])||v[0][1]<v[1][1]*1.15)continue;
    out.push(mc('Which of these did people look up most on Wikipedia in the last month?',noBr(v[0][0]),v.slice(1).map(x=>noBr(x[0])),{note:v.map(x=>noBr(x[0])+': '+x[1].toLocaleString('en-GB')).join('. ')+' views.',key:'vw:'+s.t.join(),src:{name:'Wikipedia page views',url:'https://pageviews.wmcloud.org'}}))}
  return out;
}
async function genBluff(n,ctx){
  const words=fresh(WORDS.filter(w=>!ctx.family||!WORDS_ADULT.has(w[0])),w=>'bl:'+w[0]).map(w=>({q:'What does the word “'+w[0]+'” mean?',ask:'Invent a believable meaning',truth:cap(w[1]),k:w[0],set:'w'}));
  let odd=[];
  try{const c=fresh(ODD,t=>'bl:'+t).slice(0,18),d=await wiki(c,['description']);
    odd=c.filter(t=>d[t]&&(d[t].description||'').length>=24&&!GRIM.test(d[t].description)).map(t=>({q:'Wikipedia has an article called “'+noBr(t)+'”. What is it?',ask:'Invent a believable description',truth:cap(clean(d[t].description)),k:t,set:'o',src:wsrc(d[t].title)}))}catch(e){}
  const out=[];for(let i=0;i<n;i++){const from=i%2&&odd.length?odd:words;const x=from.shift();if(!x)break;
    const pool=x.set==='o'&&odd.length>=4?odd:words;
    out.push({type:'bluff',text:x.q,ask:x.ask,truth:x.truth,decoys:shuffle(pool.filter(y=>y!==x&&y.set===x.set)).slice(0,4).map(y=>y.truth),key:'bl:'+x.k,src:x.src||null})}
  return out;
}
async function genDraw(n,ctx){
  const ids=shuffle(ctx.players);let turns=ids.length<=3?ids.length*2:Math.min(ids.length,8);
  const bag=fresh([...DRAW.easy,...(ctx.family?[]:DRAW.hard)].filter((x,i,a)=>a.indexOf(x)===i),w=>'dr:'+w),out=[];
  for(let i=0;i<turns;i++)out.push({type:'draw',drawer:ids[i%ids.length],words:bag.splice(0,3),text:'',key:'dr:'+token2(4)});
  return out;
}
const ROUNDS={
 trivia:{t:'Pub classics',i:'🍺',b:'Straight questions, four answers. Quick answers score more.',g:genTrivia,s:'The Trivia API'},
 wiki:{t:'Who or what am I?',i:'🔎',b:'A clue from Wikipedia with the name blanked out. Work out what it describes.',g:genWiki,s:'Wikipedia'},
 music:{t:'Name that tune',i:'🎵',b:'Listen to the clip, then name the artist or the song.',g:genMusic,s:'the music service'},
 picture:{t:'Picture round',i:'🖼️',b:'Name what you see.',g:(n,c)=>pics(n,c,''),s:'Wikipedia'},
 closest:{t:'Closest wins',i:'🎯',b:'Guess the year or the number. The closest answer gets a bonus.',g:genClosest},
 draw:{t:'Draw it',i:'✏️',b:'One player draws. Everyone else types guesses.',g:genDraw,min:2},
 reveal:{t:'Coming into focus',i:'👓',b:'The picture starts blurred and slowly clears. Answer early for more points.',g:(n,c)=>pics(n,c,'blur'),s:'Wikipedia'},
 bluff:{t:'Bluff',i:'🤥',b:'Write a fake answer that sounds true. Then find the real one. You score when others fall for yours.',g:genBluff,min:2},
 world:{t:'Flags and shapes',i:'🏁',b:'Flags, outlines, capitals and neighbours.',g:genWorld},
 map:{t:'Drop a pin',i:'📍',b:'Tap the map where you think the place is. Nearer is better.',g:genMap},
 emoji:{t:'Emoji puzzles',i:'😀',b:'Turn the emoji into a film, saying, book or city.',g:genEmoji},
 order:{t:'Put it in order',i:'📜',b:'Four events. Tap them from earliest to latest.',g:genOrder},
 views:{t:'Most looked up',i:'📈',b:'Pick the one people searched for most on Wikipedia last month.',g:genViews,s:'Wikipedia'},
 topic:{t:'Your topic',i:'💡',b:'Questions written from Wikipedia about a subject you chose.',g:genTopic,s:'Wikipedia'}
};
async function makeRound(type,n,ctx){
  const R=ROUNDS[type];let qs=[],title=type==='topic'&&ctx.topic?cap(ctx.topic):R.t,warn='';
  try{qs=await R.g(n,ctx)}catch(e){console.warn('Round failed',type,e)}
  if(!qs.length&&type!=='world'){
    warn=type==='topic'?'Wikipedia did not have enough on “'+(ctx.topic||'')+'”, so here is a world round instead.':'“'+title+'” could not load'+(R.s?' from '+R.s:'')+', so here is a world round instead.';
    title='Around the world';qs=await genWorld(n,ctx,true);
    return{type:'world',title,blurb:ROUNDS.world.b,icon:ROUNDS.world.i,qs,warn,at:Date.now()};
  }
  qs.forEach(q=>markSeen(q.key));
  return{type,title,blurb:R.b,icon:R.i,qs,warn,at:Date.now()};
}

/* ---------- news, celebrity and film rounds ---------- */
POOLS.film.t.push('The Godfather','Star Wars (film)','The Empire Strikes Back','Alien (film)','Rocky','Ghost (1990 film)','Pretty Woman','Speed (1994 film)','Men in Black (1997 film)','Notting Hill (film)','Bridget Jones\'s Diary (film)','Billy Elliot','The Dark Knight','Skyfall','Casino Royale (2006 film)','Goldfinger (film)','Pirates of the Caribbean: The Curse of the Black Pearl','Harry Potter and the Philosopher\'s Stone (film)','The Shawshank Redemption','Saving Private Ryan','The Truman Show','Cast Away','Catch Me If You Can','La La Land','The Greatest Showman','Bohemian Rhapsody (film)','Barbie (film)','Oppenheimer (film)','Wicked (2024 film)','Mean Girls','School of Rock','The Devil Wears Prada (film)','Slumdog Millionaire','The King\'s Speech','Gregory\'s Girl','Local Hero','The Wicker Man','Highlander (film)','Ratatouille (film)','Up (2009 film)','Monsters, Inc.','The Incredibles','Coco (2017 film)','Moana (2016 film)','Beetlejuice','Edward Scissorhands','Gremlins','The Goonies','Indiana Jones and the Last Crusade','Terminator 2: Judgment Day','Black Panther (film)','Guardians of the Galaxy (film)','Hot Fuzz','Shaun of the Dead','Wallace & Gromit: The Curse of the Were-Rabbit');
['The Godfather','Alien (film)','Shaun of the Dead','The Wicker Man','The Shawshank Redemption','Saving Private Ryan','Terminator 2: Judgment Day','Oppenheimer (film)','Pretty Woman','Highlander (film)','Slumdog Millionaire','Hot Fuzz'].forEach(t=>FAMILY_SKIP.add(t));
const CELEBS=['Harry Styles','Dua Lipa','Taylor Swift','Adele','Ed Sheeran','Rihanna','Beyoncé','Lady Gaga','Billie Eilish','Ariana Grande','Sabrina Carpenter','Olivia Rodrigo','Justin Bieber','Selena Gomez','Miley Cyrus','Katy Perry','Robbie Williams','Kylie Minogue','Lewis Capaldi','Cheryl (singer)','Rod Stewart','Lulu (singer)','Zendaya','Timothée Chalamet','Tom Holland','Margot Robbie','Ryan Gosling','Ryan Reynolds','Blake Lively','Brad Pitt','Angelina Jolie','Jennifer Aniston','George Clooney','Leonardo DiCaprio','Tom Cruise','Tom Hardy','Idris Elba','Hugh Grant','Olivia Colman','Ncuti Gatwa','David Tennant','James McAvoy','Ewan McGregor','Kate Winslet','Emma Watson','Daniel Radcliffe','Daniel Craig','Florence Pugh','Pedro Pascal','Dwayne Johnson','Holly Willoughby','Alison Hammond','Graham Norton','Claudia Winkleman','Tess Daly','Lorraine Kelly','Susanna Reid','Rylan Clark','Stacey Solomon','Amanda Holden','Simon Cowell','Gordon Ramsay','Jeremy Clarkson','Dermot O\'Leary','Vernon Kay','Paddy McGuinness','Michael McIntyre','Kevin Bridges','Jimmy Carr','Alan Carr','David Beckham','Victoria Beckham','Kim Kardashian','Kylie Jenner','Paris Hilton','Oprah Winfrey','Ellen DeGeneres','Jennifer Lopez','Britney Spears','Gemma Collins'];
const STAGE=[['Elton John','Reginald Dwight','m'],['Lady Gaga','Stefani Germanotta','f'],['Bruno Mars','Peter Hernandez','m'],['Lana Del Rey','Elizabeth Grant','f'],['Katy Perry','Katheryn Hudson','f'],['Nicolas Cage','Nicolas Coppola','m'],['Whoopi Goldberg','Caryn Johnson','f'],['Michael Caine','Maurice Micklewhite','m'],['David Bowie','David Jones','m'],['Freddie Mercury','Farrokh Bulsara','m'],['Vin Diesel','Mark Sinclair','m'],['Sting','Gordon Sumner','m'],['Bono','Paul Hewson','m'],['P!nk','Alecia Moore','f'],['Jamie Foxx','Eric Bishop','m'],['Lulu','Marie Lawrie','f'],['Ben Kingsley','Krishna Bhanji','m'],['Marilyn Monroe','Norma Jeane Mortenson','f'],['John Wayne','Marion Morrison','m'],['Cary Grant','Archibald Leach','m'],['Snoop Dogg','Calvin Broadus','m'],['Jay-Z','Shawn Carter','m'],['The Weeknd','Abel Tesfaye','m'],['Lorde','Ella Yelich-O\'Connor','f'],['Cilla Black','Priscilla White','f'],['Cliff Richard','Harry Webb','m'],['David Tennant','David McDonald','m'],['Olivia Colman','Sarah Colman','f'],['Tina Turner','Anna Mae Bullock','f'],['Stormzy','Michael Owuo','m'],['Ringo Starr','Richard Starkey','m'],['Judy Garland','Frances Gumm','f']];
/* stories about crime, courts, illness or private lives are left out, so nobody's name is ever offered as a wrong answer to one */
const TOUCHY=/\b(accus|alleg|arrest|convict|charge[ds]?\b|corrupt|sued|sues|suing|guilty|trial|jail|court|lawsuit|polic|fraud|assault|harass|racis|drug|illness|dementia|diagnos|hospital|surgery|stroke|funeral|tribute|mourn|obituar|grief|miscarr|suffer|rehab|addict|divorc|affair|split|scandal|weight|ozempic|stalk|threat|war\b|missile|drone|strike[sd]?\b|refugee|hostag|impeach|resign|militar|gaza|ukrain|extremis|blockade|separatist|nightmare|warfare|doping|kidney|organ\b|donat|menopaus|disease|disorder|health|mental|feud|estrang|vow|baby|pregnan|dig at|fresh dig|slam|naked|topless|sex|ex-|exes|pension|grave|tragic|heartbr|battle|struggl)/i;
const softOK=t=>!GRIM.test(t)&&!TOUCHY.test(t);
const MONTHS='January February March April May June July August September October November December'.split(' ');
const dayName=d=>d.getUTCDate()+' '+MONTHS[d.getUTCMonth()];
let rssCache={};
async function feed(url){
  if(rssCache[url]&&Date.now()-rssCache[url].at<20*60000)return rssCache[url].l;
  const d=await getJSON('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(url),12000);
  const box=document.createElement('textarea'),txt=h=>{box.innerHTML=String(h||'').replace(/<[^>]*>/g,' ');return box.value.replace(/\s+/g,' ').trim()};
  const l=(d.items||[]).map(i=>({t:txt(i.title),d:txt(i.description).replace(/\s*(Continue reading.*|• More.*)$/,'').slice(0,400),u:i.link,at:Date.parse(String(i.pubDate).replace(' ','T')+'Z')})).filter(i=>i.t&&Date.now()-i.at<14*864e5);
  rssCache[url]={at:Date.now(),l};return l;
}
const feeds=async urls=>(await Promise.allSettled(urls.map(feed))).flatMap(r=>r.status==='fulfilled'?r.value:[]);
const isPerson=p=>p&&/\bborn \d{4}|\(born/.test(p.description||'')&&!/disambiguation/.test(p.description);
const JOBS=[['pol',/politician|president|prime minister|senator|diplomat|minister|monarch|king|queen|royal|leader|governor|MP\b/i],['sport',/football|player|athlete|cricketer|golfer|skater|driver|boxer|swimmer|cyclist|coach|manager|runner|darts|snooker/i],['music',/singer|rapper|musician|songwriter|DJ\b/i],['act',/actor|actress|film|comedian/i],['tv',/presenter|broadcaster|television|media personality|chef|journalist/i]];
const jobOf=p=>{const d=(p&&p.description)||'';const j=JOBS.find(x=>x[1].test(d));return j?j[0]:'other'};
/* finds people named in a headline by checking each capitalised name against Wikipedia */
const NAMEISH=/(?<![\p{L}.])\p{Lu}[\p{L}'’\-]+(?: (?:(?:de|van|von|da|di|al|bin|Mc|Mac) )?\p{Lu}[\p{L}'’\-]+){1,2}/gu;
function namesIn(t){const out=new Set();for(const m of t.matchAll(NAMEISH)){const w=m[0].replace(/['’]s$/,'').split(' ');out.add(w.join(' '));if(w.length===3){out.add(w.slice(1).join(' '));out.add(w.slice(0,2).join(' '))}}return[...out]}
async function headlineQs(items,n,pool,label){
  const good=fresh(items.filter(i=>softOK(i.t+' '+i.d)&&i.t.length>25&&!/^(watch|quiz|listen|live|how|why|what|review)\b|\b(quiz|best|worst|in pictures|as it happened|favourites?|review|obituary)\b|\|/i.test(i.t)),i=>'hl:'+i.u).slice(0,24);
  const map=good.map(i=>({i,names:namesIn(i.t+'. '+i.d),top:namesIn(i.t)}));
  const all=[...new Set([...map.flatMap(x=>x.names),...pool])].slice(0,160);
  const info=await wiki(all,['description']);
  const people=[...new Set(all.filter(t=>isPerson(info[t])).map(t=>info[t].title))];const by={};all.forEach(t=>{if(info[t])by[info[t].title]=info[t]});
  const out=[],used=new Set();
  for(const {i,names,top} of map){
    if(out.length>=n)break;
    const who=names.filter(t=>isPerson(info[t])).map(t=>info[t].title),a=top.filter(t=>isPerson(info[t])).map(t=>info[t].title).find(t=>!used.has(t));if(!a)continue;
    const hide=t=>redact(t,noBr(a));let body=hide(i.t.replace(/\.$/,''))+'.';
    if(!body.includes('_____')||body.replace(/_|\W/g,'').length<30)body+=' '+hide(sentences(i.d)[0]||'');
    if(!body.includes('_____')||/_____ \p{Lu}[\p{L}]+['’]s/u.test(body))continue;
    const j=jobOf(by[a]),inStory=new Set(who);
    const w=shuffle(people.filter(p=>p!==a&&!inStory.has(p)&&jobOf(by[p])===j)).concat(shuffle(people.filter(p=>p!==a&&!inStory.has(p))));
    if(w.length<3)continue;used.add(a);
    out.push(mc(label+', '+dayName(new Date(i.at))+'. Who is missing?',noBr(a),w.map(noBr),{body,key:'hl:'+i.u,src:{name:/bbc/.test(i.u)?'BBC News':/guardian/.test(i.u)?'The Guardian':new URL(i.u).hostname.replace('www.',''),url:i.u}}));
  }
  return out;
}
const PUBLIC=['Emmanuel Macron','Narendra Modi','Giorgia Meloni','Mark Carney','Anthony Albanese','Friedrich Merz','Pedro Sánchez','Cyril Ramaphosa','Ursula von der Leyen','António Guterres','Viktor Axelsen','Carolina Marín','Mondo Duplantis','Carlos Alcaraz','Aryna Sabalenka','Max Verstappen','Lando Norris','Rory McIlroy','Simone Biles','Luke Littler','Keely Hodgkinson','Josh Kerr'];
const unwiki=s=>s.replace(/\[https?:[^\]]*\]/g,'').replace(/\{\{(?:cvt|convert)\|([\d.,]+)\|(\w+)[^}]*\}\}/g,'$1 $2').replace(/\{\{ill\|([^|}]+)[^}]*\}\}/g,'$1').replace(/\{\{[^{}]*\}\}/g,'').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,'$1').replace(/'{2,}/g,'').replace(/<[^>]*>/g,'').replace(/^[*\s]+/,'').replace(/\s+/g,' ').replace(/ ([.,])/g,'$1').trim();
async function newsLog(){
  const T={};for(let i=0;i<14;i++){const d=new Date(Date.now()-i*864e5);T['Portal:Current events/'+d.getUTCFullYear()+' '+MONTHS[d.getUTCMonth()]+' '+d.getUTCDate()]=d}
  const {pages}=await wikiRun({prop:'revisions',rvprop:'content',rvslots:'main',titles:Object.keys(T).join('|')});
  const out=[];
  for(const p of Object.values(pages)){let sec='';const day=T[p.title];if(!day)continue;const c=p.revisions&&p.revisions[0].slots.main.content||'';
    for(const l of c.split('\n')){const h=l.match(/^'''(.+?)'''/);if(h){sec=h[1];continue}
      if(!/^\*/.test(l)||!/\[http/.test(l)||/Armed|Disaster|Law|Health/i.test(sec))continue;
      const text=unwiki(l),body=sentences(text)[0]||'';if(body.length<45||body.length>270||!softOK(text))continue;
      const links=[...l.replace(/\[https?:[^\]]*\]/g,'').matchAll(/\[\[([^\]|#]+)(?:\|([^\]]*))?\]\]/g)].map(m=>[m[1].trim(),(m[2]||m[1]).trim()]).filter(m=>body.includes(m[1]));
      out.push({sec,day,body,links,title:p.title})}}
  return out;
}
async function genNews(n,ctx){
  const logPromise=newsLog().catch(()=>[]);
  const rss=feeds(['https://feeds.bbci.co.uk/news/uk/rss.xml','https://feeds.bbci.co.uk/news/scotland/rss.xml','https://feeds.bbci.co.uk/news/world/rss.xml','https://feeds.bbci.co.uk/sport/rss.xml','https://www.theguardian.com/uk/rss']).then(l=>headlineQs(l,Math.ceil(n/2),[...PUBLIC,'Keir Starmer','John Swinney','Donald Trump','Lionel Messi'],'In the headlines')).catch(e=>[]);
  const log=await logPromise;
  const names=[...new Set(log.flatMap(s=>s.links.map(l=>l[0])))].filter(t=>/ /.test(t)).slice(0,200);
  const info=await wiki(names,['description']).catch(()=>({}));
  const extra=await wiki(PUBLIC,['description']).catch(()=>({}));Object.assign(info,extra);
  const folk=[...new Set([...names,...PUBLIC])].filter(t=>isPerson(info[t])),out=[],used=new Set();
  for(const s of fresh(log,s=>'nw:'+s.body.slice(0,50))){
    if(out.length>=n)break;let q=null;const x={key:'nw:'+s.body.slice(0,50),src:{name:'Wikipedia: '+s.title,url:wlink(s.title)}};
    const p=s.links.filter(l=>folk.includes(l[0])&&!used.has(l[0]))[0],when='In the news, '+dayName(s.day)+'. ';
    const j=p?jobOf(info[p[0]]):'',o=p?folk.filter(f=>jobOf(info[f])===j&&!s.links.some(l=>l[0]===f)&&!s.body.includes(noBr(f))):[];
    if(p&&o.length>2){
      q=mc(when+'Who is missing?',noBr(p[0]),shuffle(o).map(noBr),{...x,body:redact(s.body,noBr(p[0]))});used.add(p[0])}
    else{const c=LANDS.filter(l=>new RegExp('\\b'+reEsc(l.n)+'\\b').test(s.body)&&!/^(United States)$/.test(l.n))[0];
      if(c&&!used.has(c.id)){used.add(c.id);const st=c.n.split(' ').length>1?reEsc(c.n):reEsc(c.n.slice(0,Math.max(4,c.n.length-3)))+'\\p{L}*';
        const near=LANDS.filter(l=>l!==c&&l.reg===c.reg&&!s.body.includes(l.n));
        q=mc(when+'Which country is missing?',c.n,shuffle(near.filter(l=>l.sub===c.sub)).concat(shuffle(near)).map(l=>l.n),{...x,body:s.body.replace(new RegExp('(?<!\\p{L})'+st,'gu'),'_____')})}}
    if(q&&q.opts.length===4&&q.body.includes('_____')&&q.body.replace(/_____/g,'').length>40)out.push(q);
  }
  const h=await rss,mix=[];while(mix.length<n&&(h.length||out.length)){if(h.length)mix.push(h.shift());if(out.length&&mix.length<n)mix.push(out.shift())}
  return mix;
}
const bornIn=p=>{const m=((p&&p.description)||'').match(/born (\d{4})/);return m?+m[1]:0};
async function genCeleb(n,ctx){
  const urls=['https://feeds.bbci.co.uk/news/entertainment_and_arts/rss.xml','https://www.theguardian.com/lifeandstyle/celebrity/rss','https://www.theguardian.com/music/rss','https://www.theguardian.com/tv-and-radio/rss','https://metro.co.uk/entertainment/showbiz/feed/','https://www.dailyrecord.co.uk/entertainment/celebrity/?service=rss'];
  const [heads,info]=await Promise.all([feeds(urls).then(l=>headlineQs(l,Math.ceil(n*.6),shuffle(CELEBS).slice(0,40),'Celebrity news')).catch(()=>[]),
    wiki(shuffle(CELEBS).slice(0,40),['description','pageviews','pageimages']).catch(()=>({}))]);
  const c=Object.keys(info).filter(t=>bornIn(info[t])),out=[...heads],same=(t,k)=>shuffle(c.filter(x=>x!==t&&jobOf(info[x])===jobOf(info[t]))).concat(shuffle(c.filter(x=>x!==t))).slice(0,k);
  const views=t=>Object.entries(info[t].pageviews||{}).sort().slice(-14).reduce((a,b)=>a+(b[1]||0),0);
  const make=[
    ()=>{const four=shuffle(c).slice(0,4).sort((a,b)=>views(b)-views(a));if(four.length<4||!views(four[3])||views(four[0])<views(four[1])*1.15)return null;
      return mc('Who has been looked up most on Wikipedia in the last two weeks?',noBr(four[0]),four.slice(1).map(noBr),{note:four.map(t=>noBr(t)+': '+views(t).toLocaleString('en-GB')).join('. ')+' views.',key:'cv:'+four.join(),src:{name:'Wikipedia page views',url:'https://pageviews.wmcloud.org'}})},
    ()=>{const t=pick(c);if(!t)return null;const y=bornIn(info[t]);const o=yearOpts(y);return {type:'mc',text:'In which year was '+noBr(t)+' born?',opts:o.map(String),c:o.indexOf(y),key:'birth:'+t,src:wsrc(info[t].title)}},
    ()=>{const s=fresh(STAGE,s=>'st:'+s[0])[rnd(4)];return mc('Which star was born '+s[1]+'?',s[0],shuffle(STAGE.filter(x=>x!==s&&x[2]===s[2])).map(x=>x[0]),{key:'st:'+s[0],src:{name:'Full Marks real names list'}})},
    ()=>{const four=shuffle(c).slice(0,4).sort((a,b)=>bornIn(info[a])-bornIn(info[b]));if(four.length<4||bornIn(info[four[0]])===bornIn(info[four[1]]))return null;
      return mc('Who is the oldest?',noBr(four[0]),four.slice(1).map(noBr),{note:four.map(t=>noBr(t)+', '+bornIn(info[t])).join('. ')+'.',key:'ol:'+four.join(),src:wsrc(info[four[0]].title)})},
    ()=>{const t=fresh(c.filter(t=>info[t].thumbnail),t=>'pic:'+t)[0];return t?mc('Who is this?',noBr(t),same(t,9).map(noBr),{media:{img:info[t].thumbnail.source,fx:'blur'},key:'pic:'+t,src:wsrc(info[t].title)}):null}
  ];
  const keys=new Set();for(let i=0,g=0;out.length<n&&g<60;g++){const q=make[i++%make.length]();if(q&&q.opts.length===4&&!keys.has(q.key)){keys.add(q.key);out.push(q)}}
  return shuffle(out);
}
const NM=/(?<!\p{L})\p{Lu}[\p{L}'’.\-]+(?: (?:\p{Lu}[\p{L}'’.\-]*|de|van|von|del|di))* \p{Lu}[\p{L}'’\-]+/gu;
function castOf(p,title){
  const tw=new Set(noBr(title).split(/\W+/));
  for(const s of sentences(p.extract||'')){if(!/\b(stars?|starring|cast|appears?|supporting|portray)/i.test(s))continue;
    const t=s.replace(/\b(?:directed|written|produced|created|composed|story|screenplay|based on|inspired)\b[^,.;]*? by [^,.;]+/gi,'').replace(/\s+as\s+(?:(?!\bwith\b|\balongside\b)[^,;.])+/g,'').replace(/,? (?:who|whose|which|where)\b[^.;]*/g,'').replace(/\bJr\./g,'Jr');
    const m=[...t.matchAll(NM)].map(x=>x[0]).filter(x=>!x.split(' ').some(w=>tw.has(w)&&w.length>3)&&!/Film|Award|Theat|Studio|Pictures|Entertainment|Animation|Disney|American|British|Universal|Warner|Century/.test(x));
    if(m.length>=2)return m.slice(0,3)}
  return null;
}
async function genMovie(n,ctx){
  const pool=poolOf('film',ctx),cand=fresh(pool,t=>'mv:'+t).slice(0,20);
  const d=await wiki(cand,['extracts','description']);
  const dir=t=>{const m=((d[t]&&d[t].description)||'').match(/film (?:directed )?by (.+)$/i);return m?m[1]:null},dirs=[...new Set(cand.map(dir).filter(Boolean))];
  const emo=fresh(EMOJI.film,e=>'em:'+e[1]);const out=[];let i=rnd(5);
  for(const t of cand){
    if(out.length>=n)break;const p=d[t];if(!p)continue;const x={key:'mv:'+t,src:wsrc(p.title)},name=noBr(t);
    for(let k=0;k<5;k++){let q=null;const kind=(i+k)%5;
      if(kind===0&&dir(t)&&dirs.length>3)q=mc('Who directed '+name+'?',dir(t),shuffle(dirs.filter(y=>y!==dir(t)&&!y.split(' ').some(w=>w.length>4&&dir(t).includes(w)))),x);
      if(kind===1){const c=castOf(p,t);if(c)q=mc('Which film stars '+(c.length>2?c[0]+', '+c[1]+' and '+c[2]:c.join(' and '))+'?',name,others(pool,t),x)}
      if(kind===2){const y=((p.description||'').match(/^(\d{4}) /)||[])[1];if(y){const o=yearOpts(+y);q={type:'mc',text:'In which year did '+name+' come out?',opts:o.map(String),c:o.indexOf(+y),...x}}}
      if(kind===3&&emo.length){const e=emo.shift();q=mc('Which film is this?',e[1],shuffle(EMOJI.film).map(y=>y[1]),{media:{emoji:e[0]},key:'em:'+e[1]})}
      if(kind===4){const c=clue(p,t,true);if(c)q=mc('Which film is this?',name,others(pool,t),{...x,body:c})}
      if(q&&q.opts.length===4){out.push(q);i=kind+1;break}}
  }
  return out;
}
const NEWR={news:{t:'Current affairs',i:'📰',b:'Stories from the last two weeks, with a name or a country missing.',g:genNews,s:'the news services'},
 celeb:{t:'Celebrity Juice',i:'💅',b:'Showbiz headlines, real names, ages and who everyone is looking up.',g:genCeleb,s:'the celebrity news services'},
 movie:{t:'Movie round',i:'🎬',b:'Directors, casts, release years, emoji and plots.',g:genMovie,s:'Wikipedia'}};
{const old={...ROUNDS};for(const k in old)delete ROUNDS[k];for(const k in old){ROUNDS[k]=old[k];if(k==='picture')Object.assign(ROUNDS,NEWR)}}

/* ---------- backup route: when two devices cannot link directly, encrypted messages go through a public relay ---------- */
const RELAYS=()=>window.__RELAYS||['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt'];
const te=new TextEncoder(),td=new TextDecoder();
class Mqtt{
  constructor(url,topic,onmsg,onstate){Object.assign(this,{url,topic,onmsg,onstate,dead:false,up:false,tries:0});this.open()}
  open(){
    if(this.dead)return;let w;const again=()=>{if(w!==this.w)return;this.w=null;clearInterval(this.hb);clearTimeout(this.to);if(this.up){this.up=false;this.onstate()}if(!this.dead)setTimeout(()=>this.open(),Math.min(15000,1000*2**this.tries++))};
    try{w=this.w=new WebSocket(this.url,'mqtt')}catch(e){this.w=w=null;return}
    w.binaryType='arraybuffer';let buf=new Uint8Array(0);
    this.to=setTimeout(()=>{if(!this.up)try{w.close()}catch(e){}},9000);
    w.onopen=()=>this.pkt(0x10,[...this.str('MQTT'),4,2,0,40,...this.str('fm'+Math.random().toString(36).slice(2,14))]);
    w.onclose=again;w.onerror=()=>{try{w.close()}catch(e){}};
    w.onmessage=e=>{
      const n=new Uint8Array(e.data),b=new Uint8Array(buf.length+n.length);b.set(buf);b.set(n,buf.length);buf=b;this.heard=Date.now();
      for(;;){
        let len=0,mul=1,i=1,x;do{if(i>=buf.length)return;x=buf[i++];len+=(x&127)*mul;mul*=128}while(x&128);
        if(buf.length<i+len)return;const type=buf[0]>>4,body=buf.slice(i,i+len);buf=buf.slice(i+len);
        if(type===2){if(body[1]!==0){w.close();return}this.pkt(0x82,[0,1,...this.str(this.topic),0])}
        else if(type===9){this.up=true;this.tries=0;this.heard=Date.now();this.hb=setInterval(()=>{if(Date.now()-this.heard>45000){w.close();return}this.pkt(0xC0,[])},15000);this.onstate()}
        else if(type===3){const tl=body[0]*256+body[1];this.onmsg(body.slice(2+tl))}
      }};
  }
  str(s){const b=te.encode(s);return[b.length>>8,b.length&255,...b]}
  pkt(h,body){let n=body.length;const l=[];do{let x=n%128;n=Math.floor(n/128);l.push(n?x|128:x)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=h;o.set(l,1);o.set(body,1+l.length);if(this.w&&this.w.readyState===1)this.w.send(o)}
  pub(topic,data){const t=this.str(topic),b=new Uint8Array(t.length+data.length);b.set(t);b.set(data,t.length);this.pkt(0x30,b)}
  close(){this.dead=true;clearInterval(this.hb);clearTimeout(this.to);const w=this.w;this.w=null;this.up=false;try{w&&w.close()}catch(e){}}
}
/* the room code makes the channel name and the key, so the code itself is never sent */
async function relayKeys(code){
  const base=await crypto.subtle.importKey('raw',te.encode('full-marks/'+code),'PBKDF2',false,['deriveBits']);
  const bits=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('full-marks-quiz-room-v2'),iterations:150000},base,512));
  return{topic:'fullmarksquiz2/'+[...bits.slice(32,48)].map(x=>x.toString(16).padStart(2,'0')).join(''),key:await crypto.subtle.importKey('raw',bits.slice(0,32),'AES-GCM',false,['encrypt','decrypt'])};
}
const canRelay=()=>!!(window.WebSocket&&window.crypto&&crypto.subtle);
/* once two devices have met, they agree a fresh key that never travels, so the room code alone cannot open their messages */
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),unb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
const newPair=async()=>{const p=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']);return{p,pub:b64(await crypto.subtle.exportKey('raw',p.publicKey))}};
const meet=async(pair,pub)=>crypto.subtle.deriveKey({name:'ECDH',public:await crypto.subtle.importKey('raw',unb64(pub),{name:'ECDH',namedCurve:'P-256'},false,[])},pair.p.privateKey,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
class Wire{ /* one link over one relay server, with sealing, ordering and splitting of long messages */
  constructor(key){this.key=key;this.out=Promise.resolve();this.in=Promise.resolve();this.parts={}}
  send(mq,topic,from,obj,sess){
    const s=JSON.stringify(obj),id=Math.random().toString(36).slice(2,8),n=Math.ceil(s.length/20000);
    this.out=this.out.then(async()=>{const head=sess?new Uint8Array([1,...te.encode(from.padEnd(10,'0').slice(0,10))]):new Uint8Array([0]);
      for(let i=0;i<n;i++){const iv=crypto.getRandomValues(new Uint8Array(12));
      const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},sess||this.key,te.encode(JSON.stringify([from,id,i,n,s.slice(i*20000,(i+1)*20000)]))));
      const o=new Uint8Array(head.length+12+c.length);o.set(head);o.set(iv,head.length);o.set(c,head.length+12);mq.pub(topic,o)}}).catch(e=>console.warn('relay send',e));
  }
  read(b,cb,sessOf,stranger){
    this.in=this.in.then(async()=>{
      let key=this.key,at=1;
      if(b[0]===1){const id=td.decode(b.slice(1,11));key=sessOf(id);at=11;if(!key)return stranger&&stranger(id)}else if(b[0]!==0)return;
      let from,id,i,n,s;try{[from,id,i,n,s]=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(at,at+12)},key,b.slice(at+12))))}catch(e){return}
      const known=b[0]===1;
      if(n===1)return cb(from,JSON.parse(s),known);
      const k=from+id,p=this.parts[k]||(this.parts[k]=[]);if(!(n<400&&i<n))return;p[i]=s;
      if(p.filter(x=>x!==undefined).length===n){delete this.parts[k];return cb(from,JSON.parse(p.join('')),known)}
    }).catch(e=>console.error(e));
  }
}
class RelayHost{
  constructor(code,accept,onstate){this.mqs=[];this.links={};this.sess={};this.dead=false;
    if(canRelay())Promise.all([relayKeys(code),newPair()]).then(([{topic,key},pair])=>{if(this.dead)return;
      RELAYS().forEach((url,r)=>{const wire=new Wire(key);const mq=new Mqtt(url,topic+'/h',b=>wire.read(b,async(from,m,known)=>{
        const id=r+':'+from;let c=this.links[id];
        if(m.t==='_hi'&&!known){
          if(typeof m.pk!=='string')return;
          this.sess[id]=await meet(pair,m.pk);
          if(!c||!c.open){c=this.links[id]={open:true,h:{},on(e,f){this.h[e]=f},send:o=>{if(c.open)wire.send(mq,topic+'/'+from,'h',o,this.sess[id])},close:()=>{if(!c.open)return;c.send({t:'_bye'});c.open=false;delete this.links[id];c.h.close&&c.h.close()}};accept(c)}
          return wire.send(mq,topic+'/'+from,'h',{t:'_ok',pk:pair.pub});
        }
        if(!known||!c||!c.open)return;
        if(m.t==='_bye'){c.open=false;delete this.links[id];return c.h.close&&c.h.close()}
        c.h.data&&c.h.data(m)},id=>this.links[r+':'+id]&&this.sess[r+':'+id],id=>wire.send(mq,topic+'/'+id,'h',{t:'_who'})),onstate);this.mqs.push(mq)})}).catch(e=>console.warn(e))}
  get up(){return this.mqs.some(m=>m.up)}
  close(){this.dead=true;setTimeout(()=>this.mqs.forEach(m=>m.close()),500)}
}
class RelayClient{ /* tries every relay server, keeps the first the host answers on */
  constructor(code,on){this.mqs=[];this.open=false;this.dead=false;const me=(Math.random().toString(36).slice(2)+'0000000000').slice(0,10);
    if(canRelay())Promise.all([relayKeys(code),newPair()]).then(([{topic,key},pair])=>{if(this.dead)return;
      const t0=Date.now();RELAYS().forEach((url,r)=>{const wire=new Wire(key),mq=new Mqtt(url,topic+'/'+me,b=>wire.read(b,async(from,m,known)=>{
          if(from!=='h'||this.dead)return;
          if(m.t==='_who'&&!known)return wire.send(mq,topic+'/h',me,{t:'_hi',pk:pair.pub});
          if(m.t==='_ok'&&!known){if(this.open&&this.use.mq!==mq)return;const renewed=this.pk!==m.pk;if(renewed||!this.sess){this.sess=await meet(pair,m.pk);this.pk=m.pk}
            if(!this.open){this.open=true;this.use={wire,mq};this.mqs.filter(x=>x!==mq).forEach(x=>x.close());clearInterval(this.knock);on.open()}else if(renewed||Date.now()-this.at>3000)on.open();this.at=Date.now();return}
          if(!known||!this.use||this.use.mq!==mq)return;
          if(m.t==='_bye'){this.open=false;return on.close()}
          on.data(m)},()=>this.sess),()=>{hi()});
        const hi=()=>{if(mq.up&&!this.open&&Date.now()-t0>=r*4500)wire.send(mq,topic+'/h',me,{t:'_hi',pk:pair.pub})};
        this.mqs.push(mq);(this.his=this.his||[]).push(hi)});
      this.knock=setInterval(()=>this.his.forEach(f=>f()),1500);this.topic=topic+'/h';this.me=me}).catch(e=>console.warn(e))}
  send(o){if(this.open)this.use.wire.send(this.use.mq,this.topic,this.me,o,this.sess)}
  close(){if(this.dead)return;if(this.open)this.send({t:'_bye'});this.open=false;this.dead=true;clearInterval(this.knock);setTimeout(()=>this.mqs.forEach(m=>m.close()),500)}
}

/* ---------- host: owns the whole game ---------- */
const PREFIX='fullmarks-quiz-2-', LETTERS='ABCDEFGHJKMNPQRSTUVWXYZ';
const COLOURS=['#F4B63F','#E4572E','#5AA9E6','#B388EB','#7BC96F','#F28DB2','#3DCCC7','#C9A27A','#FF8C42','#9AD1D4','#D4E157','#A1887F'];
const peerOpts=()=>window.__PEER_OPTS||{debug:0};
let H=null; /* host runtime */
const DEFAULTS={mode:'shared',audience:'pub',per:5,rounds:['trivia','picture','music','closest','bluff','reveal'],topic:'',eras:Object.keys(MUSIC),pace:1,auto:true,speed:true};

class Host{
  constructor(settings,resume){
    this.links={};this.peer=null;this.online=false;
    this.G=resume||{code:code2(),settings:{...DEFAULTS,...settings},players:{},phase:'lobby',k:1,plan:[],data:{},ri:-1,qi:-1,ans:{},drawings:[],notice:''};
    this.pending={};this.G.settings={...DEFAULTS,...this.G.settings};
    if(resume){for(const p of Object.values(this.G.players))p.on=p.id==='host';
      const g=this.G;g.paused=false;g.k++;
      if(['loading','intro','sourceerror'].includes(g.phase)){this.G.ri--;}
      else if(['ask','vote','pick','reveal','memory','event3'].includes(g.phase)&&g.qi>=0){if(g.phase!=='reveal')g.qi--;}
    }
    this.openRoutes();
    this.timer=setInterval(()=>this.tick(),200);
    this.sweeper=setInterval(()=>this.sweep(),3000);
    this.resume=resume?{...resume}:null;
  }
  boot(){const g=this.G;if(!this.resume)return this.push();
    const ph=this.resume.phase;this.resume=null;
    if(ph==='lobby'||ph==='final')return this.push();
    if(ph==='loading'||ph==='intro'||ph==='sourceerror')return this.nextRound();
    if(ph==='board'||ph==='roundvote3')return this.nextRound();
    if(!g.data[g.ri]){g.ri--;return this.nextRound()}
    return this.nextQ();
  }
  openRoutes(){this.connect();if(this.relay)this.relay.close();this.relay=new RelayHost(this.G.code,c=>this.accept(c),()=>this.push())}
  net(){return this.online||!!(this.relay&&this.relay.up)}
  connect(tries=0){
    if(this.closed)return;
    const p=this.peer=new Peer(PREFIX+this.G.code,peerOpts());
    p.on('open',()=>{this.online=true;this.netErr='';this.push()});
    p.on('connection',c=>this.accept(c));
    p.on('disconnected',()=>{this.online=false;if(!p.destroyed)setTimeout(()=>{try{!p.destroyed&&p.reconnect()}catch(e){}},1500)});
    p.on('error',e=>{
      if(e.type==='unavailable-id'){p.destroy();
        if(this.G.phase==='lobby'&&!Object.values(this.G.players).some(x=>x.id!=='host')&&!this.wasResumed){this.G.code=code2();this.openRoutes()}
        else if(tries<40)setTimeout(()=>this.connect(tries+1),3000);
      }else if(['network','server-error','socket-error','socket-closed'].includes(e.type)){this.netErr='Cannot reach the joining service. Check your internet connection.';this.push();
        if(p.destroyed||!p.open)setTimeout(()=>{if(!this.online&&this.peer===p){p.destroy();this.connect(tries+1)}},4000)}
    });
  }
  accept(c){
    c.on('data',m=>{try{this.recv(c,m)}catch(e){console.error(e)}});
    c.on('close',()=>{const p=this.G.players[c.pid];if(p&&this.links[c.pid]===c){p.on=false;delete this.links[c.pid];this.push();this.done()}});
  }
  recv(c,m){
    if(!m||typeof m!=='object')return;
    if(m.t==='hello'){
      const id=String(m.pid||'').slice(0,40);if(!id||id==='host')return;
      const old=this.links[id];if(old&&old!==c)try{old.close()}catch(e){}
      c.pid=id;this.links[id]=c;c.seen=Date.now();
      this.join(id,m);return;
    }
    if(!c.pid)return;c.seen=Date.now();
    if(m.t==='ping'){c.send({t:'pong'});const p=this.G.players[c.pid];if(p&&!p.on){p.on=true;this.push()}else if(p&&m.s!==this.vs)c.send({t:'v',v:this.view(c.pid)});return}
    this.msg(c.pid,m);
  }
  join(id,m){
    const g=this.G,name=String(m.name||'Player').trim().slice(0,16)||'Player';
    let p=g.players[id];
    if(!p){const n=Object.keys(g.players).length;p=g.players[id]={id,score:0,joker:null,col:COLOURS[n%COLOURS.length],stats:{right:0,fooled:0,fast:0,n:0}}}
    let nm=name,i=2;while(Object.values(g.players).some(x=>x.id!==id&&x.name.toLowerCase()===nm.toLowerCase()))nm=name.slice(0,14)+' '+i++;
    Object.assign(p,{name:nm,junior:!!m.junior,here:!!m.here,on:true});
    this.push();
  }
  kick(id){const l=this.links[id];if(l){l.send({t:'bye'});setTimeout(()=>l.close(),300);delete this.links[id]}delete this.G.players[id];this.push()}
  sweep(){let ch=false;for(const id in this.links){const c=this.links[id];if(Date.now()-c.seen>14000&&this.G.players[id]&&this.G.players[id].on){this.G.players[id].on=false;ch=true}}if(ch){this.push();this.done()}}
  send(id,m){if(id==='host'||id==='screen')return onHostMsg(m);const l=this.links[id];if(l&&l.open)try{l.send(m)}catch(e){}}
  all(m,skip){for(const id in this.links)if(id!==skip)this.send(id,m);if(skip!=='host')onHostMsg(m)}
  push(){this.vs=(this.vs||0)+1;for(const id in this.links)if(this.G.players[id])this.send(id,{t:'v',v:this.view(id)});onHostMsg({t:'v',v:this.view(this.me())});this.save()}
  me(){return this.G.players.host?'host':'screen'}
  save(){clearTimeout(this.sv);this.sv=setTimeout(()=>{try{const g={...this.G};sessionStorage.setItem('fullmarks-game',JSON.stringify({at:Date.now(),g}))}catch(e){}},150)}

  /* flow */
  enter(phase,secs){const g=this.G;g.phase=phase;g.k++;g.dur=secs?secs*1000:0;g.deadline=secs?Date.now()+secs*1000:0;g.startAt=Date.now();g.paused=false;this.push()}
  active(){return Object.values(this.G.players).filter(p=>p.on)}
  tick(){
    const g=this.G;if(g.paused||!g.deadline)return;
    if(g.phase==='ask'&&this.q().type==='draw'){const h=this.hintLevel();if(h!==g.hint){g.hint=h;this.push()}}
    if(Date.now()>=g.deadline){g.deadline=0;this.advance()}
  }
  pause(){const g=this.G;if(!g.deadline&&!g.paused)return;
    if(g.paused){g.deadline=Date.now()+g.left;g.startAt=Date.now()-(g.dur-g.left);g.paused=false}else{g.left=Math.max(500,g.deadline-Date.now());g.paused=true}
    this.push()}
  advance(){
    const g=this.G;
    switch(g.phase){
      case'intro':g.qi=-1;return this.nextQ();
      case'pick':g.word=g.word||this.q().words[0];return this.startDraw();
      case'ask':return this.q().type==='bluff'?this.startVote():this.reveal();
      case'vote':return this.reveal();
      case'reveal':return this.nextQ();
      case'board':return this.nextRound();
    }
  }
  start(){
    const g=this.G,s=g.settings;g.plan=s.rounds.filter(r=>ROUNDS[r]&&(r!=='topic'||s.topic.trim()));
    if(!g.plan.length)return;
    g.data={};this.pending={};g.ri=-1;g.drawings=[];g.notice='';
    for(const p of Object.values(g.players)){p.score=0;p.joker=null;p.stats={right:0,fooled:0,fast:0,n:0}}
    this.nextRound();
  }
  ctx(){const s=this.G.settings;return{family:s.audience==='family',topic:s.topic.trim(),eras:s.eras,players:this.active().map(p=>p.id)}}
  prep(i){
    const g=this.G,t=g.plan[i];if(!t)return Promise.resolve();
    if(g.data[i])return Promise.resolve(g.data[i]);
    if(!this.pending[i])this.pending[i]=makeRound(t,g.settings.per,this.ctx()).then(r=>{delete this.pending[i];g.data[i]=r;this.save();return r});
    return this.pending[i];
  }
  async nextRound(){
    const g=this.G;g.ri++;g.qi=-1;g.res=null;
    while(g.plan[g.ri]&&ROUNDS[g.plan[g.ri]].min>this.active().length)g.plan.splice(g.ri,1);
    if(g.ri>=g.plan.length)return this.finish();
    const i=g.ri,d=g.data[i];
    if(d&&d.type==='music'&&Date.now()-d.at>6*60000)delete g.data[i];
    if(g.plan[i]==='draw')delete g.data[i];
    g.roundStart=Object.fromEntries(Object.values(g.players).map(p=>[p.id,p.score]));
    if(!g.data[i]){this.enter('loading');await Promise.all([this.prep(i),wait(400)]);if(g.ri!==i||g.phase!=='loading')return}
    const r=g.data[i];
    this.enter('intro',g.settings.auto?(r.warn?14:12):0);
    if(g.plan[i+1]&&g.plan[i+1]!=='draw')this.prep(i+1);
  }
  round(){return this.G.data[this.G.ri]}
  q(){const r=this.round();return r&&r.qs[this.G.qi]||{}}
  secs(q){const g=this.G,base={mc:20,num:35,order:45,pin:35,draw:80,bluff:80}[q.type]+(q.media&&q.media.audio?12:0)+(q.media&&q.media.fx==='blur'?6:0);return Math.round(base*g.settings.pace)}
  nextQ(){
    const g=this.G,r=this.round();g.qi++;g.ans={};g.res=null;g.opts=null;g.word='';g.strokes=[];g.guesses=[];g.hint=0;
    if(g.qi>=r.qs.length){if(g.ri>=g.plan.length-1)return this.finish();return this.enter('board',g.settings.auto?14:0)}
    const q=this.q();
    if(q.type==='draw'){const d=g.players[q.drawer];if(!d||!d.on)return this.nextQ();return this.enter('pick',15)}
    const au=q.media&&q.media.audio,ex=au&&au.match(/exp=(\d+)/);
    if(ex&&+ex[1]*1000<Date.now()+40000){const i=g.ri,at=g.qi;delete g.data[i];this.enter('loading');
      return this.prep(i).then(n=>{g.qi=Math.min(at,n.qs.length-1);this.enter('ask',this.secs(this.q()))})}
    this.enter('ask',this.secs(q));
  }
  startDraw(){this.enter('ask',this.secs(this.q()))}
  hintLevel(){const g=this.G,f=1-(g.deadline-Date.now())/g.dur;return f>.75?2:f>.45?1:0}
  mask(){const g=this.G;const w=g.word,idx=[...w].map((c,i)=>/[a-z]/i.test(c)?i:-1).filter(i=>i>=0),show=new Set();
    if(g.hint>0)show.add(idx[0]);if(g.hint>1&&idx.length>3)show.add(idx[Math.floor(idx.length/2)]);
    return[...w].map((c,i)=>c===' '?'  ':/[a-z]/i.test(c)&&!show.has(i)?'_':c)}
  startVote(){
    const g=this.G,q=this.q(),m=[];const add=(t,by)=>{const e=m.find(x=>plain(x.t)===plain(t));if(e){if(by)e.by.push(by)}else m.push({t,by:by?[by]:[]})};
    m.push({t:q.truth,truth:true,by:[]});
    for(const id in g.ans)add(cap(g.ans[id].v),id);
    for(const d of q.decoys){if(m.length>=Math.max(4,Math.min(6,1+Object.keys(g.ans).length)))break;add(d,null)}
    g.opts=shuffle(m);g.fakes=g.ans;g.ans={};
    this.enter('vote',Math.round(24*g.settings.pace)+readTime3(g.opts.map(o=>o.t),g.settings));
  }
  /* messages from players */
  msg(id,m){
    const g=this.G,p=g.players[id];if(!p)return;const q=this.q();
    if(m.t==='react'&&typeof m.e==='string'){if(Date.now()-(p.rx||0)<250)return;p.rx=Date.now();if(REACT.includes(m.e))this.all({t:'react',e:m.e,n:p.name});return}
    if(m.t==='joker'&&g.phase==='intro'){if(p.joker===null)p.joker=g.ri;else if(p.joker===g.ri)p.joker=null;this.push();return}
    if(m.t==='set'){p.junior=!!m.junior;p.here=!!m.here;this.push();return}
    if(m.t==='sync'){this.send(id,{t:'strokes',l:g.strokes||[]});return}
    if(m.t==='pick'&&g.phase==='pick'&&id===q.drawer&&q.words.includes(m.w)){g.word=m.w;this.startDraw();return}
    if(m.t==='st'&&g.phase==='ask'&&q.type==='draw'&&id===q.drawer&&!g.paused){
      const s=g.strokes;
      if(m.op==='new'){if(s.length>900)return;s.push({c:String(m.c).slice(0,9),w:clamp(+m.w||6,2,60),p:m.p.slice(0,2).map(Number)})}
      else if(m.op==='pts'){const l=s[s.length-1];if(!l||!Array.isArray(m.p))return;l.p.push(...m.p.slice(0,400).map(Number))}
      else if(m.op==='undo')s.pop();else if(m.op==='clear')s.length=0;
      this.all(m,id);return}
    if(m.k!==g.k||g.paused)return;
    if(m.t==='guess'&&g.phase==='ask'&&q.type==='draw'&&id!==q.drawer&&!g.ans[id]){
      const t=String(m.v||'').trim().slice(0,40);if(!t)return;const a=plain(t),b=plain(g.word);
      if(a===b||(b.length>4&&lev(a,b)<=1)){g.ans[id]={v:t,at:this.at()};this.send(id,{t:'toast',m:'Correct! It was '+g.word+'.'})}
      else{g.guesses.push({n:p.name,t});if(g.guesses.length>40)g.guesses.shift();if(b.length>3&&(lev(a,b)<=2||(a.length>3&&b.includes(a))))this.send(id,{t:'toast',m:'Close! Try again.'})}
      this.push();this.done();return}
    if(m.t!=='ans')return;
    if(g.ans[id])return;
    let v=m.v;
    if(g.phase==='vote'){v=+v;if(!g.opts[v]||g.opts[v].by.includes(id))return}
    else if(g.phase!=='ask')return;
    else if(q.type==='mc'){v=+v;if(!(v>=0&&v<q.opts.length))return}
    else if(q.type==='num'){v=+v;if(!isFinite(v))return}
    else if(q.type==='order'){if(!Array.isArray(v)||v.length!==4||new Set(v).size!==4)return;v=v.map(Number)}
    else if(q.type==='pin'){v={lat:clamp(+v.lat,-90,90),lon:clamp(+v.lon,-180,180)};if(!isFinite(v.lat+v.lon))return}
    else if(q.type==='bluff'){v=String(v||'').trim().replace(/\s+/g,' ').replace(/\.$/,'').slice(0,90);if(v.length<2)return;
      if(near(v,q.truth)){this.send(id,{t:'nudge',m:'That is too close to the real answer. Try a different one.'});return}}
    else return;
    g.ans[id]={v,at:this.at()};this.push();this.done();
  }
  at(){const g=this.G;return clamp((Date.now()-g.startAt)/(g.dur||1),0,1)}
  done(){
    const g=this.G;if(!['ask','vote'].includes(g.phase)||g.paused)return;const q=this.q();
    const need=this.active().filter(p=>!(q.type==='draw'&&p.id===q.drawer));
    if(need.length&&need.every(p=>g.ans[p.id])&&g.deadline-Date.now()>900){g.deadline=Date.now()+700}
  }
  reveal(){
    const g=this.G,q=this.q(),res={},pl=Object.values(g.players),A=g.ans;
    const sp=(at,p)=>g.settings.speed?(p.junior?800:Math.round(600+400*(1-at))):1000;
    if(q.type==='mc')for(const p of pl){const a=A[p.id];if(a)res[p.id]={v:a.v,ok:a.v===q.c,pts:a.v===q.c?sp(a.at,p):0}}
    if(q.type==='num'||q.type==='pin'){
      const es=[];for(const p of pl){const a=A[p.id];if(!a)continue;const e=q.type==='num'?Math.abs(a.v-q.a):miles([a.v.lat,a.v.lon],[q.lat,q.lon]);es.push(e);
        const sc=(q.type==='num'?q.scale:1100)*(p.junior?2:1);res[p.id]={v:a.v,e,pts:Math.round(800*Math.exp(-e/sc))}}
      const best=Math.min(...es);for(const id in res){const r=res[id];r.best=r.e===best;if(r.best)r.pts+=200;r.ok=r.best;if(q.type==='num'&&r.e<1e-9)r.exact=true}}
    if(q.type==='order')for(const p of pl){const a=A[p.id];if(!a)continue;const n=a.v.filter((x,i)=>q.years[x]===q.years[q.right[i]]).length;res[p.id]={v:a.v,n,ok:n===4,pts:n*200+(n===4?200:0)}}
    if(q.type==='draw'){const n=pl.filter(p=>p.on&&p.id!==q.drawer).length||1;let got=0;
      for(const id in A){got++;res[id]={v:A[id].v,ok:true,pts:Math.round(500+500*(1-A[id].at))}}
      res[q.drawer]={drew:true,ok:got>0,pts:Math.round(800*got/n)};
      if(g.strokes.length)g.drawings.push({w:g.word,by:(g.players[q.drawer]||{}).name||'',s:g.strokes})}
    if(q.type==='bluff'){
      for(const p of pl){const a=A[p.id];if(a){const o=g.opts[a.v];res[p.id]={v:a.v,ok:!!o.truth,pts:o.truth?1000:0}}}
      for(const id in A){const o=g.opts[A[id].v];for(const by of o.by){if(by===id)continue;const r=res[by]||(res[by]={pts:0});r.pts+=500/o.by.length;r.fool=(r.fool||0)+1}}
      for(const id in res)res[id].pts=Math.round(res[id].pts)}
    for(const id in res){const p=g.players[id],r=res[id];if(!p)continue;
      if(p.joker===g.ri){r.pts*=2;r.x2=true}
      p.score+=r.pts;if(r.ok&&!r.drew)p.stats.right++;if(r.fool)p.stats.fooled+=r.fool;if(A[id]&&q.type==='mc'){p.stats.fast+=A[id].at;p.stats.n++}}
    g.res=res;
    const len=(q.note||'').length;
    this.enter('reveal',g.settings.auto?(q.type==='bluff'||q.type==='order'?12:9)+(len>120?4:0):0);
  }
  finish(){
    const g=this.G,pl=Object.values(g.players),aw=[];
    if(pl.length>1){
      const top=(f,min)=>{const s=[...pl].sort((a,b)=>f(b)-f(a));return f(s[0])>min&&f(s[0])>f(s[1])?s[0]:null};
      let a=top(p=>p.stats.right,0);if(a)aw.push(['Most correct answers',a.name,a.stats.right+' right']);
      a=top(p=>p.stats.fooled,0);if(a)aw.push(['Best bluffer',a.name,'fooled '+a.stats.fooled]);
      a=top(p=>p.stats.n>2?1-p.stats.fast/p.stats.n:0,0);if(a)aw.push(['Quickest finger',a.name,'on four-answer questions']);
    }
    g.awards=aw;this.enter('final');
    this.all({t:'gallery'});g.drawings.slice(0,8).forEach((d,i)=>this.all({t:'gal',i,d}));
  }
  lobby(){const g=this.G;g.phase='lobby';g.ri=-1;for(const p of Object.values(g.players))if(!p.on&&p.id!=='host')delete g.players[p.id];this.enter('lobby')}
  end(){this.all({t:'bye'},'host');clearInterval(this.timer);clearInterval(this.sweeper);clearTimeout(this.sv);try{sessionStorage.removeItem('fullmarks-game')}catch(e){}setTimeout(()=>{this.peer.destroy();this.relay.close()},600)}

  /* what one device is allowed to see */
  view(id){
    const g=this.G,s=g.settings,p=g.players[id],r=this.round(),q=this.q();
    const v={s:this.vs,k:g.k,phase:g.phase,code:g.code,mode:s.mode,me:p?id:null,screen:id==='screen',here:p?!!p.here:false,junior:p?!!p.junior:false,
      players:Object.values(g.players).map(x=>({id:x.id,name:x.name,col:x.col,score:x.score,on:x.on,jr:x.junior,joker:x.joker,in:['ask','vote'].includes(g.phase)?!!g.ans[x.id]:undefined})),
      endsIn:g.paused?g.left:g.deadline?g.deadline-Date.now():0,dur:g.dur,paused:!!g.paused,total:g.plan.length,ri:g.ri};
    if(g.phase==='lobby'){v.rounds=s.rounds.filter(x=>x!=='topic'||s.topic.trim()).map(x=>x==='topic'?cap(s.topic.trim()):ROUNDS[x].t);v.net=this.net();v.netErr=v.net?'':this.netErr||'';return v}
    if(g.phase==='loading'){v.title=g.plan[g.ri]==='topic'?cap(s.topic):ROUNDS[g.plan[g.ri]].t;return v}
    if(g.phase==='final'){v.awards=g.awards;return v}
    if(!r)return v;
    v.round={title:r.title,icon:r.icon,blurb:r.blurb,warn:r.warn,n:r.qs.length,type:r.type};
    v.qi=g.qi;
    const nx=r.qs[g.qi+1];if((id==='host'||id==='screen')&&nx&&nx.media&&nx.media.img)v.pre=nx.media.img;
    if(g.phase==='board'){v.gain=Object.fromEntries(Object.values(g.players).map(x=>[x.id,x.score-(g.roundStart[x.id]||0)]));v.next=g.plan[g.ri+1]==='topic'?cap(s.topic):(ROUNDS[g.plan[g.ri+1]]||{}).t;return v}
    if(g.phase==='intro'||g.qi<0)return v;
    const o=v.q={type:q.type,text:q.text,body:q.body,media:q.media,opts:q.opts,min:q.min,max:q.max,step:q.step,unit:q.unit,year:q.year,items:q.items,ask:q.ask};
    if(g.phase!=='reveal'&&q.media&&q.media.audio)o.media={audio:q.media.audio};
    const a=g.ans[id];if(a)v.mine=a.v;
    if(q.type==='mc'&&p&&p.junior&&q.opts.length>3){const w=(q.c+1+(q.text.length%(q.opts.length-1)))%q.opts.length;v.hide=w===q.c?(w+1)%q.opts.length:w}
    if(q.type==='draw'){o.drawer=q.drawer;o.who=(g.players[q.drawer]||{}).name||'';
      if(id===q.drawer){o.words=q.words;o.word=g.word}
      if(g.phase==='ask'){o.mask=this.mask();o.guesses=g.guesses.slice(-8)}}
    if(q.type==='bluff'&&g.phase==='vote')o.vote=g.opts.map(x=>({t:x.t,own:x.by.includes(id)}));
    if(g.phase==='reveal'){
      v.res=g.res;Object.assign(o,{c:q.c,a:q.a,lat:q.lat,lon:q.lon,place:q.place,line:q.line,right:q.right,years:q.years,note:q.note,src:q.src,word:g.word});
      if(q.type==='bluff')o.vote=g.opts}
    return v;
  }
}
function lev(a,b){if(Math.abs(a.length-b.length)>3)return 9;const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function near(a,b){const A=plain(a),B=plain(b);if(A===B||lev(A,B)<=2)return true;
  const w=s=>new Set(s.toLowerCase().match(/[a-z]{4,}/g)||[]),x=w(a),y=w(b);if(!y.size||!x.size)return false;const n=[...y].filter(z=>x.has(z)).length;return n/y.size>=.75&&y.size>1}
const REACT=['👏','😂','😱','🤔','❤️'];

/* ---------- device side: connection, drawing the screens, sound ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=u=>/^https:\/\//.test(u||'')?esc(u):'';
const app=$('#app'),bar=$('#bar'),ctl=$('#ctl'),live=$('#live');
let V=null,shown=-1,endAt=0,local={},conn=null,cpeer=null,joinInfo=null,strokes=[],gallery=[],linkOK=false,lastPong=0,quit=false;
const PID=(()=>{let id;try{id=sessionStorage.getItem('fullmarks-pid')||null;if(!id){id=store.get('pid',null);const busy=store.get('pidAt',0);if(!id||Date.now()-busy<15000)id=Math.random().toString(36).slice(2)+Date.now().toString(36);sessionStorage.setItem('fullmarks-pid',id)}store.set('pid',id)}catch(e){id=Math.random().toString(36).slice(2)}return id})();
setInterval(()=>{if(conn||H)store.set('pidAt',Date.now())},5000);

/* sound */
const player=new Audio();player.preload='auto';player.setAttribute('playsinline','');
const SILENT='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
let ac=null,muted=store.get('muted',false);
function unlock(){try{if(!player.src){player.src=SILENT;player.play().catch(()=>{})}ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
document.addEventListener('pointerdown',unlock,{once:true});
const soundHere=()=>!muted&&V&&(H||!V.here);
function beep(f,d=.12,type='triangle',vol=.12,when=0){if(!ac||!soundHere())return;try{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
function music(url){
  if(!url||!soundHere()){player.pause();return}
  if(player.dataset.u!==url){player.dataset.u=url;player.src=url;player.volume=.9}
  player.play().then(()=>{const b=$('#playbtn');if(b)b.hidden=true}).catch(()=>{const b=$('#playbtn');if(b)b.hidden=false});
}
let lock=null;const wake=async()=>{try{if(V&&V.phase!=='lobby'&&document.visibilityState==='visible')lock=await navigator.wakeLock.request('screen')}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){wake();if(!H&&joinInfo&&!quit)checkLink()}});

/* messages */
const tell=m=>{if(H)H.msg(H.me(),m);else if(conn&&conn.open)conn.send(m)};
const answer=v=>{const k=V.k,go=n=>{if(!V||V.k!==k||V.mine!==undefined||V.retry===v)return;tell({t:'ans',k,v});if(n&&!H&&!(V.q&&V.q.type==='bluff'&&V.phase==='ask'))setTimeout(()=>go(n-1),2500)};go(3)};
function onHostMsg(m){
  if(!m)return;
  if(m.t==='v')return show(m.v);
  if(m.t==='st')return remoteStroke(m);
  if(m.t==='strokes'){strokes=m.l;return repaint()}
  if(m.t==='gallery'){gallery=[];return}
  if(m.t==='gal'){gallery[m.i]=m.d;return paintGallery()}
  if(m.t==='react')return floatUp(m);
  if(m.t==='toast')return toast(m.m);
  if(m.t==='nudge'){local.sent=false;const b=$('#bluffsend');if(b)b.disabled=false;return toast(m.m)}
  if(m.t==='pong'){lastPong=Date.now();return}
  if(m.t==='bye'){quit=true;leave('The host has ended this quiz.')}
}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2800)}
function floatUp(m){const e=document.createElement('div');e.className='float';e.style.left=8+Math.random()*80+'%';e.innerHTML='<b>'+esc(m.e)+'</b><span>'+esc(m.n)+'</span>';document.body.append(e);setTimeout(()=>e.remove(),2600)}

/* joining */
function join(code,name,junior,here){
  joinInfo={code,name,junior,here};quit=false;store.set('name',name);store.set('junior',junior);
  try{sessionStorage.setItem('fullmarks-join',JSON.stringify(joinInfo))}catch(e){}
  waiting('Joining '+code);dial();
}
let dialing=0,relay=null,direct=true;
function hangup(){if(cpeer)try{cpeer.destroy()}catch(e){}if(relay)relay.close();cpeer=relay=conn=null}
function dial(){
  if(quit||!joinInfo)return;const me=++dialing,code=joinInfo.code,ok=()=>me===dialing&&!quit;linkOK=false;hangup();
  let missing=false;const timers=[];
  const again=(why,ms)=>{if(!ok())return;dialing++;timers.forEach(clearTimeout);setTimeout(dial,ms);if(why)waiting(why)};
  const hello=()=>{lastPong=Date.now();conn.send({t:'hello',pid:PID,token:RECONNECT2,avatar:PREF2().avatar,...joinInfo});off(false)};
  const win=(c,isDirect)=>{if(!ok()||linkOK)return false;linkOK=true;direct=isDirect;conn=c;timers.forEach(clearTimeout);
    if(isDirect){if(relay)relay.close();relay=null}else if(cpeer){const p=cpeer;cpeer=null;try{p.destroy()}catch(e){}}
    hello();return true};
  const data=c=>m=>{if(conn!==c||!ok())return;lastPong=Date.now();onHostMsg(m)};
  const lost=c=>()=>{if(conn===c&&ok()){off(true);again('',1500)}};
  /* the direct link gets a short head start, then the relay is tried alongside it */
  const startRelay=()=>{if(!ok()||linkOK||relay)return;let r;
    r=relay=new RelayClient(code,{open:()=>{if(conn===r)hello();else if(!win(r,false))r.close()},data:m=>data(r)(m),close:()=>lost(r)()})};
  timers.push(setTimeout(startRelay,direct?2500:0));
  timers.push(setTimeout(()=>{if(!ok()||linkOK)return;
    if(missing&&!V){quit=true;leave('No quiz found with the code '+code+'. Check the code, and that the host still has the quiz open.')}
    else again(V?'':'Still trying to reach the host. Check that the host still has the quiz open.',300)},16000));
  const p=cpeer=new Peer(peerOpts());
  p.on('open',()=>{if(!ok()||linkOK)return;
    const c=p.connect(PREFIX+code,{reliable:true});
    c.on('open',()=>{if(!win(c,true))try{c.close()}catch(e){}});c.on('data',m=>data(c)(m));c.on('close',()=>lost(c)())});
  p.on('error',e=>{if(!ok()||linkOK)return;if(e.type==='peer-unavailable')missing=true;startRelay()});
}
function checkLink(){if(conn&&conn.open)conn.send({t:'ping',s:V?V.s:0});if(linkOK&&Date.now()-lastPong>13000){off(true);dial()}}
setInterval(()=>{if(!H&&joinInfo&&!quit&&linkOK)checkLink()},4000);
function off(on){document.body.classList.toggle('offline',on)}
function leave(msg){dialing++;linkOK=false;hangup();const j=joinInfo;joinInfo=null;V=null;shown=-1;off(false);player.pause();try{sessionStorage.removeItem('fullmarks-join')}catch(e){}home(msg,j&&j.code)}
function waiting(t){if(V){off(true);return}setPage('wait','<section class="center"><div class="spin"></div><h1 class="h2">'+esc(t)+'</h1><button class="btn ghost" data-a="cancel">Cancel</button></section>');bar.innerHTML='';ctl.innerHTML=''}

/* small parts */
const MATPATH=(()=>{let d='';const n=14;for(let i=0;i<=n*8;i++){const a=i/(n*8)*Math.PI*2,r=46+3.5*Math.cos(a*n);d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}return d+'Z'})();
const initials=n=>{const w=n.split(/\s+/).filter(Boolean);return(w.length>1?[...w[0]][0]+[...w[1]][0]:[...n].slice(0,2).join('')).toUpperCase()};
const mat=(p,cls='')=>'<span class="mat '+cls+(p.on?'':' away')+'" title="'+esc(p.name)+'"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="'+MATPATH+'" fill="'+esc(p.col)+'"/><circle cx="50" cy="50" r="36" fill="none" stroke="#0B211B" stroke-opacity=".35" stroke-width="2.5"/></svg><i>'+esc(p.avatar||initials(p.name))+'</i></span>';
const byId=id=>V.players.find(p=>p.id===id);
const nm=id=>id===V.me?'You':(byId(id)||{}).name||'';
const nice=(v,q)=>q.year?String(v):Number(v).toLocaleString('en-GB')+(q.unit?' '+q.unit:'');
function setPage(cls,html){app.className=cls;app.innerHTML=html;window.scrollTo(0,0)}

/* ---------- home ---------- */
function home(msg,code){
  V=null;shown=-1;bar.innerHTML='';ctl.innerHTML='';document.body.classList.remove('screen');
  const hash=(location.hash||'').replace('#','').toUpperCase().slice(0,6);code=code||(/^[A-Z]{6}$/.test(hash)?hash:'');
  let saved=null;try{const s=JSON.parse(sessionStorage.getItem('fullmarks-game')||'null');if(s&&/^[A-Z]{6}$/.test(s.g?.code)&&Date.now()-s.at<4*3600e3)saved=s.g}catch(e){}
  const joinBox='<form class="panel" id="joinform"><h2>Join a quiz</h2><label>Room code<input id="jcode" class="code" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="'+esc(code||'')+'" required></label><label>Your name<input id="jname" maxlength="16" autocomplete="nickname" value="'+esc(store.get('name',''))+'" required></label>'
   +'<fieldset><legend>Where are you?</legend><div class="seg"><label><input type="radio" name="where" value="away" checked><span>Somewhere else</span></label><label><input type="radio" name="where" value="here"><span>With the host</span></label></div><p class="hint">Players with the host hear music from the host’s device.</p></fieldset>'
   +'<label class="check"><input type="checkbox" id="jjr" '+(store.get('junior',false)?'checked':'')+'><span>Junior player: one wrong answer removed, easier scoring</span></label><button class="btn">Join quiz</button></form>';
  const hostBox='<div class="panel"><h2>Host a quiz</h2>'+(saved?'<button class="btn" data-a="resume">Resume quiz '+esc(saved.code)+'</button><p class="hint">Players reconnect by themselves.</p>':'')
   +'<button class="choice" data-a="host" data-m="shared"><b>Shared screen</b><span>This device shows the questions. Everyone answers on their own phone.</span></button><button class="choice" data-a="host" data-m="phones"><b>Phones only</b><span>You host and play on this device. Everyone sees everything on their own.</span></button></div>';
  setPage('home','<header class="hero"><h1>Full Marks</h1><p>A quiz that writes its own questions, for one room or many.</p></header>'+(msg?'<p class="msg" role="alert">'+esc(msg)+'</p>':'')+'<div class="two">'+(code?joinBox+hostBox:hostBox+joinBox)+'</div>'
   +'<p class="small">Questions come from Wikipedia (CC BY-SA 4.0), The Trivia API (CC BY-NC 4.0), Open Trivia Database (CC BY-SA 4.0), news headlines from the sites linked on each answer. Music previews come from Deezer and iTunes. Maps from Natural Earth.</p>');
}
function hostName(){setPage('home','<form class="panel narrow" id="hostform"><h1 class="h2">Your name</h1><label>Name shown to players<input id="hname" maxlength="16" value="'+esc(store.get('name',''))+'" required></label><button class="btn">Open the room</button><button type="button" class="btn ghost" data-a="home">Back</button></form>');$('#hname').focus()}
function startHost(mode,name){
  H=new Host({...store.get('settings',{}),mode});V=null;shown=-1;
  if(mode==='phones')H.join('host',{name});H.boot();
}
const joinURL=()=>location.href.split('#')[0]+'#'+V.code;
const canShare=()=>location.protocol.startsWith('http');

/* ---------- show a view ---------- */
function show(v){
  const fresh=v.k!==shown||!V;V=v;endAt=v.paused?0:v.endsIn?performance.now()+v.endsIn:0;
  document.body.classList.toggle('screen',!!v.screen);document.body.classList.toggle('paused',!!v.paused);
  drawBar();drawCtl();
  if(fresh){local={};shown=v.k;
    const f=PAGES[v.phase];f&&f();
    if(H&&v.pre)new Image().src=v.pre;
    wake();sounds();
  }else{const f=UPDATE[v.phase];f&&f()}
  if(v.paused)player.pause();else if(!fresh&&v.phase==='ask'&&v.q?.media&&v.q.media.audio&&player.paused&&!player.ended&&!holdMusic3())music(v.q.media.audio);
}
function sounds(){
  const q=V.q||{};
  if(V.phase==='ask'&&q.media&&q.media.audio)music(q.media.audio);
  else if(!(V.phase==='reveal'&&q.media&&q.media.audio))player.pause();
  if(V.phase==='reveal'){const r=V.res&&V.res[V.me];if(V.screen||!r||r.ok||r.pts>400){beep(660);beep(880,.2,'triangle',.12,.12)}else beep(196,.3,'sawtooth',.05)}
  if(V.phase==='intro'){beep(392);beep(523,.12,'triangle',.12,.13);beep(784,.25,'triangle',.12,.26)}
  if(V.phase==='final')[523,659,784,1046].forEach((f,i)=>beep(f,.3,'triangle',.12,i*.15));
}
function drawBar(){
  const me=V.me&&byId(V.me);
  const mid=V.round&&V.qi>=0&&!['board','intro'].includes(V.phase)?'<span class="where">'+esc(V.round.title)+'<b>'+(V.qi+1)+' of '+V.round.n+'</b></span>':'<span class="where">Room <b>'+esc(V.code)+'</b></span>';
  bar.innerHTML=mid+(me&&V.phase!=='lobby'?'<span class="mine">'+me.score.toLocaleString('en-GB')+'</span>':'')+'<button class="icon" data-a="mute" aria-pressed="'+muted+'" aria-label="'+(muted?'Turn sound on':'Turn sound off')+'">'+(muted||!soundHere()?'🔇':'🔊')+'</button>';
}
function drawCtl(){
  const inGame=!['lobby','final'].includes(V.phase);
  let h='';
  if(H&&inGame){const nx={intro:'Start round',reveal:'Next',board:H.G.settings.gameMode==='tourney'?'Carry on':'Next round',ask:'Skip',vote:'Skip',pick:'Skip'}[V.phase];
    h='<div class="hostctl">'+(V.endsIn||V.paused?'<button class="btn slim ghost" data-a="pause">'+(V.paused?'Resume':'Pause')+'</button>':'')+(nx?'<button class="btn slim'+(['ask','vote','pick'].includes(V.phase)?' ghost':'')+'" data-a="next">'+nx+'</button>':'')+'<button class="btn slim ghost" data-a="end">End</button></div>'}
  if(V.me&&V.phase!=='lobby')h+='<div class="react">'+REACT.map(e=>'<button data-a="react" data-e="'+e+'" aria-label="React '+e+'">'+e+'</button>').join('')+'</div>';
  if(ctl.dataset.h!==h){ctl.dataset.h=h;ctl.innerHTML=h}
}
setInterval(()=>{
  const t=$('#time');if(!t||!V)return;
  const left=V.paused?V.endsIn:Math.max(0,endAt-performance.now()),f=V.dur?clamp(left/V.dur,0,1):0,s=Math.ceil(left/1000);
  t.firstElementChild.style.transform='scaleX('+f+')';t.classList.toggle('low',s<=5&&!V.paused&&['ask','vote'].includes(V.phase));
  const n=t.lastElementChild,x=V.paused?'Paused':s;if(n.textContent!==String(x)){n.textContent=x;if(!V.paused&&s<=5&&s>0&&['ask','vote'].includes(V.phase)&&!(V.q.media&&V.q.media.audio))beep(520,.06,'square',.04)}
  const z=$('.zoomfx2');if(z)z.style.transform='scale('+(V.phase==='ask'?1+3*Math.pow(f,1.6):1)+')';const b=$('.blur');if(b){const p=V.phase==='ask'?clamp((1-f)/.85,0,1):1;b.style.filter='blur('+(28*Math.pow(1-p,1.6)).toFixed(1)+'px)'}
},100);
const timeBar=()=>V.dur?'<div id="time" class="time"><div></div><span></span></div>':'';

/* ---------- question furniture ---------- */
function media(q,rev){
  const m=q.media;if(!m)return'';
  if(m.img)return'<div class="pic'+(m.flag?' flag':'')+'"><img class="'+(m.fx==='blur'?'blur':m.fx==='zoom'?'zoomfx2':'')+'" src="'+safeUrl(m.img)+'" alt="'+(rev?'':'Picture for this question')+'" referrerpolicy="no-referrer"'+(m.fx==='blur'&&!rev?' style="filter:blur(28px)"':m.fx==='zoom'&&!rev?' style="transform:scale(4)"':'')+' onerror="this.parentNode.classList.add(\'bad\')"><p>The picture did not load on this device.</p></div>';
  if(m.audio)return rev&&m.art?'<div class="pic art"><img src="'+safeUrl(m.art)+'" alt=""></div>':'<div class="tune" aria-hidden="true">'+'<i></i>'.repeat(9)+'</div><p class="hint mid">'+(soundHere()?'':V.here&&!H?'Listen to the host’s device.':'Sound is off on this device.')+'</p><button id="playbtn" class="btn" data-a="play"'+(soundHere()?'':' hidden')+'>Play the clip</button>';
  if(m.emoji)return'<div class="emo" role="img" aria-label="Emoji clue">'+esc(m.emoji)+'</div>';
  if(m.shape)return'<div class="shape"><svg class="'+(m.fx==='blur'?'blur':m.fx==='zoom'?'zoomfx2':'')+'"'+(m.fx==='blur'&&!rev?' style="filter:blur(28px)"':m.fx==='zoom'&&!rev?' style="transform:scale(4)"':'')+' viewBox="'+esc(m.shape.vb)+'" role="img" aria-label="Country outline"><path d="'+esc(m.shape.d)+'"/></svg></div>';
  return'';
}
const head=(q,x='')=>(V.phase==='reveal'?'':timeBar())+'<h1 class="q">'+esc(q.text)+'</h1>'+(q.body?'<blockquote>'+esc(q.body)+'</blockquote>':'')+x;
const strip=()=>'<div class="strip" id="strip">'+stripIn()+'</div>';
const stripIn=()=>V.players.filter(p=>!(V.q&&V.q.drawer===p.id)).map(p=>'<span class="'+(p.in?'in':'')+'">'+mat(p,'s')+'</span>').join('');
const mats=ids=>ids.length?'<span class="mats">'+ids.map(id=>byId(id)?mat(byId(id),'s drop'):'').join('')+'</span>':'';
const KEYS='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const locked=t=>'<p class="locked" id="locked">'+(t||'Answer locked in.')+'</p>';
const watch=()=>V.screen?'<p class="hint mid">Answer on your own phone.</p>':'';
const src=q=>q.src?'<p class="src">'+(safeUrl(q.src.url)?'<a href="'+safeUrl(q.src.url)+'" target="_blank" rel="noopener">'+esc(q.src.name)+'</a>':esc(q.src.name))+'</p>':'';

const ASK={
 mc(q){return head(q,media(q))+'<div class="opts'+(q.opts.some(o=>o.length>34)?' long':'')+'">'+q.opts.map((o,i)=>'<button class="opt o'+i+(V.hide===i?' gone':'')+'" data-a="opt" data-i="'+i+'"'+(V.screen||V.hide===i?' disabled':'')+'><b>'+KEYS[i]+'</b><span>'+esc(o)+'</span></button>').join('')+'</div>'+watch()+strip()},
 num(q){const mid=q.year?Math.round((q.min+q.max)/2):q.min+Math.round((q.max-q.min)/2/q.step)*q.step;local.n=mid;
  return head(q,media(q))+(V.screen?'<p class="between">Between '+nice(q.min,q)+' and '+nice(q.max,q)+'</p>'+watch():'<div class="num"><output id="nout">'+nice(mid,q)+'</output><div class="row"><button class="btn round" data-a="nud" data-d="-10" aria-label="Down 10 steps">−10</button><button class="btn round" data-a="nud" data-d="-1" aria-label="Down one step">−</button><button class="btn round" data-a="nud" data-d="1" aria-label="Up one step">+</button><button class="btn round" data-a="nud" data-d="10" aria-label="Up 10 steps">+10</button></div><input type="range" id="nr" min="'+q.min+'" max="'+q.max+'" step="'+q.step+'" value="'+mid+'" aria-label="Your answer"><button class="btn" id="nsend" data-a="nsend">Lock in</button></div>')+strip()},
 order(q){local.o=[];return head(q)+'<div class="opts list">'+q.items.map((t,i)=>'<button class="opt" data-a="ord" data-i="'+i+'"'+(V.screen?' disabled':'')+'><b></b><span>'+esc(t)+'</span></button>').join('')+'</div>'+(V.screen?watch():'<button class="btn" id="osend" data-a="osend" disabled>Lock in</button>')+strip()},
 pin(q){return head(q,media(q))+mapBox()+(V.screen?watch():'<button class="btn" id="psend" data-a="psend" disabled>Tap the map first</button>')+strip()},
 draw(q){const mine=q.drawer===V.me;
  return timeBar()+(mine?'<h1 class="q">Draw: '+esc(q.word)+'</h1>':'<h1 class="q">What is '+esc(q.who)+' drawing?</h1><div class="mask" id="mask"></div>')+'<div class="board"><canvas id="cv" width="800" height="600"'+(mine?' class="pen"':'')+'></canvas></div>'
  +(mine?'<div class="tools">'+['#0B211B','#C4283F','#2563A8','#2E8B57','#F4B63F','#8B5A2B','#FFFFFF'].map((c,i)=>'<button class="ink'+(i?'':' on')+'" data-a="ink" data-c="'+c+'" style="background:'+c+'" aria-label="'+['Black','Red','Blue','Green','Yellow','Brown','Rubber'][i]+'"></button>').join('')+'<button class="btn slim ghost" data-a="size">Thick</button><button class="btn slim ghost" data-a="undo">Undo</button><button class="btn slim ghost" data-a="clear">Clear</button></div>':V.screen?'':'<form id="gform" class="inline"><input id="gin" maxlength="40" autocomplete="off" placeholder="Type a guess" aria-label="Your guess"><button class="btn">Guess</button></form>')
  +'<div class="guesses" id="guesses" aria-live="polite"></div>'+strip()},
 bluff(q){return head(q)+(V.screen?'<p class="between">'+esc(q.ask)+'.</p>'+watch():'<form id="bform" class="stack"><label>'+esc(q.ask)+'<input id="bin" maxlength="90" autocomplete="off"></label><button class="btn" id="bluffsend">Send my bluff</button></form>')+strip()}
};
const PAGES={
 lobby(){
  const url=joinURL(),host=!!H;
  setPage('lobby','<section class="ticket"><div><p>'+(host?'Join with this code':'You are in')+'</p><div class="bigcode" aria-label="Room code '+esc(V.code.split('').join(' '))+'">'+[...V.code].map(c=>'<span>'+esc(c)+'</span>').join('')+'</div>'+(host&&canShare()?'<p class="url">'+esc(url.replace(/^https?:\/\//,''))+'</p><button class="btn" data-a="share">Share the link</button>':host?'<p class="hint">This file is open from your device, so there is no link to share. Put it on GitHub Pages so others can join.</p>':'<p class="hint">Waiting for the host to start.</p>')+'</div>'+(host&&canShare()?'<div class="qr" id="qr"></div>':'')+'</section><section><h2 id="who"></h2><div id="plist" class="plist"></div><p id="net" class="msg" hidden></p></section>'
   +(host?'<section id="settings"></section><div class="go"><button class="btn big" data-a="start" id="startbtn">Start quiz</button><p class="hint" id="starthint"></p><button class="btn ghost" data-a="closeroom">Close room</button></div>'
     :'<section class="panel"><h2>Rounds</h2><p id="rlist"></p><label class="check"><input type="checkbox" id="meJr" '+(V.junior?'checked':'')+'><span>Junior player</span></label><label class="check"><input type="checkbox" id="meHere" '+(V.here?'checked':'')+'><span>I am with the host</span></label><button class="btn ghost" data-a="leaveroom">Leave</button></section>'));
  if($('#qr'))try{const q=qrcode(0,'M');q.addData(url);q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){}
  if(host)drawSettings();UPDATE.lobby();
 },
 loading(){setPage('center','<div class="spin"></div><h1 class="h2">'+esc(V.title)+'</h1><p>Writing the questions</p>')},
 intro(){const r=V.round;
  setPage('intro','<p class="count">Round '+(V.ri+1)+' of '+V.total+'</p><div class="ico" aria-hidden="true">'+r.icon+'</div><h1>'+esc(r.title)+'</h1><p class="blurb">'+esc(r.blurb)+'</p>'+(r.warn?'<p class="msg">'+esc(r.warn)+'</p>':'')+'<div id="jk"></div>'+timeBar());UPDATE.intro()},
 pick(){const q=V.q,mine=q.drawer===V.me;
  setPage('ask',timeBar()+(mine?'<h1 class="q">Pick something to draw</h1><div class="opts list">'+q.words.map((w,i)=>'<button class="opt o'+i+'" data-a="pick" data-w="'+esc(w)+'"><b>'+KEYS[i]+'</b><span>'+esc(w)+'</span></button>').join('')+'</div>':'<h1 class="q">'+esc(q.who)+' is choosing what to draw</h1>'))},
 ask(){
  setPage('ask t-'+V.q.type,ASK[V.q.type](V.q));
  if(V.q.type==='pin')initMap(null);
  if(V.q.type==='draw')initDraw(V.q.drawer===V.me);
  if(V.q.type==='num'&&!V.screen)$('#nr').addEventListener('input',e=>setNum(+e.target.value));
  UPDATE.ask();
 },
 vote(){const q=V.q;setPage('ask',head(q)+'<p class="between">One of these is real.</p><div class="opts list">'+q.vote.map((o,i)=>'<button class="opt o'+(i%4)+'" data-a="opt" data-i="'+i+'"'+(V.screen||o.own?' disabled':'')+'><b>'+KEYS[i]+'</b><span>'+esc(o.t)+(o.own?'<em> (your bluff)</em>':'')+'</span></button>').join('')+'</div>'+watch()+strip());UPDATE.ask()},
 reveal(){
  const q=V.q,R=V.res||{},ids=Object.keys(R),me=R[V.me];let b='';
  const verdict=V.me?'<p class="verdict '+(me&&(me.ok||me.pts>0)?'good':'bad')+'">'+(!me?'No answer this time':me.drew?(me.pts?'Your drawing earned '+me.pts:'Nobody got it'):q.type==='mc'?(me.ok?'Correct':'Not this time'):me.exact?'Spot on':me.fool?'You fooled '+me.fool+(me.fool>1?' players':' player')+(me.ok?' and found the truth':''):me.best&&V.players.length>1?'Closest answer':me.ok?'Correct':me.pts>0?'Points on the board':'Not this time')+(me&&me.pts&&!me.drew?'<b>+'+me.pts.toLocaleString('en-GB')+'</b>':'')+(me&&me.x2&&me.pts?'<i>Joker doubled it</i>':'')+'</p>':'';
  if(q.type==='mc')b=head(q,media(q,true))+'<div class="opts'+(q.opts.some(o=>o.length>34)?' long':'')+'">'+q.opts.map((o,i)=>'<div class="opt o'+i+(i===q.c?' right':' wrong')+(me&&me.v===i?' picked':'')+'"><b>'+(i===q.c?'✓':KEYS[i])+'</b><span>'+esc(o)+'</span>'+mats(ids.filter(id=>R[id].v===i))+'</div>').join('')+'</div>';
  if(q.type==='num')b=head(q)+'<p class="answer">'+nice(q.a,q)+'</p>'+(q.line?mapBox():'')+'<ol class="res">'+ids.sort((a,b)=>R[a].e-R[b].e).map(id=>'<li>'+mat(byId(id)||{name:'?',col:'#ccc'},'s')+'<span>'+esc(nm(id))+'</span><b>'+nice(R[id].v,q)+'</b><i>'+(R[id].exact?'exact':'')+'</i></li>').join('')+'</ol>';
  if(q.type==='pin')b='<h1 class="q">'+esc(q.place)+'</h1>'+mapBox()+'<ol class="res">'+ids.sort((a,b)=>R[a].e-R[b].e).map(id=>'<li>'+mat(byId(id)||{name:'?',col:'#ccc'},'s')+'<span>'+esc(nm(id))+'</span><b>'+Math.round(R[id].e).toLocaleString('en-GB')+' miles away</b><i></i></li>').join('')+'</ol>';
  if(q.type==='order')b=head(q)+'<div class="opts list">'+q.right.map((x,i)=>'<div class="opt right"><b class="yr">'+q.years[x]+'</b><span>'+esc(q.items[x])+'</span>'+mats(ids.filter(id=>q.years[R[id].v[i]]===q.years[x]))+'</div>').join('')+'</div>';
  if(q.type==='draw')b='<h1 class="q">It was '+esc(q.word)+'</h1><div class="board"><canvas id="cv" width="800" height="600"></canvas></div><ol class="res">'+(ids.filter(i=>!R[i].drew).map(id=>'<li>'+mat(byId(id)||{name:'?',col:'#ccc'},'s')+'<span>'+esc(nm(id))+'</span><b>got it</b><i>+'+R[id].pts+'</i></li>').join('')||'<li><span>Nobody guessed it.</span></li>')+'</ol>';
  if(q.type==='bluff')b=head(q)+'<div class="opts list">'+q.vote.map((o,i)=>'<div class="opt '+(o.truth?'right':'wrong')+(me&&me.v===i?' picked':'')+'"><b>'+(o.truth?'✓':KEYS[i])+'</b><span>'+esc(o.t)+'<em>'+(o.truth?'The real answer':o.by.length?'Written by '+esc(o.by.map(i=>i===V.me?'you':nm(i)).join(' and ')):'Written by the quiz')+'</em></span>'+mats(ids.filter(id=>R[id].v===i))+'</div>').join('')+'</div>';
  setPage('ask reveal t-'+q.type,verdict+b+(q.note?'<p class="note">'+esc(q.note)+'</p>':'')+src(q)+timeBar());
  if(q.type==='pin')initMap({lat:q.lat,lon:q.lon,pins:ids.map(id=>({...R[id].v,p:byId(id)}))});
  if(q.type==='num'&&q.line)initMap({line:q.line,pins:[]});
  if(q.type==='draw')repaint();
 },
 board(){setPage('board','<h1>After round '+(V.ri+1)+'</h1>'+table(V.gain)+(V.next?'<p class="next">Next: '+esc(V.next)+'</p>':'')+timeBar())},
 final(){
  const s=ranked(),t=[s[1],s[0],s[2]];
  setPage('final','<h1>'+(s[0]?(s[1]&&s[1].place===s[0].place?'It is a tie':esc(s[0].name)+' wins'):'All done')+'</h1><div class="podium">'+t.map((p,i)=>p?'<div class="p'+i+'">'+mat(p,'l')+'<b>'+esc(p.name)+'</b><span>'+p.score.toLocaleString('en-GB')+'</span><div class="step">'+p.place+'</div></div>':'').join('')+'</div>'+(s.length>3?table(null,s.slice(3)):'')
   +((V.awards||[]).length?'<ul class="awards">'+V.awards.map(a=>'<li><b>'+esc(a[0])+'</b><span>'+esc(a[1])+', '+esc(a[2])+'</span></li>').join('')+'</ul>':'')+'<div id="gal"></div>'+(H?'<div class="go"><button class="btn big" data-a="again">Play again</button><button class="btn ghost" data-a="closeroom">Close room</button></div>':'<p class="hint mid">Stay here if the host is starting another.</p><button class="btn ghost" data-a="leaveroom">Leave</button>'));
  paintGallery();
 }
};
const ranked=()=>{const s=[...V.players].sort((a,b)=>V.gameMode==='survival'?(b.lives-a.lives||b.score-a.score):b.score-a.score);s.forEach((p,i)=>p.place=i&&s[i-1].score===p.score&&(V.gameMode!=='survival'||s[i-1].lives===p.lives)?s[i-1].place:i+1);return s};
const table=(gain,list)=>'<ol class="table">'+(list||ranked()).map(p=>'<li class="'+(p.id===V.me?'me':'')+'"><em>'+p.place+'</em>'+mat(p,'s')+'<span>'+esc(p.name)+'</span>'+(gain?'<i>+'+(gain[p.id]||0).toLocaleString('en-GB')+(p.joker===V.ri?' joker':'')+'</i>':'')+'<b>'+p.score.toLocaleString('en-GB')+'</b></li>').join('')+'</ol>';
const UPDATE={
 lobby(){
  const n=V.players.length;$('#who').textContent=n?n+(n===1?' player':' players'):'No players yet';
  $('#plist').innerHTML=V.players.map(p=>'<div class="pl">'+mat(p)+'<span>'+esc(p.name)+(p.jr?'<small>Junior</small>':'')+(p.on?'':'<small>Away</small>')+'</span>'+(H&&p.id!=='host'?'<button class="x" data-a="kick" data-id="'+esc(p.id)+'" aria-label="Remove '+esc(p.name)+'">×</button>':'')+'</div>').join('');
  const net=$('#net');if(net){net.hidden=!(H&&(V.netErr||!V.net));net.textContent=V.netErr||'Opening the room'}
  if($('#rlist'))$('#rlist').textContent=V.rounds.join(', ');
  if($('#startbtn')){const ok=n>0&&V.rounds.length;$('#startbtn').disabled=!ok;$('#starthint').textContent=!n?'You need at least one player.':!V.rounds.length?'Choose at least one round.':n<2?'Drawing and Bluff need two players, so they will be skipped.':''}
 },
 intro(){const me=byId(V.me),e=$('#jk');if(!e)return;
  const on=V.players.filter(p=>p.joker===V.ri);
  e.innerHTML=(me&&(me.joker===null||me.joker===V.ri)&&V.total>1?'<button class="joker'+(me.joker===V.ri?' on':'')+'" data-a="joker" aria-pressed="'+(me.joker===V.ri)+'">'+(me.joker===V.ri?'Joker played':'Play my joker')+'<small>'+(me.joker===V.ri?'Double points this round. Tap to take it back.':'Double points this round. One per quiz.')+'</small></button>':'')+(on.length&&V.screen?'<p>Joker played by '+on.map(p=>esc(p.name)).join(', ')+'</p>':'')},
 ask(){
  const q=V.q,s=$('#strip');if(s)s.innerHTML=stripIn();
  if(q.type==='draw'){const m=$('#mask');if(m)m.innerHTML=(V.mine!==undefined?[...V.mine]:q.mask).map(c=>'<span>'+(c==='  '||c===' '?'&nbsp;':esc(c))+'</span>').join('');
    const g=$('#guesses');if(g)g.innerHTML=(q.guesses||[]).map(x=>'<span><b>'+esc(x.n)+'</b> '+esc(x.t)+'</span>').join('');
    if(V.mine!==undefined&&$('#gform'))$('#gform').outerHTML=locked('You got it.');return}
  if(V.mine!==undefined&&!local.done){local.done=true;
    $$('.opt',app).forEach((b,i)=>{b.disabled=true;if(q.type==='mc'||V.phase==='vote')b.classList.toggle('picked',i===V.mine)});
    if(q.type==='order')V.mine.forEach((x,i)=>{const b=$$('.opt',app)[x];b.classList.add('picked');b.firstChild.textContent=i+1});
    const swap=(sel,t)=>{const e=$(sel);if(e)e.outerHTML=locked(t)};
    if(V.phase==='ask'){if(q.type==='num')swap('.num','You said '+nice(V.mine,q)+'.');if(q.type==='order')swap('#osend');if(q.type==='pin'){swap('#psend','Pin locked in.');if(MAP){MAP.lock=true;MAP.setPin(V.mine)}}if(q.type==='bluff')swap('#bform','Bluff sent. Waiting for the others.')}
  }
 }
};
UPDATE.vote=UPDATE.ask;UPDATE.pick=UPDATE.loading=UPDATE.reveal=UPDATE.board=UPDATE.final=()=>{};
function setNum(v){const q=V.q;v=clamp(Math.round(v/q.step)*q.step,q.min,q.max);v=+v.toFixed(2);local.n=v;$('#nout').textContent=nice(v,q);$('#nr').value=v}

/* ---------- host settings ---------- */
function drawSettings(){
  const s=H.G.settings,seg=(k,o)=>'<div class="seg">'+o.map(([v,t])=>'<label><input type="radio" name="s-'+k+'" data-s="'+k+'" value="'+v+'" '+(String(s[k])===String(v)?'checked':'')+'><span>'+t+'</span></label>').join('')+'</div>';
  const mins=Math.max(1,Math.round(s.rounds.filter(r=>r!=='topic'||s.topic.trim()).reduce((a,r)=>a+(r==='draw'?6:s.per*(r==='bluff'?1.9:.62*(1+s.pace)/2)+.6),0)));
  $('#settings').innerHTML='<h2>Rounds</h2><div class="presets"><button class="btn slim ghost" data-a="preset" data-p="quick">Quick</button><button class="btn slim ghost" data-a="preset" data-p="classic">Classic</button><button class="btn slim ghost" data-a="preset" data-p="party">Party</button><button class="btn slim ghost" data-a="preset" data-p="showbiz">Showbiz</button><button class="btn slim ghost" data-a="preset" data-p="all">Everything</button></div><div class="rounds">'
   +Object.entries(ROUNDS).map(([k,r])=>{const i=s.rounds.indexOf(k);return'<button class="rd'+(i>=0?' on':'')+'" data-a="round" data-r="'+k+'" aria-pressed="'+(i>=0)+'"><i aria-hidden="true">'+r.i+'</i><span>'+r.t+'</span>'+(i>=0?'<b>'+(i+1)+'</b>':'')+'</button>'}).join('')+'</div><p class="hint">Rounds play in the order you tap them. About '+mins+' minutes.</p>'
   +'<label class="field" id="topicbox" '+(s.rounds.includes('topic')?'':'hidden')+'>Your topic<input id="topic" maxlength="50" placeholder="Try: volcanoes, Robert Burns, Formula One" value="'+esc(s.topic)+'"></label>'
   +'<div class="grid2"><fieldset><legend>Level</legend>'+seg('audience',[['pub','Pub quiz'],['family','Family']])+'</fieldset><fieldset><legend>Questions per round</legend>'+seg('per',[[3,3],[5,5],[8,8]])+'</fieldset><fieldset><legend>Time to answer</legend>'+seg('pace',[[1,'Normal'],[1.6,'Relaxed']])+'</fieldset><fieldset><legend>Moving on</legend>'+seg('auto',[['true','Automatic'],['false','Host taps next']])+'</fieldset><fieldset><legend>Quick answers</legend>'+seg('speed',[['true','Score more'],['false','Score the same']])+'</fieldset></div>'
   +'<fieldset '+(s.rounds.includes('music')?'':'hidden')+'><legend>Music from</legend><div class="chips">'+Object.keys(MUSIC).map(e=>'<label><input type="checkbox" data-era="'+esc(e)+'" '+(s.eras.includes(e)?'checked':'')+'><span>'+esc(e)+'</span></label>').join('')+'</div></fieldset>';
}
const PRE={quick:['trivia','picture','music','emoji'],classic:['trivia','picture','music','closest','bluff','reveal'],party:['draw','music','bluff','emoji','reveal'],showbiz:['celeb','movie','music','picture','news'],all:Object.keys(ROUNDS).filter(r=>r!=='topic')};
function saveSet(redraw){const s=H.G.settings;store.set('settings',{...s});H.push();if(redraw)drawSettings()}

/* ---------- map ---------- */
let MAP=null;
const mapBox=()=>'<div class="map"><svg id="map" viewBox="0 0 360 142" role="application" aria-label="World map"></svg><div class="zoom"><button data-a="zin" aria-label="Zoom in">+</button><button data-a="zout" aria-label="Zoom out">−</button></div></div>';
let LAND='';
function landPath(){if(LAND)return LAND;
  const draw=(p,sh)=>{let s='';for(let i=0;i<p.length;i+=2)s+=(i?'L':'M')+(p[i]/10+180+sh).toFixed(1)+' '+(84-p[i+1]/10).toFixed(1);return s+'Z'};
  for(const id in GEO)for(const p of GEO[id]){if(id==='ATA'){LAND+=draw(p,0);continue}
    /* land that crosses the date line is joined up, then drawn at both edges */
    const u=[];let off=0,lo=1e9,hi=-1e9;for(let i=0;i<p.length;i+=2){if(i){const d=p[i]-p[i-2];if(d>1800)off-=3600;else if(d<-1800)off+=3600}const x=p[i]+off;lo=Math.min(lo,x);hi=Math.max(hi,x);u.push(x,p[i+1])}
    LAND+=draw(u,0);if(hi>1800)LAND+=draw(u,-360);if(lo<-1800)LAND+=draw(u,360)}
  return LAND}
function initMap(done){
  const svg=$('#map');if(!svg)return;const xy=o=>[o.lon+180,84-o.lat];
  svg.innerHTML='<rect x="-400" y="-400" width="1200" height="1000" class="sea"/><path class="land" d="'+landPath()+'"/><g id="pins"></g>';
  const box=svg.getBoundingClientRect(),W=360,HH=W*box.height/box.width;let z=1,cx=180,cy=71;
  const M=MAP={lock:!!done||V.screen,pin:null};
  const apply=()=>{const w=W/z,h=HH/z;cx=clamp(cx,w/2,360-w/2);cy=h>=142?71:clamp(cy,h/2,142-h/2);svg.setAttribute('viewBox',[cx-w/2,cy-h/2,w,h].map(n=>n.toFixed(2)).join(' '));pins()};
  const mark=(x,y,c,t)=>{const r=(box.width<500?9:14)*W/z/box.width;return'<g transform="translate('+x.toFixed(2)+' '+y.toFixed(2)+') scale('+r.toFixed(3)+')"><path d="M0 0C-.3-.8-1-1.2-1-2a1 1 0 0 1 2 0c0 .8-.7 1.2-1 2Z" fill="'+esc(c)+'" stroke="#0B211B" stroke-width=".18"/>'+(t?'<text y="-1.6" font-size=".95" text-anchor="middle" fill="#0B211B" font-weight="700">'+esc(t)+'</text>':'')+'</g>'};
  const pins=()=>{let h='';if(done){
      const sw=W/z/box.width*1.5;
      if(done.line){const [a,b]=done.line.map(xy);h+='<path d="M'+a+'L'+b+'" stroke="#F4B63F" stroke-width="'+sw*1.4+'"/>';done.line.forEach(o=>{const p=xy(o);h+=mark(p[0],p[1],'#F4B63F','')})}
      else{const t=xy(done);for(const p of done.pins){const a=xy(p);h+='<path d="M'+a+'L'+t+'" stroke="#fff" stroke-opacity=".7" stroke-width="'+sw+'" stroke-dasharray="'+sw*3+'"/>'}for(const p of done.pins)if(p.p)h+=mark(...xy(p),p.p.col,initials(p.p.name));h+=mark(t[0],t[1],'#C4283F','★')}
    }else if(M.pin){h=mark(...xy(M.pin),(byId(V.me)||{}).col||'#F4B63F','')}
    $('#pins').innerHTML=h};
  M.setPin=p=>{M.pin=p;pins()};
  M.zoom=(f,px,py)=>{const n=clamp(z*f,1,10);if(px!==undefined){cx=px+(cx-px)*z/n;cy=py+(cy-py)*z/n}z=n;apply()};
  const at=e=>{const r=svg.getBoundingClientRect(),w=W/z,h=HH/z;return[cx-w/2+(e.clientX-r.left)/r.width*w,cy-h/2+(e.clientY-r.top)/r.height*h]};
  const P=new Map();let moved=0,dist=0;
  svg.onpointerdown=e=>{try{svg.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,e);if(P.size===1)moved=0;else{const[a,b]=[...P.values()];dist=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);moved=99}};
  svg.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o.clientX,dy=e.clientY-o.clientY;
    if(P.size===2){P.set(e.pointerId,e);const[a,b]=[...P.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),m=at({clientX:(a.clientX+b.clientX)/2,clientY:(a.clientY+b.clientY)/2});if(dist)M.zoom(d/dist,m[0],m[1]);dist=d;return}
    moved+=Math.hypot(dx,dy);if(moved>8){cx-=dx/box.width*W/z;cy-=dy/box.width*W/z;apply()}P.set(e.pointerId,e)};
  svg.onpointerup=e=>{if(P.size===1&&moved<=8&&!M.lock){const p=at(e);M.setPin({lon:clamp(p[0]-180,-180,180),lat:clamp(84-p[1],-60,84)});const b=$('#psend');if(b){b.disabled=false;b.textContent='Lock in pin'}}P.delete(e.pointerId)};
  svg.onpointercancel=e=>P.delete(e.pointerId);
  svg.addEventListener('wheel',e=>{e.preventDefault();const m=at(e);M.zoom(e.deltaY<0?1.25:.8,m[0],m[1])},{passive:false});
  if(done&&!done.line&&done.pins.length){const pts=[done,...done.pins].map(xy),x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));
    z=clamp(Math.min(W/(x1-x0+40),HH/(y1-y0+40)),1,5);cx=(x0+x1)/2;cy=(y0+y1)/2}
  apply();
}

/* ---------- drawing ---------- */
let pen={c:'#0B211B',w:8};
function paint(cv,list){const x=cv.getContext('2d'),k=cv.width/800;x.setTransform(k,0,0,k,0,0);x.fillStyle='#fff';x.fillRect(0,0,800,600);x.lineCap=x.lineJoin='round';
  for(const s of list){x.strokeStyle=x.fillStyle=/^#[0-9a-f]{6}$/i.test(s.c)?s.c:'#000';x.lineWidth=s.w;x.beginPath();x.moveTo(s.p[0],s.p[1]);if(s.p.length<4)x.lineTo(s.p[0]+.1,s.p[1]);for(let i=2;i<s.p.length;i+=2)x.lineTo(s.p[i],s.p[i+1]);x.stroke()}}
const repaint=()=>{const c=$('#cv');if(c)paint(c,strokes)};
function apply(l,m){if(m.op==='new')l.push({c:m.c,w:m.w,p:[...m.p]});else if(m.op==='pts'){if(l.length)l[l.length-1].p.push(...m.p)}else if(m.op==='undo')l.pop();else if(m.op==='clear')l.length=0}
function remoteStroke(m){if(H&&strokes===H.G.strokes){}else apply(strokes,m);repaint()}
function stroke(m){apply(strokes,m);repaint();tell({t:'st',...m})}
function initDraw(mine){
  strokes=[];if(H&&H.G.strokes)strokes=H.G.strokes.map(s=>({...s,p:[...s.p]}));else tell({t:'sync'});repaint();if(!mine)return;
  pen={c:'#0B211B',w:8};const cv=$('#cv');let on=false,buf=[];
  const pt=e=>{const r=cv.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*800),Math.round((e.clientY-r.top)/r.height*600)]};
  const flush=()=>{if(buf.length){tell({t:'st',op:'pts',p:buf});buf=[]}};
  const iv=setInterval(()=>{if(!cv.isConnected)return clearInterval(iv);flush()},90);
  cv.onpointerdown=e=>{if(V.paused)return;e.preventDefault();cv.setPointerCapture(e.pointerId);on=true;stroke({op:'new',c:pen.c,w:pen.c==='#FFFFFF'?pen.w*4:pen.w,p:pt(e)})};
  cv.onpointermove=e=>{if(!on)return;for(const x of(e.getCoalescedEvents?e.getCoalescedEvents():[e]).slice(-6)){const p=pt(x);buf.push(...p);apply(strokes,{op:'pts',p})}repaint()};
  cv.onpointerup=cv.onpointercancel=()=>{on=false;flush()};
}
function paintGallery(){const g=$('#gal');const got=gallery.filter(Boolean);if(!g||!got.length)return;g.innerHTML='<h2>The gallery</h2><div class="gal">'+got.map(d=>'<figure><canvas width="400" height="300"></canvas><figcaption>'+esc(d.w)+' by '+esc(d.by)+'</figcaption></figure>').join('')+'</div>';$$('canvas',g).forEach((c,i)=>paint(c,got[i].s))}

/* ---------- taps ---------- */
const ACT={
 host(b){unlock();if(b.dataset.m==='phones')hostName();else startHost('shared')},
 home(){home()},
 resume(){let s;try{s=JSON.parse(sessionStorage.getItem('fullmarks-game')).g}catch(e){return home()}unlock();H=new Host({},s);H.wasResumed=true;H.boot()},
 cancel(){quit=true;leave('')},
 leaveroom(){quit=true;if(conn)try{conn.close()}catch(e){}leave('')},
 closeroom(b){sure(b,'Close for everyone?',()=>{H.end();H=null;home()})},
 async share(){const url=joinURL(),d={title:'Full Marks quiz',text:'Join my quiz. Room code '+V.code,url};if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{return await navigator.share(d)}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);toast('Link copied')}catch(e){toast(url)}},
 kick(b){H.kick(b.dataset.id)},
 start(){unlock();H.start()},again(){H.lobby()},
 next(){const g=H.G;g.paused=false;g.deadline=0;H.advance()},
 pause(){H.pause()},
 end(b){sure(b,'End now?',()=>H.finish())},
 mute(){muted=!muted;if(!muted&&V.here&&!H){tell({t:'set',junior:V.junior,here:false})}store.set('muted',muted);if(muted)player.pause();else if(V.q&&V.q.media&&V.q.media.audio)music(V.q.media.audio);drawBar()},
 play(){music(V.q.media.audio)},
 react(b){tell({t:'react',e:b.dataset.e})},
 joker(){tell({t:'joker'})},
 opt(b){if(V.mine!==undefined||V.paused)return;b.classList.add('picked');answer(+b.dataset.i)},
 pick(b){tell({t:'pick',w:b.dataset.w})},
 nud(b){setNum(local.n+b.dataset.d*V.q.step)},nsend(){if(!V.paused)answer(local.n)},
 ord(b){if(V.mine!==undefined)return;const i=+b.dataset.i,o=local.o,j=o.indexOf(i);if(j>=0)o.splice(j,1);else o.push(i);$$('.opt',app).forEach((e,n)=>{const k=o.indexOf(n);e.classList.toggle('picked',k>=0);e.firstChild.textContent=k>=0?k+1:''});$('#osend').disabled=o.length<4},
 osend(){if(!V.paused)answer(local.o)},psend(){if(!V.paused&&MAP.pin)answer(MAP.pin)},
 zin(){MAP.zoom(1.7)},zout(){MAP.zoom(1/1.7)},
 ink(b){pen.c=b.dataset.c;$$('.ink').forEach(x=>x.classList.toggle('on',x===b))},
 size(b){pen.w=pen.w===8?20:pen.w===20?3:8;b.textContent=pen.w===8?'Thick':pen.w===20?'Thin':'Medium'},
 undo(){stroke({op:'undo'})},clear(){stroke({op:'clear'})},
 round(b){const s=H.G.settings,r=b.dataset.r,i=s.rounds.indexOf(r);if(i>=0)s.rounds.splice(i,1);else s.rounds.push(r);saveSet(true);const n=$('.rd[data-r="'+r+'"]');if(n)n.focus({preventScroll:true});if(r==='topic'&&i<0)$('#topic').focus()},
 preset(b){H.G.settings.rounds=[...PRE[b.dataset.p]];saveSet(true)}
};
function sure(b,t,f){if(b.dataset.ok)return f();const old=b.textContent;b.dataset.ok=1;b.textContent=t;setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent=old}},3000)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&ACT[b.dataset.a])ACT[b.dataset.a](b)});
document.addEventListener('submit',e=>{e.preventDefault();const id=e.target.id;
  if(id==='joinform'){unlock();const c=$('#jcode').value.trim().toUpperCase(),n=$('#jname').value.trim();if(!/^[A-Z]{6}$/.test(c))return toast('The room code is six letters.');if(!n)return toast('Enter your name.');join(c,n,$('#jjr').checked,$('[name=where]:checked').value==='here')}
  if(id==='hostform'){const n=$('#hname').value.trim();if(!n)return;store.set('name',n);unlock();startHost('phones',n)}
  if(id==='gform'){const i=$('#gin'),v=i.value.trim();if(v&&!V.paused)tell({t:'guess',k:V.k,v});i.value='';i.focus()}
  if(id==='bform'){const v=$('#bin').value.trim();if(v.length<2)return toast('Write something first.');if(V.paused)return;$('#bluffsend').disabled=true;setTimeout(()=>{const b=$('#bluffsend');if(b)b.disabled=false},1500);answer(v)}
});
document.addEventListener('change',e=>{const t=e.target;
  if(t.dataset.s&&H){const k=t.dataset.s,v=t.value;H.G.settings[k]=k==='per'||k==='pace'?+v:k==='auto'||k==='speed'?v==='true':v;saveSet();if(k==='per'||k==='pace')drawSettings()}
  if(t.dataset.era&&H){const s=H.G.settings;s.eras=$$('[data-era]').filter(x=>x.checked).map(x=>x.dataset.era);saveSet()}
  if(t.id==='meJr'||t.id==='meHere'){const m={junior:$('#meJr').checked,here:$('#meHere').checked};if(joinInfo)Object.assign(joinInfo,m);tell({t:'set',...m})}
});
document.addEventListener('input',e=>{if(e.target.id==='topic'){H.G.settings.topic=e.target.value;saveSet()}if(e.target.id==='jcode')e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')});
addEventListener('beforeunload',e=>{if(H&&!['lobby','final'].includes(H.G.phase)){e.preventDefault();e.returnValue=''}});
addEventListener('hashchange',()=>{if(!H&&!joinInfo)home()});

