using Calendar.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Interface
{
    public interface IScheduleService
    {
        Task<List<ScheduleItem>> GetScheduleForWeek(DateTime weekStart);
        Task<bool> RequestSchedule(ScheduleItem item);
        Task<bool> ApproveSchedule(int itemId);
    }

}
