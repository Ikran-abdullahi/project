/* --- NAVIGATION FUNCTIONS --- */
function showHome() {
  document.getElementById("content").innerHTML = `
    <h2>Home Page</h2>
    <p>Welcome to my JavaScript Mini Project.</p>
    <p>This project covers Chapters 7, 8, and 9 with all practical examples.</p>
  `;
}

function showAbout() {
  document.getElementById("content").innerHTML = `
    <div style="text-align: center;">
        <h2>About Me</h2>
        <img src="image.jpg" alt="Profile" style="width:150px;height:150px;border-radius:50%; object-fit: cover; border: 4px solid #1e5eff;">
        <div style="text-align: left; max-width: 350px; margin: 20px auto; background: #fff; padding: 15px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <p><strong>Name:</strong> Ikran Abdullahi Ibrahim</p>
            <p><strong>ID:</strong> C5240003</p>
            <p><strong>University:</strong> Jamhuuriya</p>
            <p><strong>Faculty:</strong> IT</p>
        </div>
    </div>
  `;
}

function showChapters() {
  document.getElementById("content").innerHTML = `
    <h2>JavaScript Chapters</h2>
    <button class="chapter-btn" onclick="chapter7()">Chapter 7 (Objects)</button>
    <button class="chapter-btn" onclick="chapter8()">Chapter 8 (DOM)</button>
    <button class="chapter-btn" onclick="chapter9()">Chapter 9 (Events)</button>
  `;
}

/* ========================================
   CHAPTER 7 – JAVASCRIPT OBJECTS (ALL)
======================================== */
function chapter7() {
  let output = `
    <button class="chapter-btn" onclick="showChapters()" style="background:#6c757d; margin-bottom:20px;">Back</button>
    <h2>Chapter 7: JavaScript Objects</h2>
    <div style="background: #f9f9f9; padding: 15px; border-radius: 8px;">
  `;

  // 1. Creating Object
  let person = { name: "Ali", age: 25, city: "Mogadishu" };
  output += `<h3>1. Creating Object</h3> \${person.name}, \${person.age}, \${person.city}<br>`;

  // 3. Constructor Function
  function Phone(brand, model, price) {
    this.brand = brand; this.model = model; this.price = price;
  }
  let p1 = new Phone("Samsung", "A20", 200);
  output += `<h3>3. Constructor Function</h3> Brand: \${p1.brand}<br>`;

  // 4. Class Object
  class Animal {
    constructor(type, color) { this.type = type; this.color = color; }
  }
  let a1 = new Animal("Cat", "White");
  output += `<h3>4. Class Object</h3> Type: \${a1.type}<br>`;

  // 6. Assignment (Loop 10 Students)
  output += `<h3>6. Assignment Loop (1-10)</h3>`;
  function Student(name, age, major) {
    this.name = name; this.age = age; this.major = major;
  }
  for (let i = 1; i <= 10; i++) {
    let s = new Student("Student " + i, 20 + i, "Major " + i);
    output += `\${s.name} - \${s.age} - \${s.major}<br>`;
  }

  // 10. JSON stringify
  let student4 = { Name: "Ali", Age: 21, Major: "IT" };
  output += `<h3>10. JSON.stringify</h3> \${JSON.stringify(student4)}<br>`;

  // 13. Object.entries
  output += `<h3>13. Object.entries</h3>`;
  for (let [key, value] of Object.entries(student4)) {
    output += `\${key}: \${value}<br>`;
  }

  // 18. for...in Loop
  output += `<h3>18. for...in Loop</h3>`;
  for (let key in person) {
    output += `\${key}: \${person[key]}<br>`;
  }

  output += `</div>`;
  document.getElementById("content").innerHTML = output;
}

/* ========================================
   CHAPTER 8 – DOM SELECTION (ALL)
======================================== */
function chapter8() {
  document.getElementById("content").innerHTML = `
    <button class="chapter-btn" onclick="showChapters()" style="background:#6c757d; margin-bottom:20px;">Back</button>
    <h2>Chapter 8: DOM Selection</h2>
    
    <div id="demo-area" style="padding: 20px; border: 2px dashed #ccc;">
        <h2 id="title">Original Title</h2>
        <p id="p-content">This is content text</p>

        <h3>Heading One</h3>
        <h3>Heading Two</h3>

        <p class="text">Text One</p>
        <p class="text">Text Two</p>

        <div class="box" style="width:150px;height:50px;background:gray;color:white;display:flex;align-items:center;justify-content:center;margin:10px 0;">Box Element</div>

        <ul>
            <li class="item">Item 1</li>
            <li class="item">Item 2</li>
        </ul>
    </div>

    <button class="chapter-btn" style="margin-top:20px; background:#007bff;" onclick="runChapter8Demo()">Run DOM Selection Methods</button>
  `;
}

function runChapter8Demo() {
    // 1. getElementById
    const title = document.getElementById("title");
    title.style.color = "blue";
    title.textContent = "Changed using getElementById";

    // 2. getElementsByTagName
    const headings = document.getElementsByTagName("h3");
    for(let h of headings) h.style.color = "red";

    // 3. getElementsByClassName
    const texts = document.getElementsByClassName("text");
    for(let t of texts) t.style.fontWeight = "bold";

    // 4. querySelector
    const box = document.querySelector(".box");
    box.style.backgroundColor = "yellow";
    box.style.color = "black";
    box.textContent = "Selected via querySelector";

    // 5. querySelectorAll
    const items = document.querySelectorAll(".item");
    items.forEach(item => { item.style.color = "purple"; item.style.fontSize = "20px"; });
    
    alert("DOM Selection Methods Executed!");
}

/* ========================================
   CHAPTER 9 – EVENTS (ALL)
======================================== */
function chapter9() {
  document.getElementById("content").innerHTML = `
    <button class="chapter-btn" onclick="showChapters()" style="background:#6c757d; margin-bottom:20px;">Back</button>
    <h2>Chapter 9: JavaScript Events</h2>
    
    <div style="display: grid; gap: 10px; background: #eee; padding: 20px; border-radius: 10px;">
        <button id="btn1">1. Click Me</button>
        <button id="btn2">2. Double Click Me</button>
        <div id="box-ev" style="width:150px;height:50px;background:gray;color:white;text-align:center;line-height:50px;">3. Hover Me</div>
        
        <input type="text" id="focus-ev" placeholder="5. Focus here">
        <input type="text" id="blur-ev" placeholder="6. Blur (type then click outside)">
        
        <form id="form-ev">
            <button type="submit">7. Submit Form</button>
        </form>

        <ul id="list-ev" style="background: white; padding: 10px; cursor: pointer;">
            <li>10. Item 1 (Click for Delegation)</li>
            <li>10. Item 2 (Click for Delegation)</li>
        </ul>
    </div>
  `;

  // Event Listeners
  document.getElementById("btn1").addEventListener("click", () => alert("Clicked!"));
  document.getElementById("btn2").addEventListener("dblclick", () => alert("Double Clicked!"));
  
  document.getElementById("box-ev").addEventListener("mouseover", function() {
    this.style.background = "blue";
    this.textContent = "Mouse is Over!";
  });

  document.getElementById("focus-ev").addEventListener("focus", function() {
    this.style.background = "yellow";
  });

  document.getElementById("blur-ev").addEventListener("blur", function() {
    this.style.background = "white";
    alert("Input lost focus (Blur)");
  });

  document.getElementById("form-ev").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form Submitted!");
  });

  document.getElementById("list-ev").addEventListener("click", (e) => {
    alert("Delegation: " + e.target.textContent);
  });
}

// Default Start
showHome();