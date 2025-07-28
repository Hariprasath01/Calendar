using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Calendar.DataAccess.Migrations
{
    /// <inheritdoc />
    public partial class AddDayToEvents : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Day",
                table: "Events",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Day",
                table: "Events");
        }
    }
}
