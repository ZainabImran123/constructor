function Products(name, price, src, description) {
    this.name = name;
    this.price = price;
    this.src = src;
    this.description = description;
}
var ProductsArray = [
    new Products("Iphone 17 Pro Max","520,000","https://m.media-amazon.com/images/I/61TiU+-lnBL.jpg","Features a heat-forged aluminum unibody, which is lighter but more prone to scratches, and includes a vapor chamber for better heat dissipation.",
),
    new Products("Samsung Galaxy Z Fold 6","485,999","https://images.samsung.com/my/smartphones/galaxy-z-fold6/buy/kv_global_MO_v3.jpg","The Samsung Galaxy Z Fold series represents premium, book-style foldable smartphones that open into a large, tablet-like display. Key features typically include powerful processors.",
),
    new Products("Infinix Hot 60 Pro","58,000","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy8tAA7a5KDLYkKbsK8q0fgMjPQTRBjD9A_A&s","It is a mid-range smartphone launched in September 2023, specifically designed for vlogging with a premium 50MP front camera capable of 4K video recording. It features a 6.78-inch 144Hz 3D curved AMOLED display, a 108MP rear camera."
),
    new Products("Westpoint Vacuum Cleaner","19,799","https://www.westpoint.pk/cdn/shop/products/WF960-01_2083x.jpg?v=1756725198","It offers powerful, durable cleaning solutions ranging from compact bagless brooms to large-capacity (21-25L) steel drum professional models. They feature strong suction, low-noise operation, blower functions, and convenient mobility with wheeled basement.",
),
    new Products("Sony Speakers","16,970","https://allmytech.pk/wp-content/uploads/2022/01/sony-bluetooth-compact-speaker-srs-xb13.jpg","Sony speakers offer a diverse range of audio solutions known for high-quality sound, featuring durable designs with IP67 waterproofing, long battery life, and superior bass.",
),
    new Products("Universal Smart TV","39,299","https://leyjao.pk/images/thumbnails/917/750/detailed/618/5dc04020815eadbd52c83eda2ad8a3e9.jpg_750x750.jpg_.webp","It is 22-inch Smart Android LED TV is a compact, energy-efficient television featuring HD resolution.It includes multiple inputs (HDMI, USB, VGA) and built-in speakers, making it ideal for small spaces like kitchens or bedrooms.",
),
   new Products("Haier 398 EPB Black Glass Door Refrigerator","107,000","https://jalalelectronics.com/wp-content/uploads/2025/06/HAIER-REFRIGERATOR-HRF-276IPGA-INVERTER-GREEN-246-LTR-GLASS-DOOR-1.webp","Haier refrigerators are renowned for energy-efficient inverter technology, durable design, and innovative cooling features like Turbo Cooling and HCS freshness, making them a leading global appliance brand. They offer a wide range of models, including top/bottom mounts, French doors.",
),
   new Products( "Dawlance Air Fryer","25,900","https://i0.wp.com/mns.com.pk/wp-content/uploads/2024/10/WhatsApp-Image-2024-07-13-at-13.46.42.webp?fit=1000%2C1000&ssl=1","Dawlance air fryers offer a healthier, low-oil cooking solution for Pakistani households, featuring 360° rapid air circulation for crispy results. Available in sizes from 3L to 7.6L (XXL), they include non-stick Teflon baskets.",
),
   new Products("Anex Deluxe Electric Stove","8,800","https://www.anex.pk/cdn/shop/files/AG-2061-Deluxe-Hot-Plate-1.jpg?v=1719744587&width=1946","Anex electric stoves and hot plates offer portable, durable cooking solutions with models ranging from single cast-iron burners (1500W-2000W) to double hot plates and infrared cookers.",
),
]
var cards = document.getElementById("allCards");

for (var i = 0; i < ProductsArray.length; i++) {

    cards.innerHTML += `
    
    <div class="col-md-4 mb-4">
    
        <div class="card h-100 shadow">

            <img src="${ProductsArray[i].src}" 
            class="card-img-top"
            style="height:250px; object-fit:cover;">

            <div class="card-body">

                <h4>${ProductsArray[i].name}</h4>

                <h5 class="text-success">
                    Rs ${ProductsArray[i].price}
                </h5>
                    ${ProductsArray[i].description}
                </p>

                <button class="btn btn-dark w-100">
                    Buy Now
                </button>

            </div>

        </div>

    </div>
    
    `;
}
        



var productsIndex = 0

// function productShow(productsIndex) {
//     var product = ProductsArray[productsIndex];
//     var productName = document.getElementById("productName").innerHTML = `${product.name}`;
//     var productPrice = document.getElementById("productPrice").innerHTML = `${product.price}`;
//     var productSrc = document.getElementById("productSrc").innerHTML = `${product.src}`
//     var productDescription = document.getElementById("productDescription").innerHTML = `${product.description}`
// }
