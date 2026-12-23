
using Microsoft.AspNetCore.Mvc;

namespace DevTrack.Web.Controllers;

[ApiController]
[Route("api/tasks")]
public class ApiTasksController : ControllerBase
{
    [HttpGet]
    public IActionResult GetTasks()
    {
        var tasks = new[]
        {
            new { Id = 1, Title = "Fix authentication bug", Priority = "High" },
            new { Id = 2, Title = "Design dashboard", Priority = "Medium" },
            new { Id = 3, Title = "Update documentation", Priority = "Low" },
            new { Id = 4, Title = "Write unit tests", Priority = "High" }
        };

        return Ok(tasks);
    }
}
