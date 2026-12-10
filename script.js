// PH MULTIMARCAS — personalize os dados abaixo antes de publicar.
const WHATSAPP_NUMBER = "5500000000000"; // Troque pelo número da loja: 55 + DDD + número, somente dígitos.
const ADMIN_PASSWORD = "ph2026"; // Troque a senha antes de colocar o site no ar.

const starterCars = [
  {id:"1",brand:"Volkswagen",model:"T-Cross Comfortline",year:2022,price:112900,km:38500,transmission:"Automático",fuel:"Flex",image:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80",description:"SUV confortável, completo e pronto para viajar."},
  {id:"2",brand:"Chevrolet",model:"Onix Premier Turbo",year:2023,price:89900,km:22100,transmission:"Automático",fuel:"Flex",image:"https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80",description:"Excelente opção para cidade e estrada."},
  {id:"3",brand:"Toyota",model:"Corolla XEi",year:2021,price:119900,km:49200,transmission:"Automático",fuel:"Flex",image:"https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=80",description:"Sedã reconhecido pelo conforto e confiabilidade."},
  {id:"4",brand:"Honda",model:"Civic EXL",year:2020,price:124900,km:61000,transmission:"CVT",fuel:"Flex",image:"https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?auto=format&fit=crop&w=1000&q=80",description:"Design marcante, conforto e ótimo acabamento."},
  {id:"5",brand:"Jeep",model:"Renegade Longitude",year:2022,price:105900,km:42700,transmission:"Automático",fuel:"Flex",image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80",description:"SUV versátil para acompanhar sua rotina."},
  {id:"6",brand:"Fiat",model:"Strada Freedom",year:2023,price:98900,km:19800,transmission:"Manual",fuel:"Flex",image:"https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80",description:"Picape prática para trabalho e lazer."}
];
const STORAGE_KEY = "ph_multimarcas_inventory_v1";
let cars = loadCars();
const $ = id => document.getElementById(id);
const money = value => Number(value || 0).toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
function loadCars(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?JSON.parse(saved):starterCars;}catch{return starterCars;}}
function saveCars(){localStorage.setItem(STORAGE_KEY,JSON.stringify(cars));}
function whatsappUrl(message){return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;}
function setupWhatsapp(){
  const msg="Olá! Gostaria de saber mais sobre os veículos da PH Multimarcas.";
  ["contactWhatsapp","floatWhatsapp"].forEach(id=>$(id).href=whatsappUrl(msg));
}
function escapeHTML(value){return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderCars(){
  const query=$("searchInput").value.trim().toLowerCase(),brand=$("brandFilter").value,maxPrice=Number($("priceFilter").value)||Infinity,minYear=Number($("yearFilter").value)||0;
  const filtered=cars.filter(c=>(`${c.brand} ${c.model}`.toLowerCase().includes(query))&&(!brand||c.brand===brand)&&Number(c.price)<=maxPrice&&Number(c.year)>=minYear);
  $("resultsCount").textContent=`${filtered.length} ${filtered.length===1?"veículo encontrado":"veículos encontrados"}`;
  $("emptyState").hidden=filtered.length!==0;
  $("carGrid").innerHTML=filtered.map(c=>`
    <article class="car-card">
      <div class="car-photo"><img src="${escapeHTML(c.image||"")}" alt="${escapeHTML(c.brand+" "+c.model)}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80'"><span class="car-tag">PH SELEÇÃO</span></div>
      <div class="car-info"><span class="car-year">${escapeHTML(c.year)} • ${escapeHTML(c.fuel||"Consulte")}</span><h3>${escapeHTML(c.brand)} ${escapeHTML(c.model)}</h3>
      <div class="car-specs"><span>◷ ${Number(c.km||0).toLocaleString("pt-BR")} km</span><span>⚙ ${escapeHTML(c.transmission||"Consulte")}</span></div>
      <div class="car-price-row"><div class="car-price"><small>A PARTIR DE</small><strong>${money(c.price)}</strong></div><button class="card-whatsapp" data-car="${escapeHTML(c.id)}">Tenho interesse ↗</button></div></div>
    </article>`).join("");
  document.querySelectorAll("[data-car]").forEach(btn=>btn.addEventListener("click",()=>{const c=cars.find(x=>x.id===btn.dataset.car);if(c)window.open(whatsappUrl(`Olá! Tenho interesse no ${c.brand} ${c.model}, ${c.year}, anunciado por ${money(c.price)}. Ainda está disponível?`),"_blank","noopener");}));
  const brands=[...new Set(cars.map(c=>c.brand).filter(Boolean))].sort();
  const selected=$("brandFilter").value;
  $("brandFilter").innerHTML='<option value="">Todas as marcas</option>'+brands.map(b=>`<option value="${escapeHTML(b)}">${escapeHTML(b)}</option>`).join("");
  $("brandFilter").value=brands.includes(selected)?selected:"";
}
["searchInput","brandFilter","priceFilter","yearFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderCars));
$("clearFilters").addEventListener("click",()=>{["searchInput","brandFilter","priceFilter","yearFilter"].forEach(id=>$(id).value="");renderCars();});

function calculate(){
  const value=Math.max(0,Number($("vehicleValue").value)||0),entry=Math.max(0,Number($("downPayment").value)||0),months=Number($("months").value),rate=Math.max(0,Number($("interest").value)||0)/100,principal=Math.max(0,value-entry);
  const payment=rate===0?principal/months:principal*(rate*Math.pow(1+rate,months))/(Math.pow(1+rate,months)-1);
  $("monthlyPayment").textContent=money(payment);
  $("financePrincipal").textContent=`Valor financiado: ${money(principal)}`;
  return {value,entry,months,rate,payment,principal};
}
["vehicleValue","downPayment","months","interest"].forEach(id=>$(id).addEventListener("input",calculate));
$("financeWhatsapp").addEventListener("click",()=>{const x=calculate();window.open(whatsappUrl(`Olá! Gostaria de consultar condições de financiamento. Veículo: ${money(x.value)}; entrada: ${money(x.entry)}; prazo desejado: ${x.months} meses; parcela estimada no simulador: ${money(x.payment)}. Poderiam me orientar?`),"_blank","noopener");});

function openModal(id){$(id).hidden=false;document.body.style.overflow="hidden";}
function closeModal(id){$(id).hidden=true;document.body.style.overflow="";}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
document.querySelectorAll(".modal-backdrop").forEach(bg=>bg.addEventListener("click",e=>{if(e.target===bg)closeModal(bg.id);}));
$("adminOpen").addEventListener("click",()=>{openModal("adminModal");$("loginError").textContent="";});
function showDashboard(){ $("loginPanel").hidden=true;$("dashboard").hidden=false;renderAdmin();}
function renderAdmin(){
  $("adminCount").textContent=`${cars.length} veículo(s) cadastrado(s)`;
  $("adminList").innerHTML=cars.map(c=>`<div class="admin-row"><div><b>${escapeHTML(c.brand)} ${escapeHTML(c.model)}</b><small>${escapeHTML(c.year)} · ${money(c.price)}</small></div><div class="admin-actions"><button data-edit="${escapeHTML(c.id)}">Editar</button><button class="delete" data-delete="${escapeHTML(c.id)}">Excluir</button></div></div>`).join("")||'<p class="muted">Nenhum veículo cadastrado.</p>';
  document.querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editCar(b.dataset.edit)));
  document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("Deseja excluir este veículo do catálogo?")){cars=cars.filter(c=>c.id!==b.dataset.delete);saveCars();renderAdmin();renderCars();}}));
}
$("loginButton").addEventListener("click",()=>{if($("adminPassword").value===ADMIN_PASSWORD){$("adminPassword").value="";showDashboard();}else $("loginError").textContent="Senha incorreta. Tente novamente.";});
$("adminPassword").addEventListener("keydown",e=>{if(e.key==="Enter")$("loginButton").click();});
$("logoutButton").addEventListener("click",()=>{$("dashboard").hidden=true;$("loginPanel").hidden=false;closeModal("adminModal");});
function resetForm(){ $("carForm").reset();$("carId").value="";$("formTitle").textContent="Cadastrar veículo";$("carTransmission").value="Automático";}
function editCar(id){
  const c=cars.find(x=>x.id===id);if(!c)return;
  $("carId").value=c.id;$("carBrand").value=c.brand;$("carModel").value=c.model;$("carYear").value=c.year;$("carPrice").value=c.price;$("carKm").value=c.km;$("carTransmission").value=c.transmission;$("carFuel").value=c.fuel;$("carImage").value=c.image;$("carDescription").value=c.description;$("formTitle").textContent="Editar veículo";openModal("carModal");
}
$("newCarButton").addEventListener("click",()=>{resetForm();openModal("carModal");});
$("carForm").addEventListener("submit",e=>{
  e.preventDefault();
  const id=$("carId").value||String(Date.now());
  const item={id,brand:$("carBrand").value.trim(),model:$("carModel").value.trim(),year:Number($("carYear").value),price:Number($("carPrice").value),km:Number($("carKm").value)||0,transmission:$("carTransmission").value,fuel:$("carFuel").value.trim()||"Consulte",image:$("carImage").value.trim()||"https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",description:$("carDescription").value.trim()};
  const index=cars.findIndex(c=>c.id===id);if(index>=0)cars[index]=item;else cars.unshift(item);
  saveCars();renderCars();renderAdmin();closeModal("carModal");
});
$("menuToggle").addEventListener("click",()=>$("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("yearNow").textContent=new Date().getFullYear();
setupWhatsapp();renderCars();calculate();
