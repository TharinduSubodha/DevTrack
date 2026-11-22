using Microsoft.AspNetCore.Mvc;

namespace DevTrack.Web.Controllers
{
    public class TasksController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
