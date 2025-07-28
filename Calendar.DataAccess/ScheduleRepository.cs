using Calendar.Domain.Interface;
using Calendar.Domain.Model;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.DataAccess
{
    public class ScheduleRepository : IScheduleRepository
    {
        private readonly AppDbContext _context;

        public ScheduleRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<ScheduleItem>> GetWeekScheduleAsync(DateTime startOfWeek)
        {
            var endOfWeek = startOfWeek.AddDays(7);
            return await _context.ScheduleItems
                .Where(i => i.StartTime >= startOfWeek && i.EndTime <= endOfWeek)
                .Include(i => i.Attachments)
                .ToListAsync();
        }

        public async Task AddAsync(ScheduleItem item)
        {
            _context.ScheduleItems.Add(item);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(ScheduleItem item)
        {
            _context.ScheduleItems.Update(item);
            await _context.SaveChangesAsync();
        }

        public async Task<ScheduleItem> GetByIdAsync(int id)
        {
            return await _context.ScheduleItems.Include(x => x.Attachments).FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<bool> HasConflictAsync(string userId, DateTime start, DateTime end)
        {
            return await _context.ScheduleItems
                .AnyAsync(x => x.TargetUserId == userId && x.StartTime < end && x.EndTime > start && x.IsApproved);
        }
    }

}
