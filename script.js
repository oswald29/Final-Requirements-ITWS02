if(!localStorage.adminUser){
  localStorage.adminUser="admin"
  localStorage.adminPass="admin123"
}

let products=[]
let cart=[]
let orders=[]
let editIndex=null

window.onload=function(){
  if(localStorage.loggedIn==="true") showDashboard()
  renderProducts()
  renderShop()
  updateDashboard()
}

function register(){
  localStorage.adminUser=username.value
  localStorage.adminPass=password.value
  authMsg.innerText="Account created"
}

function login(){
  if(username.value===localStorage.adminUser && password.value===localStorage.adminPass){
    localStorage.loggedIn="true"
    showDashboard()
  }else authMsg.innerText="Invalid login"
}

function logout(){
  localStorage.removeItem("loggedIn")
  location.reload()
}

function showDashboard(){
  authPage.style.display="none"
  dashboardApp.style.display="flex"
}

function toggleMenu(){
  document.querySelector(".sidebar").classList.toggle("show")
}

function switchTab(id,el){
  document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"))
  document.getElementById(id).classList.add("active")
  document.querySelectorAll(".nav a").forEach(n=>n.classList.remove("active-nav"))
  el.classList.add("active-nav")
  document.querySelector(".sidebar").classList.remove("show")
}

function saveProduct(){
  if(!newProductName.value||!newProductPrice.value)return
  let p ={name:newProductName.value,price:+newProductPrice.value,image:newProductImage.value||"https://via.placeholder.com/300"}
  editIndex===null?products.push(p):products[editIndex]=p
  editIndex=null
  newProductName.value=newProductPrice.value=newProductImage.value=""
  renderProducts();renderShop();updateDashboard()
}

function editProduct(i){
  editIndex=i
  newProductName.value=products[i].name
  newProductPrice.value=products[i].price
  newProductImage.value=products[i].image
  switchTab("products",document.querySelectorAll(".nav a")[1])
}

function deleteProduct(i){
  products.splice(i,1)
  renderProducts();renderShop();updateDashboard()
}

function renderProducts(){
  productList.innerHTML=""
  products.forEach((p,i)=>{
    productList.innerHTML+=`<div class="box"><img src="${p.image}"><p><b>${p.name}</b></p><p>₱${p.price}</p>
    <button onclick="editProduct(${i})">Edit</button>
    <button onclick="deleteProduct(${i})">Delete</button></div>`
  })
}

function renderShop(){
  shopProducts.innerHTML=""
  products.forEach((p,i)=>{
    shopProducts.innerHTML+=`<div class="box"><img src="${p.image}"><p><b>${p.name}</b></p><p>₱${p.price}</p>
    <button onclick="addToCart(${i})">Add</button></div>`
  })
}

function addToCart(i){cart.push(products[i]);renderCart()}

function renderCart(){
  cartList.innerHTML=""
  let total=0
  cart.forEach(c=>{cartList.innerHTML+=`<li>${c.name} ₱${c.price}</li>`;total+=c.price})
  cartTotal.innerText=total
}

function checkout(){
  if(!cart.length)return
  orders.push({items:cart,total:cart.reduce((s,c)=>s+c.price,0)})
  cart=[];renderCart();renderOrders();updateDashboard()
}

function renderOrders(){
  orderList.innerHTML=""
  orders.forEach((o,i)=>{
    orderList.innerHTML+=`<div class="box"><b>Order ${i+1}</b>
    ${o.items.map(it=>`<p>${it.name} ₱${it.price}</p>`).join("")}
    <b>Total ₱${o.total}</b></div>`
  })
}

function updateDashboard(){
  statProducts.innerText=products.length
  statOrders.innerText=orders.length
  statCustomers.innerText=orders.length
  statSales.innerText=orders.reduce((s,o)=>s+o.total,0)
  customerList.innerHTML=""
  orders.forEach((o,i)=>customerList.innerHTML+=`<li>Customer ${i+1} ₱${o.total}</li>`)
}