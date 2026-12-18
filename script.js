const products=[


    {
        name:"cappuccino",
        price:5,
        image:"images/cuppuccino.jpg",
        category:"hot"
    } ,
    {
        name:"latte",
        price:6,
        image:"images/latte.jpg",
        category:"hot"
    },
    {
        name:"hot chocolate",
        price:3,
        image:"images/hot chocolate.jpg",
        category:"hot"
    },
    {
        name:"iced coffee",
        price:5,
        image:"images/iced coffee.jpg",
        category:"cold"
    },
    {   name:"coffe",
        price:2,
        image:"images/coffe.jpg",
        category:"hot"
    },
    {   name:"mojito flavors",
        price:4,
        image:"images/mojito flavors.jpg",
        category:"cold"
    },
    {   name:"starwberry juice",
        price:2,
        image:"images/starwberry juice.jpg",
        category:"cold"
    },
    {   name:"fruit coktail",
        price:3,
        image:"images/fruit cocktail.jpg",
        category:"cold"
    },
    {   name:"classic mojito",
        price:3,
        image:"images/classic mojito.jpg",
        category:"cold"
    },
    {
        name:"fruit salad",
        price:5,
        image:"images/fruit salad.jpg",
        category:"sweets"
    },
    {
        name:"chunky fruit cooktail",
        price:6,
        image:"images/chunky fruit cooktail.jpg",
        category:"sweets"
    },
    {
        name:"ice cream",
        price:3,
        image:"images/ice cream.jpg",
        category:"sweets"
    },
    {
        name:"fresh fruit salad",
        price:4.5,
        image:"images/fresh fruit salad.jpg",
        category:"sweets"
    },
    {
        name:"peach mix cup",
        price:4,
        image:"images/peach mix cup.jpg",
        category:"sweets"
    },
    {
        name:"fruit mix cup",
        price:5,
        image:"images/fruit mix cup.jpg",
        category:"sweets"
    },
    {
        name:"mixed ice cream",
        price:3,
        image:"images/mixed ice cream.jpg ",
        category:"sweets"
    }


];
const container=document.getElementById("products");
function displayProducts(items){
    container.innerHTML="";
    items.forEach(product=>{
        container.innerHTML+=`
    <div class="product">
        <img src="${product.image}"
        alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price.toFixed(2)}</p>
            <button onclick="addtocart('${product.name}')">addtocart</button>
            </div>
        `;
});
}
function filterProducts(category){
    if (category==="all"){
        displayProducts(products);
    }
     else {
        const filtered=products.filter(p=>p.category===category);
        displayProducts(filtered);
     }
}
displayProducts(products);

            let cart =[];
            function addtocart(name){
            const item =products.find(p=>p.name===name);
            if (item){
            cart.push(item);
            updatecart();
            showToast(name); 
            }
            }
            function removefromcart(index){
            cart.splice(index,1);
            updatecart();
            function addToCart(name, price) {
    cart.push({ name: name, price: price });
    updatecart();
}
            }
            function updatecart(){
            const cartlist=document.getElementById("cart-items");
            const totalElement = document.getElementById("total");
            const countElement = document.getElementById("cart-count");
            cartlist.innerHTML="";
            let total=0;
            cart.forEach((item,index)=>{
                total+=item.price;
                cartlist.innerHTML+=`
                <li>
                <span>${item.name}-$${item.price.toFixed(2)}</span>
                <button onclick="removefromcart(${index})">حذف</button>
                </li>
        `;
            });
     totalElement.textContent=total.toFixed(2);
     countElement.textContent=cart.length;
window.checkout = function() {
    if (cart.length === 0) {
        alert("السلة فارغة! اختر مشروباً أولاً");
        return;
    }

    const nl = String.fromCharCode(10);

    let message = "New Order:" + nl + nl;
    
    for (let i = 0; i < cart.length; i++) {
        message += "- " + cart[i].name + " ($" + cart[i].price.toFixed(2) + ")" + nl;
    }

    let total = document.getElementById("total").textContent;
    
    message += nl + "Total: $" + total;

    let phone = "963936641206";
    let url = "https://wa.me" + "/" + phone + "?text=" + encodeURIComponent(message);

    window.location.href = url;
}}
function showToast(productName) {
    const toast = document.getElementById("toast");
    toast.textContent = "تمت إضافة " + productName + " إلى السلة ✓";
    toast.classList.add("show");

    // إخفاء الإشعار تلقائياً بعد ثانيتين ونصف
    setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}