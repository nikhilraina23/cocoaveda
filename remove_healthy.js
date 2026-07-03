const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const files = ['index.html', 'menu.html', 'product.html', 'about.html'];

files.forEach(file => {
    const filePath = path.join(publicDir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        
        // 1. Remove Healthy Range from navbar
        content = content.replace(/<a[^>]*>Healthy Range<\/a>\s*/g, '');
        
        // 2. Center the logo in navbar
        // We will match the nav container
        // Original: <div class="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
        // <div class="font-display-lg text-secondary tracking-tighter cursor-pointer">COCOAVEDA</div>
        // <div class="hidden md:flex gap-8 items-center">
        // OR <nav class="hidden md:flex gap-8 items-center"> (in index.html)
        
        // Let's use string replacement carefully
        if (content.includes('flex justify-between items-center h-full px-margin-desktop max-w-container-max mx-auto')) { // index.html
            content = content.replace(
                'flex justify-between items-center h-full px-margin-desktop max-w-container-max mx-auto',
                'flex justify-between items-center h-full px-margin-desktop max-w-container-max mx-auto relative'
            );
            content = content.replace(
                '<div class="font-display-lg text-headline-sm text-secondary tracking-tighter uppercase">COCOAVEDA</div>',
                '<div class="font-display-lg text-headline-sm text-secondary tracking-tighter uppercase absolute left-1/2 -translate-x-1/2">COCOAVEDA</div>'
            );
            content = content.replace(
                '<nav class="hidden md:flex gap-8 items-center">',
                '<nav class="hidden md:flex gap-8 items-center flex-1">'
            );
            content = content.replace(
                '<div class="flex items-center gap-6">',
                '<div class="flex items-center gap-6 flex-1 justify-end">'
            );
        } else if (content.includes('flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto')) { // menu, about, product
            content = content.replace(
                'flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto',
                'flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto relative'
            );
            content = content.replace(
                '<div class="font-display-lg text-secondary tracking-tighter cursor-pointer">COCOAVEDA</div>',
                '<div class="font-display-lg text-secondary tracking-tighter cursor-pointer absolute left-1/2 -translate-x-1/2">COCOAVEDA</div>'
            );
            content = content.replace(
                '<div class="hidden md:flex gap-8 items-center">',
                '<div class="hidden md:flex gap-8 items-center flex-1">'
            );
            content = content.replace(
                '<div class="flex items-center gap-6">',
                '<div class="flex items-center gap-6 flex-1 justify-end">'
            );
        }
        
        // 3. If menu.html, remove healthy product and filter pill
        if (file === 'menu.html') {
            content = content.replace(/<button class="category-pill[^>]*>Healthy<\/button>\s*/g, '');
            // Find the product item with data-category="healthy"
            // We use regex to match the product-item div until the next product-item or closing tags
            content = content.replace(/<!-- Product: Keto Hazelnut -->[\s\S]*?(?=<\/div>\s*<\/main>|<!-- Product:)/, '');
        }
        
        fs.writeFileSync(filePath, content);
    }
});

console.log('Healthy section removed and logo centered in nav bars.');
