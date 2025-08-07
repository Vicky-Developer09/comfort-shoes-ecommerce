//  List of products
var products = [
  { id: 1, name: "Nike", price: 3000, Image: "../shoes images/-original-imahdh69n2sbhkm3.webp" },
  { id: 2,name: "Puma", price: 4500,Image: "../shoes images/-original-imah4syzgvnexbfr.webp"},
  { id: 3,name:"adidas",price: 2000,Image:"../shoes images/-original-imah6gzf3z8ggeye.webp" },
  { id: 4,name:"Reebok",price: 4000,Image:"../shoes images/-original-imahbxg56mafzhhv.webp" },
   {id:  5,name:"campus",price: 1550,Image:"../shoes images/10-22g-484-10-campus-black-original-imahcbswgqyqfpzf.webp"},
  { id: 6, name: "Nike N2", price: 3500, Image: "../shoes images/nike-02.jpg" },
  { id: 7,name: "Puma p4", price: 5500,Image: "../shoes images/puma-02.jpg"},
  { id: 8,name:"adidas a3",price: 2000,Image:"../shoes images/adidas-02.jpg" },
  { id: 9,name:"Reebok R5",price: 4500,Image:"../shoes images/Reebok-02.jpg" },
  { id: 10,name:"campus C1",price: 2000,Image:"../shoes images/Campus 02.jpg"}
];

var pro = document.getElementById("pro");

//  Show products if in shoes.html
function displayProducts(productList) {
   pro.innerHTML = " ";
  productList.forEach((shoe) => {
    pro.innerHTML += `
      <div class="card col-lg-2 col-md-5 col-sm-12 m-3">
        <img src="${shoe.Image}" class="card-img-top" alt="${shoe.name}">
        <div class=" card-body d-flex flex-column justify-content-between">
          <h5>${shoe.name}</h5>
          <p>
           <span style="text-decoration: line-through; color: gray;">₹${shoe.price}</span>
           <span class="text-success ms-2 fw-bold">₹${shoe.price - (shoe.price * 0.10)}</span>
           <span class="badge bg-danger ms-1">10% OFF</span>
          </p>
          <button onclick="addToCart(${shoe.id})" class="btn btn-primary">Add to Cart</button>
        </div>
      </div>
    `;
  });
}

if (pro) {
  displayProducts(products);
}

document.querySelector("form").addEventListener("submit", function (e) {
  e.preventDefault(); 
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchText)
  );

  displayProducts(filteredProducts);
});

function addToCart(id) {
  let product = null;

  for (let item of products) {
    if (item.id === id) {
      product = item;
      break;
    }
  }

  if (!product) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let existing = null;
  for (let item of cart) {
    if (item.id === id) {
      existing = item;
      break;
    }
  }

  if (existing) {
    existing.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }


  localStorage.setItem("cart", JSON.stringify(cart));

  alert(`${product.name} added to cart`);
}

var add = document.getElementById("add");

//  dispaly shoes
if (document.getElementById("add")) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    add.innerHTML = `<div class="d-flex justify-content-center align-items-center" style="height:500px;">
                      <h4 class="text-center mt-5">Your cart is empty</h4>
                      </div>`;
  } else {
    let totalPrice=0; 
    cart.forEach(item => {
      let discountedPrice = item.price - item.price * 0.10;
let itemTotal = discountedPrice * item.quantity;
totalPrice += itemTotal;

      
      add.innerHTML += `
        <div class="card col-lg-2 col-md-5 col-sm-12 m-5">
          <img src="${item.Image}" class="card-img-top" alt="${item.name}">
          <div class=" card-body d-flex flex-column justify-content-between">
            <h5>${item.name}</h5>
            <p>
             <span style="text-decoration: line-through; color: gray;">₹${item.price}</span>
             <span class="text-success fw-bold">₹${item.price - item.price * 0.10}</span>
               x ${item.quantity} =
              <span class="fw-bold text-primary">₹${(item.price - item.price * 0.10) * item.quantity}</span>
               <span class="badge bg-danger ms-1">10% OFF</span>
              </p>
              <div class="btn-group" role="group" aria-label="Basic example">
              <button  onclick="updateQuantity(${item.id},-1)" class="btn btn-primary">-</button>
              <button  onclick="removeItem(${item.id})" class="btn btn-danger">Remove</button>
              <button  onclick="updateQuantity(${item.id},1)"  class="btn btn-primary">+</button> 
             </div>
          </div> 
          </div>
      `;
    });


    add.innerHTML += `
      <div class="w-100 text-end p-4">
        <h4>Total Price: ₹${totalPrice}</h4>
      </div>
    `;
  }
}


// To remove from cart
function removeItem(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let updatedCart = cart.filter(item => item.id !== id);
  localStorage.setItem("cart", JSON.stringify(updatedCart));
  location.reload(); 
  
}

function updateQuantity(id,change){
  let cart=JSON.parse(localStorage.getItem("cart")) || []
  let updatecart = cart.map(item=>{
    if(item.id===id)
    {
      item.quantity +=change
    }
    if(item.quantity < 1) item.quantity=1;
    
    return item;
  });
  localStorage.setItem("cart", JSON.stringify(updatecart));
  location.reload();
}