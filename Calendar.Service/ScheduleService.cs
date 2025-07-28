using Calendar.Domain.Interface;
using Calendar.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Service
{
    public class ScheduleService : IScheduleService
    {
        private readonly IScheduleRepository _repo;

        public ScheduleService(IScheduleRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<ScheduleItem>> GetScheduleForWeek(DateTime weekStart)
        {
            return await _repo.GetWeekScheduleAsync(weekStart);
        }

        public async Task<bool> RequestSchedule(ScheduleItem item)
        {
            var conflict = await _repo.HasConflictAsync(item.TargetUserId, item.StartTime, item.EndTime);
            if (conflict) return false;

            item.IsApproved = false; // Wait for approval
            await _repo.AddAsync(item);
            return true;
        }

        public async Task<bool> ApproveSchedule(int itemId)
        {
            var item = await _repo.GetByIdAsync(itemId);
            if (item == null) return false;

            item.IsApproved = true;
            await _repo.UpdateAsync(item);
            return true;
        }
    }

}
