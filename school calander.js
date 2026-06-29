// Get references to HTML elements so we can control them
const monthYearDisplay = document.getElementById("month-year");
const calendarDaysContainer = document.getElementById("calendar-days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const monthSelect = document.getElementById("monthselect");
const yearInput = document.getElementById("yearinput");

// Get current date, month, and year
let currentDate = new Date();
let currentMonth = currentDate.getMonth();  // 0 = January, 11 = December
let currentYear = currentDate.getFullYear();

// Load saved events from localStorage or start with empty object
let savedEvents = JSON.parse(localStorage.getItem("calendarEvents")) || {};

// Main function that draws the calendar
function renderCalendar(month, year) {
  // Month names for display
  const monthNames = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  // Update header text and dropdown values
  monthYearDisplay.textContent = `${monthNames[month]} ${year}`;
  monthSelect.value = month;
  yearInput.value = year;

  // Clear the calendar grid
  calendarDaysContainer.innerHTML = "";

  // Determine first day of the month (0 = Sun, 6 = Sat)
  const firstDay = new Date(year, month, 1).getDay();

  // Get total days in the month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Add empty divs for the days before the 1st of the month
  for (let i = 0; i < firstDay; i++) {
    calendarDaysContainer.appendChild(document.createElement("div"));
  }

  // Loop through all days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayDiv = document.createElement("div");
    dayDiv.textContent = day;  // Show the day number

    // Highlight today (yellow background)
    if (
      day === currentDate.getDate() &&
      month === currentDate.getMonth() &&
      year === currentDate.getFullYear()
    ) {
      dayDiv.classList.add("today");
    }

    // Generate a unique key for this date (e.g., "2025-6-4")
    const eventKey = `${year}-${month}-${day}`;

    // If there’s a saved event for this date, style it
    if (savedEvents[eventKey]) {
      dayDiv.classList.add(savedEvents[eventKey].type); // reminder, holiday, exam
      dayDiv.title = savedEvents[eventKey].note;        // show note on hover
    }

    // Allow user to add event by clicking a date
    dayDiv.addEventListener("click", () => {
      // Ask for event type
      const type = prompt("Enter event type (reminder, holiday, exam):");
      if (!type || !["reminder", "holiday", "exam"].includes(type.toLowerCase())) {
        alert("Invalid type. Please use reminder, holiday, or exam.");
        return;
      }

      // Ask for event note
      const note = prompt("Enter a note for this event:");

      // Save event data in the savedEvents object
      savedEvents[eventKey] = {
        type: type.toLowerCase(),
        note: note || ""
      };

      // Store updated events in localStorage (so it stays after refresh)
      localStorage.setItem("calendarEvents", JSON.stringify(savedEvents));

      // Redraw the calendar to show the new event
      renderCalendar(currentMonth, currentYear);
    });

    // Add the day div to the calendar grid
    calendarDaysContainer.appendChild(dayDiv);
  }
}

// Handle clicking the "previous month" button
prevBtn.addEventListener("click", () => {
  currentMonth--;
  if (currentMonth < 0) {
    currentMonth = 11;      // Go to December
    currentYear--;          // Go to previous year
  }
  renderCalendar(currentMonth, currentYear);
});

// Handle clicking the "next month" button
nextBtn.addEventListener("click", () => {
  currentMonth++;
  if (currentMonth > 11) {
    currentMonth = 0;       // Go to January
    currentYear++;          // Go to next year
  }
  renderCalendar(currentMonth, currentYear);
});

// Handle changing the month via dropdown
monthSelect.addEventListener("change", () => {
  currentMonth = parseInt(monthSelect.value);
  renderCalendar(currentMonth, currentYear);
});

// Handle changing the year via input box
yearInput.addEventListener("change", () => {
  let newYear = parseInt(yearInput.value);
  if (newYear >= 2000 && newYear <= 2090) {
    currentYear = newYear;
    renderCalendar(currentMonth, currentYear);
  } else {
    alert("Year must be between 2000 and 2090");
  }
});

// Draw the calendar initially when the page loads
renderCalendar(currentMonth, currentYear);
