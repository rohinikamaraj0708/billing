// DASHBOARD DATA

let totalSales = 25000;
let totalOrders = 120;
let totalProducts = 45;
let totalCustomers = 30;


// SET DASHBOARD VALUES

document.getElementById("sales").innerText =
  `₹${totalSales}`;

document.getElementById("orders").innerText =
  totalOrders;

document.getElementById("products").innerText =
  totalProducts;

document.getElementById("customers").innerText =
  totalCustomers;


// BILLS DATA

const bills = [

  {
    billNo: "#1001",
    customer: "Arun",
    amount: 1200,
    status: "Paid"
  },

  {
    billNo: "#1002",
    customer: "Kumar",
    amount: 850,
    status: "Paid"
  },

  {
    billNo: "#1003",
    customer: "Rahul",
    amount: 650,
    status: "Pending"
  }

];


// TABLE BODY

const table =
  document.getElementById("billTable");


// SHOW BILLS

function showBills() {

  table.innerHTML = "";

  bills.forEach((bill, index) => {

    table.innerHTML += `

      <tr>

        <td>${bill.billNo}</td>

        <td>${bill.customer}</td>

        <td>₹${bill.amount}</td>

        <td>${bill.status}</td>

        <td>

          <button onclick="deleteBill(${index})">

            Delete

          </button>

        </td>

      </tr>

    `;

  });

}


// DELETE BILL

function deleteBill(index) {

  bills.splice(index, 1);

  totalOrders--;

  showBills();

  document.getElementById("orders").innerText =
    totalOrders;

}


// ADD BILL

function addBill() {

  const customerName =
    prompt("Enter Customer Name");

  const amount =
    prompt("Enter Amount");

  if(customerName && amount){

    const newBill = {

      billNo:
        "#10" + (bills.length + 1),

      customer:
        customerName,

      amount:
        Number(amount),

      status:
        "Paid"

    };

    bills.push(newBill);

    totalOrders++;

    totalSales += Number(amount);

    totalCustomers++;

    document.getElementById("orders").innerText =
      totalOrders;

    document.getElementById("sales").innerText =
      `₹${totalSales}`;

    document.getElementById("customers").innerText =
      totalCustomers;

    showBills();

  }

}


// INITIAL LOAD

showBills();