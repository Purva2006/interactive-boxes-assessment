// Function for box select
function selectBox(num) {
    const boxes = document.querySelectorAll('.box');
    boxes.forEach((box, index) => {
      const options = box.querySelector('.options');
      const radio = box.querySelector('input[type="radio"]');
  
      if (index === num - 1) {
        box.classList.add('active');
        radio.checked = true;
        if (options) options.style.display = 'block';
      } else {
        box.classList.remove('active');
        if (options) options.style.display = 'none';
        box.style.backgroundColor = "";
        box.style.borderColor = "";
        box.style.setProperty('--radio-color', '#f57b8a'); 
        box.style.transform = "scale(1)";
      }
    });
  
    const total = document.getElementById('totalPrice');
    if (num === 1) total.textContent = '$10.00 USD';
    if (num === 2) total.textContent = '$18.00 USD';
    if (num === 3) total.textContent = '$24.00 USD';
  }
  
  // Function for change box background, border, and radio color based on selected color
  function changeColor(select, num) {
    const color = select.value.toLowerCase();
    const box = document.querySelectorAll('.box')[num - 1];
    const radio = box.querySelector('input[type="radio"]');
  
    let bgColor = "";
    let borderColor = "";
    let radioColor = "#f57b8a";
    let themeColor = "#f57b8a"; 
  
    //  Set colors based on selected color
    if (color === "black") {
      bgColor = "#e5e5e5";
      borderColor = "#000";
      radioColor = "#000";
      themeColor = "#000";
    } else if (color === "green") {
      bgColor = "rgb(232 248 232)";
      borderColor = "#2f4f2f";
      radioColor = "#2f4f2f";
      themeColor = "#2f4f2f";
    } else if (color === "pink") {
      bgColor = "rgb(233 168 203 / 25%)";
      borderColor = "#ff1493";
      radioColor = "#ff1493";
      themeColor = "#ff1493";
    }
  
    //  Box styling
    box.style.backgroundColor = bgColor;
    box.style.borderColor = borderColor;
    box.style.setProperty('--radio-color', radioColor);
  
    // Change heading color
    document.querySelector('h2 span').style.color = themeColor;
  
    // Change all discount label colors
    document.querySelectorAll('.discount, .discount2').forEach(el => {
      el.style.backgroundColor = themeColor;
    });
    
    // Change Add to Cart button color
    document.querySelector('.add-cart').style.backgroundColor = themeColor;
  
    // Change MOST POPULAR tag color if visible
    const mostPopular = document.querySelector('.most-popular');
    if (mostPopular) {
      mostPopular.style.backgroundColor = themeColor;
    }
     // Change Free Delivery text color
  const freeDelivery = document.querySelector('.free-delivery');
  if (freeDelivery) {
    freeDelivery.style.color = themeColor;
  }
   // Change all radio button border & fill colors globally
   document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.style.setProperty('--radio-color', radioColor);
  });
  }
  
  
  // Function for change box size dynamically based on selected size
  function changeSize(select, num) {
    const selectedValue = select.value;
    const box = document.querySelectorAll('.box')[num - 1];
  
    switch (selectedValue) {
      case 'S':
        box.style.transform = 'scale(0.95)';
        break;
      case 'M':
        box.style.transform = 'scale(1)';
        break;
      case 'L':
        box.style.transform = 'scale(1.05)';
        break;
    }
  }
  
  //  Default selection on load
  window.onload = function() {
    selectBox(2);
  };
  