
  function CalculatePyramid() {
    const baseLength = parseFloat(document.getElementById("base").value);
    const baseWidth = parseFloat(document.querySelector("input[name='base']").value);
    const height = parseFloat(document.getElementById("pyramid").value);

    if (isNaN(baseLength) || isNaN(baseWidth) || isNaN(height)) {
      document.getElementById("result").innerText = "Please enter all values correctly.";
      return;
    }

    // Calculate slant heights
    const slantHeight1 = Math.sqrt(Math.pow(baseWidth / 2, 2) + Math.pow(height, 2));
    const slantHeight2 = Math.sqrt(Math.pow(baseLength / 2, 2) + Math.pow(height, 2));

    // Areas
    const baseArea = baseLength * baseWidth;
    const lateralArea = (baseLength * slantHeight1) + (baseWidth * slantHeight2);
    const totalArea = baseArea + lateralArea;

    document.getElementById("result").innerHTML = `
      Base Area: ${baseArea.toFixed(2)} <br>
      Lateral Area: ${lateralArea.toFixed(2)} <br>
      Total Surface Area: ${totalArea.toFixed(2)}
    `;
  }













