/**
 * @typedef Event
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {string} date
 * @property {string} location
 */

// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2604-FTB-ET-WEB-FP"; // Make sure to change this!
const API = BASE + COHORT;
const API_EVENTS = API + "/events";

// === State ===

let events = [];
let selectedEvent;

/** Updates state with all events from the API */
async function getEvents() {
  try {
    const response = await fetch(API_EVENTS);
    const result = await response.json();
    events = result.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

/** Updates state with a single event from the API */
async function getEvent(id) {
  try {
    const response = await fetch(API_EVENTS + "/" + id);
    const result = await response.json();
    selectedEvent = result.data;
    render();
  } catch (error) {
    console.error(error);
  }
}

// === Components ===

/**
 * @param {Event} event
 * @returns
 */
function EventListItem(event) {
  const $li = document.createElement("li");
  $li.innerHTML = `<a href="#selected">${event.name}</a>`;
  // getEvent on click
  $li.addEventListener("click", () => getEvent(event.id));
  // add class if matches selected
  if (selectedEvent && selectedEvent.id === event.id) {
    $li.classList.add("selected");
  }
  return $li;
}

function EventList(events) {
  const $ul = document.createElement("ul");
  $ul.classList.add("parties");
  const $events = events.map(EventListItem);
  $ul.replaceChildren(...$events);
  return $ul;
}

function EventDetails(event) {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.textContent = "Please select a party for details.";
    return $p;
  }

  const $section = document.createElement("section");
  $section.classList.add("party");
  const formattedDate = new Date(event.date).toLocaleDateString("en-CA");
  $section.innerHTML = `
    <h3>${event.name} #${event.id}</h3>
    <p><time datetime="${event.date}">${formattedDate}</time></p>
    <p>${event.location}</p>
    <p>${event.description}</p>
  `;
  return $section;
}

// === Render ===

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
      <section>
        <h2>Upcoming Parties</h2>
        <EventList></EventList>
      </section>
      <section id="selected">
        <h2>Party Details</h2>
        <EventDetails></EventDetails>
      </section>
    </main>
  `;
  $app.querySelector("EventList").replaceWith(EventList(events));
  $app.querySelector("EventDetails").replaceWith(EventDetails(selectedEvent));
}

// init
getEvents();
