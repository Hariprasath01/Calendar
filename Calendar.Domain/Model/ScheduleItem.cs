using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Model
{
    public class ScheduleItem
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }

        public string CreatedByUserId { get; set; }
        public string TargetUserId { get; set; }
        public bool IsApproved { get; set; }

        public string Priority { get; set; }
        public string Category { get; set; }

        public ICollection<ScheduleAttachment> Attachments { get; set; }
    }

}
