using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Model
{
    public class UpdateEventDto
    {
        public int Id { get; set; }
        public string Start { get; set; }
        public string End { get; set; }
        public string Day { get; set; }
    }

}
