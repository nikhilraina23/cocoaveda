const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const files = ['index.html', 'menu.html', 'product.html', 'gift_boxes.html', 'about.html'];

files.forEach(file => {
    const filePath = path.join(publicDir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Reset all links to # first just in case to avoid double matching
        content = content.replace(/href="\/([^"]*)"/g, 'href="#"');
        
        // Replace navigation links
        content = content.replace(/href="#"([^>]*)>Home</g, 'href="/"$1>Home<');
        content = content.replace(/href="#"([^>]*)>Menu</g, 'href="/menu"$1>Menu<');
        content = content.replace(/href="#"([^>]*)>Collections</g, 'href="/product"$1>Collections<');
        content = content.replace(/href="#"([^>]*)>Gift Boxes</g, 'href="/gift_boxes"$1>Gift Boxes<');
        content = content.replace(/href="#"([^>]*)>Healthy Range</g, 'href="/menu"$1>Healthy Range<'); // fallback to menu
        content = content.replace(/href="#"([^>]*)>About</g, 'href="/about"$1>About<');
        
        // Replace hero text for gift boxes
        if (file === 'gift_boxes.html') {
            content = content.replace(/COCOAVEDA/g, 'GIFT BOXES');
            content = content.replace(/Purely Homemade Chocolates/g, 'Exclusive Assortments');
        }
        
        // Replace hero text for about
        if (file === 'about.html') {
            content = content.replace(/COCOAVEDA/g, 'ABOUT US');
            content = content.replace(/Purely Homemade Chocolates/g, 'Our Story and Craft');
        }
        
        fs.writeFileSync(filePath, content);
    }
});
console.log('Links and text updated successfully.');
