using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Model
{
    public class TaskEventDto
    {
        public int? Id { get; set; }
        public string Title { get; set; }
        public DateTime Start { get; set; }
        public DateTime End { get; set; }
        public string Location { get; set; }
        public string Description { get; set; }
        public string Attendees { get; set; }
        public bool IsAllDay { get; set; }
        public bool IsInPerson { get; set; }
    }

}
