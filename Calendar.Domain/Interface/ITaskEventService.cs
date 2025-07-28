using Calendar.Domain.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Interface
{
    public interface ITaskEventService
    {
        Task AddTaskAsync(Event task);
        Task<List<Event>> GetAllTasksAsync(); // Optional if you want to load events

        Task<List<TaskEventDto>> GetAllAsync();
        Task<TaskEventDto> GetByIdAsync(int id);
        Task SaveAsync(TaskEventDto dto);
        Task DeleteAsync(int id);
    }

}
