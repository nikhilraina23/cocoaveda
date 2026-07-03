const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const files = ['menu.html']; // user specifically mentioned menu page, but we can do it for all if needed

files.forEach(file => {
    const filePath = path.join(publicDir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // Add onclick to Buy Now buttons
        content = content.replace(
            /<button class="bg-secondary([^>]*)>Buy Now<\/button>/g, 
            '<button class="bg-secondary$1 onclick="window.location.href=\'/product\'">Buy Now</button>'
        );
        
        // Add onclick to Add to Cart buttons
        content = content.replace(
            /<button class="border border-outline-variant([^>]*)>Add to Cart<\/button>/g, 
            '<button class="border border-outline-variant$1 onclick="alert(\'Item added to your cart!\')">Add to Cart</button>'
        );
        
        fs.writeFileSync(filePath, content);
    }
});

console.log('Buttons updated in menu.html');
