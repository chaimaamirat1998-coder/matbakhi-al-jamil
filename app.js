const $=s=>document.querySelector(s);
const today=new Date();$("#today").textContent=today.toLocaleDateString("ar-DZ",{weekday:"long",day:"numeric",month:"long"});
const toast=(msg)=>{const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)};
const get=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
const set=(key,val)=>localStorage.setItem(key,JSON.stringify(val));
let items=get("matbakhi-shopping",[]), plans=get("matbakhi-plans",{});
function renderShopping(){const ul=$("#shoppingList");ul.innerHTML="";items.forEach((item,i)=>{const li=document.createElement("li");if(item.done)li.classList.add("done");const check=document.createElement("input");check.type="checkbox";check.checked=item.done;check.addEventListener("change",()=>{items[i].done=check.checked;set("matbakhi-shopping",items);renderShopping()});const name=document.createElement("span");name.textContent=item.name;const del=document.createElement("button");del.textContent="×";del.setAttribute("aria-label","حذف");del.onclick=()=>{items.splice(i,1);set("matbakhi-shopping",items);renderShopping()};li.append(check,name,del);ul.append(li)});$("#shoppingCount").textContent=items.length+" عناصر"}
$("#shoppingForm").addEventListener("submit",e=>{e.preventDefault();const input=$("#shoppingInput"),name=input.value.trim();if(!name)return;items.push({name,done:false});set("matbakhi-shopping",items);input.value="";renderShopping()});
document.querySelectorAll("[data-meal]").forEach(btn=>btn.addEventListener("click",()=>toast("قسم «"+btn.dataset.meal+"» — سنضيف وصفاته في التحديث القادم.")));
document.querySelectorAll("[data-plan]").forEach(btn=>btn.addEventListener("click",()=>{const meal=btn.dataset.plan;const value=prompt("اكتبي اسم وصفة "+meal);if(value&&value.trim()){plans[meal]=value.trim();set("matbakhi-plans",plans);renderPlans();}}));
function renderPlans(){document.querySelectorAll("[data-plan]").forEach(btn=>{const meal=btn.dataset.plan;const row=btn.closest(".plan-row");row.querySelector("small").textContent=plans[meal]||"اختاري وصفة لهذه الوجبة";btn.textContent=plans[meal]?"✎":"＋"})}
renderShopping();renderPlans();
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
