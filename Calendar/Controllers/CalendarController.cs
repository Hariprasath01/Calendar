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
