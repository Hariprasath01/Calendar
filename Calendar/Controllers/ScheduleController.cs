using Calendar.DataAccess;
using Calendar.Domain.Interface;
using Calendar.Domain.Model;
using Calendar.Service;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Calendar.Controllers
{
    public class ScheduleController : Controller
    {
        private readonly IScheduleService _service;
        private readonly ITaskEventService _ser;
        private readonly AppDbContext _context;

        public ScheduleController(IScheduleService service, ITaskEventService ser, AppDbContext context)
        {
            _service = service;
            _ser = ser;
            _context = context;
        }

        //public async Task<IActionResult> Index()
        //{
        //    var weekStart = DateTime.Today.AddDays(-(int)DateTime.Today.DayOfWeek + 1);
        //    var data = await _service.GetScheduleForWeek(weekStart);
        //    return View(data);
        //}
        public IActionResult Index()
        {
            return View();
        }


        [HttpPost]
        public async Task<IActionResult> Request(ScheduleItem item)
        {
            var result = await _service.RequestSchedule(item);
            return Json(new { success = result });
        }

        [HttpPost]
        public async Task<IActionResult> Approve(int id)
        {
            var result = await _service.ApproveSchedule(id);
            return Json(new { success = result });
        }
        [HttpGet]
        public async Task<IActionResult> WeekData()
        {
            var data = await _ser.GetAllAsync();
            return Json(data);
        }

        [HttpPost]
        public async Task<IActionResult> SaveEvent([FromForm] TaskEventDto dto)
        {
            await _ser.SaveAsync(dto);
            return Json(new { success = true });
        }

        [HttpPost]
        public async Task<IActionResult> DeleteEvent(int id)
        {
            await _ser.DeleteAsync(id);
            return Json(new { success = true });
        }
        //[HttpGet]
        //public async Task<IActionResult> WeekData()
        //{
        //    var startOfWeek = DateTime.Today.AddDays(-(int)DateTime.Today.DayOfWeek + 1);
        //    var events = await _service.GetScheduleForWeek(startOfWeek);

        //    var calendarEvents = events.Select(e => new
        //    {
        //        id = e.Id,
        //        title = e.Title,
        //        start = e.StartTime.ToString("s"),
        //        end = e.EndTime.ToString("s"),
        //        backgroundColor = e.IsApproved ? "red" : "gray"
        //    });

        //    return Json(calendarEvents);
        //}

        [HttpPost]
        public async Task<IActionResult> AddTask(EventTask model)
        {
            if (!ModelState.IsValid)
                return BadRequest(new { message = "Invalid data" });

            _context.EventTasks.Add(model);
            await _context.SaveChangesAsync();
            return Json(new { message = "Task saved!" });
        }
        [HttpGet]
        public IActionResult GetTasks()
        {
            var tasks = _context.EventTasks.ToList();
            var events = tasks.Select(t => new {
                title = t.Title,
                start = t.StartTime,
                end = t.EndTime
            });
            return Json(events);
        }


    }
}
