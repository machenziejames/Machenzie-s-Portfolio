function forLoop() {
  const num = parseInt(document.getElementById("forNum").value);
  const text = document.getElementById("forText").value;
  let result = "";

  for (let i = 0; i < num; i++) {
    result += text + "<br>";
  }

  document.getElementById("forOutput").innerHTML = result;
}

function clearFor() {
  document.getElementById("forNum").value = "";
  document.getElementById("forText").value = "";
  document.getElementById("forOutput").innerHTML = "";
}

function whileLoop() {
  const num = parseInt(document.getElementById("whileNum").value);
  const text = document.getElementById("whileText").value;
  let result = "";
  let i = 0;

  while (i < num) {
    result += text + "<br>";
    i++;
  }

  document.getElementById("whileOutput").innerHTML = result;
}

function clearWhile() {
  document.getElementById("whileNum").value = "";
  document.getElementById("whileText").value = "";
  document.getElementById("whileOutput").innerHTML = "";
}

function doWhileLoop() {
  const num = parseInt(document.getElementById("doNum").value);
  const text = document.getElementById("doText").value;
  let result = "";
  let i = 0;

  do {
    result += text + "<br>";
    i++;
  } while (i < num);

  document.getElementById("doOutput").innerHTML = result;
}

function clearDo() {
  document.getElementById("doNum").value = "";
  document.getElementById("doText").value = "";
  document.getElementById("doOutput").innerHTML = "";
}