using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Calendar.Domain.Model
{
    public class Event
    {
        
        [Key]
        public int Id { get; set; }

        [Required]
        public string Title { get; set; }

        [Required]
        public DateTime StartTime { get; set; }

        
        public DateTime? EndTime { get; set; }

        public string Location { get; set; } // This will store GPS-based address like "Coimbatore, Tamil Nadu"

        public string Description { get; set; }

        public string Day { get; set; }
    }
}
