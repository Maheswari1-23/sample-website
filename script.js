// Dummy KPI values
let revenue = 12000;
let orders = 340;
let aov = (revenue / orders).toFixed(2);
let conversionRate = 2.5;
let returningRate = 28.4;
let spend = 3800;
let roas = 3.2;
let impressions = 182000;

document.getElementById("revenue").textContent = "$" + revenue;
document.getElementById("orders").textContent = orders;
document.getElementById("aov").textContent = "$" + aov;
document.getElementById("conversion").textContent = conversionRate + "%";
document.getElementById("returning").textContent = returningRate + "%";
document.getElementById("spend").textContent = "$" + spend;
document.getElementById("roas").textContent = roas;
document.getElementById("impressions").textContent = impressions.toLocaleString();

// Top products
let products = [
  { name: "T-Shirt", units: 120, revenue: 2400 },
  { name: "Shoes", units: 80, revenue: 5600 },
  { name: "Cap", units: 50, revenue: 750 }
];

let tableBody = document.getElementById("productsTable");
products.forEach(p => {
  let row = `<tr>
    <td>${p.name}</td>
    <td>${p.units}</td>
    <td>$${p.revenue}</td>
  </tr>`;
  tableBody.innerHTML += row;
});

// Campaigns
let campaigns = [
  { name: "Prospecting", spend: 1200, roas: 2.5, ctr: "1.4%", purchases: 90 },
  { name: "Retargeting", spend: 800, roas: 4.1, ctr: "2.2%", purchases: 70 },
  { name: "Lookalike", spend: 600, roas: 3.3, ctr: "1.7%", purchases: 50 }
];

let campaignBody = document.getElementById("campaignTable");
campaigns.forEach(c => {
  let row = `<tr>
    <td>${c.name}</td>
    <td>$${c.spend}</td>
    <td>${c.roas}</td>
    <td>${c.ctr}</td>
    <td>${c.purchases}</td>
  </tr>`;
  campaignBody.innerHTML += row;
});

// Simple chart (manual canvas drawing)
let canvas = document.getElementById("salesChart");
let ctx = canvas.getContext("2d");

let sales = [200, 400, 300, 500, 700, 600];
ctx.beginPath();
ctx.moveTo(50, 150 - sales[0]/10);
for (let i = 1; i < sales.length; i++) {
  ctx.lineTo(50 + i*70, 150 - sales[i]/10);
}
ctx.strokeStyle = "blue";
ctx.lineWidth = 2;
ctx.stroke();
