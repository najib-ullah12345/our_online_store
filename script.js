 let cartCount = 0;
    let cartItems = [];
    const addButtons = document.querySelectorAll(".add-to-cart");
    const cartCounter = document.getElementById("cartCount");
    const cartButton = document.getElementById("cartButton");
    const cartPopup = document.getElementById("cartPopup");
    const cartList = document.getElementById("cartItems");
    const closeCart = document.getElementById("closeCart");

    addButtons.forEach(button => {
      button.addEventListener("click", (e) => {
        // Ask for name when the button is clicked
        let userName = prompt("Enter your name:");
        if (!userName || userName.trim() === "") {
          alert("Please enter your name to add the product.");
          return; // stop if no name entered
        }

        const product = e.target.parentElement;
        const name = product.querySelector("h2").textContent;
        const price = product.querySelector(".price").textContent;

        cartItems.push({ name, price });
        cartCount++;
        cartCounter.textContent = cartCount;

        alert(`${userName}, ${name} has been added to your cart!`);
      });
    });

    cartButton.addEventListener("click", () => {
      if (cartItems.length === 0) {
        alert("Your cart is empty!");
      } else {
        cartList.innerHTML = "";
        cartItems.forEach(item => {
          const li = document.createElement("li");
          li.textContent = `${item.name} - ${item.price}`;
          cartList.appendChild(li);
        });
        cartPopup.style.display = "block";
      }
    });

    closeCart.addEventListener("click", () => {
      cartPopup.style.display = "none";
    });