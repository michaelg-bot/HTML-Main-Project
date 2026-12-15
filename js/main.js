const pageName = document.body.dataset.page;

render("#site-header", createHeader());

render("#site-footer", createFooter("Converse"));

if(pageName === "homepage"){
    render("#cta", createCTA());
    configureCarousel(pageName, homepageImages);
}

render("#reviews", createReviews(pageName));

configureCarousel(pageName, products[pageName]?.productImages)

render("#buy-section", createBuySection(pageName));

configureReviewForm();

render("#shop-grid", createShopGrid());

render("#about-history", createAboutHistory());