const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const files = ['index.html', 'menu.html', 'product.html', 'about.html'];

files.forEach(file => {
    const filePath = path.join(publicDir, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/<a[^>]*href="\/gift_boxes"[^>]*>Gift Boxes<\/a>\s*/g, '');
        fs.writeFileSync(filePath, content);
    }
});

const menuPath = path.join(publicDir, 'menu.html');
let menuContent = fs.readFileSync(menuPath, 'utf8');

const categoryRegex = /(<button class="category-pill[^>]*>All Collections<\/button>)/;
menuContent = menuContent.replace(categoryRegex, '$1\n    <button class="category-pill px-6 py-2 rounded-full border border-outline-variant font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant hover:text-white hover:border-secondary transition-all" onclick="filterCategory(\'gifts\')">Gift Boxes</button>');

const newProducts = `
<!-- Product: Rakhi Royale -->
<div class="product-item" data-category="gifts">
<div class="product-card-hover group relative overflow-hidden bg-surface-container-low transition-all duration-500 rounded-lg">
<div class="aspect-[4/5] relative overflow-hidden">
<img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-2BaESjn06CYpCgnKiujcUukNs82dKf1xTo0JsoT_aninVn60tQgxJ8Hbse5pHUzSafx6FFbddhrl1Dx4kv6dArQcHYA4EgIeHM-lXM64FS32Jdwm64MIz-JOZMMG8VO1-FhoyVLx8IVAC_u8Kvd2ZYjunx8j-sxkZX0khSSkjEGfZDZP1DHAa2Wcer432078cqTIoViQ05vRgJrrxu6K9-HlC5n1_LwOE9EqZHgUoTMy-DF-OmkHFAqCPJY4iK1g5rvmaT2LmTjA"/>
</div>
<div class="p-8">
<div class="flex justify-between items-start mb-2">
<div>
<h3 class="font-headline-sm text-headline-sm text-white mb-1">Rakhi Royale Hamper</h3>
<p class="font-label-caps text-label-caps text-secondary mb-4">GIFT BOXES</p>
</div>
<p class="font-headline-sm text-secondary">₹1250</p>
</div>
<p class="font-body-md text-on-surface-variant mb-6 line-clamp-2">A curated selection of our finest artisanal chocolates, paired with a beautiful handcrafted Rakhi and traditional roli-chawal.</p>
<div class="grid grid-cols-2 gap-4">
<button class="bg-secondary text-on-secondary-fixed py-3 font-label-caps text-label-caps uppercase tracking-widest hover:brightness-110 transition-all">Buy Now</button>
<button class="border border-outline-variant text-white py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-white/5 transition-all">Add to Cart</button>
</div>
</div>
</div>
</div>

<!-- Product: Luxury Velvet Combo -->
<div class="product-item" data-category="gifts">
<div class="product-card-hover group relative overflow-hidden bg-surface-container-low transition-all duration-500 rounded-lg">
<div class="aspect-[4/5] relative overflow-hidden">
<img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA_eUaHGwi4y7YeZ97exIhZ8zigsOOuJzDHzFa4G4qs5TNyfWSLEd62PzrH-JI-2LVvPJ2veBUSTh5wcfuO-Iei1kd_PSMG0xhE0bHicCNrRtvqhdS5yl8-F6-X0YzJigPtktx2bBybdoXiUTYDz9lPWlhPzm0qpvHEP99TfklDHs4DRv5TWZTJ7SJd8k7OUmosSyE4fpb5MCS-oih4pjJzlwN221yTm-GpgVt6sIqBzQvn7NX87MO0d-UmRcERZx2DUivunr9f9lH"/>
</div>
<div class="p-8">
<div class="flex justify-between items-start mb-2">
<div>
<h3 class="font-headline-sm text-headline-sm text-white mb-1">Luxury Velvet Combo</h3>
<p class="font-label-caps text-label-caps text-secondary mb-4">GIFT BOXES</p>
</div>
<p class="font-headline-sm text-secondary">₹1850</p>
</div>
<p class="font-body-md text-on-surface-variant mb-6 line-clamp-2">An opulent collection of our Signature Dark, Ruby Marble, and Keto Hazelnut bars, presented in a velvet-lined wooden box.</p>
<div class="grid grid-cols-2 gap-4">
<button class="bg-secondary text-on-secondary-fixed py-3 font-label-caps text-label-caps uppercase tracking-widest hover:brightness-110 transition-all">Buy Now</button>
<button class="border border-outline-variant text-white py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-white/5 transition-all">Add to Cart</button>
</div>
</div>
</div>
</div>

<!-- Product: Sibling's Sweet Tooth -->
<div class="product-item" data-category="gifts">
<div class="product-card-hover group relative overflow-hidden bg-surface-container-low transition-all duration-500 rounded-lg">
<div class="aspect-[4/5] relative overflow-hidden">
<img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXQj3aShH0BPvu2Mw4mdDmcex6JQwb2vfC0lLMZcIMqCQzOfHUUxv9H3P-Di5JIEu3EUq24dO0QZ7SxXkIqjpAOcfh1Eo2QksAaMkaILmZkiFFqj1uXl3fola22CmFhajmh0kPHJgL-G0aDqF94v2DWZGFi1nKWmTSyw1wPjJChfA0ib0llVwfoZuWEECyqYJ1ZxzKYJjifjwW1pnY-07qH35sXeWZHSzGbKbCvkjkw1hJtwSpOee_3abhEBNxurGlyWvggxppo2aN"/>
</div>
<div class="p-8">
<div class="flex justify-between items-start mb-2">
<div>
<h3 class="font-headline-sm text-headline-sm text-white mb-1">Sibling's Sweet Tooth</h3>
<p class="font-label-caps text-label-caps text-secondary mb-4">GIFT BOXES</p>
</div>
<p class="font-headline-sm text-secondary">₹850</p>
</div>
<p class="font-body-md text-on-surface-variant mb-6 line-clamp-2">A delicious assortment of milk and dark chocolate truffles, specially packed for Raksha Bandhan celebrations.</p>
<div class="grid grid-cols-2 gap-4">
<button class="bg-secondary text-on-secondary-fixed py-3 font-label-caps text-label-caps uppercase tracking-widest hover:brightness-110 transition-all">Buy Now</button>
<button class="border border-outline-variant text-white py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-white/5 transition-all">Add to Cart</button>
</div>
</div>
</div>
</div>
`;

menuContent = menuContent.replace(/(<\/div>\s*<\/main>)/, `${newProducts}\n$1`);
fs.writeFileSync(menuPath, menuContent);

const giftBoxPath = path.join(publicDir, 'gift_boxes.html');
if (fs.existsSync(giftBoxPath)) {
    fs.unlinkSync(giftBoxPath);
}
console.log('Merged Gift Boxes into Menu successfully.');
