// `document.querySelector()` grabs the first element matching a CSS selector.
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

// change the text with `textContent`
heading.textContent = "New Title";
paragraph.textContent = "Updated directly through the DOM.";

// style the element with `style` vs `classList`
// heading.style.color = "teal";

// use `classList` instead so CSS controls design
heading.style.color = ""
heading.classList.add("highlight");  

heading.classList.toggle("highlight");  // turns highlight off
heading.classList.toggle("highlight");  // turns highlight back on

heading.classList.remove("highlight");  // removes it explicitly
heading.classList.add("highlight");     // keep it visible for your screenshot

// change an element attribute
image.src = "images/gallery-4.jpeg";
image.alt = "Updated image";

// create and append a new element
const item = document.createElement("li");
item.textContent = "A new list item";
list.append(item);

// build the mood changer (without day-25 events yet)
const moods = [
    { title: "Calm mood", className: "mood-calm" },
    { title: "Bright mood", className: "mood-bright" },
    { title: "Focus mood", className: "mood-focus" }
];

function setMood(index) {
    const mood = moods[index];
    document.body.classList.remove("mood-calm", "mood-bright", "mood-focus");
    document.body.classList.add(mood.className);
    heading.textContent = mood.title;
}

setMood(0);