
using Calendar.DataAccess;
using Calendar.Domain.Interface;

using Calendar.Domain.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Calendar.Controllers
{
    public class TaskController : Controller
    {
        private readonly ITaskEventService _ser;
        private readonly AppDbContext _context;

        public TaskController(ITaskEventService ser, AppDbContext context)
        {
            _ser = ser;
            _context = context;
        }

        [HttpPost("Task/Add")]
        public async Task<IActionResult> Add([FromBody] Event task)
        {
            try
            {
                if (task == null || string.IsNullOrWhiteSpace(task.Title))
                {
                    return BadRequest(new { message = "Invalid task data" });
                }

                if (!ModelState.IsValid)
                {
                    return BadRequest(new { message = "Model validation failed" });
                }

                await _ser.AddTaskAsync(task);

                // ✅ Return JSON success message
                return Json(new { message = "Task added successfully" });
            }
            catch (Exception ex)
            {
                // ✅ Catch unexpected errors and return as JSON
                return StatusCode(500, new { message = "An error occurred: " + ex.Message });
            }
        }

        [HttpPut("Task/UpdateEventTime")]
        public async Task<IActionResult> UpdateEventTime([FromBody] Event updatedEvent)
        {
            if (!ModelState.IsValid || updatedEvent == null)
                return BadRequest("Invalid data");

            var existing = await _context.Events.FindAsync(updatedEvent.Id);
            if (existing == null)
                return NotFound("Event not found");

            // Update values
            existing.StartTime = updatedEvent.StartTime;
            existing.EndTime = updatedEvent.EndTime;
            existing.Day = updatedEvent.Day;

            await _context.SaveChangesAsync();
            return Ok(new { message = "Event updated successfully" });
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var tasks = await _context.Events
                .Select(t => new {
                    id = t.Id,
                    title = t.Title,
                    start = t.StartTime.ToString("s"),  // ISO 8601 format: "2025-07-28T10:00:00"
                    end = t.EndTime.HasValue ? t.EndTime.Value.ToString("s") : null,
                    location = t.Location,
                    description = t.Description,
                    allDay = false
                }).ToListAsync();

            return Json(tasks);
        }

        [HttpDelete]
        [Route("Task/Delete/{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var task = await _context.Events.FindAsync(id);
            if (task == null)
                return NotFound(new { message = "Task not found" });

            _context.Events.Remove(task);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Task deleted successfully" });
        }


    }
}
