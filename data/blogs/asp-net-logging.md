# ASP\.NET Core Logging

## Overview

Main logging library: Microsoft.Extension.Logging
Other frameworks

Easier to support a deployed app

Monitor applications

Version check

## Default Logging

Covers the basic logger that is pre-configured for every ASP\.NET Core Web App.

### Basic logging is already happening for my app, how?

You've probably noticed that when starting up an ASP\.NET Core Web App, there's already some information being logged to the console without you having to do anything. So basic logging must already be configured before the WebApplication is built, but where does this happen, and how does this affect configuring our own logger?

Thankfully ASP\.NET Core in open source making it easy to review the code, just go to GitHub! We can see that in the startup class ``` Program.cs ``` the beginnings of the logger configuration happen when creating the Web Application Builder:

```cs
var builder = WebApplication.CreateBuilder(args);
```

Inside this, eventually the method ```AddDefaultServicesSlim``` is called which has the following for configuring the initial logging services [(GitHub link)](https://github.com/dotnet/aspnetcore/blob/21b38691145a279cde29369710cef630e9aaa120/src/DefaultBuilder/src/WebApplicationBuilder.cs#L313C25-L313C47):

```cs
private static void AddDefaultServicesSlim(ConfigurationManager configuration, IServiceCollection services)
{
    services.AddLogging(logging =>
    {
        logging.AddConfiguration(configuration.GetSection("Logging"));
        logging.AddSimpleConsole();

        logging.Configure(options =>
        {
            options.ActivityTrackingOptions =
                ActivityTrackingOptions.SpanId |
                ActivityTrackingOptions.TraceId |
                ActivityTrackingOptions.ParentId;
        });
    });
}
```

From this we can see a few important options. First, we can see that the Service Collection for the app will always have an ILogger. This means that the logging service can be easily passed around using dependency injection. Next, defining the Logging Configuration is done in the "Logging" section of the configuration file, simple enough. Then we see that the logger is also configured to always print off simple messages to the Console. Finally, it shows some of the Activity Tracking Options for which app activities invoke the logging capabilities.

### ILogger\<T> and basic logging
When the WebApplicationBuilder is built, the interface ILogger is available in the Web App's Service Collection. ILogger is the logging interface and it needs the class T which is the class that the ILogger is logging for. In ASP\.NET Core, the ILogger is easy to access from the dependency injection in a constructor. For example, imagine you have a controller for the Product class called ProductsController, and you want to log how many Products are returned when the GET all products endpoint is called. Let's say you start with this:

```cs
[ApiController]
[Route("[controller]")]
public class ProductController : ControllerBase
{
    private readonly IProductLogic _productLogic;

    public ProductController(IProductLogic productLogic)
    {
        _productLogic = productLogic;
    }

    [HttpGet]
    public async Task<IEnumerable<ProductModel>> GetAllProducts()
    {
        return await _productLogic.GetAllProducts();
    }
}
```

We need to do a few things:
* Create an ILogger\<ProductController> property for the controller to use
* Inject a version of the Web App's ILogger in the contructor for the property
* Use the ILogger when the GetAllProducts endpoint is called

Doing the above, we get:

```cs
[ApiController]
[Route("[controller]")]
public class ProductController : ControllerBase
{
    private readonly IProductLogic _productLogic;
    private readonly ILogger<ProductController> _logger;

    public ProductController(
        IProductLogic productLogic,
        ILogger<ProductController> logger)
    {
        _productLogic = productLogic;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IEnumerable<ProductModel>> GetAllProducts()
    {
        var products = await _productLogic.GetAllProducts();
        _logger.LogInformation("{products.Count()} Products were returned.");
    }
}
```

*Note how the message string for the ILogger only uses the curly braces ```"{products.Count()}"``` for interpolating the value, not the usual with the dollar sign: ```$"{products.Count()}"```.

*Note that if the ILogger interface is not available, you may need to install the NuGet package: Microsoft.Extensions.Logger.Abstractions

## Log Levels and Filters

## Exception Logging

## Request Logging

## Log Destinations

## Monitor

Health checks

## Traceability