using Calendar.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Interface
{
    public interface IScheduleRepository
    {
        Task<List<ScheduleItem>> GetWeekScheduleAsync(DateTime startOfWeek);
        Task<ScheduleItem> GetByIdAsync(int id);
        Task AddAsync(ScheduleItem item);
        Task UpdateAsync(ScheduleItem item);
        Task<bool> HasConflictAsync(string userId, DateTime start, DateTime end);
    }

}
