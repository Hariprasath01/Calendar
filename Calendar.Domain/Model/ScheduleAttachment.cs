using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Model
{
    public class ScheduleAttachment
    {
        public int Id { get; set; }
        public string FileName { get; set; }
        public string FileUrl { get; set; }
        public int ScheduleItemId { get; set; }

        public ScheduleItem ScheduleItem { get; set; }
    }

}
