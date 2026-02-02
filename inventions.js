// Time Travelers - Invention Data
// Each invention shows kids what life was like before it existed!

const inventions = [
    // BATHROOM CATEGORY
    {
        id: 1,
        name: "Toilet Paper",
        emoji: "🧻",
        year: "1857",
        category: "bathroom",
        mindBlown: 5,
        preview: "What did people use before toilet paper? You might not want to know...",
        before: "People used all sorts of things! Wealthy Romans used sponges on sticks (and shared them - gross!). Americans used corn cobs and old newspapers. Some cultures used leaves, seashells, or even snow! The Sears catalog was so popular in outhouses that they eventually started printing it on glossier paper... and people complained because it didn't work as well!",
        funFacts: [
            "The ancient Chinese invented paper toilet paper around 600 AD, but it took over 1,000 years for the rest of the world to catch on!",
            "Before 1935, toilet paper sometimes had splinters in it. Ouch!",
            "Americans use about 50 pounds of toilet paper per person every year!"
        ],
        thinkAbout: "Imagine having to use a corn cob every time you went to the bathroom. What else do we use every day that we totally take for granted?"
    },
    {
        id: 2,
        name: "Indoor Plumbing",
        emoji: "🚽",
        year: "1829",
        category: "bathroom",
        mindBlown: 5,
        preview: "Imagine walking outside in winter just to use the bathroom...",
        before: "People used outhouses - small sheds with a hole in the ground, located outside their homes. In cities, people used chamber pots (basically fancy buckets) that they kept under their beds. In the morning, some people would dump these pots right out their windows onto the street below! Pedestrians had to watch out for 'flying surprises' from above.",
        funFacts: [
            "The word 'loo' (British slang for toilet) might come from people yelling 'Gardez l'eau!' (watch out for water!) before dumping chamber pots",
            "Some medieval castles had toilets that emptied directly into the moat",
            "The first flushing toilet was invented in 1596 for Queen Elizabeth I, but most people didn't get indoor plumbing for another 300 years!"
        ],
        thinkAbout: "What would your morning routine be like if you had to go outside every time you needed the bathroom? What about in the middle of a thunderstorm?"
    },
    {
        id: 3,
        name: "Toothbrush",
        emoji: "🪥",
        year: "1938 (modern nylon)",
        category: "bathroom",
        mindBlown: 3,
        preview: "Ancient toothbrushes were made of... pig hair?!",
        before: "People used chew sticks - twigs with frayed ends that they'd rub on their teeth. When bristle brushes were invented, they used pig or horse hair! The bristles would fall out, get moldy, and stay wet. Some people just rubbed their teeth with rags dipped in salt or chalk powder.",
        funFacts: [
            "Ancient Egyptians made tooth powder from burnt eggshells and ox hooves!",
            "The first mass-produced toothbrush was made in prison by a man who got the idea while locked up",
            "Before toothbrushes, some cultures cleaned their teeth by chewing on aromatic sticks like licorice root"
        ],
        thinkAbout: "Would you want to brush your teeth with a stick covered in pig hair? What do you think breath smelled like at a medieval party?"
    },
    {
        id: 4,
        name: "Shampoo",
        emoji: "🧴",
        year: "1927 (liquid shampoo)",
        category: "bathroom",
        mindBlown: 3,
        preview: "People washed their hair with some really weird stuff...",
        before: "People rarely washed their hair - maybe once a month! When they did, they used bar soap, which left hair stiff and gross. Some used egg yolks, tea, or even kerosene! Rich people put powder in their hair to soak up the grease. Many just let their hair get super oily and covered the smell with perfume.",
        funFacts: [
            "The word 'shampoo' comes from the Hindi word 'champo' meaning 'to press or massage'",
            "In the 1800s, people believed washing your hair too often would make you sick!",
            "Some pioneers washed their hair with rainwater mixed with lye (a harsh chemical used to make soap)"
        ],
        thinkAbout: "Imagine only washing your hair once a month! How would that change your life? What would gym class smell like?"
    },

    // FOOD CATEGORY
    {
        id: 5,
        name: "Refrigerator",
        emoji: "🧊",
        year: "1913",
        category: "food",
        mindBlown: 5,
        preview: "Without fridges, food spoiled fast and people got sick... a lot!",
        before: "People had to shop for food every single day because things spoiled so quickly! They preserved food with salt, smoke, or by pickling it. Wealthy families had 'ice boxes' - literal boxes where they'd put big blocks of ice that were delivered by ice men. In winter, people would cut ice from frozen lakes and store it in underground cellars packed with sawdust.",
        funFacts: [
            "Ice delivery men were so important that dogs learned to follow their wagons hoping for ice chips on hot days!",
            "Before refrigeration, people in ancient Persia made ice cream using ice from the mountains stored in underground chambers",
            "Refrigerators were so expensive at first that many families rented them instead of buying"
        ],
        thinkAbout: "If you couldn't keep food cold, what would you eat for breakfast? No milk, no eggs, no yogurt... unless you used them right away!"
    },
    {
        id: 6,
        name: "Microwave Oven",
        emoji: "📡",
        year: "1967",
        category: "food",
        mindBlown: 3,
        preview: "Reheating pizza used to take forever (if pizza even existed where you lived)!",
        before: "If you wanted to reheat food, you had to use the stove or oven - which could take 20-30 minutes to warm up! Many people just ate leftovers cold. Making popcorn meant standing over a hot stove shaking a pot. Quick snacks weren't really a thing.",
        funFacts: [
            "The microwave was invented by accident! An engineer noticed his chocolate bar melted when he stood near radar equipment",
            "The first microwave was as big as a refrigerator and cost $5,000 (that's like $65,000 today!)",
            "Early microwaves were called 'Radaranges' because the technology came from radar research"
        ],
        thinkAbout: "What quick snacks would you miss the most without a microwave? How would movie night be different without microwave popcorn?"
    },
    {
        id: 7,
        name: "Canned Food",
        emoji: "🥫",
        year: "1810",
        category: "food",
        mindBlown: 4,
        preview: "Fresh food couldn't travel far, so explorers often starved...",
        before: "Long trips meant eating dried meat, hardtack (rock-hard biscuits full of bugs), and whatever you could hunt. Sailors got a disease called scurvy because they couldn't eat fresh fruits and vegetables at sea. Armies were often defeated not by the enemy but by starvation and rotten food!",
        funFacts: [
            "Canned food was invented for Napoleon's army, but the can opener wasn't invented until 48 years later! Soldiers used bayonets and rocks to open them",
            "Early cans were made of thick iron and weighed more than the food inside",
            "One explorer took canned food to the Arctic in 1845 - scientists opened it 100 years later and it was still edible!"
        ],
        thinkAbout: "If you were going on a year-long trip before canned food existed, what would you pack to eat? How boring would that get?"
    },
    {
        id: 8,
        name: "Plastic Bags",
        emoji: "🛍️",
        year: "1965",
        category: "food",
        mindBlown: 2,
        preview: "Carrying groceries home was a serious workout!",
        before: "People used baskets, cloth sacks, and paper bags that would rip or get soggy in the rain. You couldn't carry as much, so shopping trips were more frequent. Leftovers were wrapped in wax paper, cloth, or stored in heavy containers.",
        funFacts: [
            "Before plastic wrap, people used pig bladders to store food (yes, really!)",
            "Paper bags were so valuable that kids would flatten and save them for reuse",
            "The average plastic bag is used for just 12 minutes but can last up to 1,000 years in a landfill!"
        ],
        thinkAbout: "While plastic bags made life convenient, they now cause huge pollution problems. Can you think of inventions that solve one problem but create another?"
    },
    {
        id: 9,
        name: "Sliced Bread",
        emoji: "🍞",
        year: "1928",
        category: "food",
        mindBlown: 2,
        preview: "Every sandwich started with a struggle against a bread loaf...",
        before: "Every family had to slice their own bread, and getting even slices was really hard! Uneven slices meant your sandwiches were weird, and fresh-cut bread went stale faster. People had special bread knives and wooden guides to try to cut straight.",
        funFacts: [
            "The phrase 'the best thing since sliced bread' exists because it was seriously seen as an amazing invention!",
            "Sliced bread was briefly banned in the US during World War II to save on packaging",
            "The inventor tried for 15 years to make a machine that could slice bread without squishing it"
        ],
        thinkAbout: "What everyday things do you think people 100 years from now will be shocked we had to do ourselves?"
    },

    // HEALTH CATEGORY
    {
        id: 10,
        name: "Antibiotics",
        emoji: "💊",
        year: "1928",
        category: "health",
        mindBlown: 5,
        preview: "A simple cut could actually kill you...",
        before: "People died from infections we easily cure today! A scraped knee could become deadly. Surgeries were incredibly dangerous because patients often died from infections afterward. If you got strep throat or an ear infection, you just had to hope you were strong enough to survive it.",
        funFacts: [
            "Penicillin was discovered by accident when mold contaminated a scientist's bacteria experiment",
            "Before antibiotics, doctors sometimes used maggots to clean wounds (they only eat dead tissue)",
            "The scientist who discovered penicillin, Alexander Fleming, didn't even realize how important it was at first!"
        ],
        thinkAbout: "Imagine being afraid to play outside because a small cut could be life-threatening. How different would your life be if every infection was dangerous?"
    },
    {
        id: 11,
        name: "Eyeglasses",
        emoji: "👓",
        year: "1290",
        category: "health",
        mindBlown: 4,
        preview: "Millions of people lived in a blurry world they couldn't fix...",
        before: "If you were nearsighted or farsighted, you just... couldn't see well. People couldn't read, recognize faces from far away, or do detailed work as they got older. Scholars would go blind from straining to read. Hunters who couldn't see well might starve.",
        funFacts: [
            "For hundreds of years, glasses didn't have arms! People held them up or balanced them on their nose",
            "In the past, wearing glasses was embarrassing - people would memorize speeches rather than be seen wearing them",
            "Benjamin Franklin invented bifocals because he was tired of switching between two pairs of glasses"
        ],
        thinkAbout: "If you needed glasses but they didn't exist, what would you struggle with the most? What jobs would be impossible?"
    },
    {
        id: 12,
        name: "Band-Aids",
        emoji: "🩹",
        year: "1920",
        category: "health",
        mindBlown: 2,
        preview: "Covering a small cut was surprisingly complicated...",
        before: "For small cuts, people had to cut strips of cloth, apply some kind of antiseptic cream (if they had it), and try to wrap or tape the cloth in place. Most people just let small wounds go uncovered. Infection was common.",
        funFacts: [
            "Band-Aids were invented by a husband whose wife kept cutting herself while cooking!",
            "For years, Band-Aids only came in one color that matched white skin",
            "The first Band-Aids were not very sticky and fell off easily - they had to be held on!"
        ],
        thinkAbout: "It seems so simple now, but putting sterile bandage and adhesive together was a breakthrough. What other simple combinations might be 'invented' in the future?"
    },
    {
        id: 13,
        name: "Vaccines",
        emoji: "💉",
        year: "1796",
        category: "health",
        mindBlown: 5,
        preview: "Diseases that seem rare today used to kill millions...",
        before: "Diseases like smallpox, polio, and measles killed or disabled millions of people every year. Parents expected that some of their children might not survive childhood. Entire towns could be wiped out by epidemics. People tried everything from magic spells to wearing garlic!",
        funFacts: [
            "The first vaccine was discovered when a doctor noticed that milkmaids who got cowpox never got smallpox",
            "The word 'vaccine' comes from 'vacca,' the Latin word for cow!",
            "Smallpox is the only human disease that has been completely eliminated through vaccination"
        ],
        thinkAbout: "Imagine going to school knowing there was a deadly disease spreading with no way to prevent it. How would that change how people lived?"
    },
    {
        id: 14,
        name: "Anesthesia",
        emoji: "😴",
        year: "1846",
        category: "health",
        mindBlown: 5,
        preview: "Surgery meant being held down while fully awake...",
        before: "Patients felt EVERYTHING during surgery! They were sometimes given alcohol or hit on the head to knock them out. Many surgeries were impossible because patients couldn't stay still from the pain. Surgeons were valued for how FAST they could work, not how careful they were.",
        funFacts: [
            "The fastest surgeon in the 1800s could amputate a leg in 30 seconds!",
            "Before anesthesia, some patients died from the shock of pain alone",
            "The first public surgery using anesthesia was called 'Ether Day' and the patient said he felt nothing!"
        ],
        thinkAbout: "Would you have been brave enough to have surgery while completely awake? How has anesthesia changed what doctors can do?"
    },

    // EVERYDAY CATEGORY
    {
        id: 15,
        name: "Zippers",
        emoji: "🤐",
        year: "1913",
        category: "everyday",
        mindBlown: 3,
        preview: "Getting dressed took WAY longer with all those buttons...",
        before: "Everything had buttons, hooks, ties, or laces! Getting dressed could take 15-30 minutes. Some wealthy women needed servants just to help them button up their dresses. Shoes took forever to put on with all those little buttons.",
        funFacts: [
            "Zippers were called 'hookless fasteners' at first, but the name 'zipper' came from the sound they make!",
            "The zipper was considered scandalous at first because it made undressing too easy",
            "It took 20 years for people to start using zippers on pants - they were first used on boots and bags"
        ],
        thinkAbout: "Count how many zippers you're wearing right now. How much longer would your morning be if each one was 10 buttons instead?"
    },
    {
        id: 16,
        name: "Velcro",
        emoji: "👟",
        year: "1955",
        category: "everyday",
        mindBlown: 2,
        preview: "Shoelaces were the only option for closing shoes...",
        before: "Every shoe had to be laced and tied. For little kids learning to tie their shoes, this meant depending on adults all the time. Shoes could come untied and cause falls. Things couldn't be quickly fastened and unfastened.",
        funFacts: [
            "Velcro was invented after a walk in the woods - the inventor noticed burrs sticking to his dog's fur!",
            "NASA uses Velcro to keep things from floating around in space",
            "The name comes from 'velour' (velvet) and 'crochet' (hook)"
        ],
        thinkAbout: "Look around - where else is Velcro used? What other inventions were inspired by nature?"
    },
    {
        id: 17,
        name: "Alarm Clock",
        emoji: "⏰",
        year: "1847 (mechanical)",
        category: "everyday",
        mindBlown: 3,
        preview: "Waking up on time was seriously unreliable...",
        before: "People relied on roosters, church bells, or just the sun to wake them up. Some factories hired 'knocker-uppers' - people who walked around tapping on windows with long sticks! If you had to catch an early train, you might just stay up all night to avoid missing it.",
        funFacts: [
            "Knocker-uppers would use pea shooters to hit upstairs windows!",
            "Some people tied strings to their toes and hung them out the window so the knocker-upper could tug them awake",
            "The snooze button wasn't invented until 1956"
        ],
        thinkAbout: "What would happen if you had no reliable way to wake up for school? How did factory workers make sure thousands of people showed up on time?"
    },
    {
        id: 18,
        name: "Backpack",
        emoji: "🎒",
        year: "1938 (framed backpack)",
        category: "everyday",
        mindBlown: 2,
        preview: "Carrying things meant sore arms and one-sided bags...",
        before: "People carried things in their arms, in baskets, or in bags slung over one shoulder. School kids used leather satchels or just tied books together with a strap. Soldiers had awkward packs that weren't comfortable for long marches.",
        funFacts: [
            "The first backpacks for hikers were wooden frames with canvas sacks",
            "JanSport made backpacks popular for students in the 1970s",
            "The two-strap backpack design distributes weight much better for your spine than shoulder bags"
        ],
        thinkAbout: "How would you carry everything you need for school without a backpack? What would happen to your shoulders after a while?"
    },

    // TECHNOLOGY CATEGORY
    {
        id: 19,
        name: "Electric Light Bulb",
        emoji: "💡",
        year: "1879",
        category: "technology",
        mindBlown: 5,
        preview: "When the sun went down, the world got DARK...",
        before: "People used candles, oil lamps, and gas lights that were smoky, smelly, and could start fires. Reading at night strained your eyes. Streets were dark and dangerous after sunset. Work stopped when darkness fell, and people went to bed much earlier.",
        funFacts: [
            "Before electric lights, whale oil was used in lamps, which led to whales being hunted nearly to extinction!",
            "Thomas Edison tested over 3,000 materials before finding the right one for his light bulb",
            "The first electric streetlights were so bright that birds would sing all night thinking it was daytime!"
        ],
        thinkAbout: "What would your evening look like without electric lights? How would homework, sports practice, and hanging out with friends change?"
    },
    {
        id: 20,
        name: "Internet",
        emoji: "🌐",
        year: "1991 (public access)",
        category: "technology",
        mindBlown: 5,
        preview: "Finding information meant going to the library... for everything!",
        before: "Want to know something? Go to the library. Want to talk to a friend far away? Write a letter and wait weeks. Want to watch a video? Hope it's at the video store. Want to buy something from another city? Good luck! Homework meant encyclopedias and lots of guessing.",
        funFacts: [
            "The first message ever sent over the internet was 'LOG' - it crashed before they could type 'LOGIN'!",
            "In 1995, Newsweek published an article saying the internet would never be useful. Oops!",
            "More information is created online every two days than in all of human history before 2003"
        ],
        thinkAbout: "You can find the answer to almost any question in seconds now. How would you do a school project without the internet?"
    },
    {
        id: 21,
        name: "Air Conditioning",
        emoji: "❄️",
        year: "1902",
        category: "technology",
        mindBlown: 4,
        preview: "Summer heat was just... something you suffered through.",
        before: "People hung wet sheets in doorways, slept on fire escapes, and sometimes slept in public parks during heat waves. Movie theaters were some of the first buildings with A/C, and people would go just to cool off! Whole cities would slow down in summer because it was too hot to work.",
        funFacts: [
            "Before A/C, Congress would take the whole summer off because Washington D.C. was too hot and humid!",
            "Air conditioning was invented to control humidity in a printing shop, not to cool people",
            "Phoenix, Las Vegas, and other desert cities probably wouldn't exist without air conditioning"
        ],
        thinkAbout: "How would extreme heat change where people live? What cities might not exist without A/C?"
    },
    {
        id: 22,
        name: "GPS Navigation",
        emoji: "🗺️",
        year: "2000 (public GPS)",
        category: "technology",
        mindBlown: 4,
        preview: "Getting lost was a regular part of going somewhere new...",
        before: "Road trips meant giant paper maps that were impossible to fold back up! You had to plan your route before leaving and write down directions. If you made a wrong turn, you had to stop and ask strangers for directions. Many people got hopelessly lost regularly.",
        funFacts: [
            "Before GPS, the military used a system that required huge, expensive equipment",
            "Early GPS units for cars cost over $3,000!",
            "GPS satellites circle the Earth twice a day and there are at least 24 of them up there right now"
        ],
        thinkAbout: "Could you find your way to your best friend's house without GPS? How did people explore new cities before they could look up directions?"
    },

    // SILLY STUFF CATEGORY
    {
        id: 23,
        name: "Sticky Notes",
        emoji: "📝",
        year: "1977",
        category: "silly",
        mindBlown: 2,
        preview: "Leaving yourself a reminder was surprisingly complicated...",
        before: "People wrote reminders on scraps of paper and lost them, or taped notes everywhere (leaving sticky residue), or tried to remember everything in their heads. Desks were covered in rubber bands holding notes together.",
        funFacts: [
            "Sticky notes were invented by accident! A scientist was trying to make super-strong glue and made super-weak glue instead",
            "The first sticky notes were yellow because that was the only scrap paper available in the lab next door",
            "Over 50 billion sticky notes are sold every year!"
        ],
        thinkAbout: "Sometimes failed experiments lead to great inventions! What other accidents turned into useful things?"
    },
    {
        id: 24,
        name: "Rubber Bands",
        emoji: "🔵",
        year: "1845",
        category: "silly",
        mindBlown: 2,
        preview: "Keeping things together was a constant struggle...",
        before: "People used string, ribbons, or just balanced things carefully. Bundles of papers flew apart in the wind. There was no easy way to reseal bags. Ponytails were held with ribbons that had to be tied.",
        funFacts: [
            "Natural rubber comes from trees! Rubber bands are made from the sap of rubber trees",
            "The world's largest rubber band ball weighs over 9,000 pounds",
            "Rubber bands last longer if you keep them in the refrigerator"
        ],
        thinkAbout: "How many times this week did you use something stretchy to hold something together? What would you use instead?"
    },
    {
        id: 25,
        name: "Bubble Wrap",
        emoji: "🫧",
        year: "1960",
        category: "silly",
        mindBlown: 2,
        preview: "Shipping fragile things was nerve-wracking...",
        before: "People wrapped breakable items in newspaper, straw, or sawdust and hoped for the best. Lots of things broke during shipping! There wasn't really a good way to cushion delicate objects.",
        funFacts: [
            "Bubble wrap was originally invented to be trendy wallpaper! When that flopped, they tried selling it as greenhouse insulation",
            "The last Monday of January is official 'Bubble Wrap Appreciation Day'",
            "Engineers created 'unpoppable' bubble wrap and people were so disappointed they went back to the original!"
        ],
        thinkAbout: "A failed product (wallpaper) became one of the most useful packing materials ever. Also, who DOESN'T like popping bubble wrap?!"
    },
    {
        id: 26,
        name: "Shopping Cart",
        emoji: "🛒",
        year: "1937",
        category: "silly",
        mindBlown: 2,
        preview: "Shopping meant carrying everything in your arms!",
        before: "Customers carried small baskets while shopping. When the basket got too heavy, they stopped shopping! People made more trips to the store and bought less each time. Stores were smaller because people couldn't carry much.",
        funFacts: [
            "When shopping carts were first invented, people refused to use them! Men thought they looked weak, and women thought they looked like baby carriages",
            "The inventor hired people to push carts around the store to show shoppers how to use them",
            "Shopping carts are called 'buggies' in the South and 'carriages' in New England!"
        ],
        thinkAbout: "The shopping cart changed how stores are designed and how much people buy. What other simple inventions changed how we do things?"
    },
    {
        id: 27,
        name: "Erasers",
        emoji: "✏️",
        year: "1770",
        category: "silly",
        mindBlown: 3,
        preview: "Mistakes in writing were... forever.",
        before: "People used bread crumbs to rub out pencil marks! Stale bread worked best. Before that, mistakes on important documents meant starting over completely. Written mistakes just stayed there as embarrassing reminders.",
        funFacts: [
            "The eraser was discovered when someone accidentally picked up a piece of rubber instead of bread!",
            "Natural rubber erasers were expensive because rubber came from South America",
            "Pink erasers are pink because of the pumice (volcanic rock) mixed in, and red dye was added to hide how dirty they got"
        ],
        thinkAbout: "Imagine doing math homework and not being able to erase any mistakes! How would that change how carefully you work?"
    },
    {
        id: 28,
        name: "Drinking Straws",
        emoji: "🥤",
        year: "1888 (paper straw)",
        category: "silly",
        mindBlown: 1,
        preview: "Drinking from cups meant wet mustaches and lipstick smears...",
        before: "People just drank directly from cups. Before paper straws, people used actual straws - like wheat stems! These natural straws would get mushy and leave a weird taste. They also weren't very clean.",
        funFacts: [
            "The paper straw was invented by a man who was annoyed that natural grass straws made his drink taste like grass",
            "He made the first paper straw by winding paper around a pencil and gluing it",
            "Now we're going back to paper straws because plastic ones harm the environment!"
        ],
        thinkAbout: "Inventions sometimes get 'un-invented' when we realize they cause problems. Can you think of other examples?"
    },
    {
        id: 29,
        name: "Wheelie Suitcases",
        emoji: "🧳",
        year: "1970",
        category: "silly",
        mindBlown: 3,
        preview: "Travelers lugged heavy bags through airports by hand!",
        before: "People carried their suitcases or hired porters to carry them. Airport terminals were designed with lots of places to set down heavy bags. Traveling with a lot of stuff meant sore arms and aching backs.",
        funFacts: [
            "Luggage with wheels wasn't accepted for 17 years after it was invented - companies thought it was unnecessary!",
            "A pilot finally popularized wheeled luggage in the 1980s",
            "The four-wheeled 'spinner' suitcase wasn't invented until 2004!"
        ],
        thinkAbout: "It took so long for someone to think of putting wheels on suitcases! What obvious improvement haven't we made yet?"
    },
    {
        id: 30,
        name: "Paper Clips",
        emoji: "📎",
        year: "1899",
        category: "silly",
        mindBlown: 1,
        preview: "Keeping papers together was actually kind of annoying...",
        before: "People used pins (which poked holes and fingers!), ribbons, or wax seals to keep papers together. They also folded corners together or used string. Important documents got hole-punched and bound together.",
        funFacts: [
            "The paper clip design we use today hasn't changed in over 100 years!",
            "During World War II, Norwegians wore paper clips on their collars as a secret symbol of resistance against the Nazis",
            "Over 11 billion paper clips are sold each year, but studies show most are used for things OTHER than clipping papers!"
        ],
        thinkAbout: "What do you use paper clips for besides holding papers? Some of the best inventions have uses their inventors never imagined!"
    }
];
