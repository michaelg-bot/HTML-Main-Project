function render(selector, html){
    const element = document.querySelector(selector);

    if (element === null) {
        console.log("Could not find " + selector);
        return;
    }

    element.innerHTML = html;
}


/* Header */
/* links to each page */
const navLinks = [
    {label: "Home", href: "homepage.html", page: "homepage" },
    {label: "About", href: "about.html", page: "about" },
    {label: "Shop", href: "shop.html", page: "shop" },
    {label: "Contact", href: "contact.html", page: "contact" }
];

/* function to create the header */
function createHeader(){
    const links = navLinks.map((link) => {
    return `<li><a href="${link.href}">${link.label}</a></li>`;
    }).join("");
    
    return `
    <a href="homepage.html"><img src="imgs/logo.png" alt = "Converse Logo"/></a>
    <nav>
        <ul>${links}</ul>
    </nav>
    `;
}



/* Footer */
/* list of story headlines */
const headlines = [
    {title: "Behind the Scenes: Wilt's 100 Point Game"},
    {title: "Thanos of the NBA: Bill Russel's 11 Rings"},
    {title: "Larry Bird vs Magic Johnson"},
    {title: "Allstars, Weapons, and Floppers: The History of Converse Basketball"},
    {title: "Flops and Free Throws: SGA's Road to MVP"}
];

/* list of links for footer */
const navLinks2 = [
    {label: "Home", href: "homepage.html", page: "homepage" },
    {label: "About", href: "about.html", page: "about" },
    {label: "Shop", href: "shop.html", page: "shop" },
    {label: "Contact", href: "contact.html", page: "contact" },
    {label: "Returns", href: "empty.html", page: "empty" },
    {label: "FAQs", href: "empty.html", page: "empty" },
    {label: "Locations", href: "empty.html", page: "empty" },
    {label: "Order Status", href: "empty.html", page: "empty" },
    {label: "Payment Options", href: "empty.html", page: "empty" },
    {label: "More", href: "empty.html", page: "empty" }
];

/* function to create footer */
function createFooter(name, year = new Date().getFullYear()){
    /* variable to put headlines into a list */
    const stories = headlines.map((story) => {
    return `<li>${story.title}</li>`;
    }).join("");
    /* variable to put links into a list */
    const chains = navLinks2.map((chain) => {
    return `<li><a href="${chain.href}">${chain.label}</a></li>`;
    }).join(""); 
    /* what the footer will show */
    return `
    <div>
        <ul>${stories}</ul>
    </div>
    <div>
        <p>&copy; ${year} ${name}</p>
        <p>123 Main Street</p>
        <nav>
            <ul>${chains}</ul>
        </nav>
    </div>
    <div>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2878.445322645591!2d-79.54171722381415!3d43.8258635710942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b2f15c447d797%3A0xce948b8146cb30ca!2sVaughan%20Mills!5e0!3m2!1sen!2sca!4v1797025940463!5m2!1sen!2sca" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" title="Map of our location"></iframe>
    </div>
    `;
}



/* CTA Section of the Homepage */
/* list of shoe images */
const homepageShoes = [
    {name: "allstar", src: "./imgs/img-promo/allstar-homepage.jpg", alt: "Converse Allstars in the Celtics, 76er's, Laker's, and OKC.", title: "Chuck Taylor All Star", description:"The original basketball shoe, still going strong. A durable canvas upper, a high-top cut that supports your ankle, and a rubber sole that grips. It's simple, comfortable, and matches everything you own.", srcy: "./imgs/img-players/bill-wilt-coloured.jpg", alty: "Wilt Chamberlin vs Bill Russel colourized", titley: "Two Giants, One Shoe", descriptiony:"In the 1960s, the Chuck Taylor All Star took 70 to 80 percent of the basketball shoe market. Wilt Chamberlain wore Chucks when he scored 100 points for the Philadelphia Warriors in 1962, while Bill Russell's Celtics played in black pairs. Russell won 11 titles in 13 seasons. Two rivals and two legends laced up the same shoe. ", href: "./allstar.html"},
    {name: "weapon", src: "./imgs/img-promo/weapon-homepage.jpg", alt: "Converse Weapons in the black and white colourways.", title: "Weapon", description: "Built in the 80s for players who wanted to dominate. A leather upper, a padded collar for lockdown support, and a sturdy cushioned sole give you control on every cut and pivot. It's classic court style, made to be worn on and off the floor.", srcy: "./imgs/img-players/magic-bird.jpg", alty: "Larry Bird vs Magic Johnson", titley: "Rivals in the Same Shoe", descriptiony:"Converse launched the Weapon in 1986 and built its ads around the Celtics-Lakers rivalry, with Bird and Magic each wearing colors that matched their teams. Bird won his third straight MVP in 1986, and Magic won his first in 1987. The Weapon was in production for only two years, but it left a lasting mark on basketball.", href: "./weapon.html"},
    {name: "shai", src: "./imgs/img-promo/shai-homepage.jpg", alt: "Converse Shai 001's in green and leapord, pink, and white and yellow.", title: "Shai001", description: "Designed for today's game. A sculpted low-top cut keeps you low to the floor for quick cuts, while a zippered shroud with hidden laces locks in your fit. Bold, modern, and built to turn heads on and off the court.", srcy: "./imgs/img-players/shai-in-game.jpg", alty: "Shai Gilgeous-Alexander", titley: "Passing the Torch", descriptiony:"Shai Gilgeous-Alexander signed with Converse in 2020. In 2024 he became creative director of Converse Basketball, and he designed his first signature shoe, the SHAI 001, from his own sketches. When the Weapon returned, Bird symbolically passed the torch to him. He won the 2025 NBA MVP. It's also the first Converse signature shoe since Elton Brand's in 2010.", href: "./shai001.html"}
];
/* ^ easier to make 1 list with everything (player and shoe) than two seperate lists, added y to the end of descriptors? instead of renaming */

/* function to create the CTA/history section */
/* using a foreach to go through the list instead of manualy making each section */
function createCTA(){
    return homepageShoes.map((shoe) => {
        return `
            <article class="cta-article">
                <img src="${shoe.srcy}" alt="${shoe.alty}" class="${shoe.name}-player-image">
                <h2 class="${shoe.name}-player-title">${shoe.titley}</h2>
                <p class="${shoe.name}-player-text">${shoe.descriptiony}</p>
                <img src="${shoe.src}" alt="${shoe.alt}" class="${shoe.name}-shoe-image">
                <h2 class="${shoe.name}-shoe-title">${shoe.title}</h2>
                <p class="${shoe.name}-shoe-text">${shoe.description}</p>
                <a href="${shoe.href}" class="${shoe.name}-button" aria-label="Shop ${shoe.name} button.">Shop</a>
            </article>
        `;
    }).join("");
}



/* Reviews + Desctription */
/* pretty much copy and paste from the CTA */
/* list of reviews and description */
const reviews = {
    allstar: {name: "allstar", description: "The original basketball shoe, still going strong. A durable canvas upper, a high-top cut that supports your ankle, and a rubber sole that grips. It's simple, comfortable, and matches everything you own.", reviewItems: [
        {src: "./imgs/img-reviews/allstar-1.jpg", alt: "A pair of white Converse Chuck Taylor All Star high-tops resting on a red patterned rug.", name: "Maya", review: "Clean white high-tops that go with everything. Broke in fast and they're comfortable all day."},
        {src: "./imgs/img-reviews/allstar-2.jpg", alt: "Teal Converse All Star low-tops sitting on top of their red Converse box, on a bed of gravel.", name: "Jordan", review: "The teal is so much better in person. I get compliments every time I wear them."},
        {src: "./imgs/img-reviews/allstar-3.jpg", alt: "A person wearing red Converse All Star low-tops with white socks, with the rubber sole of the other shoe visible.", name: "Priya", review: "Classic red low-tops. The sole has great grip and they look good with jeans or shorts."}
    ]},
    weapon: {name: "weapon", description: "Built in the 80s for players who wanted to dominate. A leather upper, a padded collar for lockdown support, and a sturdy cushioned sole give you control on every cut and pivot. It's classic court style, made to be worn on and off the floor.", reviewItems: [
        {src: "./imgs/img-reviews/weapon-1.jpg", alt: "A pair of black and cream leather Converse Weapon high-tops in a shoe box with tissue paper.", name: "Marcus", review: "The black and cream leather looks premium right out of the box. Total throwback style."},
        {src: "./imgs/img-reviews/weapon-2.jpg", alt: "A person wearing black and cream Converse Weapons with ripped blue jeans, standing in front of shelves of shoe boxes.", name: "Devon", review: "These look amazing with jeans. The padded collar keeps my foot locked in."},
        {src: "./imgs/img-reviews/weapon-3.jpg", alt: "A collage of Converse Weapons in gold, purple and white worn in a store, a fan in a Lakers hoodie, and a basketball player in a gold jersey going up for a shot.", name: "Tyrone", review: "I grew up a Lakers fan, so the gold and purple pair was an easy choice. Pure nostalgia."}
    ]},
    shai: {name: "shai", description: "Designed for today's game. The low-cut silhouette keeps you close to the floor for quick changes of direction, and the zip closure with hidden laces gives you an adjustable fit. Fast, modern and made to stand out.", reviewItems: [
        {src: "./imgs/img-reviews/shai-1.jpg", alt: "A black Converse Shai 001 with a zip closure sitting on top of its gray Converse box.", name: "Elijah", review: "The all-black version looks sleek, and the zip makes them quick to put on."},
        {src: "./imgs/img-reviews/shai-2.jpg", alt: "A pair of Converse Shai 001 in lime green, tan and teal with a leopard print tongue.", name: "Aaliyah", review: "The leopard print against the lime and teal is wild. Nobody else has a shoe like it."},
        {src: "./imgs/img-reviews/shai-3.jpg", alt: "A pair of camouflage Converse Shai 001 with olive green soles and zip closures, sitting on a concrete curb.", name: "Chris", review: "The camo colorway is my favorite. The zip and shape look nothing like a normal sneaker."}
    ]}
};

/* function to create reviews and description */
function createReviews(shoeName){
    /* ask which shoe/page and access the list of said shoe from the reviews object */
    const shoe = reviews[shoeName];

    /* this keeps main clean */
    if (!shoe) {return "";}

    /* create a list to hold the card of each review because the end result will wedge the description inbetween the cards */
    const cards = shoe.reviewItems.map((item) => {
        return `
        <div class="review-card">
            <img src="${item.src}" alt="${item.alt}" class="review-image">
            <div class="review-text-container">
                <h2 class="review-name">${item.name}</h2>
                <p class="review-text">${item.review}</p>
            </div>
        </div>
        `;
    });

    /* ptint the first of cards or "No reviews yet" if list is empty, then each card starting from 1(the 2nd) */
    return `
    ${cards[0] || "No reviews yet."}
    <div class="product-description-container">
        <p class="product-description">${shoe.description}</p>
    </div>
    ${cards.slice(1).join("")}
    `;
}



/* Carousel */
const homepageImages = [
    {src: "./imgs/img-promo/homepage-carousel-1.jpg", alt: "All colours"},
    {src: "./imgs/img-promo/homepage-carousel-2.jpg", alt: "Choose your weapon"},
    {src: "./imgs/img-promo/homepage-carousel-3.jpg", alt: "Shai 001 new mustard colourway"}
];

const homepageText = [
    {title: "Every Color. One Original.", description: "The Chuck Taylor All Star has been a basketball legend since the 60s, and it hasn't stopped evolving. Pick your color, lace it up, and make it yours."},
    {title: "Choose Your Weapon.", description: "Two rivals. One shoe each. The Weapon built its name on the biggest rivalry in basketball, and it's still ready for the court."},
    {title: "Built for What's Next.", description: "A bold new silhouette with a sculpted, one-tone finish. The next generation of Converse basketball has arrived."}
];

const products = {
    allstar: {title: "Chuck Taylor All Star", price: "$86 CAD", productImages: [{src: "./imgs/img-allstar/lateral.jpg", alt: "Allstar lateral view"},
    {src: "./imgs/img-allstar/medial.jpg", alt: "Allstar medial view"},
    {src: "./imgs/img-allstar/top.jpg", alt: "Allstar top view"},
    {src: "./imgs/img-allstar/bottom.jpg", alt: "Allstar bottom view"},
    {src: "./imgs/img-allstar/pair.jpg", alt: "Allstar pair view"},
    {src: "./imgs/img-allstar/side-and-bottom.jpg", alt: "Allstar top and bottom view"}
     ]},
    weapon: {title: "Converse Weapon", price: "$140 CAD", productImages: [{src: "./imgs/img-weapon/lateral.jpg", alt: "Weapon lateral view"},
    {src: "./imgs/img-weapon/medial.jpg", alt: "Weapon medial view"},
    {src: "./imgs/img-weapon/back-and-front.jpg", alt: "Weapon back and front view"},
    {src: "./imgs/img-weapon/bottom.jpg", alt: "Weapon bottom view"},
    {src: "./imgs/img-weapon/pair.jpg", alt: "Weapon pair view"},
    {src: "./imgs/img-weapon/side-and-bottom.jpg", alt: "Weapon top and bottom view"}
     ]},
    shai: {title: "SHAI 001", price: "$170 CAD", productImages: [{src: "./imgs/img-shai/lateral.jpg", alt: "Shai lateral view"},
    {src: "./imgs/img-shai/toe-tilt.jpg", alt: "Shai medial view"},
    {src: "./imgs/img-shai/toe.jpg", alt: "Shai top view"},
    {src: "./imgs/img-shai/bottom.jpg", alt: "Shai bottom view"},
    {src: "./imgs/img-shai/pair.jpg", alt: "Shai pair view"},
    {src: "./imgs/img-shai/side-and-bottom.jpg", alt: "Shai top and bottom view"}
     ]}
};

let currentSlide = 0;

/* function to create a carousel */
function createCarousel(slideList){
    /* firstSlide variable so the carousel starts with an slide */
    const firstSlide = slideList[0];

    return `
    <button class="carousel-prev" id="carousel-prev"  aria-label="Previous slide">&#10094;</button>
    <img src="${firstSlide.src}" alt="${firstSlide.alt}" class="carousel-slide" id="carousel-slide">
    <button class="carousel-next" id="carousel-next"  aria-label="Next slide">&#10095;</button>
    `;
}

/* function to render the carousel (so the eventlisteners themselves don't have to be rendered each time and break) */
function configureCarousel(selector, slideList){
    if (!slideList) return;
    render(`#${selector}-carousel`, createCarousel(slideList));
    

    const container = document.querySelector(`#${selector}-carousel`);
    if (!container) return;
    const slides = container.querySelector(".carousel-slide");
    const nextButton = container.querySelector("#carousel-next");
    const prevButton = container.querySelector("#carousel-prev");
    const textTitle = document.querySelector(".text-carousel-title");
    const textDescription = document.querySelector(".text-carousel-p");

    if (textTitle && textDescription) {
        textTitle.textContent = homepageText[currentSlide].title;
        textDescription.textContent = homepageText[currentSlide].description;
    }

    nextButton.addEventListener("click", () => {
        currentSlide = (currentSlide + 1) % slideList.length;
        slides.src = slideList[currentSlide].src;
        slides.alt = slideList[currentSlide].alt;

        if (textTitle && textDescription) {
            textTitle.textContent = homepageText[currentSlide].title;
            textDescription.textContent = homepageText[currentSlide].description;
        }
    });

    prevButton.addEventListener("click", () => {
        currentSlide = (currentSlide - 1 + slideList.length) % slideList.length;
        slides.src = slideList[currentSlide].src;
        slides.alt = slideList[currentSlide].alt;

        if (textTitle && textDescription) {
            textTitle.textContent = homepageText[currentSlide].title;
            textDescription.textContent = homepageText[currentSlide].description;
        }
    });
}



/* Buy Section */
const shoeSizes = ["8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12", "12.5", "13", "13.5"];

/* function to create the buy section with a form for the size and buy now/add to cart */
function createBuySection(shoeName) {
    const shoe = products[shoeName];
    if (!shoe) return "";

    const sizeButtons = shoeSizes.map((size) => {
        return `
            <div class="size-options">
                <input type="radio" id="size-${size}" name="size" value="${size}" required>
                <label for="size-${size}">${size}</label>
            </div>
        `;
    }).join("");

    return `
        <h1 class="product-title">${shoe.title}</h1>
        <p class="product-price">${shoe.price}</p>
        <form class="product-form" id="product-form">
            <fieldset class="sizes-fieldset">
                <legend>Select Size (US)</legend>
                <div class="sizes-grid">
                    ${sizeButtons}
                </div>
            </fieldset>
            <div class="buy-buttons">
                <button type="button" class="add-to-cart">Add to Cart</button>
                <button type="button" class="buy-now">Buy Now</button>
            </div>
        </form>
    `;
}



/* Review Form (Contact Page) */
function createReviewForm() {
    return `
        <h2>Leave a Review</h2>
        <form id="review-form">
            <p>Which shoe?</p>
            <input type="radio" id="rev-allstar" name="shoe" value="allstar" required>
            <label for="rev-allstar">All Star</label>

            <input type="radio" id="rev-weapon" name="shoe" value="weapon">
            <label for="rev-weapon">Weapon</label>

            <input type="radio" id="rev-shai" name="shoe" value="shai">
            <label for="rev-shai">Shai 001</label>

            <label for="reviewer-name">Name</label>
            <input type="text" id="reviewer-name" required>

            <label for="reviewer-text">Review</label>
            <textarea id="reviewer-text" required></textarea>

            <button type="submit">Submit</button>
            <p id="review-message"></p>
        </form>
    `;
}

function configureReviewForm() {
    render("#review-form-section", createReviewForm());

    const form = document.querySelector("#review-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const selectedShoe = form.querySelector('input[name="shoe"]:checked').value;
        const name = form.querySelector("#reviewer-name").value;
        const text = form.querySelector("#reviewer-text").value;

        reviews[selectedShoe].reviewItems.push({
            src: reviews[selectedShoe].reviewItems[0].src,
            alt: reviews[selectedShoe].reviewItems[0].alt,
            name: name,
            review: text
        });

        document.querySelector("#review-message").textContent = "Review submitted!";
        form.reset();
    });
}



/* Shop Page */
const shopItems = [
    { src: "./imgs/img-allstar/lateral.jpg", alt: "Chuck Taylor All Star Black", title: "Chuck Taylor All Star High", price: "$85 CAD", href: "./allstar.html" },
    { src: "./imgs/img-reviews/allstar-2.jpg", alt: "Chuck Taylor All Star Teal", title: "Chuck Taylor All Star Low - Teal", price: "$80 CAD", href: "./allstar.html" },
    { src: "./imgs/img-reviews/allstar-3.jpg", alt: "Chuck Taylor All Star Red", title: "Chuck Taylor All Star Low - Red", price: "$80 CAD", href: "./allstar.html" },
    { src: "./imgs/img-weapon/lateral.jpg", alt: "Converse Weapon White and Cream", title: "Converse Weapon - White/Cream", price: "$140 CAD", href: "./weapon.html" },
    { src: "./imgs/img-reviews/weapon-3.jpg", alt: "Converse Weapon Gold and Purple", title: "Converse Weapon - Lakers Edition", price: "$145 CAD", href: "./weapon.html" },
    { src: "./imgs/img-reviews/weapon-2.jpg", alt: "Converse Weapon Pair", title: "Converse Weapon Classic", price: "$140 CAD", href: "./weapon.html" },
    { src: "./imgs/img-shai/lateral.jpg", alt: "SHAI 001 Christmas", title: "SHAI 001 - Christmas", price: "$175 CAD", href: "./shai001.html" },
    { src: "./imgs/img-reviews/shai-1.jpg", alt: "SHAI 001 Triple Black", title: "SHAI 001 - Triple Black", price: "$170 CAD", href: "./shai001.html" },
    { src: "./imgs/img-reviews/shai-3.jpg", alt: "SHAI 001 Camo", title: "SHAI 001 - Camo", price: "$175 CAD", href: "./shai001.html" }
];

function createShopGrid() {
    return shopItems.map((item) => {
        return `
            <article class="shop-card">
                <a href="${item.href}" class="shop-card-link">
                    <img src="${item.src}" alt="${item.alt}" class="shop-card-img">
                    <h3 class="shop-card-title">${item.title}</h3>
                    <p class="shop-card-price">${item.price}</p>
                </a>
            </article>
        `;
    }).join("");
}


/* About Page */
const aboutHistory = [
    {
        era: "The 1960s: Chuck Taylor All Star",
        title: "Bill Russell's 11 Rings & Wilt's 100-Point Game",
        description: "In the 1960s, the Chuck Taylor All Star ruled basketball. Wilt Chamberlain wore Chucks when he scored an NBA-record 100 points in a single game in 1962. At the same time, his greatest rival, Bill Russell, laced up black All Stars while leading the Boston Celtics to 11 NBA championships in 13 seasons.",
        images: [
            { src: "./imgs/img-players/bill-rings.jpg", alt: "Bill Russell with his rings" },
            { src: "./imgs/img-players/wilt-100.jpg", alt: "Wilt Chamberlain holding the 100-point sign" }
        ]
    },
    {
        era: "The 1980s & 1992: The Weapon",
        title: "Magic Johnson, Larry Bird & The Dream Team",
        description: "Converse launched the leather Weapon in 1986, built around the legendary rivalry between Larry Bird and Magic Johnson. After battling each other in NBA Finals through the 1980s, Bird and Magic teamed up on the 1992 USA Olympic Dream Team, bringing Converse basketball heritage onto the world stage.",
        images: [
            { src: "./imgs/img-players/magic-bird-usa.jpg", alt: "Larry Bird and Magic Johnson" }
        ]
    },
    {
        era: "The 2020s: SHAI 001",
        title: "Shai Gilgeous-Alexander: NBA Champion, Finals MVP & Team Canada",
        description: "Canadian superstar Shai Gilgeous-Alexander became Creative Director of Converse Basketball and unveiled his signature shoe, the SHAI 001. He led the Oklahoma City Thunder to the 2025 NBA Championship while winning Finals MVP—becoming the first Canadian to earn the honor—and continues to represent Team Canada on the international stage.",
        images: [
            { src: "./imgs/img-players/shai-finals-mvp.jpg", alt: "Shai Gilgeous-Alexander with his fmvp" },
            { src: "./imgs/img-players/shai-canada.jpg", alt: "Shai Gilgeous-Alexander playing for Team Canada" }
        ]
    }
];

function createAboutHistory() {
    return aboutHistory.map((item) => {
        const imgsHTML = item.images.map((img) => {
            return `<img src="${img.src}" alt="${img.alt}" class="history-img">`;
        }).join("");

        return `
            <article class="history-card">
                <div class="history-images">
                    ${imgsHTML}
                </div>
                <div class="history-text">
                    <span class="history-era">${item.era}</span>
                    <h2>${item.title}</h2>
                    <p>${item.description}</p>
                </div>
            </article>
        `;
    }).join("");
}