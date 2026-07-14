const axios = require('axios');

const targets = [
    { role: 'homepage', url: 'https://slapwoods.com/' },
    { role: 'jersey-product', url: 'https://slapwoods.com/product/authentic-team-jersey/' },
    { role: 'shorts-product', url: 'https://slapwoods.com/product/classic-booty-shorts/' },
    { role: 'cart', url: 'https://slapwoods.com/cart/' },
    { role: 'checkout', url: 'https://slapwoods.com/checkout/' },
    { role: 'Register', url: 'https://slapwoods.com/registration/' },
    { role: 'Login', url: 'https://slapwoods.com/login/' },
    { role: 'Findstore', url: 'https://slapwoods.com/stores/' },
    { role: 'Products', url: 'https://slapwoods.com/merchandise-category/' },
    { role: 'Contact', url: 'https://slapwoods.com/product-category/accessories/' },
    { role: 'About', url: 'https://slapwoods.com/about/' },
    { role: 'terms and conditions', url: 'https://slapwoods.com/terms-and-conditions/' },
    { role: 'shipping & return policy', url: 'https://slapwoods.com/shipping-and-return-policy/' }
];

async function checkStatus(target) {
    const start = Date.now();
    try {
        const response = await axios.get(target.url, { timeout: 5000 });
        const responseTime = Date.now() - start;
        console.log(`UP   [${target.role}] - ${target.url} (status ${response.status}, ${responseTime} ms)`);
        return { ...target, up: true, status: response.status, responseTime };
    } catch (error) {
        const responseTime = Date.now() - start;
        let reason;
        if (error.response) {
            reason = `error status ${error.response.status}`;
        } else if (error.code === 'ECONNABORTED') {
            reason = 'timed out';
        } else {
            reason = error.message;
        }
        console.log(`DOWN [${target.role}] - ${target.url} (${reason}, ${responseTime} ms)`);
        return { ...target, up: false, reason, responseTime };
    }
}

async function checkAll() {
    const results = await Promise.all(targets.map(checkStatus));

    const downCount = results.filter(r => !r.up).length;
    console.log(`\nSummary: ${results.length - downCount}/${results.length} up`);


    const homepage = results.find(r => r.role === 'homepage');
    const websiteIsUp = homepage ? homepage.up : downCount === 0;

    console.log(`Website is ${websiteIsUp ? 'UP' : 'DOWN'}`);

    if (downCount > 0) {
        process.exitCode = 1; 
    }
}

checkAll();