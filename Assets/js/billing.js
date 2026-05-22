// Products Database

const products = {

  "12345": {
    name: "Rice",
    price: 50
  },

  "67890": {
    name: "Oil",
    price: 120
  },

  "11111": {
    name: "Sugar",
    price: 40
  }

};


// Cart

let cart = [];


// Scan Success

function onScanSuccess(decodedText) {

  console.log("Scanned:", decodedText);

  const product = products[decodedText];

  if(product){

    cart.push(product);

    showCart();

  }else{

    alert("Product Not Found : " + decodedText);
  }
}


// Show Cart

function showCart(){

  const cartItems =
    document.getElementById("cartItems");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item)=>{

    total += item.price;

    cartItems.innerHTML += `

      <p>
        ${item.name} - ₹${item.price}
      </p>

    `;
  });

  document.getElementById("total").innerText =
    `Total : ₹${total}`;
}


// Scanner Start

const html5QrCode =
  new Html5Qrcode("reader");

Html5Qrcode.getCameras().then(devices => {

  if (devices && devices.length) {

    html5QrCode.start(

      devices[0].id,

      {
        fps: 10,
        qrbox: 250
      },

      onScanSuccess

    );
  }

}).catch(err => {

  console.log(err);

});