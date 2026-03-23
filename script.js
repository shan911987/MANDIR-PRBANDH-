let isAdmin = false;
let adminUser = "aaaa";
let adminPass = "1111";

let donations = JSON.parse(localStorage.getItem("donations")) || [];
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let prevBalance = Number(localStorage.getItem("prevBalance")) || 0;

// Logout button start में hidden
document.addEventListener("DOMContentLoaded", function(){
document.getElementById("logoutBtn").style.display = "none";
});

// Year fill
let yearSelect = document.getElementById("year");
for(let i=2005;i<=2050;i++){
let opt = document.createElement("option");
opt.value = i;
opt.text = i;
yearSelect.appendChild(opt);
}

function toggleLogin(){
document.getElementById("loginBox").classList.toggle("hidden");
}

function login(){
let u=document.getElementById("username").value;
let p=document.getElementById("password").value;

if(u===adminUser && p===adminPass){
isAdmin=true;
alert("Login Success");

/* 👇 अब logout दिखेगा */
document.getElementById("logoutBtn").style.display="inline-block";

}else{
alert("गलत लॉगिन");
}
}

function logout(){
isAdmin=false;
alert("Logout हो गया");

/* 👇 hide */
document.getElementById("logoutBtn").style.display="none";

showData();
}

function addDonation(){
if(!isAdmin) return alert("Admin ही add कर सकता है");

let name=document.getElementById("name").value;
let month=document.getElementById("month").value;
let amount=document.getElementById("amount").value;

donations.push({name,month,amount});
localStorage.setItem("donations",JSON.stringify(donations));
showData();
}

function addExpense(){
if(!isAdmin) return alert("Admin ही add कर सकता है");

let detail=document.getElementById("expenseDetail").value;
let amount=document.getElementById("expenseAmount").value;
let month=document.getElementById("expenseMonth").value;

expenses.push({detail,amount,month});
localStorage.setItem("expenses",JSON.stringify(expenses));
showData();
}

function deleteDonation(i){
if(!isAdmin) return;
donations.splice(i,1);
localStorage.setItem("donations",JSON.stringify(donations));
showData();
}

function deleteExpense(i){
if(!isAdmin) return;
expenses.splice(i,1);
localStorage.setItem("expenses",JSON.stringify(expenses));
showData();
}

function setPrevBalance(){
if(!isAdmin) return alert("Admin ही सेट कर सकता है");

let val=document.getElementById("prevBalance").value;
prevBalance=Number(val);
localStorage.setItem("prevBalance",prevBalance);
showData();
}

function changePassword(){
if(!isAdmin) return alert("पहले लॉगिन करो");

let newPass=prompt("नया पासवर्ड डालो:");
if(newPass){
adminPass=newPass;
alert("पासवर्ड बदल गया");
}
}

function showData(){

let dList=document.getElementById("donationList");
let eList=document.getElementById("expenseList");

dList.innerHTML="";
eList.innerHTML="";

let totalD=0;
let totalE=0;

donations.forEach((d,i)=>{
totalD+=Number(d.amount);
dList.innerHTML+=`
<tr>
<td>${d.name}</td>
<td>${d.month}</td>
<td>${d.amount}</td>
<td>${isAdmin?`<button onclick="deleteDonation(${i})">❌</button>`:""}</td>
</tr>`;
});

expenses.forEach((e,i)=>{
totalE+=Number(e.amount);
eList.innerHTML+=`
<tr>
<td>${e.detail}</td>
<td>${e.month}</td>
<td>${e.amount}</td>
<td>${isAdmin?`<button onclick="deleteExpense(${i})">❌</button>`:""}</td>
</tr>`;
});

document.getElementById("totalDonation").innerText=totalD;
document.getElementById("totalExpense").innerText=totalE;
document.getElementById("showPrev").innerText=prevBalance;

let balance=prevBalance+totalD-totalE;
document.getElementById("balance").innerText=balance;
}

showData();