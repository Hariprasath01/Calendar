using Calendar.DataAccess;
using Calendar.Domain.Interface;
using Calendar.Domain.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Calendar.Controllers
{
        public class CalendarController: Controller
    {
        private readonly AppDbContext _context;

        public CalendarController(AppDbContext context)
        {
            _context = context;
        }
        //[HttpPost]
        //    public async Task<IActionResult> UpdateEventTime([FromBody] UpdateEventDto model)
        //    {
        //    var eventToUpdate = await _context.Events.FindAsync(model.Id);
        //    if (eventToUpdate == null)
        //    {
        //        return NotFound();
        //    }

        //    // Convert to UTC if needed
        //    eventToUpdate.StartTime = DateTime.Parse(model.Start).ToLocalTime();
        //    eventToUpdate.EndTime = model.End != null ? DateTime.Parse(model.End).ToLocalTime() : (DateTime?)null;

        //    await _context.SaveChangesAsync();
        //    return Ok();
        //}

        [HttpGet]
        [Route("Calendar/BackupEvents")]
        public async Task<IActionResult> BackupEvents()
        {
            var events = await _context.Events.ToListAsync();

            if (!events.Any())
                return NotFound("No events found to backup.");

            // Create backup text
            var backupLines = events.Select(e =>
                $"ID: {e.Id}, Title: {e.Title}, Desc: {e.Description}, " +
                $"Location: {e.Location}, Start: {e.StartTime}, End: {e.EndTime}, Day: {e.Day}"
            );

            var backupText = string.Join(Environment.NewLine, backupLines);

            // Convert to bytes for download
            var bytes = System.Text.Encoding.UTF8.GetBytes(backupText);
            var fileName = $"EventsBackup_{DateTime.Now:yyyyMMdd_HHmmss}.txt";

            return File(bytes, "text/plain", fileName);
        }

        [HttpPut]
        [Route("Calendar/UpdateEvent/{id}")]
        public async Task<IActionResult> UpdateEvent(int id, [FromBody] Event updatedEvent)
        {
            var evt = await _context.Events.FindAsync(id);
            if (evt == null) return NotFound(new { message = "Event not found" });

            evt.Title = updatedEvent.Title;
            evt.Description = updatedEvent.Description;
            evt.Location = updatedEvent.Location;
            evt.StartTime = updatedEvent.StartTime;
            evt.EndTime = updatedEvent.EndTime;

            await _context.SaveChangesAsync();
            return Ok(new { message = "Event updated successfully" });
        }

        [HttpGet]
        public async Task<IActionResult> GetEventDetails(int id)
        {
            var evt = await _context.Events.FindAsync(id);
            if (evt == null)
            {
                return NotFound();
            }

            return Json(new
            {
                id = evt.Id,
                title = evt.Title,
                description = evt.Description,
                location = evt.Location,
                start = evt.StartTime.ToString("f"),  // full datetime
                end = evt.EndTime?.ToString("f"),
                day = evt.Day
            });
        }

        [HttpPost]
        public async Task<IActionResult> UpdateEventTime([FromBody] UpdateEventDto model)
        {
            var eventToUpdate = await _context.Events.FindAsync(model.Id);
            if (eventToUpdate == null)
            {
                return NotFound();
            }

            try
            {
                // Full date and time will be parsed from the ISO string
                DateTime newStartTime = DateTime.Parse(model.Start).ToLocalTime();
                DateTime? newEndTime = !string.IsNullOrEmpty(model.End)
                    ? DateTime.Parse(model.End).ToLocalTime()
                    : (DateTime?)null;

                eventToUpdate.Day = newStartTime.DayOfWeek.ToString();

                eventToUpdate.StartTime = newStartTime;
                eventToUpdate.EndTime = newEndTime;

                await _context.SaveChangesAsync();
                return Ok();
            }
            catch (Exception ex)
            {
                
                // Optional: Log error
                return BadRequest("Invalid date format: " + ex.Message);
            }
        }


    }
}
