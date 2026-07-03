const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const files = fs.readdirSync(publicDir).filter(f => f.endsWith('.html'));

files.forEach(file => {
    const filePath = path.join(publicDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    content = content.replace(/(<button[^>]*?)(>[\s]*Add to Cart[\s]*<\/button>)/gi, (match, p1, p2) => {
        if (!p1.includes('onclick=')) {
            return `${p1} onclick="alert('Item added to your cart!')"${p2}`;
        }
        return match;
    });

    content = content.replace(/(<button[^>]*?)(>[\s]*Buy Now[\s]*<\/button>)/gi, (match, p1, p2) => {
        if (!p1.includes('onclick=')) {
            return `${p1} onclick="window.location.href='/product'"${p2}`;
        }
        return match;
    });

    content = content.replace(/(<button[^>]*?)(>[\s]*Order Now[\s]*<\/button>)/gi, (match, p1, p2) => {
        if (!p1.includes('onclick=')) {
            return `${p1} onclick="window.location.href='/menu'"${p2}`;
        }
        return match;
    });

    fs.writeFileSync(filePath, content);
});

console.log('All buttons globally updated.');
