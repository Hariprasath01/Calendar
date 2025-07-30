// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.
//let clickTimer = null; // For distinguishing single vs double click


//previous
//dateClick: function(info) {
//    openDetailedForm(info.dateStr); // 'info.dateStr' is in 'YYYY-MM-DD'
//}

//document.addEventListener('DOMContentLoaded', function () {
//    const calendarEl = document.getElementById('calendar');

//    const calendar = new FullCalendar.Calendar(calendarEl, {
//        initialView: 'timeGridWeek',
//        editable: true,
//        selectable: true,
//        slotMinTime: "06:00:00",
//        slotMaxTime: "22:00:00",
//        events: '/Schedule/WeekData',

//        dateClick: function (info) {
//            if (info.jsEvent.detail === 1) {
//                openFlyoutForm(info.dateStr); // single-click
//            } else {
//                openDetailedForm(info.dateStr); // double-click
//            }
//        },

//        eventClick: function (info) {
//            openDetailedForm(info.event.startStr, info.event); // edit existing
//        },

//        eventDrop: function (info) {
//            saveEventFromCalendar(info.event);
//        },

//        eventResize: function (info) {
//            saveEventFromCalendar(info.event);
//        },

//        eventDidMount: function (info) {
//            info.el.style.backgroundColor = getColorByPriority(info.event.extendedProps.priority || "normal");
//        }
//    });

//    calendar.render();

//    function saveEventFromCalendar(event) {
//        const dto = {
//            Id: event.id,
//            Title: event.title,
//            Start: event.start.toISOString(),
//            End: event.end?.toISOString(),
//            Location: event.extendedProps.location,
//            Description: event.extendedProps.description
//        };

//        $.post('/Schedule/SaveEvent', dto)
//            .fail(() => {
//                alert("❌ Save failed!");
//                calendar.refetchEvents();
//            });
//    }

//    function openFlyoutForm(dateStr) {
//        $('#flyoutForm input[name="Start"]').val(dateStr);
//        $('#flyoutForm').addClass('show');
//    }
//    function openDetailedForm(dateStr) {
//        const flyout = document.getElementById("flyoutForm");
//        const dateInput = document.getElementById("eventDate");

//        if (!flyout || !dateInput) return;

//        // Set default date
//        dateInput.value = dateStr;

//        // Show flyout
//        flyout.style.display = "block";
//    }

//    function closeFlyout() {
//        const flyout = document.getElementById("flyoutForm");
//        if (flyout) flyout.style.display = "none";
//    }

//    // Placeholder for form submission (you’ll replace this with AJAX later)
//    function submitTask(event) {
//        event.preventDefault();
//        const title = document.getElementById("eventTitle").value;
//        const date = document.getElementById("eventDate").value;
//        const time = document.getElementById("eventTime").value;

//        console.log("Submitting Task:", title, date, time);

//        closeFlyout(); // Hide form after submit
//    }


//});

//document.addEventListener('DOMContentLoaded', function () {
//    const calendarEl = document.getElementById('calendar');

//    if (!calendarEl) {
//        console.error("Calendar element not found!");
//        return;
//    }

    //


    //const calendar = new FullCalendar.Calendar(calendarEl, {
    //    initialView: 'timeGridWeek',
    //    editable: true,
    //    selectable: true,
    //    allDaySlot: false,
    //    slotMinTime: "06:00:00",
    //    slotMaxTime: "22:00:00",

    //    // Load events from server
    //    events: '/Schedule/WeekData',

    //    // When a date is clicked, create a new event
    //    dateClick: function (info) {
    //        const title = prompt("Enter task title:");
    //        if (title) {
    //            const eventData = {
    //                title: title,
    //                start: info.dateStr,
    //                end: new Date(new Date(info.dateStr).getTime() + 3600000).toISOString(), // +1 hour
    //                targetUserId: "user1@example.com"
    //            };
    //            saveEvent(eventData);
    //        }
    //    },

    //    // When an event is moved (dragged)
    //    eventDrop: function (info) {
    //        saveEvent(info.event);
    //    },

    //    // When an event is resized (duration changed)
    //    eventResize: function (info) {
    //        saveEvent(info.event);
    //    },

    //    // On event click (preview or actions)
    //    eventClick: function (info) {
    //        alert('Task Details:\n' + info.event.title);
    //    }
    //});

    //calendar.render();

    // Save new or updated event

    //prevoius
//    function saveEvent(event) {
//        const postData = {
//            Title: event.title,
//            StartTime: event.start.toISOString(),
//            EndTime: event.end ? event.end.toISOString() : null,
//            TargetUserId: event.extendedProps?.targetUserId || "user1@example.com"
//        };

//        $.ajax({
//            url: '/Schedule/Request',
//            method: 'POST',
//            data: postData,
//            success: function (res) {
//                if (!res.success) {
//                    alert("⚠️ Conflict or rejected! Event not saved.");
//                    calendar.refetchEvents(); // Reload from DB
//                }
//            },
//            error: function () {
//                alert("❌ Failed to save event.");
//                calendar.refetchEvents();
//            }
//        });
//    }
//});

//


//dateClick: function(info) {
//    openFlyoutForm(info.dateStr);
//}

//function openFlyoutForm(dateStr) {
//    $('#flyoutForm input[name="TaskDate"]').val(dateStr);
//    $('#flyoutForm').addClass('show');
//}
//interact('.calendar-row').resizable({
//    edges: { top: false, left: false, bottom: true, right: false },
//    listeners: {
//        move(event) {
//            let height = parseFloat(event.target.style.height) || 0
//            event.target.style.height = `${height + event.deltaRect.height}px`
//        }
//    }
//});

//eventDrop: function(info) {
//    updateTask(info.event.id, info.event.start, info.event.end);
//}

//eventRender: function(info) {
//    info.el.style.backgroundColor = getColorByPriority(info.event.extendedProps.priority);
//}

//document.addEventListener("contextmenu", function (e) {
//    if (e.target.classList.contains("fc-event")) {
//        e.preventDefault();
//        showContextMenu(e.pageX, e.pageY, e.target.dataset.taskId);
//    }
//});


    //document.addEventListener('DOMContentLoaded', function () {
    //        var calendar = new FullCalendar.Calendar(document.getElementById('calendar'), {
    //    initialView: 'timeGridWeek',
    //events: '/Schedule/GetEvents' // This should call your backend endpoint
    //        });
    //calendar.render();
    //    });


    //document.addEventListener('DOMContentLoaded', function () {
    //    const calendarEl = document.getElementById('calendar');

    //    const calendar = new FullCalendar.Calendar(calendarEl, {
    //        initialView: 'timeGridWeek',
    //        editable: true,
    //        selectable: true,
    //        allDaySlot: false,
    //        slotMinTime: "06:00:00",
    //        slotMaxTime: "22:00:00",
    //        events: '/Schedule/WeekData', // GET endpoint

    //        // Create or move event
    //        eventDrop: function (info) {
    //            sendEvent(info.event);
    //        },
    //        eventResize: function (info) {
    //            sendEvent(info.event);
    //        },
    //        dateClick: function (info) {
    //            const title = prompt("Enter task title:");
    //            if (title) {
    //                const eventData = {
    //                    title: title,
    //                    start: info.dateStr,
    //                    end: new Date(new Date(info.dateStr).getTime() + 3600000).toISOString(), // +1 hour
    //                    targetUserId: "user1@example.com"
    //                };
    //                sendEvent(eventData);
    //            }
    //        },
    //        eventClick: function (info) {
    //            alert('Meeting Details:\n' + info.event.title);
    //        }
    //    });

    //    calendar.render();

    //    function sendEvent(event) {
    //        $.ajax({
    //            url: '/Schedule/Request',
    //            method: 'POST',
    //            data: {
    //                Title: event.title,
    //                StartTime: event.start.toISOString(),
    //                EndTime: event.end ? event.end.toISOString() : null,
    //                TargetUserId: "user1@example.com"
    //            },
    //            success: function (res) {
    //                if (!res.success) {
    //                    alert("Conflict or rejection. Event not saved.");
    //                    calendar.refetchEvents();
    //                }
    //            }
    //        });
    //    }
    //});




    //new

//document.addEventListener('DOMContentLoaded', function () {
//    const calendarEl = document.getElementById('calendar');

//    if (!calendarEl) {
//        console.error("Calendar element not found!");
//        return;
//    }

//    const calendar = new FullCalendar.Calendar(calendarEl, {
//        initialView: 'timeGridWeek',
//        editable: true,
//        selectable: true,
//        allDaySlot: false,
//        slotMinTime: "06:00:00",
//        slotMaxTime: "22:00:00",
//        events: '/Schedule/WeekData',

//        dateClick: function (info) {
//            // info.jsEvent.detail === 1 -> single click
//            // info.jsEvent.detail === 2 -> double click

//            if (info.jsEvent.detail === 1) {
//                setTimeout(() => {
//                    if (info.jsEvent.detail === 1) {
//                        openFlyoutForm(info.dateStr); // single click
//                    }
//                }, 200);
//            } else if (info.jsEvent.detail === 2) {
//                openDetailedForm(info.dateStr); // double click
//            }
//        },

//        eventClick: function (info) {
//            openDetailedForm(info.event.startStr, info.event);
//        },

//        eventDrop: function (info) {
//            saveEventFromCalendar(info.event);
//        },

//        eventResize: function (info) {
//            saveEventFromCalendar(info.event);
//        },

//        eventDidMount: function (info) {
//            info.el.style.backgroundColor = getColorByPriority(info.event.extendedProps.priority || "normal");

//            // Optional: enable right-click
//            info.el.addEventListener("contextmenu", function (e) {
//                e.preventDefault();
//                showContextMenu(e.pageX, e.pageY, info.event.id);
//            });
//        }
//    });

//    calendar.render();

//    // 🔁 Save to server
//    function saveEventFromCalendar(event) {
//        const dto = {
//            Id: event.id,
//            Title: event.title,
//            Start: event.start.toISOString(),
//            End: event.end?.toISOString(),
//            Location: event.extendedProps.location,
//            Description: event.extendedProps.description
//        };

//        $.post('/Schedule/SaveEvent', dto)
//            .fail(() => {
//                alert("❌ Save failed!");
//                calendar.refetchEvents();
//            });
//    }

//    // 🟢 Show flyout form
//    function openFlyoutForm(dateStr) {
//        const $form = $('#flyoutForm');
//        if ($form.length) {
//            $form.find('input[name="Start"]').val(dateStr);
//            $form.addClass('show');
//        } else {
//            console.warn("Flyout form not found in DOM.");
//        }
//    }

//    // 🟢 Show detailed modal
//    function openDetailedForm(dateStr, event = null) {
//        const $form = $('#detailedForm');
//        if (!$form.length) {
//            console.warn("Detailed form not found in DOM.");
//            return;
//        }

//        if (event) {
//            $form.find('input[name="Title"]').val(event.title);
//            $form.find('input[name="Start"]').val(event.startStr);
//            $form.find('input[name="End"]').val(event.endStr);
//            $form.find('input[name="Location"]').val(event.extendedProps.location);
//            $form.find('input[name="Attendees"]').val(event.extendedProps.attendees);
//            $form.find('input[name="Description"]').val(event.extendedProps.description);
//        } else {
//            $form.find('input[name="Start"]').val(dateStr);
//        }

//        $form.modal('show');
//    }

//    // 🎨 Priority color
//    function getColorByPriority(priority) {
//        switch (priority) {
//            case 'high': return '#e74c3c';
//            case 'medium': return '#f1c40f';
//            case 'low': return '#2ecc71';
//            default: return '#3498db';
//        }
//    }

//    // ⚙️ Context menu placeholder
//    function showContextMenu(x, y, taskId) {
//        // Your custom logic here
//        alert("Right-clicked task: " + taskId);
//    }
//});
function showEventPreviewCard(data) {
    currentEventId = data.id;

    const preview = document.getElementById("eventPreviewCard");
    if (!preview) return;
    document.getElementById("previewTitle").textContent = data.title;
    document.getElementById("previewDesc").textContent = data.description;
    document.getElementById("previewLoc").textContent = data.location;
    document.getElementById("previewStart").textContent = data.start;
    document.getElementById("previewEnd").textContent = data.end || "N/A";
    document.getElementById("previewDay").textContent = data.day;

    document.getElementById("eventPreviewCard").style.display = "block";
}
function closePreviewCard() {
    document.getElementById("eventPreviewCard").style.display = "none";
}
function deleteEventFromPreview() {
    if (!currentEventId) return;

    if (confirm("Are you sure you want to delete this event?")) {
        showSpinner();

        fetch(`/Task/Delete/${currentEventId}`, {
            method: 'DELETE'
        })
            .then(async res => {
                if (!res.ok) {
                    const errorBody = await res.text();
                    throw new Error(errorBody || "Delete failed");
                }

                if (window.myCalendar) {
                    window.myCalendar.refetchEvents();
                }

                // Safe call
                if (typeof closeEventPreview === 'function') {
                    closeEventPreview();
                } else {
                    console.warn("closeEventPreview() not found");
                }
            })
            .catch(err => {
                console.error("Caught Error:", err);
                alert("Failed to delete event.");
            })
            .finally(() => {
                hideSpinner();
            });
    }
}





let selectedCalendarDay = null;

function showSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = 'flex';
    }
}

function hideSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    showSpinner();

    setTimeout(() => {
        hideSpinner();
    }, 1000);

    const calendarEl = document.getElementById('calendar');

    if (!calendarEl) {
        console.warn('Calendar element not found!');
        return;
    }


    const calendar = new FullCalendar.Calendar(calendarEl, {
        themeSystem: 'bootstrap5', // Modern theme

        initialView: 'timeGridWeek',
        headerToolbar: {
            left: 'prev,next',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        buttonText: {
            today: 'today',
            month: 'month',  // ✅ Label for the month button
            week: 'week',
            day: 'day'
        },
        selectable: true,
        editable: true,
        selectMirror: true,
        nowIndicator: true, // Shows red line for current time
        allDaySlot: false,

        eventClick: function (info) {
            // Fetch event details from server
            const eventId = info.event.id;

            fetch(`/Calendar/GetEventDetails?id=${eventId}`)
                .then(res => {
                    if (!res.ok) throw new Error("Event not found");
                    return res.json();
                })
                .then(data => {
                    showEventPreviewCard(data); // Show in a styled popup/card
                })
                .catch(err => {
                    console.error("Failed to fetch event:", err);
                    alert("Could not load event details.");
                });
        },


        eventDidMount: function (info) {
            const now = new Date(); // Current time
            const start = new Date(info.event.start);
            const end = info.event.end ? new Date(info.event.end) : null;

            // ✅ If current time is between start and end
            if (end && now >= start && now <= end) {
                info.el.style.backgroundColor = "#e74c3c"; // Red background
                info.el.style.borderColor = "#c0392b";     // Darker border
                info.el.style.color = "#fff";              // White text for visibility
                info.el.style.fontWeight = "bold";
            }

            // ✅ If event has started but no end time (still ongoing)
            if (!end && now >= start) {
                info.el.style.backgroundColor = "#e74c3c";
                info.el.style.color = "#fff";
            }
            // 🖱️ Right-click = delete
            info.el.addEventListener("contextmenu", function (e) {
                e.preventDefault();

                if (confirm(`Do you want to delete this task?\n"${info.event.title}"`)) {
                    const eventId = info.event.id;
                    showSpinner();
                    fetch(`/Task/Delete/${eventId}`, {
                        method: 'DELETE'
                    })
                        .then(response => {
                            if (!response.ok) throw new Error('Failed to delete task');
                            info.event.remove();
                            alert("Task deleted successfully.");
                        })
                        .catch(err => {
                            console.error(err);
                            alert("Failed to delete task.");
                        })
                        .finally(() => {
                            hideSpinner();
                        });
                }
            });
        },


        dateClick: function (info) {
            // Handle single and double click separately
            if (clickTimer) {
                // Double click detected
                clearTimeout(clickTimer);
                clickTimer = null;
                openScheduleFlyout(info.dateStr);
            } else {
                const clickedDate = new Date(info.dateStr);
                selectedCalendarDay = clickedDate.toLocaleDateString('en-US', { weekday: 'long' }); // e.g., "Monday"
                // Single click timer
                clickTimer = setTimeout(() => {
                    showFlyoutForm(info.dateStr);
                    clickTimer = null;
                }, 250); // Wait to distinguish between single/double
            }
        },

        // ✅ Add these handlers to capture drag/drop and resize
        eventDrop: function (info) {
            updateEventTime(info.event);
        },

        eventResize: function (info) {
            updateEventTime(info.event);
        },

        events: '/Task/GetAll'
    });

    calendar.render();
    // ✅ After render, hook events on time slots
    setTimeout(() => {
        bindClickHandlers();
    }, 300); // Give calendar time to fully render
    window.myCalendar = calendar;
});

let clickTimer = null;

function bindClickHandlers() {
    // Clear existing bindings to avoid duplicates
    document.querySelectorAll('.fc-daygrid-day, .fc-timegrid-slot').forEach(cell => {
        const dateStr = cell.getAttribute('data-date');
        if (!dateStr) return;

        cell.addEventListener('click', function (e) {
            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
            }

            clickTimer = setTimeout(() => {
                showFlyoutForm(dateStr); // single click
                clickTimer = null;
            }, 250);
        });

        cell.addEventListener('dblclick', function (e) {
            if (clickTimer) {
                clearTimeout(clickTimer);
                clickTimer = null;
            }

            openScheduleFlyout(dateStr); // double click
        });
    });
}


function handleSingleClick(e) {
    const dateStr = e.currentTarget.getAttribute('data-date');
    if (!dateStr) return;

    if (clickTimer) {
        clearTimeout(clickTimer);
        clickTimer = null;
    }

    clickTimer = setTimeout(() => {
        showFlyoutForm(dateStr); // ✅ Single Click
        clickTimer = null;
    }, 300); // Slightly higher threshold
}

function handleDoubleClick(e) {
    const dateStr = e.currentTarget.getAttribute('data-date');
    if (!dateStr) return;

    if (clickTimer) {
        clearTimeout(clickTimer); // Cancel single-click
        clickTimer = null;
    }

    openScheduleFlyout(dateStr); // ✅ Double Click
}


//Hero
//function showSpinner() {
//    document.getElementById('loadingSpinner').style.display = 'flex';
//}

//function hideSpinner() {
//    document.getElementById('loadingSpinner').style.display = 'none';
//}

//document.addEventListener('DOMContentLoaded', function () {

//    showSpinner();

//    // Simulate loading delay if needed
//    setTimeout(() => {
//        hideSpinner(); // Hide once the page is ready (or when calendar is ready)
//    }, 2000);
//    const calendarEl = document.getElementById('calendar');

//    if (!calendarEl) {
//        console.warn('Calendar element not found!');
//        return;
//    }

//    const calendar = new FullCalendar.Calendar(calendarEl, {
//        initialView: 'timeGridWeek',
//        headerToolbar: {
//            left: 'prev,next today',
//            center: 'title',
//            right: 'timeGridWeek,timeGridDay'
//        },
//        selectable: true,
//        editable: true,
//        selectMirror: true,
//        eventClick: function (info) {
//            if (confirm(`Do you want to delete this task?\n"${info.event.title}"`)) {
//                const eventId = info.event.id;
//                showSpinner(); // Show spinner before starting delete

//                fetch(`/Task/Delete/${eventId}`, {
//                    method: 'DELETE'
//                })
//                    .then(response => {
//                        if (!response.ok) {
//                            throw new Error('Failed to delete task');
//                        }
//                        info.event.remove(); // ✅ Remove from calendar only if DB deletion was successful
//                        alert("Task deleted successfully.");
//                    })
//                    .catch(err => {
//                        console.error(err);
//                        alert("Failed to delete task from database.");
//                    }).finally(() => {
//                        hideSpinner(); // Always hide spinner
//                    });
//            }
//        },
//        select: function (info) {
//            showFlyoutForm(info.startStr);
//        },
//        dateClick: function (info) {
//            showFlyoutForm(info.dateStr);
//        },
//        eventDidMount: function (info) {
//            // Add tooltips or custom styles if needed
//        },

//        // ✅ This loads tasks from backend on page load
//        events: '/Task/GetAll'
//    });

//    calendar.render();

//    // ✅ Save reference globally so other functions can access it
//    window.myCalendar = calendar;
//});

//hero
//function showFlyoutForm(dateStr) {
//    const form = document.getElementById('flyoutForm');
//    const dateInput = document.getElementById('eventDate');

//    dateInput.value = dateStr.split('T')[0]; // sets only date part
//    form.style.display = 'block';
//}

//function closeFlyout() {
//    const form = document.getElementById('flyoutForm');
//    form.style.display = 'none';
//}
//

//function submitTask(event) {
//    event.preventDefault();

//    const title = document.getElementById('eventTitle').value;
//    const date = document.getElementById('eventDate').value;
//    const time = document.getElementById('eventTime').value;

//    const startDateTime = time
//        ? `${date}T${time}`
//        : `${date}T09:00:00`; // default time if none selected

//    if (!title || !date) {
//        alert('Please enter title and date.');
//        return;
//    }

//    // Add to calendar
//    if (window.myCalendar) {
//        window.myCalendar.addEvent({
//            title: title,
//            start: startDateTime,
//            allDay: false
//        });
//    }

//    // Optionally send to backend via AJAX
//    // $.post('/Task/Add', { Title: title, Start: startDateTime }, function(response) {
//    //     alert("Task added!");
//    // });

//    // Reset form
//    document.getElementById('flyoutForm').reset();
//    closeFlyout();
//}

function showFlyoutForm(dateStr) {
    // Small single-click form logic
    document.getElementById("flyoutForm").style.display = "block";
    //document.getElementById("scheduleDate").value = dateStr;
    const flyout = document.getElementById('flyoutForm');
    document.getElementById('eventDate').value = dateStr.substring(0, 10); // yyyy-mm-dd
    flyout.style.display = 'block';
}

let currentEventId = null;

function editEventFromPreview() {
    // Fill the edit form with preview data
    document.getElementById('editEventId').value = currentEventId;
    document.getElementById('editTitle').value = document.getElementById('previewTitle').innerText;
    document.getElementById('editDescription').value = document.getElementById('previewDesc').innerText;
    document.getElementById('editLocation').value = document.getElementById('previewLoc').innerText;

    // Convert preview date text to datetime-local format
    const startText = document.getElementById('previewStart').innerText;
    const endText = document.getElementById('previewEnd').innerText;

    document.getElementById('editStart').value = formatDateForInput(startText);
    document.getElementById('editEnd').value = formatDateForInput(endText);

    // Show the edit form
    document.getElementById('editFlyoutForm').style.display = 'block';
}

function formatDateForInput(dateStr) {
    // Convert "28 July 2025 19:00" → "2025-07-28T19:00"
    const date = new Date(dateStr);
    return date.toISOString().slice(0, 16);
}

function closeEditFlyout() {
    document.getElementById('editFlyoutForm').style.display = 'none';
}
//Edit Function
async function submitEventEdit(e) {
    e.preventDefault();

    const eventId = document.getElementById('editEventId').value;
    const updatedEvent = {
        Id: eventId,
        Title: document.getElementById('editTitle').value,
        Description: document.getElementById('editDescription').value,
        Location: document.getElementById('editLocation').value,
        StartTime: document.getElementById('editStart').value,
        EndTime: document.getElementById('editEnd').value
    };

    showSpinner();
    try {
        const response = await fetch(`/Calendar/UpdateEvent/${eventId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedEvent)
        });

        if (!response.ok) throw new Error("Update failed");

        // Refresh calendar and close forms
        if (window.myCalendar) {
            window.myCalendar.refetchEvents();
        }

        closePreviewCard();
        closeEditFlyout();
        alert("Event updated successfully.");
    } catch (err) {
        console.error(err);
        alert("Failed to update event.");
    } finally {
        hideSpinner();
    }
}


function openScheduleFlyout(dateStr) {
    // Large double-click flyout logic
    document.getElementById("scheduleFlyout").style.display = "block";
    //document.getElementById("bigFlyoutDate").value = dateStr;
    const flyout = document.getElementById("scheduleFlyout");
    if (!flyout) {
        console.warn("Schedule Flyout not found.");
        return;
    }

    // Prefill the form's date fields
    const form = flyout.querySelector("form");
    const startInput = form.querySelector("input[name='StartTime']");
    const endInput = form.querySelector("input[name='EndTime']");

    if (startInput && endInput) {
        const start = new Date(dateStr);
        const end = new Date(start.getTime() + 30 * 60000); // +30 min

        startInput.value = start.toISOString().slice(0, 16);
        endInput.value = end.toISOString().slice(0, 16);
    }

    flyout.classList.remove("hidden");
    flyout.style.display = "block";
}


function closeFlyout() {
    document.getElementById("flyoutForm").style.display = "none";
    const scheduleFlyout = document.getElementById("scheduleFlyout");
    if (scheduleFlyout) {
        scheduleFlyout.style.display = "none";
        scheduleFlyout.classList.add("hidden");
    }
}


//document.getElementById('taskForm').addEventListener('submit', function (e) {
//    e.preventDefault();
//    const formData = new FormData(e.target);
//    fetch('/Home/AddTask', {
//        method: 'POST',
//        body: new URLSearchParams(formData)
//    })
//        .then(response => response.json())
//        .then(data => {
//            alert(data.message);
//            closeFlyout();
//            location.reload(); // or calendar.refetchEvents()
//        });
//});

function autoBackupEvents() {
    fetch('/Calendar/BackupEvents')
        .then(response => {
            if (!response.ok) throw new Error("No events found");
            return response.blob(); // Get file as blob
        })
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = "EventsBackup.txt";
            document.body.appendChild(a);
            a.click();
            a.remove();
            window.URL.revokeObjectURL(url);
            console.log("✅ Backup downloaded successfully.");
        })
        .catch(err => {
            console.error("Backup failed:", err);
            alert("No events found to backup.");
        });
}

// 🔹 Automatically backup every 5 minutes
//setInterval(autoBackupEvents, 5 * 60 * 1000);

function suggestAddress() {
    const query = document.getElementById("eventLocation").value;
    const suggestionBox = document.getElementById("addressSuggestions");

    if (query.length < 3) {
        suggestionBox.innerHTML = "";
        return;
    }

    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}`)
        .then(response => response.json())
        .then(data => {
            suggestionBox.innerHTML = "";
            data.slice(0, 5).forEach(place => {
                const li = document.createElement("li");
                li.textContent = place.display_name;
                li.style.cursor = "pointer";
                li.onclick = () => {
                    document.getElementById("eventLocation").value = place.display_name;
                    suggestionBox.innerHTML = "";
                };
                suggestionBox.appendChild(li);
            });
        })
        .catch(err => {
            suggestionBox.innerHTML = "";
            console.error("Address fetch error:", err);
        });
}

function submitTask(event) {
    event.preventDefault();
    showSpinner();

    const title = document.getElementById("eventTitle").value;
    const date = document.getElementById("eventDate").value;
    const startTime = document.getElementById("eventTime").value;
    let endTime = document.getElementById("eventEndTime").value;
    const location = document.getElementById("eventLocation").value;
    const description = document.getElementById("eventDescription").value;

    if (!title || !date || !startTime) {
        alert('Please enter title, date, and start time.');
        hideSpinner();
        return;
    }

    // Handle default end time
    if (!endTime && startTime) {
        const [h, m] = startTime.split(":").map(Number);
        const dateObj = new Date();
        dateObj.setHours(h, m + 30);
        endTime = dateObj.toTimeString().slice(0, 5);
    }

    const startDateTime = `${date}T${startTime}`;
    const endDateTime = `${date}T${endTime}`;

    const task = {
        Title: title,
        StartTime: startDateTime,
        EndTime: endDateTime,
        Location: location,
        Description: description,
        Day: selectedCalendarDay  // ✅ Pass the weekday here

    };

    fetch('/Task/Add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
    })
        .then(async res => {
            if (!res.ok) {
                const errText = await res.text();
                throw new Error(errText || 'Server returned an error');
            }
            return res.json();
        })
        .then(data => {
            alert(data.message || "Task added!");
            if (window.myCalendar) {
                window.myCalendar.refetchEvents(); // Refresh calendar
            }
            const form = document.getElementById('flyoutForm');
            if (form && typeof form.reset === 'function') {
                form.reset();
            }
            closeFlyout();
        })
        .catch(err => {
            console.error("AJAX Error:", err);
            alert("Error saving task:\n" + err.message); // Show full error
        }).finally(() => {
            hideSpinner();
        });
}

//new one



    const settingsIcon = document.querySelector('.settings-icon');

    const settingsMenu = document.getElementById('settingsMenu');

    const darkModeToggle = document.getElementById('darkModeToggle');

    const backupBtn = document.getElementById('backupBtn');

      // Toggle settings dropdown

      settingsIcon.addEventListener('click', () => {

        settingsMenu.style.display = settingsMenu.style.display === 'block' ? 'none' : 'block';

      });

    // Dark Mode toggle

    darkModeToggle.addEventListener('change', function () {

        document.body.classList.toggle('dark-mode', this.checked);

      });

    // Simulate Auto Backup

    //backupBtn.addEventListener('click', function () {

    //    alert('Auto backup started...');

    //      setTimeout(() => {

    //    alert('Backup completed successfully!');

    //      }, 2000); // simulate backup delay

    //  });

    // Close menu when clicked outside

    document.addEventListener('click', function (event) {

          if (!event.target.closest('.settings-container')) {

        settingsMenu.style.display = 'none';

          }

      });





