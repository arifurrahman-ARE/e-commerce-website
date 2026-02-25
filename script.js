 
 let count = 0;
    function addToCart(){
        count++;
        document.getElementById("CartCount").innerText = count;
        alert("Product added to cart!");
    }