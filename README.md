1. Why do we put login/, register/ and api/ inside app/?
Because Next.js uses the app/ directory for its file-system-based routing.

Next.js automatically identifies routes based on the folders and special files inside app/.

Next.js automatically creates these routes:
File	URL
login/page.js	/login
register/page.js	/register
api/auth/register/route.js	/api/auth/register

Notice that:
- page.js defines a frontend page.
- route.js defines a backend API endpoint.
Both are inside app/ because Next.js manages routing for both there.


We can absolutely keep controllers and services inside app/. Next.js does not prohibit it. The important question is why we generally choose to keep them outside.

Let's understand what actually happens.
1. app/ has a special responsibility in Next.js
Next.js treats app/ as a routing and application entry-point directory.

It uses special filenames such as:
- page.js — defines a page.
- layout.js — defines a layout.
- route.js — defines an API endpoint.
- loading.js — defines a loading UI.
- error.js — defines error handling UI.
Other ordinary files and folders inside app/ do not automatically become routes.

The reason is separation of concerns and architectural boundaries.

Think about it this way:
- app/ contains files that participate in the Next.js application routing and rendering system.
- controllers/, services/, repositories/ contain reusable application modules that aren't inherently tied to Next.js routing.