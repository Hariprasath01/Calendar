using Calendar.DataAccess;
using Calendar.Domain.Interface;
using Calendar.Domain.Model;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Service
{
    public class TaskEventService : ITaskEventService
    {
        private readonly AppDbContext _context;

        public TaskEventService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<TaskEventDto>> GetAllAsync()
        {
            return await _context.TaskEvents
                .Select(e => new TaskEventDto
                {
                    Id = e.Id,
                    Title = e.Title,
                    Start = e.Start,
                    End = e.End,
                    Location = e.Location,
                    Description = e.Description,
                    Attendees = e.Attendees,
                    IsAllDay = e.IsAllDay,
                    IsInPerson = e.IsInPerson
                }).ToListAsync();
        }

        public async Task<TaskEventDto> GetByIdAsync(int id)
        {
            var e = await _context.TaskEvents.FindAsync(id);
            if (e == null) return null;

            return new TaskEventDto
            {
                Id = e.Id,
                Title = e.Title,
                Start = e.Start,
                End = e.End,
                Location = e.Location,
                Description = e.Description,
                Attendees = e.Attendees,
                IsAllDay = e.IsAllDay,
                IsInPerson = e.IsInPerson
            };
        }

        public async Task SaveAsync(TaskEventDto dto)
        {
            TaskEvent e;

            if (dto.Id.HasValue)
            {
                e = await _context.TaskEvents.FindAsync(dto.Id.Value);
                if (e == null) return;
            }
            else
            {
                e = new TaskEvent();
                _context.TaskEvents.Add(e);
            }

            e.Title = dto.Title;
            e.Start = dto.Start;
            e.End = dto.End;
            e.Location = dto.Location;
            e.Description = dto.Description;
            e.Attendees = dto.Attendees;
            e.IsAllDay = dto.IsAllDay;
            e.IsInPerson = dto.IsInPerson;

            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var e = await _context.TaskEvents.FindAsync(id);
            if (e == null) return;
            _context.TaskEvents.Remove(e);
            await _context.SaveChangesAsync();
        }

        //public async Task AddTaskAsync(Event task)
        //{
        //    _context.TaskEvents.Add(task);
        //    await _context.SaveChangesAsync();
        //}

        public async Task<List<Event>> GetAllTasksAsync()
        {
            return await _context.Events.ToListAsync();
        }

        public async Task AddTaskAsync(Event task)
        {
            _context.Events.Add(task);
            await _context.SaveChangesAsync();
        }
    }

}
