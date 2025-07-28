//function formatDateTimeLocal(date) {
//    if (!date) return null;
//    const pad = (n) => String(n).padStart(2, '0');
//    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
//}



//function updateEventTime(event) {
//    const updatedEvent = {
//        Id: event.id,
//        Title: event.title,
//        StartTime: event.start.toISOString(),
//        EndTime: event.end ? event.end.toISOString() : null,
//        Day: new Date(event.start).toLocaleDateString('en-US', { weekday: 'long' }) // e.g., "Monday"
//        ,
//        Location: event.extendedProps?.Location || '',
//        Description: event.extendedProps?.Description || ''
//    };

//    fetch('/Task/UpdateEventTime', {
//        method: 'PUT',
//        headers: {
//            'Content-Type': 'application/json'
//        },
//        body: JSON.stringify(updatedEvent)
//    })
//        .then(res => {
//            if (!res.ok) throw new Error("Update failed");
//            return res.json();
//        })
//        .then(data => {
//            console.log("Event updated:", data);
//        })
//        .catch(err => {
//            alert("Failed to update event.");
//            console.error(err);
//        });
//}


function updateEventTime(event) {
    $.ajax({
        url: '/Calendar/UpdateEventTime',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({
            id: event.id,
            start: event.start.toISOString(),
            end: event.end ? event.end.toISOString() : null
        }),
        success: function () {
            console.log("Event time updated successfully.");
        },
        error: function () {
            alert("Failed to update event time.");
        }
    });
}



