let add = document.getElementsByClassName('add');
let cart = document.getElementById('cart');
let title = document.getElementsByClassName('card-title');
let price = document.getElementsByClassName('price');
let img = document.getElementsByClassName('img-card');

for(let i=0;i<add.length;i++){
    add[i].addEventListener('click',
        () => {
            // content
            let c1 = title[i].textContent;
            let p1 = price[i].textContent;

            console.log(c1,p1);


            //create element
            let item = document.createElement('div');
            let titleC = document.createElement('h1');
            let priceC = document.createElement('p');
            let remove = document.createElement('button');
            remove.classList.add("btn", "btn-danger", "btn-sm");
            let buy = document.createElement('button');
            buy.classList.add("btn", "btn-danger", "btn-sm");
            let imgC = document.createElement('img');
            // imgC.classList.add('card-img-top');


            // login
            let loginModal = document.createElement("div");
            loginModal.innerHTML = `
                <div style="
                    background:white;
                    padding:20px;
                    width:300px;
                    border-radius:8px;
                ">
                    <h3>Login Required</h3>
                    <input type="text" placeholder="Email" style="width:100%; padding:8px; margin-bottom:10px;">
                    <input type="password" placeholder="Password" style="width:100%; padding:8px; margin-bottom:10px;">
                    <button id="loginBtn" style="
                        width:100%;
                        background:#0d6efd;
                        color:white;
                        border:none;
                        padding:10px;
                        cursor:pointer;
                    ">Login</button>
                </div>
            `;
                loginModal.style.position = "fixed";
                loginModal.style.top = "0";
                loginModal.style.left = "0";
                loginModal.style.width = "100%";
                loginModal.style.height = "100%";
                loginModal.style.display = "none";
                loginModal.style.justifyContent = "center";
                loginModal.style.alignItems = "center";
                loginModal.style.backgroundColor = "rgba(0,0,0,0.5)";
                loginModal.style.zIndex = "9999";

                document.body.appendChild(loginModal);

                buy.addEventListener("click", () => {
                    loginModal.style.display = "flex";
                });

                loginModal.querySelector("#loginBtn").addEventListener("click", () => {
                    alert("Login Successful!");
                    loginModal.style.display = "none";
                });


            //COUNTER
            let counterBox = document.createElement('div');
            let minus = document.createElement('button');
            let qty = document.createElement('span');
            let plus = document.createElement('button');

            minus.textContent = '-';
            qty.textContent = '1';
            plus.textContent = '+';

            counterBox.append(minus, qty, plus);

            let basePrice = Number(p1.replace(/[^0-9]/g, ""));
            let quantity = 1;

            plus.addEventListener('click', () => {
                quantity++;
                qty.textContent = quantity;
                priceC.textContent = '₹' + (basePrice * quantity) + '/-';
            });

            minus.addEventListener('click', () => {
                if (quantity > 1) {
                    quantity--;
                    qty.textContent = quantity;
                    priceC.textContent = '₹' + (basePrice * quantity) + '/-';
                }
            });


            //set
            imgC.src = img[i].src;
            titleC.textContent=c1;
            priceC.textContent=p1;
            remove.textContent='REMOVE';
            buy.textContent='BUY';

            //append
            item.appendChild(imgC);
            item.append(titleC);
            item.append(priceC);
            item.append(counterBox);
            item.append(remove);
            item.append(buy);
            cart.append(item);
            

            // style
            item.style.display = "flex";
            item.style.flexDirection = "column";   // vertical layout
            item.style.gap = "5px";               // GAP
            item.style.padding = "10px";
            item.style.border = "1px solid #ddd";
            item.style.borderRadius = "8px";
            item.style.width = "200px";
            item.style.justifyContent = "space-between";
            // item.style.backgroundColor = "#fff";
            
            // counter box style
            counterBox.style.display = "flex";
            counterBox.style.alignItems = "center";
            counterBox.style.gap = "10px";
            counterBox.style.margin = "10px 0";
            counterBox.style.border = "1px solid #ddd";
            counterBox.style.borderRadius = "6px";
            counterBox.style.padding = "6px 10px";
            counterBox.style.width = "180px";
            counterBox.style.justifyContent = "space-between";


            //remove
            remove.addEventListener('click',
                ()=>{
                    item.remove();
                }
            )
        }
    )
}