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
async function getEvents() {}

/** Updates state with a single event from the API */
async function getEvent(id) {}

// === Components ===

function EventListItem(event) {}

function EventList(events) {}

function EventDetails(event) {}

// === Render ===

function render() {}

// init
getEvents();
