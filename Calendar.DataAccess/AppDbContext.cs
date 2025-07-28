using Calendar.Domain.Model;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.DataAccess
{
    public class AppDbContext : DbContext
    {
        public DbSet<ScheduleItem> ScheduleItems { get; set; }
        public DbSet<ScheduleAttachment> ScheduleAttachments { get; set; }
        public DbSet<TaskEvent> TaskEvents { get; set; }
        public DbSet<Event> Events { get; set; }
        public DbSet<EventTask> EventTasks { get; set; }

        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }
    }

}
