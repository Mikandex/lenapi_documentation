export type GuideStep = {
  title: string;
  body: string;
  list?: string[];
  code?: string;
  filename?: string;
  note?: string;
};

export type Guide = {
  id: string;
  group: string;
  title: string;
  eyebrow: string;
  summary: string;
  readTime: string;
  steps: GuideStep[];
  tags: string[];
};

export const guides: Guide[] = [
  {
    id: "api-reference",
    group: "Start here",
    title: "API reference",
    eyebrow: "REFERENCE · OPENAPI",
    summary: "Explore the routes and schemas exposed by your running LenAPI application.",
    readTime: "2 min",
    tags: ["api", "reference", "swagger", "openapi", "docs"],
    steps: [
      {
        title: "Open the interactive reference",
        body: "Start your application and open its Swagger UI. The reference is generated from the routes and schemas registered by your application.",
        code: "# Default development URLs\n# http://127.0.0.1:8009/docs/\n# http://127.0.0.1:8009/openapi.json",
        note: "The URLs can be changed or protected in your application configuration.",
      },
      {
        title: "Browse release history",
        body: "Use API history to review framework releases and changes before upgrading.",
      },
    ],
  },
  {
    id: "api-history",
    group: "Start here",
    title: "API history",
    eyebrow: "REFERENCE · RELEASE HISTORY",
    summary: "Review LenAPI framework versions and notable changes.",
    readTime: "3 min",
    tags: ["api", "history", "versions", "releases", "changelog"],
    steps: [
      {
        title: "1.0.3",
        body: "GitHub source release adds authenticated JWT user-model injection through an auth parameter on protected routes. Configure a user_model on the JWT authenticator. PyPI publication may require a separate upload.",
      },
      {
        title: "1.0.2",
        body: "Secure email scheduling and delivery controls.",
      },
      {
        title: "1.0.1",
        body: "SMTP, IMAP and POP email services.",
      },
      {
        title: "1.0.0",
        body: "LenAPI 1.0 release.",
      },
      {
        title: "Earlier releases",
        body: "Repository release history includes 0.1.4.5, 0.1.4.4 and 0.1.4.2. Consult the GitHub commit history for changes in these releases.",
      },
    ],
  },
  {
    id: "introduction",
    group: "Start here",
    title: "Introduction to LenAPI",
    eyebrow: "GUIDE 01 · OVERVIEW",
    summary: "A lightweight ASGI framework that helps developers spin up APIs quickly in a few steps.",
    readTime: "3 min",
    tags: ["introduction", "overview", "asgi", "pydantic", "sqlalchemy", "framework", "admin", "mount", "multi-project", "webhook", "private files", "monitoring", "sqlite", "mysql", "postgresql", "mongodb", "beta", "database"],
    steps: [
      {
        title: "What is LenAPI?",
        body: "LenAPI is a lightweight Python ASGI framework shaped by real-world backend development. It helps developers spin up APIs quickly in a few steps, with routing, validation, data access, and interactive documentation in one toolkit.",
      },
      {
        title: "What can you build with it?",
        body: "Key features include:",
        list: [
          "Typed routes, Pydantic validation, and interactive Swagger/OpenAPI docs",
          "ORM models, migrations, and sync or async database access",
          "Authentication options including JWT, API keys, sessions, OIDC, and social sign-in",
          "WebSockets for chat, video signaling, JSON, text, and binary messages",
          "Built-in webhook handling for flexible JSON payloads and verified senders",
          "Public and private file uploads, middleware, optional gzip, and request throttling",
          "Sync/async cache operations and durable background queues with retry and delay options",
          "An optional model admin console with per-model permissions and resource monitoring",
          "Independent projects that can run separately or mount under a chosen URL prefix",
          "Optional OpenAI, Ollama, and Faker integrations",
        ],
      },
      {
        title: "Which databases can you use?",
        body: "LenAPI's supported SQL databases are SQLite (the default), MySQL, and PostgreSQL. MongoDB is the non-relational option and is currently in beta: its separate MongoDocument API is available for developers who want to try it and share feedback. MongoDB does not yet have the same relationship and migration workflow as the SQL backends, so review its guide and limitations before choosing it for production.",
        list: [
          "SQL: SQLite, MySQL, and PostgreSQL use LenAPI's SQL model and migration workflow.",
          "Non-relational beta: MongoDB uses MongoDocument for document-based sync and async CRUD and is open for testing.",
        ],
        note: "Changing DATABASE_TYPE selects the backend; it does not convert existing SQL models, tables, or data. See the MongoDB guide for setup, model differences, and migration limitations.",
      },
      {
        title: "How this documentation is organized",
        body: "Start with the quickstart to install LenAPI and create your first app. Then follow the guides for routing, validation, data access, security, realtime features, testing, and deployment. Each guide includes practical code you can adapt.",
        code: `# main.py in a project created with lenora startproject\nfrom lenapi import LENAPI\n\n# LenAPI loads the generated project's settings and namespace.\napp = LENAPI()\n\n@app.get("/health")\ndef health():\n    return {"status": "ok"}`,
        note: "The generated development server defaults to http://127.0.0.1:8009, and Swagger UI is available at /docs/.",
      },
    ],
  },
  {
    id: "quickstart",
    group: "Start here",
    title: "Build your first LenAPI app",
    eyebrow: "GUIDE 02 · FOUNDATIONS",
    summary: "Install the framework, generate an app, and run a typed API locally.",
    readTime: "5 min",
    tags: ["install", "project", "server", "quickstart", "path parameter", "query parameter", "request body", "id", "validation", "schema", "router"],
    steps: [
      {
        title: "Install LenAPI",
        body: "Install from PyPI with pip, or use uv. In a uv-managed project, uv add records LenAPI in pyproject.toml and syncs the environment; uv pip install installs it into the active environment.",
        code: `# pip\npython -m pip install lenapi\n\n# Add LenAPI to a uv-managed project\nuv add lenapi\n\n# Or install into the active environment with uv\nuv pip install lenapi`,
      },
      {
        title: "Generate the application scaffold",
        body: "The scaffold separates application code from framework internals. It includes settings, a main module, app models and schemas, tests, and migrations. Its main.py initializes the app with LENAPI().",
        code: `lenora startproject myproject\ncd myproject`,
      },
      {
        title: "Explore the generated file tree",
        body: "After running the command, your project contains the following files and directories. The framework creates the migration template and version directory immediately. Migration revision files appear when you generate migrations.",
        filename: "Project tree",
        code: `myproject/\n├── .gitignore\n├── __init__.py\n├── README.md\n├── settings.py\n├── main.py\n├── lenora.py\n├── alembic.ini\n├── pytest.ini\n├── app/\n│   ├── __init__.py\n│   ├── models.py\n│   ├── schemas.py\n│   └── admin.py\n├── migrations/\n│   ├── env.py\n│   ├── script.py.mako\n│   └── versions/\n│       ├── __init__.py\n│       └── .gitkeep\n└── tests/\n    └── __init__.py`,
        list: [
          "main.py initializes LENAPI and defines the home route.",
          "settings.py holds project identity, database, security, and server settings.",
          "lenora.py runs project commands such as migration, migrate, and run.",
          "app/models.py contains database models. app/schemas.py contains request and response schemas. app/admin.py registers models for the admin console.",
          "alembic.ini configures Alembic. migrations/env.py connects Alembic to project metadata, script.py.mako is the revision template, and versions/ stores generated revisions.",
          "tests/__init__.py marks the test package. pytest.ini configures test discovery.",
          "README.md links to the documentation. .gitignore excludes local artifacts. The remaining __init__.py files mark Python packages, and .gitkeep keeps the empty versions directory in the project tree.",
        ],
        note: "The default SQLite database file and migration revisions are created by migration commands. Media directories are created when needed.",
      },
      {
        title: "Initialize the generated project app first",
        body: "At the top of main.py, instantiate LENAPI before registering routes or routers. For a generated project, LenAPI discovers the calling module's settings, configures its namespace, and loads app.models. Existing projects using create_app() remain supported.",
        code: `# main.py\nfrom lenapi import LENAPI\n\napp = LENAPI()`,
        note: "Instantiate the app once, before registering routes or importing project routers.",
      },
      {
        title: "Build your first GET, POST, PUT, PATCH and DELETE routes",
        body: "Add these routes to main.py after creating the app. Each handler has a unique name. GET / returns a greeting, and the four /hello routes respond to their respective HTTP methods. Open /docs/ to try each route.",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\n@app.get("/")\ndef index():\n    return "Hello, World! This is GET"\n\n@app.post("/hello")\ndef create_hello():\n    return {"message": "Hello, World! This is POST"}\n\n@app.put("/hello")\ndef replace_hello():\n    return {"message": "Hello, World! This is PUT"}\n\n@app.patch("/hello")\ndef update_hello():\n    return {"message": "Hello, World! This is PATCH"}\n\n@app.delete("/hello")\ndef delete_hello():\n    return {"message": "Hello, World! This is DELETE"}`,
      },
      {
        title: "Read a path parameter and ID",
        body: "Put an ID inside the route path using braces. Declare a parameter with the same name in the handler. LenAPI converts the value to the annotated type and rejects invalid integers.",
        filename: "main.py",
        code: `@app.get("/students/{student_id}")\ndef get_student(student_id: int):\n    return {"student_id": student_id}`,
        note: "Try GET /students/12. The handler receives the integer 12.",
      },
      {
        title: "Read query parameters",
        body: "Parameters declared in the handler and absent from the path are read from the query string. Give them defaults when they are optional.",
        filename: "main.py",
        code: `@app.get("/students")\ndef list_students(limit: int = 20, offset: int = 0):\n    return {"limit": limit, "offset": offset}`,
        note: "Try GET /students?limit=10&offset=20.",
      },
      {
        title: "Accept a JSON request body",
        body: "Annotate a handler parameter with a Pydantic model to receive a validated JSON body. Send JSON with Content-Type: application/json.",
        filename: "main.py",
        code: `from pydantic import BaseModel\n\nclass StudentCreate(BaseModel):\n    name: str\n    email: str\n\n@app.post("/students")\nasync def create_student(data: StudentCreate):\n    return {"name": data.name, "email": data.email}`,
        note: 'Try POST /students with {"name": "Ada", "email": "ada@example.com"}.',
      },
      {
        title: "Combine an ID, query parameter, and body",
        body: "A route can read its path ID, a query option, and a JSON body in the same request. This example returns the parsed values; add your database update logic when needed.",
        filename: "main.py",
        code: `class StudentUpdate(BaseModel):\n    name: str\n\n@app.patch("/students/{student_id}")\nasync def update_student(student_id: int, data: StudentUpdate, notify: bool = False):\n    return {\n        "student_id": student_id,\n        "name": data.name,\n        "notify": notify,\n    }`,
        note: 'Try PATCH /students/12?notify=true with {"name": "Ada"}.',
      },
      {
        title: "Validate schema fields",
        body: "Use Pydantic field types and constraints to reject invalid input before the handler runs. The generated OpenAPI schema also displays these constraints in Swagger.",
        filename: "app/schemas.py",
        code: `from pydantic import BaseModel, Field\n\nclass StudentCreate(BaseModel):\n    name: str = Field(min_length=1, max_length=100)\n    age: int = Field(ge=0)`,
        note: "Import StudentCreate from app.schemas in your route to use these rules.",
      },
      {
        title: "Add a typed route",
        body: "First define the request body in app/schemas.py. LenAPI uses the Pydantic model to validate incoming JSON and document the fields in Swagger.",
        filename: "app/schemas.py",
        code: `from pydantic import BaseModel\n\nclass Greeting(BaseModel):\n    name: str`,
      },
      {
        title: "Create the router",
        body: "In router.py, import the schema and create api = Router(). The route receives the validated Greeting instance.",
        filename: "router.py",
        code: `from lenapi import Router\nfrom app.schemas import Greeting\n\napi = Router()\n\n@api.post("/hello")\nasync def hello(data: Greeting):\n    return {"message": f"Hello, {data.name}!"}`,
      },
      {
        title: "Include the router in the main app",
        body: "Initialize LENAPI once in main.py, import the router, and include it on the app. Use the prefix to expose the endpoint at POST /api/hello.",
        filename: "main.py",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\nfrom router import api\n\napp.include_router(api, prefix="/api")`,
        note: "Try POST /api/hello in /docs/ with {\"name\": \"Ada\"}.",
      },
      {
        title: "Migrate, then run",
        body: "Migrations are explicit. The first migration includes framework-owned tables and discovers models imported by the application.",
        code: `python lenora.py migration\npython lenora.py run`,
        note: "The default development address is http://127.0.0.1:8009. Open /docs/ to try the endpoint in Swagger UI.",
      },
    ],
  },
  {
    id: "troubleshooting-install",
    group: "Troubleshooting",
    title: "Python environment and CLI issues",
    eyebrow: "TROUBLESHOOTING · INSTALLATION",
    summary: "Fix installs and lenora commands that use the wrong Python environment.",
    readTime: "3 min",
    tags: ["pip", "python", "venv", "virtualenv", "lenora", "lenapi", "ModuleNotFoundError", "startproject", "command not found", "path", "python 3.11", "python 3.14", "environment", "install", "executable"],
    steps: [
      {
        title: "Check which Python and pip are active",
        body: "A virtual environment prompt does not prove that every pip or CLI command resolves to that environment. Run pip through the selected Python interpreter to see exactly where LenAPI will be installed.",
        code: `python -c 'import sys; print(sys.executable)'\npython -m pip --version`,
        note: "Both paths should point inside your project's .venv directory. LenAPI supports Python 3.11 and newer; the Python version shown by the active interpreter is the one that matters.",
      },
      {
        title: "Install LenAPI into that environment",
        body: "Use python -m pip so installation is tied to the interpreter you just checked. This also installs the lenora command into that environment's scripts directory.",
        code: `python -m pip install --upgrade lenapi\npython -m pip show lenapi`,
      },
      {
        title: "Fix a global lenora script taking precedence",
        body: "If a traceback points to a global path such as /Library/Frameworks/Python.framework/Versions/3.11/bin/lenora while your project uses a .venv, your shell selected the global launcher. Reinstall the entry point in the active environment, clear zsh's command cache, and check which executable is selected.",
        code: `python -m pip install --force-reinstall lenapi\nrehash\ncommand -v lenora`,
        note: "The command path should be .venv/bin/lenora. In bash, use hash -r instead of rehash. The launcher is tied to the Python environment that installed it; it does not switch interpreters automatically.",
      },
      {
        title: "Run the virtual environment launcher directly",
        body: "If the shell still finds a global launcher, call the executable inside the active environment explicitly. Then correct your PATH or reactivate the environment so its bin directory comes first.",
        code: `"$VIRTUAL_ENV/bin/lenora" startproject myproject\n\n# After creating the project:\ncd myproject\npython lenora.py migration\npython lenora.py run`,
      },
      {
        title: "Fix a command not found error",
        body: "The current package installs the lenora CLI. If zsh reports command not found: lenapi, use lenora startproject (singular). If lenora then raises ModuleNotFoundError: No module named 'lenapi' from a global Python path, reinstall it in the active virtual environment and run its launcher directly.",
        code: `source .venv/bin/activate\npython -m pip install --upgrade --force-reinstall lenapi\nrehash\ncommand -v python\ncommand -v lenora\n"$VIRTUAL_ENV/bin/lenora" startproject school`,
        note: "On Windows, activate with .venv\\Scripts\\activate and inspect the launcher with Get-Command lenora. If you use a different Python environment, replace .venv with its path.",
      },
    ],
  },
  {
    id: "routing",
    group: "Build APIs",
    title: "Routes and routers",
    eyebrow: "GUIDE 03 · HTTP ROUTING",
    summary: "Organize endpoints with app decorators, reusable routers, prefixes, tags, and all common HTTP verbs.",
    readTime: "6 min",
    tags: ["get", "post", "put", "patch", "delete", "router", "tag", "swagger"],
    steps: [
      {
        title: "Register a route on the app",
        body: "Use route decorators directly on LENAPI for a small API. Typed values that are not in the path are query parameters; values whose names appear in the path are path parameters. LenAPI includes both in the OpenAPI document, where you can try them in Swagger UI.",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\n# item_id is a query parameter: GET /items/?item_id=12\n@app.get("/items/")\ndef get_item(item_id: int):\n    return {"item_id": item_id}\n\n# item_id is a path parameter: GET /items/12\n@app.get("/items/{item_id}")\ndef get_item_by_id(item_id: int):\n    return {"item_id": item_id}`,
      },
      {
        title: "Define the request schema in the app",
        body: "Keep Pydantic request and response models in the generated app/schemas.py module. Import Greeting in the route module; LenAPI uses that annotation to validate the JSON body and publish the Greeting fields in Swagger.",
        code: `# app/schemas.py\nfrom pydantic import BaseModel\n\nclass Greeting(BaseModel):\n    name: str`,
      },
      {
        title: "Group endpoints with a Router",
        body: "Routers let you keep related endpoints together. The router prefix is prepended to each route path. Import the request schema from app.schemas so Swagger can display its request body for this endpoint.",
        code: `# main.py\nfrom lenapi import LENAPI, Router\nfrom app.schemas import Greeting\n\napp = LENAPI()\napi = Router(prefix="/api", tag_name="Greeting")\n\n@api.post("/hello")\nasync def hello(data: Greeting):\n    return {"message": f"Hello, {data.name}!"}\n\napp.include_router(api)`,
        note: "This registers POST /api/hello. In /docs/, Swagger shows the Greeting request schema and lets you send a JSON body such as {\"name\": \"Ada\"}.",
      },
      {
        title: "Choose the HTTP method and organize Swagger tags",
        body: "Use GET to read, POST to create, PUT to replace, PATCH to partially update, and DELETE to remove a resource. A router tag supplies the default group in Swagger. A tag on include_router can set the group for mounted routes, while a route tag lets you label an individual operation.",
        code: `@api.patch("/users/{user_id}", tag_name="User edits")\ndef patch_user(user_id: int, data: UserPatch):\n    return {"id": user_id, "updated": True}\n\n# The mount tag is used to group the router's endpoints in Swagger.\napp.include_router(api, tag_name="Public API")`,
        note: "Use PATCH for partial updates and PUT when the request replaces the resource representation. You can include multiple routers on one app, each with its own prefix and Swagger tag.",
      },
    ],
  },
  {
    id: "mounting-projects",
    group: "Build APIs",
    title: "Mount independent projects",
    eyebrow: "PROJECT GUIDE · ARCHITECTURE",
    summary: "Keep apps independently configured, then mount sibling projects under URL prefixes when useful.",
    readTime: "5 min",
    tags: ["mount", "app.mount", "projects", "subpath", "PROJECT_NAME", "database namespace", "admin"],
    steps: [
      {
        title: "Keep each project independent",
        body: "Every project created with lenora startproject has its own settings.py, models, schemas, migrations, and database URL. You can run each project as a separate server, or mount one project into another. Mounting is optional and does not merge their settings or databases.",
        code: `workspace/\n├── win/\n│   ├── main.py\n│   ├── settings.py\n│   └── app/\n└── games/\n    ├── main.py\n    ├── settings.py\n    └── app/`,
      },
      {
        title: "Mount a sibling at the URL prefix you choose",
        body: "Call app.mount(path, project_name) in the primary project's main.py. The project name identifies the sibling directory; the URL prefix is your choice and does not have to match that project name. The sibling must have its own PROJECT_NAME in settings.py.",
        code: `# win/main.py — primary project\nfrom lenapi import LENAPI\n\napp = LENAPI()\napp.mount("/gamer", "games")\n\n# The sibling app's routes and docs are available under:\n# /gamer/       child project's home route\n# /gamer/docs/  child project's Swagger UI\n# /gamer/redoc/ child project's ReDoc`,
        note: "The project name passed to mount() must match a sibling project directory. The path is a separate routing choice: app.mount('/arcade', 'games') is valid too.",
      },
      {
        title: "Keep databases and migrations separate",
        body: "A mounted project loads its own settings and connects to its own DATABASE_URL. LenAPI namespaces its relational tables using the project namespace, so two projects can use one database server without treating each other's tables or migration state as their own. You can also configure separate database servers.",
        code: `# win/settings.py\nPROJECT_NAME = "win"\nDATABASE_TYPE = "sqlite"\nDATABASE_URL = "sqlite:///win.db"\n\n# games/settings.py\nPROJECT_NAME = "games"\nDATABASE_TYPE = "postgresql"\nDATABASE_URL = "postgresql://user:password@localhost:5432/games"`,
        note: "Run each project's migration commands from that project's directory. Mounting does not migrate a child project's schema on its behalf.",
      },
      {
        title: "Choose mounting or separate servers",
        body: "Mount projects when one ASGI process and domain should serve multiple apps under path prefixes. Run projects independently when you want separate ports, deployments, scaling, or failure boundaries. A reverse proxy can route domains or paths to independently deployed servers too.",
        code: `# Start each app independently from its own project directory\ncd win && python lenora.py run\ncd ../games && python lenora.py run`,
      },
    ],
  },
  {
    id: "requests",
    group: "Build APIs",
    title: "Requests",
    eyebrow: "REQUEST GUIDE",
    summary: "Read JSON, raw bodies, forms, headers, cookies and URL parameters.",
    readTime: "6 min",
    tags: ["request", "body", "json", "form", "headers", "cookies", "query", "path", "httpx"],
    steps: [
      {
        title: "JSON request body",
        body: "This endpoint expects a JSON request body and an integer item ID in the URL. Send JSON with Content-Type application/json. httpx sets this header when you use json=.",
        code: `from lenapi import LENAPI, Request

app = LENAPI()

@app.post("/items/{item_id}")
async def update_item(item_id: int, request: Request):
    data = await request.json()
    return {"item_id": item_id, "data": data}

# test_request.py (run separately while the server is running)
import asyncio
import httpx

async def main():
    url = "http://127.0.0.1:8009/items/1"
    payload = {"name": "lenora", "course": "Python"}

    async with httpx.AsyncClient() as client:
        response = await client.post(url, json=payload)
        print(response.status_code)
        print(response.json())

asyncio.run(main())`,
      },
      {
        title: "Typed and explicit bodies",
        body: "A Pydantic model parameter validates the request body. Body() accepts arbitrary JSON when you do not need a schema.",
        code: `from typing import Any
from pydantic import BaseModel
from lenapi import Body, LENAPI

app = LENAPI()

class Item(BaseModel):
    name: str

@app.post("/items")
def create_item(data: Item):
    return {"name": data.name}

@app.post("/events")
def event(data: Any = Body()):
    return {"received": data}

# Client
import httpx

print(httpx.post("http://127.0.0.1:8009/items",
                 json={"name": "lenora"}).json())
print(httpx.post("http://127.0.0.1:8009/events",
                 json={"event": "created"}).json())`,
      },
      {
        title: "Raw body and form fields",
        body: "Read raw bytes with request.body(). Use request.form() for URL-encoded form fields.",
        code: `from lenapi import LENAPI, Request

app = LENAPI()

@app.post("/raw")
async def raw(request: Request):
    body = await request.body()
    return {"text": body.decode("utf-8")}

@app.post("/form")
async def form(request: Request):
    fields = await request.form()
    return {"name": fields.get("name")}

# Client
import httpx

print(httpx.post("http://127.0.0.1:8009/raw",
                 content=b"hello").json())
print(httpx.post("http://127.0.0.1:8009/form",
                 data={"name": "lenora"}).json())`,
      },
      {
        title: "Headers and cookies",
        body: "Read incoming headers by lowercase name and cookies by their name. Avoid logging credentials or session cookies.",
        code: `from lenapi import LENAPI, Request

app = LENAPI()

@app.get("/preferences")
def preferences(request: Request):
    return {
        "language": request.headers.get("accept-language"),
        "theme": request.cookies.get("theme"),
    }

# Client
import httpx

response = httpx.get("http://127.0.0.1:8009/preferences",
                     headers={"Accept-Language": "en"},
                     cookies={"theme": "dark"})
print(response.json())`,
      },
      {
        title: "Query and path parameters",
        body: "Typed function arguments are parsed from the path or query string. Request also exposes path_params, query_params, method, path and client_ip.",
        code: `from lenapi import LENAPI, Request

app = LENAPI()

@app.get("/items/{item_id}")
def item(item_id: int, limit: int, request: Request):
    return {
        "item_id": item_id,
        "limit": limit,
        "path_params": request.path_params,
        "query_params": request.query_params,
        "method": request.method,
        "path": request.path,
        "client_ip": request.client_ip,
    }

# Client
import httpx

response = httpx.get("http://127.0.0.1:8009/items/1",
                     params={"limit": 10})
print(response.json())`,
      },
    ],
  },
  {
    id: "responses",
    group: "Build APIs",
    title: "Responses",
    eyebrow: "RESPONSE GUIDE",
    summary: "Return validated schemas, status-specific responses and custom HTTP responses.",
    readTime: "6 min",
    tags: ["response", "responses", "response_model", "jsonresponse", "status", "schema", "cookies"],
    steps: [
      {
        title: "Schema responses",
        body: "Use response_model for the default successful response. Declare status-specific schemas with responses. Return a status and body tuple to select the response. The matching schema validates and serializes the body and appears in OpenAPI.",
        code: `from pydantic import BaseModel
from lenapi import LENAPI

app = LENAPI()

class UserOutput(BaseModel):
    name: str

class ErrorOutput(BaseModel):
    message: str

@app.post("/users", response_model=UserOutput,
          responses={201: UserOutput, 400: ErrorOutput})
def create_user(name: str):
    if not name.strip():
        return 400, {"message": "Name is required"}
    return 201, {"name": name}

# Lists and nested Pydantic schemas also work.
# @app.get("/users", response_model=list[UserOutput])`,
      },
      {
        title: "HTTP responses",
        body: "JSONResponse accepts JSON content. Response supports text or bytes. FileResponse streams a local file. Raise HTTPException for an HTTP error.",
        code: `from lenapi import FileResponse, HTTPException, JSONResponse, LENAPI, Response

app = LENAPI()

@app.get("/message")
def message():
    return JSONResponse({"message": "Hello"}, status_code=200)

@app.get("/text")
def text():
    return Response("Hello", media_type="text/plain")

@app.get("/report")
def report():
    return FileResponse("reports/report.pdf", media_type="application/pdf")

@app.get("/missing")
def missing():
    raise HTTPException(404, "Resource not found")`,
      },
      {
        title: "Custom response classes",
        body: "Subclass JSONResponse or Response to reuse a response format. Explicit response objects are sent directly, so declare schemas in responses when you need them documented.",
        code: `from lenapi import JSONResponse

class ErrorResponse(JSONResponse):
    def __init__(self, message: str, status_code: int = 400):
        super().__init__({"message": message}, status_code=status_code)

# In a route
# return ErrorResponse("Invalid email")`,
      },
      {
        title: "Headers and cookies",
        body: "Pass headers to a response and use set_cookie or delete_cookie to manage browser cookies.",
        code: `from lenapi import JSONResponse

response = JSONResponse({"message": "Logged in"}, headers={"X-App": "example"})
response.set_cookie("session_id", session_id, httponly=True,
                    secure=True, samesite="lax", max_age=3600)
# On logout: response.delete_cookie("session_id")
return response`,
      },
    ],
  },
  {
    id: "validation",
    group: "Build APIs",
    title: "Request and response schemas",
    eyebrow: "GUIDE 04 · PYDANTIC VALIDATION",
    summary: "Validate request bodies with Pydantic and describe response shapes in Swagger.",
    readTime: "7 min",
    tags: ["pydantic", "schema", "body", "response_model", "validation", "webhook"],
    steps: [
      {
        title: "Define the Student database model",
        body: "The Pydantic schemas below describe API input and output; the ORM model defines the table where records are stored. Put Student in app/models.py, import it from main.py for migration discovery, and run the migration command before using these routes.",
        code: `# app/models.py\nfrom lenapi import model\n\nclass Student(model.Model):\n    person_name = model.StringField(max_length=120, unique=True)\n    course = model.StringField(max_length=120)\n\n# Generate and apply the table migration:\n# python lenora.py migration`,
      },
      {
        title: "Define request and response schemas",
        body: "Keep API schemas in app/schemas.py. Field constraints validate incoming JSON, while from_attributes lets the response schema read fields from the SQLAlchemy-backed Student instance.",
        code: `# app/schemas.py\nfrom pydantic import BaseModel, ConfigDict, Field\n\nclass StudentCreate(BaseModel):\n    person_name: str = Field(min_length=1, max_length=120)\n    course: str = Field(min_length=1, max_length=120)\n\nclass StudentOutput(BaseModel):\n    model_config = ConfigDict(from_attributes=True)\n    id: int\n    person_name: str\n    course: str`,
      },
      {
        title: "Use the schemas in routes and inspect Swagger",
        body: "A Pydantic model parameter becomes the JSON request body. response_model documents and validates the response. The Student model performs the database operations, so the example is connected end to end.",
        code: `# main.py\nfrom lenapi import LENAPI\nfrom app.models import Student\nfrom app.schemas import StudentCreate, StudentOutput\n\napp = LENAPI()\n\n@app.post("/students", response_model=StudentOutput)\ndef create_student(data: StudentCreate):\n    return Student.create(\n        person_name=data.person_name,\n        course=data.course,\n    )\n\n@app.get("/students/{student_id}", response_model=StudentOutput)\ndef get_student(student_id: int):\n    return Student.get_or_404(id=student_id)\n\n@app.get("/students", response_model=list[StudentOutput])\ndef list_students(limit: int = 20, offset: int = 0):\n    return Student.all().all(limit=limit, offset=offset)`,
        note: "Open /docs/: POST /students shows the StudentCreate JSON body, GET /students/{student_id} shows the integer path parameter, and GET /students shows limit and offset as query parameters. All three document StudentOutput responses.",
      },
      {
        title: "Accept arbitrary webhook JSON when needed",
        body: "If an external sender has a variable payload, use Body with Any to accept arbitrary JSON. Verify the sender separately with webhook authentication.",
        code: `from typing import Any\nfrom lenapi import Body\n\n@app.post("/webhooks/events")\nasync def receive_event(payload: Any = Body()):\n    return payload`,
      },
    ],
  },
  {
    id: "uploads",
    group: "Build APIs",
    title: "Images, files and media serving",
    eyebrow: "GUIDE 05 · FILES",
    summary: "Configure media folders, save uploads and serve private files through protected routes.",
    readTime: "7 min",
    tags: ["upload", "image", "file", "multipart", "media_root", "media_url", "private"],
    steps: [
      {
        title: "Configure media storage",
        body: "MEDIA_ROOT is the directory on disk for public files. MEDIA_URL is the URL prefix used to serve them. PRIVATE_MEDIA_ROOT is a separate directory without a public media route.",
        code: `# settings.py
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
MEDIA_ROOT = BASE_DIR / "media"
MEDIA_URL = "/"
PRIVATE_MEDIA_ROOT = BASE_DIR / "private_media"`,
        note: "With MEDIA_URL='/', LenAPI serves files directly inside MEDIA_ROOT at /<filename>. Nested directories are not served by this root setting. If you save into profiles/, set MEDIA_URL='/media/' to serve /media/profiles/<filename>.",
      },
      {
        title: "Declare an image or file field",
        body: "ImageField and FileField store a relative path in the database. upload_to records the preferred folder; pass that folder to save() when saving an UploadFile yourself.",
        code: `# app/models.py
from lenapi import model

class Student(model.Model):
    profile_image = model.ImageField(
        upload_to="profiles",
        nullable=True,
    )
    document = model.FileField(
        upload_to="documents",
        nullable=True,
    )` ,
        note: "After adding a field, run python lenora.py migration and python lenora.py migrate.",
      },
      {
        title: "Save an image and update the database",
        body: "The uploaded bytes are written to disk by image.save(). Assign the returned filename to the model and save the model to persist the path. This example saves at the root of MEDIA_ROOT.",
        code: `from lenapi import File, LENAPI, UploadFile
from app.models import Student

app = LENAPI()

@app.post("/students/{student_id}/profile-image")
async def upload_image(student_id: int, image: UploadFile = File(...)):
    student = await Student.aget_or_404(id=student_id)
    filename = await image.save()
    student.profile_image = filename
    await student.asave()
    return {"profile_image": filename, "image_url": f"/{filename}"}`,
        note: "To use the profiles folder instead, call await image.save('profiles') and store f'profiles/{filename}'. Set MEDIA_URL='/media/' for that example and return f'/media/profiles/{filename}'. The save method returns the filename only.",
      },
      {
        title: "Save a document",
        body: "Use type='pdf' for a PDF. The default type is image. Save returns a filename; store the relative folder and filename in the model.",
        code: `from lenapi import File, LENAPI, UploadFile
from app.models import Student

app = LENAPI()

@app.post("/students/{student_id}/document")
async def upload_document(student_id: int, file: UploadFile = File(...)):
    student = await Student.aget_or_404(id=student_id)
    filename = await file.save("documents", type="pdf", max_size=5 * 1024 * 1024)
    student.document = f"documents/{filename}"
    await student.asave()
    return {"document": student.document}`,
      },
      {
        title: "Upload save options",
        body: "All options after directory are keyword-only. File sizes are measured in bytes. Existing files are never overwritten.",
        code: `filename = await file.save(
    "documents",                 # relative to the media root
    type="pdf",                  # image (default), pdf, doc, file, or None
    keep_filename=True,          # retain sanitized original filename
    private=True,                # use PRIVATE_MEDIA_ROOT
    max_size=5 * 1024 * 1024,     # 5 MiB
)`,
        note: "Use type='file' for non-image files, type='doc' for DOC/DOCX, or type=None for any extension. PDF and Word signatures are checked. Filename retention can fail if the file already exists.",
      },
      {
        title: "Save and serve a private image",
        body: "Private files have no public MEDIA_URL. Protect both upload and download routes with authentication and check access to the specific record. This example assumes the session identity contains the student's user_id.",
        code: `from lenapi import Depends, File, HTTPException, LENAPI, UploadFile, session_auth
from app.models import Student

app = LENAPI()
session = session_auth(cache=app.cache)

@app.post("/students/{student_id}/private-image", auth=session)
async def upload_private(student_id: int, image: UploadFile = File(...), identity=Depends(session)):
    if str(identity.get("user_id")) != str(student_id):
        raise HTTPException(404, "Not found")
    student = await Student.aget_or_404(id=student_id)
    filename = await image.save("profiles", private=True)
    student.private_image = f"profiles/{filename}"
    await student.asave()
    return {"saved": True}

@app.get("/students/{student_id}/private-image", auth=session)
async def read_private(student_id: int, identity=Depends(session)):
    if str(identity.get("user_id")) != str(student_id):
        raise HTTPException(404, "Not found")
    student = await Student.aget_or_404(id=student_id)
    if not student.private_image:
        raise HTTPException(404, "Not found")
    return app.private_file(student.private_image, inline=True)`,
        note: "inline=True displays supported raster images in the browser. inline=False (the default) sends a download attachment. Non-image files are sent as attachments even with inline=True. Add private_image = model.ImageField(upload_to='profiles', nullable=True) to Student and migrate. Configure login to create the session with the matching user_id. app.private_file checks the path but does not authenticate or authorize the caller itself.",
      },
    ],
  },
  {
    id: "models",
    group: "Data layer",
    title: "Models and fields",
    eyebrow: "GUIDE 06 · ORM BASICS",
    summary: "Declare SQLAlchemy-backed tables with model.Model and typed fields, then evolve them through migrations.",
    readTime: "8 min",
    tags: ["model", "orm", "field", "foreign key", "many to many", "sqlite", "mysql", "postgres"],
    steps: [
      {
        title: "Import model helpers and define a model",
        body: "Import the model namespace, then subclass model.Model. Model.Model is the SQLAlchemy-backed base class: each subclass maps to a table named after the class in lowercase, and gets an integer id unless you declare another primary key. Fields such as model.StringField are column declarations.",
        code: `from lenapi import model\n\nclass Classroom(model.Model):\n    name = model.StringField(max_length=120, unique=True)\n\nclass Student(model.Model):\n    person_name = model.StringField(max_length=120, unique=True)\n    course = model.StringField(max_length=120)\n    classroom_id = model.ForeignKeyField(\n        "classroom.id", nullable=True, model=model.null\n    )`,
      },
      {
        title: "Choose appropriate field types",
        body: "LenAPI fields are organized into three groups. Most fields default to nullable=True and blank=True. null= is an alias for nullable=. BooleanField defaults to True. JSONField stores JSON-compatible values; use a factory such as default=dict for mutable defaults.",
        list: [
          "Basic fields — AutoField, IntegerField, PositiveIntegerField, BigIntegerField/BigIntField, PositiveBigIntegerField, StringField, TextField, EmailField, PhoneField, IPField, URLField, BooleanField, FloatField, DecimalField, JSONField/Json, UUIDField.",
          "Date, time and media fields — DateField, TimeField, DateTimeField, DurationField, ImageField, FileField, FileImageField.",
          "Relationship fields — ForeignKeyField, OneToOneField, OneToManyField, ManyToManyField.",
        ],
        code: `class ExamResult(model.Model):
    score = model.DecimalField(max_digits=6, decimal_places=2)
    details = model.Json(default=dict)
    is_published = model.BooleanField(default=False, nullable=False)`,
        note: "LenAPI validates values for EmailField, PhoneField, IPField, URLField, UUIDField, and positive integer fields when a model is saved. Keep Pydantic request schemas as the API boundary: they validate and document request input before database logic runs.",
      },
      {
        title: "Validate model values and customize errors",
        body: "Email, phone, IP, URL, UUID, and nonnegative integer fields are validated when save() or asave() is called. A validation failure raises HTTP 422. PhoneField accepts international numbers beginning with + or local numbers beginning with 0. IPField accepts IPv4 and IPv6. Customize validation messages with error_messages; unique is available for unique columns.",
        code: `class Customer(model.Model):
    email = model.EmailField(
        unique=True,
        error_messages={
            "email": "This is not an email",
            "unique": "An account already uses this email",
        },
    )
    phone = model.PhoneField(max_length=18)
    ip_address = model.IPField()
    website = model.URLField()
    age = model.PositiveIntegerField(nullable=False)
    public_id = model.UUIDField()

# Invalid values raise HTTPException(422, ...).
# Positive* fields also have a database CHECK constraint, protecting direct SQL writes.`,
      },
      {
        title: "Restrict phone country codes",
        body: "Without countries, PhoneField accepts international numbers from all country codes and supported local numbers beginning with 0. Set countries to restrict international calling codes. With an allowlist, numbers must include the + country code because local numbers do not identify their country.",
        code: `from lenapi import model

class Customer(model.Model):
    any_country_phone = model.PhoneField()
    phone = model.PhoneField(
        countries=["+234", "+233"],
        nullable=False,
        error_messages={"phone": "Use a Nigerian or Ghanaian calling code"},
    )

# any_country_phone accepts +447911123456 and 08099999999.
# phone accepts +2348099448550 and +233241234567.
# phone rejects +447911123456 and 08099999999.`,
        note: "Country codes can be shared by multiple countries. The allowlist checks the calling-code prefix and number format, not the subscriber's location.",
      },
      {
        title: "Use date, time, and duration fields",
        body: "DateField, TimeField, and DateTimeField default to the current UTC date/time when no explicit default is supplied. Set auto_add_now=False to opt out. DurationField stores a fixed datetime.timedelta; calendar months and years need calendar-aware date arithmetic.",
        code: `from lenapi import model

class Subscription(model.Model):
    started_at = model.DateTimeField()
    started_on = model.DateField()
    reminder_at = model.TimeField()
    trial_length = model.DurationField(weeks=1)`,
      },
      {
        title: "Declare unique fields",
        body: "Set unique=True on a field when the database must reject duplicate values. LenAPI assigns a stable constraint name automatically.",
        code: `from lenapi import model

class Student(model.Model):
    username = model.StringField(max_length=120, unique=True)
    person_name = model.StringField(max_length=120)`,
        note: "For an explicitly named SQL constraint, use model.UniqueConstraint in __table_args__ and omit unique=True on that field. Explicit names are optional.",
      },
      {
        title: "Name database constraints and relationships",
        body: "Constraint names are optional. LenAPI generates stable names for unique and foreign-key constraints. Use constraint_name on ForeignKeyField to choose the database constraint name, or __table_args__ with UniqueConstraint for a named unique constraint. relation_name names the forward attribute (enrollment.student). related_name names the reverse collection (student.enrollments). These names do not change the database constraint name.",
        code: `class Student(model.Model):
    # No explicit constraint name is needed here.
    phone = model.PhoneField(max_length=32, nullable=False, unique=True)

# To choose the exact unique-constraint name instead:
class StudentWithNamedPhone(model.Model):
    phone = model.PhoneField(max_length=32, nullable=False)
    __table_args__ = (
        model.UniqueConstraint("phone", name="uq_student_phone"),
    )

class Enrollment(model.Model):
    student_id = model.ForeignKeyField(
        "student.id",
        relation_name="student",
        related_name="enrollments",
        # Optional: set this only when you want an exact foreign-key name.
        constraint_name="fk_enrollment_student_id_student",
    )`,
      },
      {
        title: "Reference a foreign key by class or string",
        body: "Pass a model class when it is already defined. Pass a table.column string when the target is declared later or imported separately. Both declare a foreign key. relation_name names the forward attribute and related_name names the reverse collection.",
        code: `from lenapi import model

class Student(model.Model):
    name = model.StringField(max_length=120)

# Class reference
class Enrollment(model.Model):
    student_id = model.ForeignKeyField(
        Student,
        relation_name="student",
        related_name="enrollments",
        model=model.PROTECT,
    )

# String reference
class Application(model.Model):
    student_id = model.ForeignKeyField(
        "student.id",
        relation_name="student",
        related_name="applications",
        model=model.PROTECT,
    )`,
        note: "Student identifies the Python model and its primary key. The string student.id identifies the target table and column. Use constraint_name separately if you need a specific database constraint name.",
      },
      {
        title: "Set delete behavior on foreign keys",
        body: "Choose one policy for related records: cascade deletes children, null keeps children with a NULL foreign key, and protected blocks deletion while a child refers to the row.",
        code: `class Verification(model.Model):\n    user_id = model.ForeignKeyField("user.id", model=model.cascade.delete)\n\nclass AuditLog(model.Model):\n    user_id = model.ForeignKeyField(\n        "user.id", nullable=True, model=model.null\n    )\n\nclass Invoice(model.Model):\n    user_id = model.ForeignKeyField("user.id", model=model.protected)`,
      },
      {
        title: "Define one-to-one and one-to-many relationships",
        body: "OneToOneField places a unique foreign key on the dependent model, so each learner has at most one profile. For one-to-many, the child declares a ForeignKeyField and the parent declares OneToManyField(child_model, foreign_key='child_fk_field') to expose the collection. This example uses string references so the models can refer to classes declared later.",
        code: `class Classroom(model.Model):
    name = model.StringField(max_length=120)
    learners = model.OneToManyField("Learner", foreign_key="classroom_id")

class Learner(model.Model):
    classroom_id = model.ForeignKeyField(
        "classroom.id", nullable=True, model=model.null
    )

class LearnerProfile(model.Model):
    learner_id = model.OneToOneField(
        "learner.id", nullable=False, model=model.CASCADE
    )
    biography = model.TextField(default="")`,
        note: "OneToOneField creates a unique constraint automatically. The foreign key uses SET NULL here, so classroom_id must be nullable. Run python lenora.py migration after changing these models.",
      },
      {
        title: "Use model classes for relationship references",
        body: "When the target class is already defined, pass the class directly. OneToManyField accepts the child class or its class name. ForeignKeyField and OneToOneField accept a class or a table.column string. Define the child first here so Classroom can reference Learner directly.",
        code: `from lenapi import model

class Learner(model.Model):
    classroom_id = model.ForeignKeyField(
        "classroom.id", nullable=True, model=model.SET_NULL
    )

class Classroom(model.Model):
    name = model.StringField(max_length=120)
    learners = model.OneToManyField(
        Learner, foreign_key="classroom_id"
    )

class LearnerProfile(model.Model):
    learner_id = model.OneToOneField(
        Learner, nullable=False, model=model.CASCADE
    )
    biography = model.TextField(default="")`,
        note: "Use strings for forward references or to avoid circular imports. Use classes when available for clearer references. foreign_key names the child field, such as classroom_id. Choose one declaration per relationship and run python lenora.py migration after changes.",
      },
      {
        title: "Connect many-to-many models",
        body: "ManyToManyField creates an association table included in Alembic migrations. Declare the related model by class or name.",
        code: `from lenapi import model

class Course(model.Model):
    name = model.StringField(max_length=120)

class Teacher(model.Model):
    name = model.StringField(max_length=120)
    courses = model.ManyToManyField("Course")`,
      },
    ],
  },
  {
    id: "migrations",
    group: "Data layer",
    title: "Migrations and database setup",
    eyebrow: "GUIDE 07 · SCHEMA CHANGES",
    summary: "Choose one database backend, detect model changes, and safely apply migration revisions.",
    readTime: "6 min",
    tags: ["database", "migrate", "migration", "sqlite", "mysql", "postgresql", "mongodb"],
    steps: [
      {
        title: "Choose one database and set its URL",
        body: "DATABASE_TYPE selects one active backend and DATABASE_URL connects to it for model operations and migrations. Leave the default SQLite setup for local development; choose MySQL, PostgreSQL, or MongoDB by changing both settings. Do not put a second database URL in a separate async setting: ACTIVATE_ASYNC enables async access to the same configured database. Keep real production credentials private and URL-encode reserved characters in passwords.",
        code: `# settings.py — choose ONE pair\n# SQLite (default; relative path)\nDATABASE_TYPE = "sqlite"\nDATABASE_URL = "sqlite:///lenapi.db"\n\n# MySQL (install: python -m pip install 'lenapi[mysql]')\n# DATABASE_TYPE = "mysql"\n# DATABASE_URL = "mysql://user:password@localhost:3306/app_db"\n\n# PostgreSQL (install: python -m pip install 'lenapi[postgres]')\n# DATABASE_TYPE = "postgresql"\n# DATABASE_URL = "postgresql://user:password@localhost:5432/app_db"\n\n# MongoDB (install: python -m pip install 'lenapi[mongodb]')\n# DATABASE_TYPE = "mongodb"\n# DATABASE_URL = "mongodb://user:password@localhost:27017/app_db"\n\nACTIVATE_ASYNC = False`,
        note: "When async access is enabled, SQLite uses aiosqlite; MySQL and PostgreSQL also need the async driver extras: lenapi[async-mysql] or lenapi[async-postgres]. MongoDB uses its separate sync/async document API. Relational driver URLs may omit an explicit driver; LenAPI selects its supported driver for the chosen backend.",
      },
      {
        title: "Declare models in the app",
        body: "Put app models in app/models.py and import them from main.py so migration discovery loads them before Alembic compares metadata.",
        code: `# app/models.py\nfrom lenapi import model\n\nclass Student(model.Model):\n    person_name = model.StringField(max_length=120, unique=True)\n    course = model.StringField(max_length=120)`,
      },
      {
        title: "Know when to use migration or migrate",
        body: "migration compares imported model metadata with the database, creates a new Alembic revision when there is a schema change, then applies pending revisions. If there is no model change, it skips the upgrade. migrate never generates a revision: it applies only migration files already present locally. Use migration during development after changing models; commit the generated revision, then use migrate in deployment/release steps to apply the reviewed revision.",
        code: `# Development: detect model changes, generate a revision, and apply it\npython lenora.py migration\n\n# Deployment: apply checked-in pending revisions only\npython lenora.py migrate`,
        note: "Import app model modules before running either command so Alembic compares the complete application metadata. Optional revision label: python lenora.py migration --message 'add student phone'.",
      },
      {
        title: "Positive fields and interrupted MySQL migrations",
        body: "PositiveIntegerField and PositiveBigIntegerField generate one named database CHECK constraint each. LenAPI prevents Alembic's metadata-copy step from duplicating those constraints, which MySQL rejects as a duplicate constraint name. If a revision generated by an older framework version contains repeated identical sa.CheckConstraint(...) entries, fix or regenerate that unapplied revision before applying it. MySQL DDL is not transactional: a failed migration can leave earlier project tables behind without recording a revision. Inspect showmigrations and the tables in the current project namespace before retrying. For disposable data, delete_migrations can reset this project's objects and local revisions after you confirm; preserve needed data by reconciling the partial schema instead.",
        code: `# Inspect local revision files and applied database state
python lenora.py showmigrations

# Only when this project's data can be discarded; prompts for confirmation
python lenora.py delete_migrations
python lenora.py migration`,
        note: "Do not assume a failed MySQL migration rolled back earlier CREATE TABLE statements. delete_migrations is destructive within the current project's namespace; other project namespaces remain untouched.",
      },
      {
        title: "Inspect migration history",
        body: "showmigrations lists local revision files, marks which revisions are applied, and reports missing revision files referenced by the database or by another revision. Use it before repair and when a migration target is not up to date. With MongoDB it explains that Alembic revisions do not apply.",
        code: `python lenora.py showmigrations`,
      },
      {
        title: "Repair a missing revision reference",
        body: "repair-migrations is for broken or missing Alembic history, not for applying model changes. It compares the live SQL schema with current model metadata and only stamps migration history when they match; it preserves tables and data. If schemas differ, it refuses. Restore the missing revision file or reconcile the live schema first. MongoDB does not support this command.",
        code: `python lenora.py showmigrations\npython lenora.py repair-migrations\npython lenora.py showmigrations`,
        note: "For an empty database with no revisions, use migration to create the initial revision instead. Do not use repair as a shortcut to ignore unapplied schema changes.",
      },
      {
        title: "Reset migration state only when intended",
        body: "clear_migrations removes local revision files and this project's Alembic version state only when this project has no application tables. delete_migrations is a confirmed destructive reset: it drops tables and views in this project's SQL namespace, or collections in this project's MongoDB namespace, and deletes local revision files. Other project namespaces are untouched. It removes this project's application data too; back up first and use it only when you intend to start from a clean project database.",
        code: `# Limited to an empty SQL database\npython lenora.py clear_migrations\n\n# Full destructive reset; prompts for y/n confirmation\npython lenora.py delete_migrations\n\n# Then create and apply a fresh initial revision\npython lenora.py migration`,
        note: "MongoDB has no Alembic history: showmigrations reports that fact, migration/migrate initialize missing collections, repair-migrations and clear_migrations are SQL-only, and delete_migrations drops this project's namespaced collections after confirmation.",
      },
      {
        title: "Install a backend driver",
        body: "SQLite ships with the default package. MySQL and PostgreSQL use SQLAlchemy relational models and Alembic migrations. MongoDB uses the separate MongoDocument API; migration initializes collections but does not generate revisions for document field changes.",
        code: `python -m pip install 'lenapi[mysql]'\npython -m pip install 'lenapi[postgres]'\npython -m pip install 'lenapi[mongodb]'\n\n# Optional async drivers\npython -m pip install 'lenapi[async-mysql]'\npython -m pip install 'lenapi[async-postgres]'`,
      },
    ],
  },
  {
    "id": "queries",
    "group": "Data layer",
    "title": "Query 1 · The basics",
    "eyebrow": "MODEL QUERIES · 01",
    "summary": "Create, retrieve, update and delete model records.",
    "readTime": "5 min",
    "tags": [
      "query",
      "the basics"
    ],
    "steps": [
      {
        "title": "Create and update",
        "body": "Create returns a saved instance. Change its fields and save it.",
        "code": `# Sync
student = Student.create(name="Ada")
student.name = "Ada Lovelace"
student.save()

# Async
student = await Student.acreate(name="Ada")
student.name = "Ada Lovelace"
await student.asave()`
      },
      {
        "title": "Get one or all",
        "body": "A single lookup returns None when missing. The 404 helpers raise an HTTP 404.",
        "code": `student = Student.get(id=1).get()
student = Student.get_or_404(id=1)
students = Student.get.all(limit=20)

student = await Student.aget(id=1)
student = await Student.aget_or_404(id=1)
students = await Student.aget.all(limit=20)`
      },
      {
        "title": "Check and delete",
        "body": "Use a single lookup or filtered query for deletion.",
        "code": `exists = Student.get(id=1).exists()
exists = await Student.aget(id=1).exists()

Student.get(id=1).delete()
await Student.afilter(id=1).delete()`,
        "note": "Model.all().delete() drops the table. Use a filtered query to delete rows."
      },
      {
        "title": "Create or update",
        "body": "Lookup fields identify the record. Defaults supply the values to create or update.",
        "code": `student, created = Student.get_or_create(
    name="Ada", defaults={"email": "ada@example.com"}
)
student, created = await Student.aget_or_create(
    name="Ada", defaults={"email": "ada@example.com"}
)`
      }
      ,{
        "title": "Update or delete with a 404",
        "body": "These helpers raise 404 if the lookup does not match. create_update() creates a missing record or applies defaults to an existing record.",
        "code": `student = Student.update_or_404(defaults={"name": "Ada"}, id=1)
student = await Student.aupdate_or_404(defaults={"name": "Ada"}, id=1)

Student.delete_or_404(id=1)
await Student.adelete_or_404(id=1)

student = Student.create_update(email="ada@example.com", defaults={"name": "Ada"})
student = await Student.acreate_update(email="ada@example.com", defaults={"name": "Ada"})`
      }
    ]
  },
  {
    id: "query-filters",
    group: "Data layer",
    title: "Query 2 · Filters",
    eyebrow: "MODEL QUERIES · 02",
    summary: "Filter records, select fields and sort results in sync and async queries.",
    readTime: "10 min",
    tags: ["query", "filters", "values", "ascending", "descending", "order", "async"],
    steps: [
      {
        title: "Example model",
        body: "The examples use these fields. Import Student from your app.models in a configured LenAPI project.",
        code: `from lenapi import model

class Student(model.Model):
    name = model.StringField(max_length=120)
    email = model.EmailField(nullable=True)
    age = model.IntegerField()
    course = model.StringField(max_length=120)
    is_active = model.BooleanField(default=True)`,
      },
      {
        title: "Exact matches and multiple conditions",
        body: "Keyword conditions are combined with AND. An unadorned field uses equality.",
        code: `# Sync
students = Student.filter(course="Python").all()
students = Student.filter(course="Python", is_active=True).all()

# Async
students = await Student.afilter(course="Python", is_active=True).all()`,
      },
      {
        title: "Compare numbers",
        body: "Use comparison suffixes on a field name.",
        code: `adults = Student.filter(age__gte=18).all()
younger = Student.filter(age__lt=18).all()
range_rows = Student.filter(age__gte=18, age__lte=30).all()
different = Student.filter(age__ne=20, age__gt=18).all()

adults = await Student.afilter(age__gte=18).all()`,
      },
      {
        title: "Match text",
        body: "Text lookups require a string field. The i variants ignore case according to the database's comparison rules.",
        code: `exact = Student.filter(name__exact="Ada").all()
same = Student.filter(name__iexact="ada").all()
contains = Student.filter(name__contains="da").all()
contains_ci = Student.filter(name__icontains="ada").all()
starts = Student.filter(name__startswith="Ad").all()
starts_ci = Student.filter(name__istartswith="ad").all()
ends = Student.filter(email__endswith=".com").all()
ends_ci = Student.filter(email__iendswith=".com").all()

rows = await Student.afilter(name__icontains="ada").all()`,
      },
      {
        title: "Membership and nulls",
        body: "Use a list, tuple or set for membership. isnull expects a boolean.",
        code: `included = Student.filter(course__in=["Python", "Django"]).all()
excluded = Student.filter(course__notin=["Java"]).all()
missing = Student.filter(email__isnull=True).all()
present = Student.filter(email__isnull=False).all()

rows = await Student.afilter(course__in=["Python", "Django"]).all()`,
      },
      {
        title: "Select fields with values()",
        body: "A single selected field returns scalar values. Multiple fields return dictionaries. Without values(), all() returns model instances.",
        code: `names = Student.filter(is_active=True).values("name").all()
# Example: ["Ada", "Grace"]

rows = Student.filter(is_active=True).values("name", "email").all()
# Example: [{"name": "Ada", "email": "ada@example.com"}]

all_fields = Student.filter(course="Python").values().all()

rows = await Student.afilter(is_active=True).values("name", "email").all()`,
      },
      {
        title: "Ascending order",
        body: "Use order(\"field\") for ascending order. The default direction is ascending.",
        code: `students = Student.filter(course="Python").order("name").all()
youngest_first = Student.filter(is_active=True).order("age").all()

students = await Student.afilter(course="Python").order("name").all()`,
      },
      {
        title: "Descending order",
        body: "Prefix the field with a minus sign to sort descending.",
        code: `students = Student.filter(course="Python").order("-name").all()
oldest_first = Student.filter(is_active=True).order("-age").all()

students = await Student.afilter(course="Python").order("-age").all()`,
      },
      {
        title: "Combine sorting, selection and filters",
        body: "Chain order() calls for multiple sort keys. Add a unique field such as id as a tie-breaker for stable pagination.",
        code: `rows = (
    Student.filter(is_active=True, age__gte=18)
    .values("id", "name", "age")
    .order("-age")
    .order("id")
    .all(limit=20, offset=0)
)

rows = await (
    Student.afilter(is_active=True, age__gte=18)
    .values("id", "name", "age")
    .order("-age")
    .order("id")
    .all(limit=20, offset=0)
)`,
      },
      {
        title: "First match, existence and counts",
        body: "Execute a query with first(), exists() or count() when you need a single result, a boolean or a count.",
        code: `student = Student.filter(course="Python").order("id").first()
exists = Student.filter(course="Python").exists()
count = Student.filter(course="Python").count()

student = await Student.afilter(course="Python").order("id").first()
exists = await Student.afilter(course="Python").exists()
count = await Student.afilter(course="Python").count()`,
      }
    ],
  },
  {
    "id": "query-foreign-keys",
    "group": "Data layer",
    "title": "Query 3 · Foreign keys",
    "eyebrow": "MODEL QUERIES · 03",
    "summary": "Read, change and batch-load foreign-key relationships.",
    "readTime": "5 min",
    "tags": [
      "query",
      "foreign keys"
    ],
    "steps": [
      {
        "title": "Declare a foreign key",
        "body": "The child stores the parent ID. An optional relation_name provides a readable name for special().",
        "code": `class Student(model.Model):
    name = model.StringField(max_length=120)
    course_id = model.ForeignKeyField(
        Course, relation_name="course", model=model.PROTECT
    )`
      },
      {
        "title": "Change the parent",
        "body": "Assign the new parent's ID and save the child.",
        "code": `student = Student.get_or_404(id=1)
course = Course.get_or_404(id=2)
student.course_id = course.id
student.save()

student = await Student.aget_or_404(id=1)
course = await Course.aget_or_404(id=2)
student.course_id = course.id
await student.asave()`
      },
      {
        "title": "Load related courses",
        "body": "special() resolves the foreign key. Without relation_name, use course_id in the loader and access the resolved object as course_id.",
        "code": `student = Student.get(id=1).special("course")
if student and student.course:
    print(student.course.title)

students = Student.filter(course_id=2).special("course").all()
students = Student.get.all().special("course")

student = await Student.aget(id=1).aspecial("course")
students = await Student.afilter(course_id=2).special("course").all()
students = await Student.aget.all()
students = await students.aspecial("course")`
      }
    ]
  },
  {
    "id": "query-many-to-many",
    "group": "Data layer",
    "title": "Query 4 · Many-to-many",
    "eyebrow": "MODEL QUERIES · 04",
    "summary": "Add, remove and replace collection members.",
    "readTime": "5 min",
    "tags": [
      "query",
      "many-to-many"
    ],
    "steps": [
      {
        "title": "Declare a collection",
        "body": "The association table is managed by LenAPI migrations.",
        "code": `class Course(model.Model):
    instructors = model.ManyToManyField(Instructor, related_name="courses")`
      },
      {
        "title": "Modify a collection",
        "body": "Load the collection before changing it. The many-to-many collection is set-like.",
        "code": `course = Course.get(id=1).get()
course = Course.filter(id=course.id).many("instructors").all()[0]
instructor = Instructor.get_or_404(id=2)
course.instructors.add(instructor)
course.save()

course.instructors.discard(instructor)
course.save()

course.instructors = {instructor}  # replace all
course.save()

course.instructors.clear()  # remove all links
course.save()`
      },
      {
        "title": "Async replacement and loading",
        "body": "Use many() on a query or amany() on retrieved async results. Reload after saving before editing the collection again.",
        "code": `courses = await Course.afilter(id=1).many("instructors").all()
course = courses[0]
instructor = await Instructor.aget_or_404(id=2)
course.instructors = {instructor}
await course.asave()

# Reload before another change
course = (await Course.afilter(id=1).many("instructors").all())[0]
course.instructors.discard(instructor)
await course.asave()

courses = await Course.aget.all()
courses = await courses.amany("instructors")`,
        "note": "Removing a link does not delete the instructor. Assigning an unloaded collection in async code can trigger MissingGreenlet."
      }
    ]
  },
  {
    "id": "query-one-to-many",
    "group": "Data layer",
    "title": "Query 5 · One-to-many",
    "eyebrow": "MODEL QUERIES · 05",
    "summary": "Load children and move them between parents.",
    "readTime": "5 min",
    "tags": [
      "query",
      "one-to-many"
    ],
    "steps": [
      {
        "title": "Declare both sides",
        "body": "The foreign key lives on the child. OneToManyField exposes the reverse collection on the parent.",
        "code": `class Course(model.Model):
    students = model.OneToManyField("Student", foreign_key="course_id")

class Student(model.Model):
    course_id = model.ForeignKeyField(Course, nullable=True)`
      },
      {
        "title": "Load children",
        "body": "Use batch() for parent collections and abatch() for an already fetched async result.",
        "code": `courses = Course.filter(id=1).batch("students").all()
for student in courses[0].students:
    print(student.name)

courses = await Course.afilter(id=1).batch("students").all()
courses = await Course.aget.all()
courses = await courses.abatch("students")`
      },
      {
        "title": "Move or detach a student",
        "body": "Update the child's foreign key. Detaching requires a nullable field.",
        "code": `student = Student.get_or_404(id=1)
student.course_id = 2
student.save()

student = await Student.aget_or_404(id=1)
student.course_id = None
await student.asave()`
      },
      {
      "title": "Move a child through a loaded collection",
      "body": "Load the destination collection first in async code. Appending the child changes its foreign key when the parent is saved.",
      "code": `course = Course.filter(id=2).batch("students").all()[0]
student = Student.get_or_404(id=1)
course.students.append(student)
course.save()

course = (await Course.afilter(id=2).batch("students").all())[0]
student = await Student.aget_or_404(id=1)
course.students.append(student)
await course.asave()`
      }
    ]
  },
  {
    "id": "query-one-to-one",
    "group": "Data layer",
    "title": "Query 6 · One-to-one",
    "eyebrow": "MODEL QUERIES · 06",
    "summary": "Create and change a unique related record.",
    "readTime": "5 min",
    "tags": [
      "query",
      "one-to-one"
    ],
    "steps": [
      {
        "title": "Declare a profile",
        "body": "OneToOneField enforces uniqueness on the foreign key.",
        "code": `class StudentProfile(model.Model):
    student_id = model.OneToOneField(
        Student, relation_name="student", model=model.CASCADE
    )
    biography = model.TextField(default="")`
      },
      {
        "title": "Create, load and reassign",
        "body": "A student can have at most one profile. Check the new student's existing profile before reassignment.",
        "code": `profile = StudentProfile.create(student_id=1, biography="Developer")
profile = StudentProfile.get(id=profile.id).special("student")
print(profile.student.name)

profile = await StudentProfile.aget_or_404(id=1)
profile.student_id = 2
await profile.asave()

profiles = await StudentProfile.afilter().special("student").all()`
      }
    ]
  },
  {
    "id": "query-search",
    "group": "Data layer",
    "title": "Query 7 · Search",
    "eyebrow": "MODEL QUERIES · 07",
    "summary": "Search text across model fields and paginate matching results.",
    "readTime": "7 min",
    "tags": [
      "query",
      "search"
    ],
    "steps": [
      {
        "title": "Search all or any field",
        "body": "search() combines field terms. search_any() matches a term across any listed field.",
        "code": `rows = Student.search(name="ada", email="example").all()
rows = Student.search_any("ada", "name", "email").all()
rows = await Student.asearch_any("ada", "name", "email").all()`
      },
      {
        title: "Paginate search results",
        body: "Pass limit and offset to all(). The total count reflects matching records. Order by a stable field so results stay consistent between pages.",
        code: `# Sync
page = Student.search_any("ada", "name", "email").order("id").all(
    limit=20, offset=0
)
print(page.pagination)

# Next page
next_page = Student.search_any("ada", "name", "email").order("id").all(
    limit=20, offset=20
)`
      },
      {
        title: "Async search with pagination",
        body: "Await all() after building the search. Use next_offset and previous_offset from the pagination metadata to navigate.",
        code: `page = await Student.asearch_any("ada", "name", "email").order("id").all(
    limit=20, offset=0
)
metadata = page.pagination
next_offset = metadata["next_offset"]
previous_offset = metadata["previous_offset"]

if next_offset is not None:
    next_page = await Student.asearch_any(
        "ada", "name", "email"
    ).order("id").all(limit=20, offset=next_offset)`
      },
      {
        title: "Return a paginated search endpoint",
        body: "Accept the search term, limit and offset as query parameters. Return the matching records and pagination metadata.",
        code: `@app.get("/students/search")
async def search_students(q: str, limit: int = 20, offset: int = 0):
    page = await Student.asearch_any(q, "name", "email").order("id").all(
        limit=limit, offset=offset
    )
    return {
        "results": [{"id": row.id, "name": row.name, "email": row.email}
                    for row in page],
        "pagination": page.pagination,
    }`

      },
      {
        title: "Search specific fields",
        body: "Use search() to require each supplied field term to match. Pagination works the same way.",
        code: `page = Student.search(name="ada", course="Python").order("id").all(
    limit=10, offset=0
)
page = await Student.asearch(name="ada", course="Python").order("id").all(
    limit=10, offset=10
)`
      }
    ]
  },
  {
    "id": "query-pagination",
    "group": "Data layer",
    "title": "Query 8 · Pagination",
    "eyebrow": "MODEL QUERIES · 08",
    "summary": "Limit results and return page metadata.",
    "readTime": "5 min",
    "tags": [
      "query",
      "pagination"
    ],
    "steps": [
      {
        title: "Paginate all records",
        body: "Use get().all() or get.all() to paginate the full model. Both return a list-like page with pagination metadata when limit or offset is supplied.",
        code: `# Sync
page = Student.get().order("id").all(limit=20, offset=0)

# Equivalent shortcut
page = Student.get.all(limit=20, offset=0)

print(page.pagination)
if page.pagination["has_next"]:
    next_page = Student.get.all(
        limit=20, offset=page.pagination["next_offset"]
    )`
      },
      {
        title: "Async pagination for all records",
        body: "Await all() on the async manager or query. Order by a stable field when navigating pages.",
        code: `page = await Student.aget().order("id").all(limit=20, offset=0)

# Equivalent shortcut
page = await Student.aget.all(limit=20, offset=0)

previous_offset = page.pagination["previous_offset"]
next_offset = page.pagination["next_offset"]`
      },
      {
        "title": "Paginate results",
        "body": "Pass limit and offset to all(). The result includes pagination metadata.",
        "code": `page = Student.filter(is_active=True).order("id").all(limit=20, offset=0)
print(page.pagination["next_offset"], page.pagination["previous_offset"])

# Async
page = await Student.afilter(is_active=True).order("id").all(limit=20, offset=20)
# In a route, return the page and its metadata
return {"results": page, "pagination": page.pagination}`
      }
    ]
  },
  {
    id: "query-aggregation",
    group: "Data layer",
    title: "Query 9 · Aggregation",
    eyebrow: "MODEL QUERIES · 09",
    summary: "Count, sum and summarize records with sync and async queries.",
    readTime: "8 min",
    tags: ["query", "aggregation", "Count", "Sum", "Avg", "Min", "Max", "StdDev", "Variance"],
    steps: [
      {
        title: "Available aggregation functions",
        body: "LenAPI supports seven aggregation functions through model.",
        list: [
          "Count() counts rows; Count(\"field\") counts non-null values.",
          "Sum(\"field\") adds numeric values.",
          "Avg(\"field\") calculates the average.",
          "Min(\"field\") returns the smallest value.",
          "Max(\"field\") returns the largest value.",
          "StdDev(\"field\") returns the population standard deviation.",
          "Variance(\"field\") returns the population variance."
        ],
        note: "StdDev and Variance require numeric fields and ignore null values. An empty result returns None. SQLite uses floating-point arithmetic, which may lose precision for closely spaced large values."
      },
      {
        title: "Count records",
        body: "Count the full model or count only rows matching a filter.",
        code: `from lenapi import model

total = Student.count()
active = Student.filter(is_active=True).count()
total_async = await Student.acount()
active_async = await Student.afilter(is_active=True).count()`
      },
      {
        title: "Sum and average",
        body: "Name each result using a keyword argument to aggregate().",
        code: `summary = Purchase.filter(status="paid").aggregate(
    total=model.Sum("amount"),
    average=model.Avg("amount"),
    purchases=model.Count(),
)

summary = await Purchase.afilter(status="paid").aggregate(
    total=model.Sum("amount"),
    average=model.Avg("amount"),
    purchases=model.Count(),
)
print(summary["total"], summary["average"])`
      },
      {
        title: "Minimum and maximum",
        body: "Find the smallest and largest values among matching rows.",
        code: `range_data = Product.filter(is_active=True).aggregate(
    lowest=model.Min("price"),
    highest=model.Max("price"),
)

range_data = await Product.afilter(is_active=True).aggregate(
    lowest=model.Min("price"),
    highest=model.Max("price"),
)`
      },
      {
        title: "Standard deviation and variance",
        body: "Use population statistics to measure the spread of numeric values. Both functions work with filtered, grouped and async queries.",
        code: `from lenapi import model

stats = ExamResult.filter(course_id=1).aggregate(
    average=model.Avg("score"),
    deviation=model.StdDev("score"),
    variance=model.Variance("score"),
)

stats = await ExamResult.afilter(course_id=1).aggregate(
    deviation=model.StdDev("score"),
    variance=model.Variance("score"),
)

by_course = await ExamResult.afilter().aggregate(
    group_by="course_id",
    deviation=model.StdDev("score"),
    variance=model.Variance("score"),
)`
      },
      {
        title: "Group results",
        body: "Use group_by to return one dictionary per group.",
        code: `groups = Purchase.filter(status="paid").aggregate(
    group_by="user_id",
    total=model.Sum("amount"),
    purchases=model.Count(),
)

groups = await Purchase.afilter(status="paid").aggregate(
    group_by="user_id",
    total=model.Sum("amount"),
    purchases=model.Count(),
)`
      },
      {
        title: "One aggregation at a time",
        body: "Each named result is returned in a dictionary.",
        code: `from lenapi import model

count = await Purchase.afilter(status="paid").aggregate(total=model.Count())
total = await Purchase.afilter(status="paid").aggregate(total=model.Sum("amount"))
average = await Purchase.afilter(status="paid").aggregate(average=model.Avg("amount"))
minimum = await Purchase.afilter(status="paid").aggregate(minimum=model.Min("amount"))
maximum = await Purchase.afilter(status="paid").aggregate(maximum=model.Max("amount"))
deviation = await Purchase.afilter(status="paid").aggregate(deviation=model.StdDev("amount"))
variance = await Purchase.afilter(status="paid").aggregate(variance=model.Variance("amount"))`
      },
      {
        title: "Multiple aggregations",
        body: "Calculate several statistics in one query. The synchronous version uses filter().",
        code: `result = await Purchase.afilter(status="paid").aggregate(
    total_purchases=model.Count(),
    total_amount=model.Sum("amount"),
    average_amount=model.Avg("amount"),
    minimum_amount=model.Min("amount"),
    maximum_amount=model.Max("amount"),
    deviation=model.StdDev("amount"),
    variance=model.Variance("amount"),
)

result = Purchase.filter(status="paid").aggregate(
    total_purchases=model.Count(),
    total_amount=model.Sum("amount"),
    average_amount=model.Avg("amount"),
    minimum_amount=model.Min("amount"),
    maximum_amount=model.Max("amount"),
    deviation=model.StdDev("amount"),
    variance=model.Variance("amount"),
)`
      },
      {
        title: "Group by multiple fields",
        body: "Pass a list of field names to group by more than one field.",
        code: `groups = await Purchase.afilter(status="paid").aggregate(
    group_by=["user_id", "currency"],
    total_amount=model.Sum("amount"),
    total_purchases=model.Count(),
)

for group in groups:
    print(group["user_id"], group["currency"], group["total_amount"])`
      },
      {
        title: "Aggregate all records",
        body: "Call aggregate() or aaggregate() on the model to include every row.",
        code: `result = Purchase.aggregate(
    total_amount=model.Sum("amount"),
    total_purchases=model.Count(),
)

result = await Purchase.aaggregate(
    total_amount=model.Sum("amount"),
    total_purchases=model.Count(),
)`
      },
      {
        title: "Aggregate different fields",
        body: "Named aggregates can reference different numeric fields in the same query.",
        code: `result = await Student.afilter(is_active=True).aggregate(
    total_students=model.Count(),
    average_age=model.Avg("age"),
    youngest=model.Min("age"),
    oldest=model.Max("age"),
    age_deviation=model.StdDev("age"),
)`
      },
    ],
  },
  {
    id: "async",
    group: "Data layer",
    title: "Async endpoints and database access",
    eyebrow: "GUIDE 09 · ASYNC PYTHON",
    summary: "Use async handlers and SQLAlchemy AsyncSession with the same configured database URL.",
    readTime: "6 min",
    tags: ["async", "await", "database", "AsyncSession", "acreate", "aget", "asave"],
    steps: [
      {
        title: "Enable async access in settings",
        body: "ACTIVATE_ASYNC enables async database resources alongside the selected DATABASE_URL. Async SQLite is available by default; production drivers can be installed from their optional extras.",
        code: `# settings.py\nDATABASE_TYPE = "sqlite"\nDATABASE_URL = "sqlite:///lenapi.db"\nACTIVATE_ASYNC = True`,
      },
      {
        title: "Use AsyncSession in a route",
        body: "Annotate a handler parameter with SQLAlchemy AsyncSession. LenAPI opens and closes the request-scoped session for you.",
        code: `from sqlalchemy import select\nfrom sqlalchemy.ext.asyncio import AsyncSession\n\n@app.get("/students")\nasync def list_students(db: AsyncSession):\n    result = await db.scalars(select(Student))\n    return result.all()`,
      },
      {
        title: "Use async model helpers",
        body: "The asynchronous ORM helpers are prefixed with a: acreate, aget, afilter, asave, adelete, aaggregate, and acount. Await each database operation.",
        code: `student = await Student.acreate(person_name="Ada", course="Python")\nstudent = await Student.aget(id=student.id)\nstudent.course = "Databases"\nawait student.asave()\n\npage = await Student.afilter(course="Databases").all(limit=20)`,
      },
      {
        title: "Install the matching async driver",
        body: "Keep sync and async access on the same configured database backend; choose the required driver extra for MySQL or PostgreSQL.",
        code: `python -m pip install 'lenapi[mysql,async-mysql]'\n# PostgreSQL\npython -m pip install 'lenapi[postgres,async-postgres]'`,
        note: "An async route does not make blocking third-party I/O asynchronous. Use an async client or explicitly offload blocking work.",
      },
    ],
  },
  {
    id: "mongodb",
    group: "Data layer",
    title: "MongoDB CRUD (beta)",
    eyebrow: "DATABASE GUIDE · DOCUMENT CRUD",
    summary: "Configure MongoDB and create, read, update, and delete documents with LenAPI's separate MongoDocument API.",
    readTime: "8 min",
    tags: ["mongodb", "mongo", "non-relational", "nosql", "beta", "crud", "MongoDatabase", "MongoDocument", "PyMongo", "document", "collection", "async"],
    steps: [
      {
        title: "Understand the beta API and install its driver",
        body: "MongoDB is currently a beta backend. It uses MongoDocument and MongoDatabase, not SQL model.Model. SQL relationships, SQL query helpers, and Alembic schema revisions do not apply to MongoDB documents. Install LenAPI's MongoDB extra, which includes the official PyMongo driver.",
        code: `python -m pip install 'lenapi[mongodb]'`,
        note: "Use this guide to test document CRUD and provide feedback. MongoDB document fields are schema-flexible; changing a Python field does not run an Alembic migration.",
      },
      {
        title: "Select MongoDB in settings.py",
        body: "Choose MongoDB as the project's one active database and include the database name in the URI path. ACTIVATE_ASYNC controls whether LenAPI also creates the asynchronous MongoDB client. Store production credentials in your deployment secret manager or environment variables, not in committed source.",
        code: `# settings.py\nDATABASE_TYPE = "mongodb"\nDATABASE_URL = "mongodb://127.0.0.1:27017/school"\nACTIVATE_ASYNC = False  # Set True if routes will use async MongoDocument methods`,
        note: "For a managed MongoDB service, use its connection URI and URL-encode reserved characters in credentials. If the URI has no database path, configure MONGODB_DATABASE.",
      },
      {
        title: "Define and bind a MongoDocument",
        body: "A MongoDocument subclass is a Pydantic document model. Set collection_name to choose its collection; otherwise LenAPI uses the lower-case class name. Bind the class to the MongoDatabase created by LENAPI before serving requests. MongoDocument supplies an optional string id mapped to MongoDB's _id.",
        code: `# app/models.py\nfrom lenapi import MongoDocument\n\nclass Student(MongoDocument):\n    collection_name = "students"\n    name: str\n    course: str\n\n# main.py\nfrom lenapi import LENAPI\nfrom app.models import Student\n\napp = LENAPI()\nStudent.bind(app.mongodb)`,
      },
      {
        title: "Implement synchronous create, read, update, and delete routes",
        body: "Use Student.create() to validate and insert a document, Student.get() for one exact-match lookup, and Student.filter() for exact-match lists. Change fields on the returned document and call save() to update it; call delete() to remove it. MongoDB IDs are strings, so declare the path id as str.",
        code: `from pydantic import BaseModel\nfrom lenapi import HTTPException\nfrom app.models import Student\n\nclass StudentInput(BaseModel):\n    name: str\n    course: str\n\n@app.post("/students")\ndef create_student(data: StudentInput):\n    student = Student.create(**data.model_dump())\n    return student.model_dump(mode="json")\n\n@app.get("/students")\ndef list_students(course: str | None = None):\n    students = Student.filter(course=course) if course else Student.all()\n    return [student.model_dump(mode="json") for student in students]\n\n@app.get("/students/{student_id}")\ndef get_student(student_id: str):\n    student = Student.get(id=student_id)\n    if student is None:\n        raise HTTPException(404, "Student not found")\n    return student.model_dump(mode="json")\n\n@app.put("/students/{student_id}")\ndef update_student(student_id: str, data: StudentInput):\n    student = Student.get(id=student_id)\n    if student is None:\n        raise HTTPException(404, "Student not found")\n    student.name = data.name\n    student.course = data.course\n    student.save()\n    return student.model_dump(mode="json")\n\n@app.delete("/students/{student_id}")\ndef delete_student(student_id: str):\n    student = Student.get(id=student_id)\n    if student is None:\n        raise HTTPException(404, "Student not found")\n    student.delete()\n    return {"deleted": True, "id": student_id}`,
        note: "filter() and all() currently return the matching documents as a Python list; avoid loading an unbounded collection in a large production dataset. Use an index for fields queried frequently.",
      },
      {
        title: "Use the async document methods",
        body: "Set ACTIVATE_ASYNC = True before constructing LENAPI, then await MongoDocument's async methods. The method names are acreate, aget, afilter, aall, asave, and adelete. Do not call the synchronous variants from an async handler when you want non-blocking MongoDB I/O.",
        code: `# settings.py\nACTIVATE_ASYNC = True\n\n# Async routes\n@app.post("/async/students")\nasync def create_student_async(data: StudentInput):\n    student = await Student.acreate(**data.model_dump())\n    return student.model_dump(mode="json")\n\n@app.get("/async/students/{student_id}")\nasync def get_student_async(student_id: str):\n    student = await Student.aget(id=student_id)\n    if student is None:\n        raise HTTPException(404, "Student not found")\n    return student.model_dump(mode="json")\n\n@app.get("/async/students")\nasync def list_students_async(course: str | None = None):\n    students = await Student.afilter(course=course).all() if course is not None else await Student.aget.all()\n    return [student.model_dump(mode="json") for student in students]\n\n@app.put("/async/students/{student_id}")\nasync def update_student_async(student_id: str, data: StudentInput):\n    student = await Student.aget(id=student_id)\n    if student is None:\n        raise HTTPException(404, "Student not found")\n    student.name = data.name\n    student.course = data.course\n    await student.asave()\n    return student.model_dump(mode="json")\n\n@app.delete("/async/students/{student_id}")\nasync def delete_student_async(student_id: str):\n    student = await Student.aget(id=student_id)\n    if student is None:\n        raise HTTPException(404, "Student not found")\n    await student.adelete()\n    return {"deleted": True, "id": student_id}`,
      },
      {
        title: "Filter documents, add indexes, and know the limits",
        body: "MongoDocument.get() and filter() accept exact field-value matches, including id. Use count() for counts and ensure_index() for indexes. The current filter API does not expose SQL-style operators, relationship traversal, or paginated query results. MongoDB collections are created on first write; lenora.py migration or migrate can initialize imported document collections and framework state, but they do not generate Alembic revisions for field changes.",
        code: `# Exact match and count\nstudent = Student.get(course="Python")\npython_count = Student.count(course="Python")\n\n# Create a unique index once during setup\nStudent.ensure_index("email", unique=True)\n\n# Async equivalents\nstudent = await Student.aget(course="Python")\npython_count = await Student.acount(course="Python")\nawait Student.aensure_index("email", unique=True)\n\n# Initialize imported MongoDocument collections\npython lenora.py migration\npython lenora.py migrate`,
        note: "Switching DATABASE_TYPE from SQL to MongoDB does not copy or convert SQL tables and rows. Define and bind MongoDocument classes, then migrate data separately if needed. Review the beta status before choosing MongoDB for production.",
      },
    ],
  },
  {
    id: "authentication",
    group: "Security",
    title: "Authentication 1 · JWT",
    eyebrow: "AUTHENTICATION · JWT",
    summary: "Configure JWT, issue tokens and protect applications or routers.",
    readTime: "8 min",
    tags: ["authentication", "jwt"],
    steps: [
      {
        title: "Select the default authenticator in settings.py",
        body: "Choose one primary mode for app.authenticator. For quick development, LenAPI uses its built-in User model and its api_key column. You can instead pass your own user_model to authentication(); for custom API-key auth, explicitly provide api_key_field naming the model column that stores the key digest. Configuring authentication provides an authenticator. Attach it to routes, routers, or the app to require login. Mount auth.router() for JWT token and refresh endpoints, or define a custom login route. Registration is configured separately. ALLOW_MULTIPLE_SESSIONS controls whether a user may keep using credentials from multiple logins; set it to false to accept only the newest JWT login and, when configured on SessionAuth, the newest cookie session.",
        code: `# settings.py\nAUTHENTICATION = "jwt"  # jwt, api_key, basic_login, opaque_bearer, or session\nALLOW_MULTIPLE_SESSIONS = False  # newest JWT login only\n\n# JWT settings are generated with a unique SECRET_KEY.\nTOKEN = {\n    "SECRET_KEY": SECRET_KEY,\n    "LIFETIME_SECONDS": 3600,\n    "REFRESH_LIFETIME_SECONDS": 2592000,\n    "ISSUER": API_TITLE,\n}\n\n# Used only by basic_login. This can be username, email, phone, etc.\nBASIC_AUTH_FIELD = "username"\n\n# app.cache is controlled separately by CACHE_BACKEND:\n# "memory", "database", or "redis". Use a shared backend for multiple workers.`,
      },
      {
        title: "1. Application authentication",
        body: "Pass auth= to LENAPI to require JWT on all application routes. Clients must already have a valid token.",
        code: `from lenapi import Depends, LENAPI, authentication

auth = authentication("jwt")
app = LENAPI(auth=auth)


@app.get("/account")
def account(identity=Depends(auth)):
    return {"identity": identity}

# Send Authorization: Bearer <access_token> to /account.`,
        note: "App-wide authentication also protects login routes on that app. Use router authentication below when login must be public."
      },
      {
        title: "2. Router authentication",
        body: "Initialize the app without global auth and pass the authenticator to Router. Every route on this router requires a token.",
        code: `from lenapi import Depends, LENAPI, Router

app = LENAPI()  # settings.AUTHENTICATION = "jwt"
auth = app.authenticator
api = Router(prefix="/api", auth=auth)


@api.get("/profile")
def profile(identity=Depends(api.auth)):
    return {"user_id": identity["sub"]}


app.include_router(api)`,
        note: "The router exposes the authenticator as api.auth. Add authorization checks for role-restricted endpoints."
      },
      {
        title: "3. Public login with a custom user model",
        body: "Configure JWT with your user model, protect the private router, and issue tokens from a public login route. Use api.auth to access the router's authenticator.",
        code: `from pydantic import BaseModel
from lenapi import Depends, HTTPException, LENAPI, Router, authentication

app = LENAPI()

from app.models import Student

auth = authentication(
    "jwt", user_model=Student, identifier_field="email", app=app
)
api = Router(prefix="/student", auth=auth)


class LoginSchema(BaseModel):
    email: str
    password: str


@app.post("/login")
async def login(payload: LoginSchema):
    user_id = await api.auth.authenticate_async(
        payload.email, payload.password
    )
    if user_id is None:
        raise HTTPException(401, "Invalid email or password")

    return await api.auth.issue_tokens(user_id)


@api.get("/profile")
def profile(identity=Depends(api.auth)):
    return {"user_id": identity["sub"]}


app.include_router(api)

# POST /login with email and password.
# Send the access_token as Authorization: Bearer <access_token>.`,
        note: "Student must have email and password fields. Store passwords using make_password(). With the built-in User model, use app.authenticator and username instead. You can also mount auth.router() for POST /auth/token and /auth/refresh."
      },
      {
        title: "Access the authenticated user model",
        body: "Configure JWT with your user model. On a protected route, declare auth as a required parameter to load the current model using the verified token subject. Routes without this parameter do not perform the extra lookup. Missing or inactive users receive 401.",
        code: `from lenapi import LENAPI, Router, authentication

app = LENAPI()
from app.models import RegisterUsers

jwt = authentication(
    "jwt", user_model=RegisterUsers, identifier_field="email", app=app,
)
api = Router()

@api.get("/profile", auth=jwt)
async def profile(auth):
    return {"id": auth.id, "full_name": auth.full_name, "email": auth.email}

app.include_router(api)`,
        note: "Send Authorization: Bearer <access_token>. The auth parameter contains the model instance, so no Depends is needed. Only return fields intended for the client, and never return password hashes or secrets.",
      },
      {
        title: "Use your own user model",
        body: "JWT and Basic authentication can use a developer model by passing user_model. For JWT, identifier_field selects both the model column used for lookup and the JSON field accepted by POST /auth/token; it defaults to username. For Basic login, set BASIC_AUTH_FIELD in settings.py or pass identifier_field. The password column must contain a LenAPI-compatible one-way hash. The framework default User remains available for quick setup.",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\nfrom lenapi import authentication\nfrom app.models import Customer\n\n# Customer must have email and password columns.\nemail_jwt = authentication(\n    "jwt", user_model=Customer, identifier_field="email", app=app\n)\nemail_basic = authentication(\n    "basic_login", user_model=Customer, identifier_field="email", app=app\n)`,
        note: "Pass the LENAPI app to app= so LenAPI can use its configured cache for active-session checks and its security store for refresh-token replay checks. Do not pass a Router as app. With multiple workers, configure a shared cache backend such as Redis or database storage; the in-memory cache is process-local.",
      },
      {
        title: "Mount email-based JWT token routes",
        body: "Create the app before importing route modules, configure JWT with your model's email field, then mount auth.router(). The token endpoint accepts email and password when identifier_field is email. Your registration or provisioning flow must store a password hash in the model's password column.",
        code: `# main.py\nfrom lenapi import LENAPI\n\napp = LENAPI()\n\nfrom lenapi import Depends, authentication\nfrom app.models import ProjectAdmin\n\nauth = authentication(\n    "jwt",\n    user_model=ProjectAdmin,\n    identifier_field="email",\n    app=app,\n)\n\napp.include_router(auth.router())  # POST /auth/token and /auth/refresh\n\n@app.get("/admin/profile", auth=auth)\ndef admin_profile(identity=Depends(auth)):\n    return {"admin_id": identity["sub"]}\n\n# POST /auth/token JSON body:\n# {"email": "admin@example.com", "password": "..."}`,
        note: "This only configures login verification and token issuance. Create admins through a trusted registration/provisioning flow, and store passwords with make_password().",
      },
      {
        title: "Use async credential verification and issue a single-session JWT pair",
        body: "When you implement your own login route, call authenticate_async(identifier, password) in an async handler. It uses the model's async lookup and moves password hashing work off the event loop. With ALLOW_MULTIPLE_SESSIONS=False, issue tokens with await auth.issue_tokens(subject); this records the active login in app.cache. The most recently issued pair is valid and an earlier pair is rejected by protected routes and refresh-token checks.",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\nfrom pydantic import BaseModel\nfrom lenapi import Depends, HTTPException, authentication\nfrom app.models import ProjectAdmin\n\nauth = authentication(\n    "jwt",\n    user_model=ProjectAdmin,\n    identifier_field="email",\n    app=app,\n)\n\nclass AdminLogin(BaseModel):\n    email: str\n    password: str\n\n@app.post("/login")\nasync def login(payload: AdminLogin):\n    subject = await auth.authenticate_async(\n        identifier=payload.email,\n        password=payload.password,\n    )\n    if subject is None:\n        raise HTTPException(401, "Invalid email or password")\n\n    # Required for single-session mode; do not replace with create_access_token().\n    return await auth.issue_tokens(subject)\n\n@app.get("/profile", auth=auth)\ndef profile(identity=Depends(auth)):\n    return {"user_id": identity["sub"]}`,
        note: "authenticate_async is available alongside auth.authenticate for synchronous handlers. It is a credential check, not a token issuer. issue_tokens returns access_token, refresh_token, token_type, and expires_in. Keep CACHE_BACKEND shared across workers when enforcing one active login across the deployment.",
      },
      {
        title: "Use JWT and mount token endpoints",
        body: "The default JWT authenticator checks usernames and password hashes against the framework User model. Mount its router to provide POST /auth/token and POST /auth/refresh, then attach the same authenticator to private routes. The token and refresh operations are intentionally hidden from Swagger; protected operations still show Bearer authentication.",
        code: `from lenapi import Depends, LENAPI, Router\nfrom lenapi.authentication import UserRegistration, register_user\n\napp = LENAPI()  # settings.AUTHENTICATION = "jwt"\njwt = app.authenticator\napp.include_router(jwt.router())  # POST /auth/token and /auth/refresh\n\npublic = Router(prefix="/auth")\n@public.post("/register")\ndef register(data: UserRegistration):\n    return register_user(data=data, authentication="jwt")\n\nprivate = Router(prefix="/api", auth=jwt)\n@private.get("/profile")\ndef profile(identity=Depends(jwt)):\n    return {"user_id": identity["sub"]}\n\napp.include_router(public)\napp.include_router(private)`,
        note: "POST /auth/token accepts username and password and returns access_token plus refresh_token. Send the access token as Authorization: Bearer <access_token>. A refresh token is single-use; use shared database or Redis security storage when running multiple workers. When ALLOW_MULTIPLE_SESSIONS=False, the JWT active-session record is stored via app.cache and every login must issue tokens through this authenticator.",
      },
    ],
  },
  {
    id: "authentication-api-key",
    group: "Security",
    title: "Authentication 2 · API keys",
    eyebrow: "AUTHENTICATION · API keys",
    summary: "Issue API keys, store digests and authenticate requests.",
    readTime: "8 min",
    tags: ["authentication", "api keys"],
    steps: [
      {
        title: "API-key requests and responses",
        body: "Send the raw API key in X-API-Key. LenAPI hashes it and looks up the digest in api_key_field. The protected route returns its own response.",
        code: `import requests

response = requests.get(
    "https://api.example.com/api/profile",
    headers={"X-API-Key": "YOUR_RAW_API_KEY"},
    timeout=15,
)
print(response.status_code)
print(response.json())`
      },
      {
        title: "Enable API-key authentication from the CLI",
        body: "Run the CLI to select API-key authentication, add the optional APIKey management model, and run migrations. At request time, the built-in authenticator uses the framework User model: it hashes the presented key and compares that digest with User.api_key. The generated APIKey table is a separate app-managed key registry linked to User; the built-in authenticator and register_user() do not read or populate it automatically.",
        code: `# From the generated project directory\npython lenora.py apikey\n\n# The CLI adds this model to app/models.py and runs migration:\nfrom datetime import datetime\nfrom lenapi import model\n\nclass APIKey(model.Model):\n    user_id = model.ForeignKeyField("user.id", model=model.CASCADE, nullable=False)\n    key_hash = model.StringField(max_length=64, unique=True, nullable=False)\n    is_active = model.BooleanField(default=True, nullable=False)\n    created_at = model.DateTimeField(default=datetime.utcnow, nullable=False)\n    revoked_at = model.DateTimeField(nullable=True)`,
        note: "The framework User row stores the active key digest in its api_key column. APIKey.user_id links optional management records to that User. If you want authentication to check a custom model or the APIKey table, configure your own lookup/dependency; never store a raw key in key_hash.",
      },
      {
        title: "Use a custom model and API-key column",
        body: "For quick development, omit user_model and use the framework User.api_key field. For your own model, provide both user_model and api_key_field; there is deliberately no implicit field-name fallback. The selected column must exist and stores only the SHA-256 digest. LenAPI validates it during setup and raises a clear error if it is missing.",
        code: `from lenapi import authentication, hash_api_key, make_api_key, model\n\nclass Customer(model.Model):\n    username = model.StringField(max_length=120, unique=True)\n    password = model.StringField(max_length=255)\n    key_digest = model.StringField(max_length=64, unique=True, nullable=True)\n\nauth = authentication(\n    "api_key",\n    user_model=Customer,\n    api_key_field="key_digest",\n)\n\n# In a trusted provisioning flow, show raw_key once and store only its digest.\nraw_key = make_api_key()\ncustomer = Customer.get(id=1).get()\ncustomer.key_digest = hash_api_key(raw_key)\ncustomer.save()`,
        note: "If you use register_user() with a custom model, also pass api_key_field='key_digest'. The custom model must expose the fields required by your registration flow.",
      },
      {
        title: "Return the API key once and send it on requests",
        body: "register_user creates a cryptographically random URL-safe key when authentication='api_key'. It stores only the SHA-256 digest on User.api_key and includes the raw key once in the response. Keep the raw value for the caller; it cannot be recovered later.",
        code: `from lenapi import LENAPI, Router\nfrom lenapi.authentication import UserRegistration, register_user\n\napp = LENAPI()\npublic = Router(prefix="/auth")\n\n@public.post("/register")\ndef register(data: UserRegistration):\n    return register_user(data=data, authentication="api_key")\n\napp.include_router(public)\n\n# A successful response includes: {"api_key": "<show once to the user>"}\n# Later requests send: X-API-Key: <api_key>`,
      },
    ],
  },
  {
    id: "authentication-basic",
    group: "Security",
    title: "Authentication 3 · Basic",
    eyebrow: "AUTHENTICATION · Basic",
    summary: "Authenticate requests using a username or email and password.",
    readTime: "8 min",
    tags: ["authentication", "basic"],
    steps: [
      {
        title: "Use database-backed Basic authentication",
        body: "Set basic_login and optionally choose the identifier column. Passwords must be stored as one-way hashes; register_user handles hashing. The client sends the identifier and password in the HTTP Basic Authorization header on every request, so use HTTPS.",
        code: `# settings.py\nAUTHENTICATION = "basic_login"\nBASIC_AUTH_FIELD = "email"  # This column exists on the framework User model.\n\n# main.py\nfrom pydantic import Field\nfrom lenapi import Depends, LENAPI, Router\nfrom lenapi.authentication import UserRegistration, register_user\n\nclass EmailRegistration(UserRegistration):\n    email: str = Field(min_length=3, max_length=254)\n\napp = LENAPI()\nbasic = app.authenticator\npublic = Router(prefix="/auth")\nprivate = Router(prefix="/api", auth=basic)\n\n@public.post("/register")\ndef register(data: EmailRegistration):\n    return register_user(data=data, authentication="basic_login")\n\n@private.get("/profile")\ndef profile(identity=Depends(basic)):\n    return {"user_id": identity}\n\napp.include_router(public)\napp.include_router(private)\n\n# Client example:\n# requests.get(url, auth=("ada@example.com", "password"))`,
      },
      {
        title: "Basic authentication requests and responses",
        body: "Send the email and password with each request. The route returns its own response on success. Invalid credentials receive 401. Basic authentication does not issue a token.",
        code: `import requests

response = requests.get(
    "https://api.example.com/api/profile",
    auth=("developer@example.com", "SecurePassword123"),
    timeout=15,
)
print(response.status_code)
print(response.json())`
      },
    ],
  },
  {
    id: "authentication-advanced",
    group: "Security",
    title: "Sessions, bearer tokens and HMAC",
    eyebrow: "AUTHENTICATION · Advanced",
    summary: "Configure session cookies, opaque tokens and signed webhooks.",
    readTime: "8 min",
    tags: ["authentication", "advanced"],
    steps: [
      {
        title: "Use server-side sessions",
        body: "A session dependency reads the configured cookie and resolves the identity from the server-side cache or security store. Create it only after verifying login credentials. With allow_multiple_sessions=False, creating a new session replaces the previous session for that user. The session ID is a cookie credential; it is not a JWT and should not be sent as Authorization: Bearer.",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\nfrom pydantic import BaseModel\nfrom lenapi import Depends, HTTPException, JSONResponse, Request, authentication\nfrom lenapi.security import session_auth\nfrom app.models import ProjectAdmin\n\nauth = authentication(\n    "jwt", user_model=ProjectAdmin, identifier_field="email", app=app\n)\nsession = session_auth(\n    cache=app.cache,\n    cookie_name="session_id",\n    allow_multiple_sessions=False,\n)\n\nclass AdminLogin(BaseModel):\n    email: str\n    password: str\n\n@app.post("/session/login")\nasync def login(payload: AdminLogin):\n    subject = await auth.authenticate_async(payload.email, payload.password)\n    if subject is None:\n        raise HTTPException(401, "Invalid email or password")\n\n    session_id = await session.create_session(\n        {"user_id": str(subject), "email": payload.email}, ttl=3600\n    )\n    response = JSONResponse({"authenticated": True})\n    response.set_cookie(\n        "session_id", session_id, max_age=3600, path="/",\n        httponly=True, secure=True, samesite="lax",\n    )\n    return response\n\n@app.get("/session/me", auth=session)\nasync def session_me(identity=Depends(session)):\n    return identity\n\n@app.post("/session/logout", auth=session)\nasync def logout(request: Request, identity=Depends(session)):\n    session_id = request.cookies.get("session_id")\n    await app.cache.delete(f"session:{session_id}")\n    response = JSONResponse({"message": "Logged out"})\n    response.delete_cookie("session_id", path="/")\n    return response`,
        note: "The browser stores the Set-Cookie response and sends the cookie automatically to same-origin routes. For cross-origin browser requests, configure CORS credentials and send credentials: 'include'. With curl, save the cookie using -c cookies.txt at login and resend it using -b cookies.txt. For local plain HTTP, secure=False; use secure=True in production behind HTTPS. Add CSRF protection to state-changing cookie-authenticated routes.",
      },
      {
        title: "Return JWT tokens and set a session cookie at login",
        body: "A login handler may issue both credential types when the app has routes protected by JWT and other routes protected by a browser session. The JWT access token is returned in JSON and sent as a Bearer token. The session ID is set as an HttpOnly cookie and sent automatically by the browser. They are separate credentials: a session ID cannot be used as a Bearer token, and an access token does not satisfy Depends(session).",
        code: `from lenapi import LENAPI\n\napp = LENAPI()\n\nfrom pydantic import BaseModel\nfrom lenapi import Depends, HTTPException, JSONResponse, authentication\nfrom lenapi.security import session_auth\nfrom app.models import ProjectAdmin\n\nauth = authentication(\n    "jwt", user_model=ProjectAdmin, identifier_field="email", app=app\n)\nsession = session_auth(\n    cache=app.cache, cookie_name="session_id", allow_multiple_sessions=False\n)\n\nclass AdminLogin(BaseModel):\n    email: str\n    password: str\n\n@app.post("/login")\nasync def login(payload: AdminLogin):\n    subject = await auth.authenticate_async(payload.email, payload.password)\n    if subject is None:\n        raise HTTPException(401, "Invalid email or password")\n\n    tokens = await auth.issue_tokens(str(subject))\n    session_id = await session.create_session(\n        {"user_id": str(subject), "email": payload.email}, ttl=3600\n    )\n    response = JSONResponse({"message": "Login successful", **tokens})\n    response.set_cookie(\n        "session_id", session_id, max_age=3600, path="/",\n        httponly=True, secure=True, samesite="lax",\n    )\n    return response\n\n# JWT route: client sends Authorization: Bearer <access_token>\n@app.get("/jwt-profile", auth=auth)\ndef jwt_profile(identity=Depends(auth)):\n    return {"user_id": identity["sub"]}\n\n# Session route: browser sends its session_id cookie automatically\n@app.get("/session-profile", auth=session)\ndef session_profile(identity=Depends(session)):\n    return identity`,
        note: "This sample intentionally does not put the session ID in the JSON body: it is already delivered through the HttpOnly Set-Cookie header. For one active login, set ALLOW_MULTIPLE_SESSIONS=False and construct both auth dependencies with the same LENAPI app/cache. A second successful login replaces both the old JWT session and old cookie session.",
      },
      {
        title: "Use opaque bearer tokens",
        body: "Opaque tokens are random values checked against the shared security store on every request. They are not self-contained JWTs, so deleting the store entry revokes the token immediately.",
        code: `import json\nimport secrets\nfrom lenapi import Depends, JSONResponse, LENAPI, Request\nfrom lenapi.security import opaque_bearer_auth\n\napp = LENAPI()\nbearer = opaque_bearer_auth(store=app.security_store)\n\nasync def issue_token(identity: dict) -> str:\n    token = secrets.token_urlsafe(32)\n    await app.security_store.set(\n        f"opaque_bearer:{token}", json.dumps(identity), ttl=3600\n    )\n    return token\n\nasync def revoke_token(token: str) -> bool:\n    await app.security_store.delete(f"opaque_bearer:{token}")\n    return True\n\n@app.post("/opaque/token")\nasync def token(request: Request):\n    # Verify credentials before issuing a token in a real app.\n    value = await issue_token({"user_id": 1, "name": "Tolu"})\n    return JSONResponse({"token": value})\n\n@app.get("/opaque/profile", auth=bearer)\ndef profile(request: Request, identity=Depends(bearer)):\n    # Do not log the raw bearer token in production.\n    return identity\n\n@app.post("/opaque/revoke", auth=bearer)\nasync def revoke(request: Request, identity=Depends(bearer)):\n    token = request.headers["authorization"].removeprefix("Bearer").strip()\n    await revoke_token(token)\n    return {"message": "Token revoked"}`,
        note: "The sample token route uses a fixed identity to demonstrate storage; verify credentials before issuing tokens. The strip() after removeprefix('Bearer') is needed so revocation looks up the same token value that was stored. Return tokens only once, never log them, and use HTTPS. Database storage is the generated default; Redis is also available.",
      },
      {
        title: "When to use HMAC",
        body: "Use HMAC for trusted service-to-service requests and webhooks when both sides can share a secret. The sender signs each request; the receiver recomputes the signature. HMAC is not a login flow and does not issue bearer tokens. The signature covers the timestamp, uppercase method, path and query, SHA-256 digest of the exact body bytes, and a unique nonce.",
        list: [
          "Use it when another service posts webhooks to your LenAPI endpoint.",
          "Use the same signing format when a LenAPI app calls a partner that accepts HMAC-signed requests.",
          "Provision a shared secret of at least 32 bytes to both parties using a secure channel.",
        ],
      },
      {
        title: "Verify a partner webhook in LenAPI",
        body: "Configure hmac_auth with the shared secret. header_name is the partner-specific signature header; timestamp and nonce remain X-LenAPI-Timestamp and X-LenAPI-Nonce. Pass app.security_store as nonce_store to reject replayed requests across workers. The dependency verifies raw bytes before the route parses arbitrary JSON.",
        code: `# settings.py: PARTNER_HMAC_SECRET = a securely configured 32+ byte secret\nfrom typing import Any\nfrom lenapi import Depends, LENAPI, Request\nfrom lenapi.security import hmac_auth\nfrom settings import PARTNER_HMAC_SECRET\n\napp = LENAPI()\npartner_auth = hmac_auth(\n    PARTNER_HMAC_SECRET,\n    tolerance_seconds=300,\n    nonce_store=app.security_store,\n    header_name="X-Flutterwave",\n)\n\n@app.post("/partner/webhook", auth=partner_auth)\nasync def receive_partner_webhook(\n    request: Request,\n    identity=Depends(partner_auth),\n):\n    body: Any = await request.json()  # accepts variable JSON payloads\n    # Validate event type and fields before performing business actions.\n    return {"accepted": True, "body": body}`,
        note: "In production, use HTTPS, protect the shared secret, validate the webhook event before acting on it, and configure database or Redis security storage for multi-worker replay protection. Without nonce_store, replay tracking is process-local.",
      },
      {
        title: "Sign an outgoing request from a LenAPI app",
        body: "LenAPI can also be the HMAC client. Generate the secret once and share it securely with the receiving service; HMAC does not issue a new token per request. Use hmac_request_signature for the same signing format, then send the body and signature headers.",
        code: `import json\nimport secrets\nimport time\nimport requests\nfrom lenapi.security import hmac_request_signature\n\nshared_secret = "same-secret-provisioned-to-the-receiver"\nurl = "https://partner.example.com/events"\nmethod = "POST"\npath = "/events"\npayload = {"event": "account.updated", "account_id": "acct-42"}\nbody = json.dumps(payload, separators=(",", ":")).encode("utf-8")\ntimestamp = str(int(time.time()))\nnonce = secrets.token_urlsafe(16)\nsignature = hmac_request_signature(\n    shared_secret, method, path, timestamp, body, nonce=nonce\n)\nresponse = requests.post(\n    url, data=body,\n    headers={\n        "Content-Type": "application/json",\n        "X-LenAPI-Timestamp": timestamp,\n        "X-LenAPI-Nonce": nonce,\n        "X-LenAPI-Signature": signature,\n    },\n    timeout=15,\n)\nprint(response.status_code, response.text)`,
      },
    ],
  },
  {
    id: "oidc",
    group: "Security",
    title: "OpenID Connect (OIDC)",
    eyebrow: "SECURITY · EXTERNAL IDENTITY",
    summary: "Validate provider-issued API access tokens with oidc_auth and understand when to use SocialAuth.",
    readTime: "10 min",
    tags: ["oidc", "openid connect", "oauth", "bearer", "jwt", "jwks", "authentication"],
    steps: [
      {
        title: "Choose the OIDC integration",
        body: "OpenID Connect adds an identity layer to OAuth 2.0. Choose the integration according to where sign-in happens.",
        list: [
          "SocialAuth handles supported browser login and callback routes, with optional local registration and LenAPI JWT issuance.",
          "oidc_auth validates a token obtained by an external frontend, mobile client or identity system and exposes verified claims to a route.",
          "oidc_auth does not initiate login, register a user or issue a new token."
        ],
        note: "SocialAuth supports Google and LinkedIn OIDC identity endpoints. GitHub uses OAuth profile and email APIs in this integration."
      },
      {
        title: "Understand the request flow",
        body: "The client signs in with the identity provider and obtains an access token intended for your API. It sends that token as a Bearer credential. The API verifies it and applies its own permission rules.",
        list: [
          "Configure your provider with an API audience and the required scopes.",
          "Use the provider's trusted issuer and signing keys to verify the token.",
          "Reject expired tokens, incorrect audiences and untrusted issuers.",
          "Check scopes or roles for each protected operation."
        ],
        note: "An ID token is intended for the sign-in client. Use an access token intended for your API. Some providers issue opaque access tokens that require provider-supported introspection."
      },
      {
        title: "Install a JWT verification library",
        body: "The example uses PyJWT with cryptography for a provider that issues RS256 JWT access tokens. Configure the URLs from your trusted provider's discovery metadata.",
        code: `python -m pip install 'PyJWT[crypto]'

# settings or environment variables
# OIDC_ISSUER=https://identity.example.com/realms/myrealm
# OIDC_AUDIENCE=my-api
# OIDC_JWKS_URL=https://identity.example.com/realms/myrealm/protocol/openid-connect/certs`
      },
      {
        title: "Verify the access token",
        body: "This example assumes a Keycloak-style access token with typ=Bearer. Set the issuer, audience and JWKS URL for your deployment. The signing algorithm is fixed in server configuration.",
        code: `# app/oidc.py
import os
import jwt
from jwt import PyJWKClient
from jwt.exceptions import PyJWTError

issuer = os.environ["OIDC_ISSUER"]
audience = os.environ["OIDC_AUDIENCE"]
keys = PyJWKClient(os.environ["OIDC_JWKS_URL"])


def verify_access_token(token: str):
    try:
        key = keys.get_signing_key_from_jwt(token).key
        claims = jwt.decode(
            token,
            key,
            algorithms=["RS256"],
            issuer=issuer,
            audience=audience,
            options={"require": ["exp", "iat", "iss", "aud", "sub"]},
        )
    except PyJWTError:
        return None

    # Provider-specific check to reject ID tokens.
    if claims.get("typ") != "Bearer":
        return None
    return claims`
      },
      {
        title: "Protect a LenAPI route",
        body: "Pass the verification callback to oidc_auth. Return None for invalid tokens. The dependency exposes the verified claims to the handler.",
        code: `# main.py
from lenapi import Depends, LENAPI
from lenapi.security import oidc_auth
from app.oidc import verify_access_token

app = LENAPI()
auth = oidc_auth(verify_access_token)


@app.get("/oidc/profile", auth=auth)
def profile(identity=Depends(auth)):
    return {"subject": identity["sub"], "email": identity.get("email")}`
      },
      {
        title: "Call the protected endpoint",
        body: "Send the provider access token in the Authorization header. An invalid or expired token is rejected with 401.",
        code: `import requests

response = requests.get(
    "https://api.example.com/oidc/profile",
    headers={"Authorization": "Bearer YOUR_ACCESS_TOKEN"},
    timeout=15,
)
print(response.status_code)
print(response.json())`
      },
      {
        title: "Troubleshoot verification",
        body: "Check provider configuration before changing validation rules.",
        list: [
          "A wrong audience means the token was issued for a different resource. Configure the provider to include your API audience.",
          "A signature error may indicate a wrong issuer or signing key. Use the trusted JWKS URL and allow key rotation.",
          "An expired token must be refreshed or obtained again through the provider.",
          "A valid identity can still lack permission. Check scopes and ownership before returning protected data."
        ],
        note: "See https://pyjwt.readthedocs.io/en/stable/usage.html and https://openid.net/specs/openid-connect-core-1_0.html for token validation guidance."
      }
    ],
  },
  {
  "id": "social-webhook-login",
  "group": "Security",
  "title": "Social login with a backend webhook",
  "eyebrow": "SOCIAL AUTH · DEPLOYMENT",
  "summary": "Follow a LenAcademy-style provider callback, backend verification and frontend token exchange using example domains.",
  "readTime": "12 min",
  "tags": [
    "social",
    "oauth",
    "google",
    "github",
    "linkedin",
    "webhook",
    "redis",
    "jwt"
  ],
  "steps": [
    {
      "title": "Understand the flow",
      "body": "LenAPI handles the provider callback and sends the verified identity to your backend. The backend creates a short-lived exchange token and returns a frontend redirect URL. The frontend exchanges the token for application credentials.",
      "list": [
        "Start at /api/google/login, /api/github/login or /api/linkedin/login.",
        "The provider returns to the matching /api/{provider}/callback.",
        "LenAPI posts provider and identity to SOCIAL_AUTH_SUCCESS_CALLBACK.",
        "The webhook returns redirect_url. LenAPI redirects the browser there.",
        "The frontend posts the exchange token to /api/socialmedia/verification."
      ]
    },
    {
      "title": "Configure credentials privately",
      "body": "Register each exact callback URL with the provider. Supply secrets through your deployment environment. Replace example domains with your own HTTPS hosts.",
      "code": "# settings.py\nimport os\n\nGOOGLE_CLIENT_ID = os.environ[\"GOOGLE_CLIENT_ID\"]\nGOOGLE_CLIENT_SECRET = os.environ[\"GOOGLE_CLIENT_SECRET\"]\nGOOGLE_REDIRECT_URI = \"https://api.example.com/api/google/callback\"\n\nGITHUB_CLIENT_ID = os.environ[\"GITHUB_CLIENT_ID\"]\nGITHUB_CLIENT_SECRET = os.environ[\"GITHUB_CLIENT_SECRET\"]\nGITHUB_REDIRECT_URI = \"https://api.example.com/api/github/callback\"\n\nLINKEDIN_CLIENT_ID = os.environ[\"LINKEDIN_CLIENT_ID\"]\nLINKEDIN_CLIENT_SECRET = os.environ[\"LINKEDIN_CLIENT_SECRET\"]\nLINKEDIN_REDIRECT_URI = \"https://api.example.com/api/linkedin/callback\"\n\n# Private HTTPS ingress reachable by the LenAPI server only\nSOCIAL_AUTH_SUCCESS_CALLBACK = \"https://social-internal.example.com/api/socialmedia/login\"\nSOCIAL_AUTH_ALLOWED_ORIGINS = [\"https://app.example.com\"]"
    },
    {
      "title": "Mount social routes",
      "body": "Create the app before importing your project routers. Enable only providers with configured credentials.",
      "code": "# main.py\nfrom lenapi import LENAPI\nfrom lenapi.security import SocialAuth\n\napp = LENAPI()\n\nfrom api_router.user_api_router import api\n\nsocial = SocialAuth(\n    providers=[\"google\", \"github\", \"linkedin\"],\n    auto_register=False,\n    jwt_enabled=False,\n)\n\napp.include_router(social.router(), prefix=\"/api\")\napp.include_router(api, prefix=\"/api\")"
    },
    {
      "title": "Define the student model",
      "body": "Run migrations after adding the model. This example uses an email-based account policy; production deployments should persist provider and subject links and require an explicit policy for linking existing accounts.",
      "code": "# app/models.py\nfrom lenapi import model\n\nclass Student(model.Model):\n    email = model.EmailField(unique=True, nullable=False)\n    full_name = model.StringField(max_length=255)\n    password = model.StringField(max_length=255, nullable=True)\n    is_active = model.BooleanField(default=True, nullable=False)"
    },
    {
      "title": "Receive and exchange the identity",
      "body": "Install the Redis extra and configure REDIS_URL for a shared Redis 6.2+ server. The webhook stores a short-lived token digest. The verification endpoint consumes it once and issues application JWTs.",
      "code": "# api_router/user_api_router.py\nimport hashlib\nimport json\nimport os\nimport secrets\nfrom urllib.parse import urlencode\n\nfrom pydantic import BaseModel\nfrom redis.asyncio import Redis\nfrom lenapi import HTTPException, Request, Router, authentication\nfrom app.models import Student\n\napi = Router()\nredis = Redis.from_url(os.environ[\"REDIS_URL\"], decode_responses=True)\nFRONTEND = \"https://app.example.com/academy/social/callback\"\n\n# Import this module after creating the LENAPI app.\n# Supply the app instance in your project configuration for shared auth storage.\nauth = authentication(\"jwt\", user_model=Student, identifier_field=\"email\")\n\n\ndef token_key(token: str) -> str:\n    return \"social:\" + hashlib.sha256(token.encode()).hexdigest()\n\n\n@api.post(\"/socialmedia/login\")\nasync def social_login(request: Request):\n    # This endpoint MUST be reachable only through trusted private ingress.\n    body = await request.json()\n    if not isinstance(body, dict):\n        raise HTTPException(400, \"Invalid payload\")\n    provider = body.get(\"provider\")\n    identity = body.get(\"identity\")\n    if provider not in {\"google\", \"github\", \"linkedin\"} or not isinstance(identity, dict):\n        raise HTTPException(400, \"Invalid identity\")\n    email = identity.get(\"email\")\n    if identity.get(\"email_verified\") is not True or not isinstance(email, str) or not email:\n        raise HTTPException(403, \"Verified email required\")\n    if not identity.get(\"sub\"):\n        raise HTTPException(400, \"Missing provider subject\")\n\n    # Example policy: only link verified emails when your application allows it.\n    student = await Student.aget(email=email.strip().lower())\n    if student is None:\n        student = await Student.acreate(\n            email=email.strip().lower(),\n            full_name=identity.get(\"name\") or identity.get(\"username\") or \"\",\n        )\n    if not student.is_active:\n        raise HTTPException(403, \"Account is disabled\")\n\n    token = secrets.token_urlsafe(32)\n    await redis.set(token_key(token), str(student.id), ex=300)\n    return {\"redirect_url\": FRONTEND + \"?\" + urlencode({\"token\": token})}\n\n\nclass SocialVerification(BaseModel):\n    token: str\n\n\n@api.post(\"/socialmedia/verification\")\nasync def verify_social(payload: SocialVerification):\n    # GETDEL requires Redis 6.2+ and consumes the token atomically.\n    student_id = await redis.getdel(token_key(payload.token))\n    if student_id is None:\n        raise HTTPException(400, \"Invalid or expired verification token\")\n    student = await Student.aget(id=int(student_id))\n    if student is None or not student.is_active:\n        raise HTTPException(403, \"Account is unavailable\")\n    return await auth.issue_tokens(str(student.id))",
      "note": "The current SocialAuth sender does not sign webhook requests. Restrict the webhook path at your ingress to the trusted LenAPI service over private HTTPS, and block public access to that path and direct backend ports. Never trust a public JSON identity or email_verified flag. Configure app= with the actual LENAPI instance when initializing JWT authentication if you use shared session or refresh storage."
    },
    {
      "title": "Start login from the frontend",
      "body": "Navigate the browser to the provider login route. On the frontend callback page, exchange the token promptly, remove it from the URL, and keep credentials out of logs.",
      "code": "// Browser code\nwindow.location.assign(\"https://api.example.com/api/google/login\");\n\n// On the frontend callback page\nconst url = new URL(window.location.href);\nconst token = url.searchParams.get(\"token\");\nurl.searchParams.delete(\"token\");\nwindow.history.replaceState({}, \"\", url);\n\nif (token) {\n  const response = await fetch(\n    \"https://api.example.com/api/socialmedia/verification\",\n    {\n      method: \"POST\",\n      headers: {\"Content-Type\": \"application/json\"},\n      body: JSON.stringify({token}),\n    }\n  );\n  if (!response.ok) throw new Error(\"Sign-in failed\");\n  const tokens = await response.json();\n  // Keep the access token in memory and use it for protected API calls.\n}"
    },
    {
      "title": "Deployment checks",
      "body": "Use HTTPS and a shared Redis instance for all workers. Configure CORS for the exact frontend origin. Avoid logging identities, exchange tokens or credentials.",
      "list": [
        "Return redirect_url from the webhook. Missing it or a failed webhook can produce a 502 callback response in the current implementation.",
        "Reject unverified emails and disabled accounts. Do not automatically reactivate blocked users.",
        "Use a fixed frontend destination and suppress query strings in access logs. Set a restrictive referrer policy on the callback page.",
        "For cookie sessions, set Secure and HttpOnly on a browser-facing response and configure cookie scope and CSRF protection appropriately."
      ]
    }
  ]
},
  {
    id: "social",
    group: "Security",
    title: "Social sign-in with OAuth and OIDC",
    eyebrow: "GUIDE 11 · FEDERATED IDENTITY",
    summary: "Generate explicit login and callback routes for Google, GitHub, and LinkedIn.",
    readTime: "7 min",
    tags: ["oauth", "oidc", "google", "github", "linkedin", "social login", "callback", "SOCIAL_AUTH_SUCCESS_CALLBACK", "FRONTEND_REDIRECT_URI", "webhook", "redirect"],
    steps: [
      {
        title: "Set provider credentials in settings",
        body: "For each enabled provider, set its client ID, client secret, and exact callback URL. In webhook mode, also configure the backend endpoint that receives verified identity and the frontend destination used after the webhook succeeds. Keep provider secrets in environment variables or a local ignored environment file.",
        code: `import os\n\nLINKEDIN_CLIENT_ID = os.getenv("LINKEDIN_CLIENT_ID", "")\nLINKEDIN_CLIENT_SECRET = os.getenv("LINKEDIN_CLIENT_SECRET", "")\nLINKEDIN_REDIRECT_URI = "https://api.example.com/auth/linkedin/callback"\n\n# Backend endpoint called by LenAPI after provider verification.\nSOCIAL_AUTH_SUCCESS_CALLBACK = "https://api.example.com/auth/social/success"\n\n# Browser destination after the webhook succeeds.\nFRONTEND_REDIRECT_URI = "https://app.example.com/login/success"\nSOCIAL_AUTH_ALLOWED_ORIGINS = ["https://app.example.com"]`,
      },
      {
        title: "Create and mount the auth router",
        body: "SocialAuth generates provider login and callback routes only when its router is mounted. The provider redirects the browser to LenAPI's callback, which validates state (and PKCE where supported), exchanges the code, and fetches the verified identity. In webhook mode, LenAPI POSTs that identity to SOCIAL_AUTH_SUCCESS_CALLBACK; it does not expose the identity in the browser response. Set auto_register=False when your backend webhook owns account lookup or provisioning.",
        code: `from lenapi.security import SocialAuth\n\nauth = SocialAuth(\n    providers=["linkedin"],\n    auto_register=False,\n    jwt_enabled=False,\n)\n\napp.include_router(auth.router(), prefix="/auth")`,
      },
      {
        title: "Receive the webhook and redirect the browser",
        body: "After verifying the provider identity, LenAPI sends JSON to SOCIAL_AUTH_SUCCESS_CALLBACK. The webhook must respond with a successful HTTP status (any 2xx, including an empty 204, is accepted). LenAPI then redirects the original callback tab to FRONTEND_REDIRECT_URI. The webhook may optionally return JSON containing redirect_url to override that destination for this login. Set-Cookie headers from the webhook response are forwarded to the browser.",
        code: `# main.py
from lenapi import LENAPI, Request
from lenapi.security import SocialAuth

app = LENAPI()
auth = SocialAuth(
    providers=["linkedin"],
    auto_register=False,
    jwt_enabled=False,
)
app.include_router(auth.router(), prefix="/auth")

# Receives {"provider": "linkedin", "identity": {...}}
@app.post("/auth/social/success")
async def social_success(request: Request):
    data = await request.json()
    identity = data["identity"]

    # Apply your account rules and create your application session/token here.
    await handle_social_identity(identity)
    return {"accepted": True}  # Any successful 2xx response works`,
        note: "If the webhook response omits redirect_url or has no JSON body, LenAPI uses FRONTEND_REDIRECT_URI. If redirect_url is present, LenAPI validates and uses it instead. The browser gets a 303 redirect without the provider identity or access token. A non-2xx webhook response stops the login flow.",
      },
      {
        title: "Configure provider callback URLs",
        body: "Register each exact provider callback URL with its provider console. This URL is where the provider returns the browser after authentication; it is separate from SOCIAL_AUTH_SUCCESS_CALLBACK (the server-to-server webhook) and FRONTEND_REDIRECT_URI (the final browser destination). Google and LinkedIn use OIDC identity endpoints. GitHub uses OAuth 2.0 and its profile/email APIs; it is not an OIDC provider in this integration.",
        code: `# Provider callback registered with LinkedIn
LINKEDIN_REDIRECT_URI = "https://api.example.com/auth/linkedin/callback"

# Keep these destinations separate:
SOCIAL_AUTH_SUCCESS_CALLBACK = "https://api.example.com/auth/social/success"
FRONTEND_REDIRECT_URI = "https://app.example.com/login/success"`,
        note: "X and Facebook are currently disabled; listing either provider does not generate its routes. Microsoft is not currently supported.",
      },
      {
        title: "Run migrations before first sign-in",
        body: "Automatic registration stores provider subject mappings in a framework-managed table. Verified provider email can be copied to the local user; conflicting email ownership is rejected rather than silently linked.",
        code: `python lenora.py migration\npython lenora.py run`,
      },
    ],
  },
  {
    "id": "security",
    "group": "Middleware",
    "title": "Middleware · HTTP and operations",
    "eyebrow": "MIDDLEWARE · HTTP",
    "summary": "Configure HTTP responses, performance, and observability. Each class has its own example.",
    "readTime": "18 min",
    "tags": [
      "middleware",
      "cors",
      "cache",
      "logging",
      "metrics"
    ],
    "steps": [
{
  "title": "Set JWT_SECRET before using authentication",
  "body": "The JWT examples read the signing key from the environment. Generate a random key once, then set JWT_SECRET in the terminal that starts LenAPI. Replace the placeholder with the generated value.",
  "filename": "Terminal · macOS / Linux",
  "code": "python -c \"import secrets; print(secrets.token_urlsafe(48))\"\n\nexport JWT_SECRET=\"paste-the-generated-key-here\"\npython lenora.py run",
  "note": "In PyCharm, add JWT_SECRET to the run configuration’s environment variables. Keep the same secret across restarts and server instances. Store production secrets securely."
},
{
  "title": "Read the key in main.py",
  "body": "The key must be at least 32 bytes for HS256. If JWT_SECRET is missing, os.environ raises KeyError at startup.",
  "filename": "main.py",
  "code": "import os\nfrom lenapi import LENAPI, JWTAuth\n\napp = LENAPI()\nauth = JWTAuth(\n    os.environ[\"JWT_SECRET\"],\n    security_store=app.security_store,\n)"
},

{
  "title": "Shared Redis storage",
  "body": "Cache and security storage are configured independently. Use shared storage across workers and keep credentials in environment variables.",
  "code": "# settings.py\nimport os\n\nREDIS_URL = os.environ[\"REDIS_URL\"]\nCACHE_BACKEND = \"redis\"\nSECURITY_STORAGE = \"redis\"\n# Install with python -m pip install 'lenapi[redis]'"
},
{
  "title": "CSRF protection for cookie-authenticated routes",
  "body": "Validate CSRF tokens on state-changing routes that use cookie authentication.",
  "code": "from lenapi import LENAPI, Depends, CSRFProtect\nimport os\n\napp = LENAPI()\ncsrf = CSRFProtect(os.environ[\"SECRET_KEY\"], secure=True, samesite=\"lax\")\n\n@app.post(\"/account/email\")\ndef change_email(_csrf=Depends(csrf)):\n    return {\"updated\": True}\n# Also require your application's session authentication."
},

      {
        "title": "CORSMiddleware",
        "body": "Allow selected browser origins.",
        "code": "from lenapi import LENAPI, CORSMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=[\"https://app.example.com\"], allow_methods=[\"GET\", \"POST\"], allow_credentials=True,\n)"
      },
      {
        "title": "GZipMiddleware",
        "body": "Compress eligible responses.",
        "code": "from lenapi import LENAPI, GZipMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    GZipMiddleware,\n    minimum_size=500, compresslevel=6,\n)"
      },
      {
        "title": "BrotliMiddleware",
        "body": "Install lenapi[brotli] first.",
        "code": "from lenapi import LENAPI, BrotliMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    BrotliMiddleware,\n    minimum_size=500,\n)"
      },
      {
        "title": "RequestIDMiddleware",
        "body": "Attach a request identifier.",
        "code": "from lenapi import LENAPI, RequestIDMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    RequestIDMiddleware,\n    header_name=\"X-Request-ID\",\n)"
      },
      {
        "title": "TimingMiddleware",
        "body": "Measure request processing time.",
        "code": "from lenapi import LENAPI, TimingMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    TimingMiddleware,\n)"
      },
      {
        "title": "CacheMiddleware",
        "body": "Cache explicitly public GET responses.",
        "code": "from lenapi import LENAPI, CacheMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    CacheMiddleware,\n    ttl=60,\n)"
      },
      {
        "title": "ETagMiddleware",
        "body": "Support conditional requests.",
        "code": "from lenapi import LENAPI, ETagMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    ETagMiddleware,\n)"
      },
      {
        "title": "CircuitBreakerMiddleware",
        "body": "Temporarily stop requests after repeated failures.",
        "code": "from lenapi import LENAPI, CircuitBreakerMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    CircuitBreakerMiddleware,\n    failure_threshold=5, reset_seconds=30,\n)"
      },
      {
        "title": "TimeoutMiddleware",
        "body": "Return 504 when the deadline expires before response headers.",
        "code": "from lenapi import LENAPI, TimeoutMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    TimeoutMiddleware,\n    seconds=30,\n)"
      },
      {
        "title": "ConcurrencyLimitMiddleware",
        "body": "Limit simultaneous requests per process.",
        "code": "from lenapi import LENAPI, ConcurrencyLimitMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    ConcurrencyLimitMiddleware,\n    max_requests=100,\n)"
      },
      {
        "title": "IdempotencyMiddleware",
        "body": "Replay successful keyed requests. Authorize the operation in your identity callback.",
        "code": "from lenapi import LENAPI, IdempotencyMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\nfrom functools import partial\nfrom lenapi import jwt_identity\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\napp.add_middleware(\n    IdempotencyMiddleware,\n    store=store, identify=partial(jwt_identity, auth=auth, store=store), ttl=86400, lock_ttl=300,\n)"
      },
      {
        "title": "AccessLogMiddleware",
        "body": "Log method, path, status and duration.",
        "code": "from lenapi import LENAPI, AccessLogMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    AccessLogMiddleware,\n)"
      },
      {
        "title": "AuditMiddleware",
        "body": "Send request outcome metadata to a sink.",
        "code": "from lenapi import LENAPI, AuditMiddleware\n\napp = LENAPI()\n\nasync def record_event(event):\n    print(event)  # Replace with a secure sink.\n\napp.add_middleware(\n    AuditMiddleware,\n    sink=record_event,\n)"
      },
      {
        "title": "PIIRedactionMiddleware",
        "body": "Redact named fields in this middleware's logs; request data is unchanged.",
        "code": "from lenapi import LENAPI, PIIRedactionMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    PIIRedactionMiddleware,\n    log_json=True, sensitive_keys=[\"customer_id\"],\n)"
      },
      {
        "title": "MetricsMiddleware",
        "body": "Track process-local counters and durations.",
        "code": "from lenapi import LENAPI, MetricsMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    MetricsMiddleware,\n)"
      },
      {
        "title": "ProfilingMiddleware",
        "body": "Report request profiling information.",
        "code": "from lenapi import LENAPI, ProfilingMiddleware\n\napp = LENAPI()\n\nasync def record_event(event):\n    print(event)  # Replace with a secure sink.\n\napp.add_middleware(\n    ProfilingMiddleware,\n    sink=record_event,\n)"
      },
      {
        "title": "DatabaseQueryLogMiddleware",
        "body": "Report query timing without SQL parameters.",
        "code": "from lenapi import LENAPI, DatabaseQueryLogMiddleware\n\napp = LENAPI()\n\nasync def record_event(event):\n    print(event)  # Replace with a secure sink.\n\napp.add_middleware(\n    DatabaseQueryLogMiddleware,\n    sink=record_event,\n)"
      },
      {
        "title": "PrometheusMiddleware",
        "body": "Protect the metrics endpoint with authentication.",
        "code": "from lenapi import LENAPI, PrometheusMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\napp.add_middleware(\n    PrometheusMiddleware,\n    auth=auth, path=\"/metrics\",\n)"
      }
    ]
  },
  {
    "id": "middleware-access",
    "group": "Middleware",
    "title": "Middleware · Security and access",
    "eyebrow": "MIDDLEWARE · SECURITY",
    "summary": "Configure authentication policies, device checks, risk screening and request context.",
    "readTime": "16 min",
    "tags": [
      "middleware",
      "security",
      "device",
      "subscription",
      "risk",
      "session",
      "tenant"
    ],
    "steps": [
{
  "title": "Set JWT_SECRET before using authentication",
  "body": "The JWT examples read the signing key from the environment. Generate a random key once, then set JWT_SECRET in the terminal that starts LenAPI. Replace the placeholder with the generated value.",
  "filename": "Terminal · macOS / Linux",
  "code": "python -c \"import secrets; print(secrets.token_urlsafe(48))\"\n\nexport JWT_SECRET=\"paste-the-generated-key-here\"\npython lenora.py run",
  "note": "In PyCharm, add JWT_SECRET to the run configuration’s environment variables. Keep the same secret across restarts and server instances. Store production secrets securely."
},
{
  "title": "Read the key in main.py",
  "body": "The key must be at least 32 bytes for HS256. If JWT_SECRET is missing, os.environ raises KeyError at startup.",
  "filename": "main.py",
  "code": "import os\nfrom lenapi import LENAPI, JWTAuth\n\napp = LENAPI()\nauth = JWTAuth(\n    os.environ[\"JWT_SECRET\"],\n    security_store=app.security_store,\n)"
},

      {
        "title": "TokenRevocationMiddleware",
        "body": "Reject revoked JWTs using the same store as logout.",
        "code": "from lenapi import LENAPI, TokenRevocationMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\napp.add_middleware(\n    TokenRevocationMiddleware,\n    auth=auth, store=store,\n)"
      },
      {
        "title": "TrustedDeviceMiddleware",
        "body": "Complete the device challenge flow during login.",
        "code": "from lenapi import LENAPI, TrustedDeviceMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\napp.add_middleware(\n    TrustedDeviceMiddleware,\n    auth=auth, exclude_paths=[\"/login\", \"/device/verify\"],\n)"
      },
      {
        "title": "AllowDeviceMiddleware",
        "body": "Filter device metadata. User agents can be spoofed.",
        "code": "from lenapi import LENAPI, AllowDeviceMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    AllowDeviceMiddleware,\n    allowed_devices=[\"desktop\", \"tablet\"], allowed_browsers=[\"Chrome\"],\n)"
      },
      {
        "title": "DeviceDetectionMiddleware",
        "body": "Populate request device information.",
        "code": "from lenapi import LENAPI, DeviceDetectionMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    DeviceDetectionMiddleware,\n)"
      },
      {
        "title": "TenantAuthMiddleware",
        "body": "Check tenant membership and scope queries in the handler.",
        "code": "from lenapi import LENAPI, TenantAuthMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\nasync def check_membership(user_id, tenant_id):\n    return False  # Replace with a real membership check.\n\napp.add_middleware(\n    TenantAuthMiddleware,\n    auth=auth, authorize=check_membership,\n)"
      },
      {
        "title": "SessionMiddleware",
        "body": "Require a valid session.",
        "code": "from lenapi import LENAPI, SessionMiddleware\nfrom lenapi import session_auth\n\napp = LENAPI()\nsession = session_auth(store=app.security_store)\n\napp.add_middleware(\n    SessionMiddleware,\n    auth=session, required=True,\n)"
      },
      {
        "title": "SubscriptionMiddleware",
        "body": "Require an active eligible subscription.",
        "code": "from lenapi import LENAPI, SubscriptionMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\napp.add_middleware(\n    SubscriptionMiddleware,\n    auth=auth, allowed_plans=[\"premium\"],\n)"
      },
      {
        "title": "ThreatDetectionMiddleware",
        "body": "Monitor suspicious requests using heuristics.",
        "code": "from lenapi import LENAPI, ThreatDetectionMiddleware\n\napp = LENAPI()\n\nasync def record_event(event):\n    print(event)  # Replace with a secure sink.\n\napp.add_middleware(\n    ThreatDetectionMiddleware,\n    mode=\"monitor\", sink=record_event,\n)"
      },
      {
        "title": "AnomalyDetectionMiddleware",
        "body": "Detect unusual request volume.",
        "code": "from lenapi import LENAPI, AnomalyDetectionMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    AnomalyDetectionMiddleware,\n    requests_per_minute=120,\n)"
      },
      {
        "title": "RiskScoreMiddleware",
        "body": "Score request risk using configured signals.",
        "code": "from lenapi import LENAPI, RiskScoreMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    RiskScoreMiddleware,\n    mode=\"monitor\", threshold=3,\n)"
      },
      {
        "title": "BehaviorAnalysisMiddleware",
        "body": "Monitor request behavior by identity.",
        "code": "from lenapi import LENAPI, BehaviorAnalysisMiddleware\nfrom lenapi import JWTAuth, MemoryMiddlewareStore\nimport os\n\napp = LENAPI()\nstore = MemoryMiddlewareStore()  # development only\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=store)\n\napp.add_middleware(\n    BehaviorAnalysisMiddleware,\n    auth=auth, requests_per_minute=120,\n)"
      },
      {
        "title": "PromptInjectionMiddleware",
        "body": "Screen for possible prompt injection. Heuristics are incomplete.",
        "code": "from lenapi import LENAPI, PromptInjectionMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    PromptInjectionMiddleware,\n    mode=\"monitor\",\n)"
      },
      {
        "title": "AIUsageMiddleware",
        "body": "Report usage supplied through request state.",
        "code": "from lenapi import LENAPI, AIUsageMiddleware\n\napp = LENAPI()\n\nasync def record_event(event):\n    print(event)  # Replace with a secure sink.\n\napp.add_middleware(\n    AIUsageMiddleware,\n    sink=record_event,\n)"
      },
      {
        "title": "GeolocationMiddleware",
        "body": "Supply a trusted IP location resolver.",
        "code": "from lenapi import LENAPI, GeolocationMiddleware\n\napp = LENAPI()\n\nasync def lookup_ip(ip):\n    return None  # Replace with a trusted location resolver.\n\napp.add_middleware(\n    GeolocationMiddleware,\n    resolver=lookup_ip,\n)"
      },
      {
        "title": "LocaleMiddleware",
        "body": "Resolve request locale.",
        "code": "from lenapi import LENAPI, LocaleMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    LocaleMiddleware,\n    default=\"en\",\n)"
      },
      {
        "title": "TimezoneMiddleware",
        "body": "Resolve the request timezone.",
        "code": "from lenapi import LENAPI, TimezoneMiddleware\n\napp = LENAPI()\n\napp.add_middleware(\n    TimezoneMiddleware,\n    default=\"UTC\",\n)"
      }
    ]
  },
  {
    id: "throttling",
    group: "Middleware",
    title: "Throttling",
    eyebrow: "SECURITY · RATE LIMITS",
    summary: "Set app and route rate limits, configure shared counters, and apply IP cooldowns.",
    readTime: "4 min",
    tags: ["throttle", "rate limit", "cooldown", "api_flag", "redis", "security storage"],
    steps: [
{
  "title": "Set JWT_SECRET before using authentication",
  "body": "The JWT examples read the signing key from the environment. Generate a random key once, then set JWT_SECRET in the terminal that starts LenAPI. Replace the placeholder with the generated value.",
  "filename": "Terminal · macOS / Linux",
  "code": "python -c \"import secrets; print(secrets.token_urlsafe(48))\"\n\nexport JWT_SECRET=\"paste-the-generated-key-here\"\npython lenora.py run",
  "note": "In PyCharm, add JWT_SECRET to the run configuration’s environment variables. Keep the same secret across restarts and server instances. Store production secrets securely."
},
{
  "title": "Read the key in main.py",
  "body": "The key must be at least 32 bytes for HS256. If JWT_SECRET is missing, os.environ raises KeyError at startup.",
  "filename": "main.py",
  "code": "import os\nfrom lenapi import LENAPI, JWTAuth\n\napp = LENAPI()\nauth = JWTAuth(\n    os.environ[\"JWT_SECRET\"],\n    security_store=app.security_store,\n)"
},




      {
        "title": "RateLimitMiddleware",
        "body": "Limit requests per authenticated identity over a time window.",
        "code": "import os\nfrom lenapi import LENAPI, JWTAuth, RateLimitMiddleware\n\napp = LENAPI()\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=app.security_store)\napp.add_middleware(RateLimitMiddleware, auth=auth, limits={\"minute\": 60})"
      },
      {
        "title": "QuotaMiddleware",
        "body": "Set daily, weekly and monthly limits. Use Redis for shared counters across workers.",
        "code": "import os\nfrom lenapi import LENAPI, JWTAuth, QuotaMiddleware\n\napp = LENAPI()\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=app.security_store)\napp.add_middleware(\n    QuotaMiddleware, auth=auth, storage=\"redis\", timezone=\"Africa/Lagos\",\n    limits={\"daily\": 100, \"weekly\": 500, \"monthly\": 2000},\n    anonymous_limits={\"daily\": 10},\n)\n# Configure REDIS_URL in settings before starting the app."
      },

      {
        title: "Configure rate limits",
        body: "Set app-level limits on LENAPI to provide defaults for routes. A route or router with its own throttle mapping replaces the inherited mapping; it does not merge with it. Repeat any global scopes you still want enforced on that route. ip counts by client IP, anonymous counts unauthenticated calls, and authenticated counts a verified identity from auth=.",
        code: `app = LENAPI(throttle={\n    "ip": "300/minute",\n    "anonymous": "30/minute",\n    "authenticated": "600/minute",\n})\n\n# Uses the app-level defaults.\n@app.get("/items")\ndef items():\n    return {"items": []}\n\n# Replaces the defaults for /login. Keep the scopes needed here.\n@app.post("/login", throttle={\n    "ip": "5/minute",\n    "anonymous": "30/minute",\n})\ndef login(data: LoginInput):\n    return verify_credentials(data)`,
        note: "If login used only throttle={\"ip\": \"5/minute\"}, only that route-specific limit would apply; the global anonymous limit would not. An explicit throttle={} disables inherited limits. BasicAuth has a default 10-per-minute IP limit unless a pre-auth IP/anonymous limit is configured. Process-memory counters do not coordinate across workers.",
      },
      {
        title: "Use a cooldown for sensitive endpoints",
        body: "api_flag enables a per-IP cooldown. The configured security backend stores the flag and returns 429 plus Retry-After while the cooldown is active.",
        code: `@app.post("/webhooks/receive", api_flag=True, cool_time=300)\ndef receive(payload: EventInput):\n    return {"received": True}`,
      },
    ],
  },
  {
    id: "docs-protection",
    group: "Middleware",
    title: "Docs protection",
    eyebrow: "SECURITY · PRIVATE DOCS",
    summary: "Protect Swagger, ReDoc, and OpenAPI with admin sign-in.",
    readTime: "3 min",
    tags: ["docs", "swagger", "redoc", "openapi", "SAFE_GUARD_DOCS_URL", "DocsAuthMiddleware"],
    steps: [
{
  "title": "Set JWT_SECRET before using authentication",
  "body": "The JWT examples read the signing key from the environment. Generate a random key once, then set JWT_SECRET in the terminal that starts LenAPI. Replace the placeholder with the generated value.",
  "filename": "Terminal · macOS / Linux",
  "code": "python -c \"import secrets; print(secrets.token_urlsafe(48))\"\n\nexport JWT_SECRET=\"paste-the-generated-key-here\"\npython lenora.py run",
  "note": "In PyCharm, add JWT_SECRET to the run configuration’s environment variables. Keep the same secret across restarts and server instances. Store production secrets securely."
},
{
  "title": "Read the key in main.py",
  "body": "The key must be at least 32 bytes for HS256. If JWT_SECRET is missing, os.environ raises KeyError at startup.",
  "filename": "main.py",
  "code": "import os\nfrom lenapi import LENAPI, JWTAuth\n\napp = LENAPI()\nauth = JWTAuth(\n    os.environ[\"JWT_SECRET\"],\n    security_store=app.security_store,\n)"
},


      {
        "title": "DocsAuthMiddleware",
        "body": "Protect Swagger, ReDoc and OpenAPI using a configured authenticator. Alternatively enable SAFE_GUARD_DOCS_URL in settings for the built-in admin sign-in.",
        "code": "import os\nfrom lenapi import LENAPI, JWTAuth, DocsAuthMiddleware\n\napp = LENAPI()\nauth = JWTAuth(os.environ[\"JWT_SECRET\"], security_store=app.security_store)\napp.add_middleware(\n    DocsAuthMiddleware, auth=auth,\n    paths=(app.docs_url, app.redoc_url, app.openapi_url),\n)"
      },

      {
        title: "Make Swagger documentation private",
        body: "Set SAFE_GUARD_DOCS_URL to True to show an admin sign-in page at the base URL and protect Swagger/OpenAPI with database-backed admin sessions. Create an admin after the first migration.",
        code: `# settings.py\nSAFE_GUARD_DOCS_URL = True\n\n# First run\n# python lenora.py migration\n# python lenora.py admin`,
        note: "This protects documentation endpoints only. It does not automatically secure application API routes.",
      },
    ],
  },
  {
    id: "authorization",
    group: "Middleware",
    title: "Roles, permissions and ownership",
    eyebrow: "SECURITY · AUTHORIZATION",
    summary: "Protect routes with require_role(), require_permission(), and require_owner(). Learn which values go in JWT claims and which are loaded from the database.",
    readTime: "8 min",
    tags: ["authorization", "rbac", "role", "roles", "permission", "permissions", "ownership", "require_role", "require_permission", "require_owner", "jwt", "claims"],
    steps: [
      {
        title: "Define users and owned resources",
        body: "Store roles and permissions on the user record. Each document stores the ID of its owner. Assign roles and permissions through trusted application code.",
        code: `# app/models.py
from lenapi import model

class User(model.Model):
    email = model.EmailField(unique=True, nullable=False)
    password = model.StringField(max_length=255, nullable=False)
    roles = model.JSONField(default=list)
    permissions = model.JSONField(default=list)
    is_active = model.BooleanField(default=True)

class Document(model.Model):
    title = model.StringField(max_length=255)
    user_id = model.IntegerField(nullable=False)`,
        note: "For one role, use role = model.StringField(max_length=30, default=\"student\") and issue a role claim. For multiple roles, use the roles list shown here.",
      },
      {
        title: "Issue JWT claims at login",
        body: "After checking the password, issue a token with the user's ID as the subject and their stored roles and permissions as claims. Configure JWT_SECRET with a secret of at least 32 bytes.",
        code: `# app/router.py
import asyncio
import os
from pydantic import BaseModel
from lenapi import Router, JWTAuth, HTTPException, verify_password
from app.models import User

api = Router()
auth = JWTAuth(os.environ["JWT_SECRET"])

class LoginSchema(BaseModel):
    email: str
    password: str

@api.post("/login")
async def login(payload: LoginSchema):
    user = await User.aget(email=payload.email)
    if user is None or not user.is_active:
        raise HTTPException(401, "Invalid credentials")
    valid = await asyncio.to_thread(
        verify_password, payload.password, user.password
    )
    if not valid:
        raise HTTPException(401, "Invalid credentials")
    return await auth.issue_tokens(
        str(user.id),
        claims={"roles": user.roles, "permissions": user.permissions},
    )`,
        note: "For a single role use claims={\"role\": user.role}. Send the access token as Authorization: Bearer <access_token>. Claims reflect the values at issuance; existing tokens can retain old permissions until expiry or revocation.",
      },
      {
        title: "Restrict by role",
        body: "require_role() accepts a role string or a list of roles in the verified identity. Any one matching role grants access. The helper reads claims without querying the user table.",
        code: `from lenapi import Depends, require_role

admin_only = require_role("admin", auth=auth)
staff = require_role("admin", "supervisor", auth=auth)

@api.get("/admin/dashboard")
async def dashboard(identity=Depends(admin_only)):
    return {"user_id": identity["sub"]}

@api.get("/staff/reports")
async def reports(identity=Depends(staff)):
    return {"roles": identity.get("roles", [])}`,
        note: "A valid identity without a matching role receives 403. Missing or invalid bearer tokens receive 401.",
      },
      {
        title: "Restrict by permission",
        body: "require_permission() checks permissions or scope claims. By default any listed permission can grant access. Set match_all=True to require every listed permission.",
        code: `from lenapi import Depends, require_permission

read_courses = require_permission("courses:read", auth=auth)
edit_courses = require_permission(
    "courses:read", "courses:write", auth=auth, match_all=True
)

@api.get("/courses")
async def list_courses(identity=Depends(read_courses)):
    return {"message": "Read access granted"}

@api.patch("/courses/{course_id}")
async def update_course(course_id: int, identity=Depends(edit_courses)):
    return {"course_id": course_id, "message": "Edit access granted"}`,
      },
      {
        title: "Restrict by resource ownership",
        body: "require_owner() loads the resource using the path parameter and compares its owner field with the authenticated subject. The dependency returns the loaded object. Missing resources and ownership mismatches return 404.",
        code: `from lenapi import Depends, require_owner
from app.models import Document

async def get_document(document_id: str):
    if not document_id.isdecimal():
        return None
    return await Document.aget(id=int(document_id))

document_owner = require_owner(
    get_document,
    auth=auth,
    path_param="document_id",
    owner_field="user_id",
)

@api.get("/documents/{document_id}")
async def read_document(document=Depends(document_owner)):
    return {"id": document.id, "title": document.title}

@api.post("/documents")
async def create_document(title: str, identity=Depends(auth)):
    document = await Document.acreate(
        title=title, user_id=int(identity["sub"])
    )
    return {"id": document.id}`,
        note: "path_param defaults to \"id\" and owner_field defaults to \"user_id\". Set them to match your route and model. The helper also accepts user_id or id as identity claims when sub is absent.",
      },
      {
        title: "Mount the router",
        body: "Include the router on the application, then run migrations for the models. Create users with hashed passwords and assign permissions through an authorized process before trying the protected routes.",
        code: `# main.py
from lenapi import LENAPI
from app.router import api

app = LENAPI()
app.include_router(api)`,
      },
    ],
  },
  {
    "id": "signals",
    "group": "Data layer",
    "title": "Model signals",
    "eyebrow": "SIGNALS · MODEL LIFECYCLE",
    "summary": "Run sync or async receivers when models are saved or deleted.",
    "readTime": "5 min",
    "tags": [
      "signals",
      "pre_save",
      "post_save",
      "pre_delete",
      "post_delete",
      "connect",
      "disconnect"
    ],
    "steps": [
      {
        "title": "Connect model specific receivers",
        "body": "Use sender to limit a receiver to one model. Import this module during startup. Save signals receive created; delete signals receive the instance.",
        "filename": "app/signals.py",
        "code": "from lenapi import signals\nfrom app.models import Student\n\n@signals.pre_save.connect(sender=Student)\ndef before_save(sender, instance, **kwargs):\n    instance.email = instance.email.strip().lower()\n\n@signals.post_save.connect(sender=Student)\ndef after_save(sender, instance, created, **kwargs):\n    if created:\n        print(\"Created\", instance.id)\n\n@signals.pre_delete.connect(sender=Student)\ndef before_delete(sender, instance, **kwargs):\n    print(\"Deleting\", instance.id)\n\n@signals.post_delete.connect(sender=Student)\ndef after_delete(sender, instance, **kwargs):\n    print(\"Deleted\", instance.id)"
      },
      {
        "title": "Async receivers",
        "body": "Async receivers run with async model operations. A sync save or delete cannot await an async receiver.",
        "code": "from lenapi import signals\nfrom app.models import Student\n\n@signals.post_save.connect(sender=Student)\nasync def on_student_saved(sender, instance, created, **kwargs):\n    if created:\n        print(\"New student:\", instance.id)\n\nasync def register_student():\n    return await Student.acreate(email=\"student@example.com\")"
      },
      {
        "title": "Global receivers and disconnect",
        "body": "Omit sender to receive events from every model. Disconnect using the same sender and receiver or dispatch_uid.",
        "code": "from lenapi import signals\nfrom app.models import Student\n\ndef audit(sender, instance, **kwargs):\n    print(sender.__name__, instance)\n\nsignals.post_save.connect(audit, dispatch_uid=\"audit\")\nsignals.post_save.disconnect(dispatch_uid=\"audit\")\n\nsignals.post_save.connect(audit, sender=Student)\nsignals.post_save.disconnect(audit, sender=Student)"
      },
      {
        "title": "Load receivers",
        "body": "Import the registration module when the application starts. Post-save can run before a surrounding transaction commits; use transaction.on_commit for effects that must wait for commit.",
        "filename": "main.py",
        "code": "from lenapi import LENAPI\nimport app.signals\n\napp = LENAPI()"
      }
    ]
  },
  {
    "id": "graphql",
    "group": "Build APIs",
    "title": "GraphQL integration",
    "eyebrow": "GRAPHQL · OPTIONAL",
    "summary": "Expose queries and mutations through an optional GraphQL router.",
    "readTime": "5 min",
    "tags": [
      "graphql",
      "query",
      "mutation",
      "graphql-core"
    ],
    "steps": [
      {
        "title": "Install and mount",
        "body": "Install the optional extra. Define a query and mutation using types exported by lenapi.graphql.",
        "code": "python -m pip install 'lenapi[graphql]'",
        "filename": "Terminal"
      },
      {
        "title": "Define the schema",
        "body": "Resolvers receive the root and info; info.context defaults to the LenAPI request. Replace the example mutation with authorized database logic for real data.",
        "filename": "main.py",
        "code": "from lenapi import LENAPI, graphql\n\napp = LENAPI()\n\ndef greet(root, info, name=\"world\"):\n    return f\"Hello, {name}!\"\n\ndef create_greeting(root, info, name):\n    return f\"Created greeting for {name}\"\n\nquery = graphql.GraphQLObjectType(\"Query\", {\n    \"greeting\": graphql.GraphQLField(\n        graphql.GraphQLString,\n        args={\"name\": graphql.GraphQLArgument(graphql.GraphQLString)},\n        resolve=greet,\n    ),\n})\nmutation = graphql.GraphQLObjectType(\"Mutation\", {\n    \"createGreeting\": graphql.GraphQLField(\n        graphql.GraphQLString,\n        args={\"name\": graphql.GraphQLArgument(\n            graphql.GraphQLNonNull(graphql.GraphQLString))},\n        resolve=create_greeting,\n    ),\n})\nschema = graphql.GraphQLSchema(query=query, mutation=mutation)\napp.include_router(graphql.GraphQLRouter(schema, path=\"/graphql\").router)"
      },
      {
        "title": "Send a query or mutation",
        "body": "POST JSON to /graphql. GET supports queries only; mutations require POST.",
        "code": "import requests\n\nurl = \"http://127.0.0.1:8009/graphql\"\nprint(requests.post(url, json={\"query\": '{ greeting(name: \"Ada\") }'}).json())\nprint(requests.post(url, json={\n    \"query\": 'mutation { createGreeting(name: \"Ada\") }'\n}).json())"
      }
    ]
  },
  {
    "id": "soap",
    "group": "Build APIs",
    "title": "SOAP integration",
    "eyebrow": "SOAP · OPTIONAL",
    "summary": "Publish SOAP 1.1 operations and a generated WSDL.",
    "readTime": "4 min",
    "tags": [
      "soap",
      "wsdl",
      "xml",
      "defusedxml"
    ],
    "steps": [
      {
        "title": "Install SOAP",
        "body": "The optional extra installs the XML parsing dependency.",
        "filename": "Terminal",
        "code": "python -m pip install 'lenapi[soap]'"
      },
      {
        "title": "Register an operation",
        "body": "The service accepts named scalar arguments and supports sync and async functions. The WSDL is available at /soap?wsdl.",
        "filename": "main.py",
        "code": "from lenapi import LENAPI, soap\n\napp = LENAPI()\nservice = soap.SOAPService(\n    \"Calculator\", target_namespace=\"https://example.com/calculator\"\n)\n\n@service.operation\ndef add(left: int, right: int) -> int:\n    return left + right\n\napp.include_router(service.router(path=\"/soap\"))"
      },
      {
        "title": "Call the service",
        "body": "Send a SOAP envelope to the service. Use a trusted client and protect sensitive operations with authentication.",
        "code": "import requests\n\nxml = \"\"\"<soap:Envelope xmlns:soap=\"http://schemas.xmlsoap.org/soap/envelope/\">\n<soap:Body><add xmlns=\"https://example.com/calculator\">\n<left>2</left><right>3</right>\n</add></soap:Body></soap:Envelope>\"\"\"\nresponse = requests.post(\"http://127.0.0.1:8009/soap\",\n    data=xml.encode(), headers={\"Content-Type\": \"text/xml\"}, timeout=15)\nprint(response.status_code, response.text)"
      }
    ]
  },
  {
    "id": "monitoring-dependencies",
    "group": "Middleware",
    "title": "Monitoring dependencies",
    "eyebrow": "MONITORING · OPERATIONS",
    "summary": "Install resource monitoring and collect HTTP metrics.",
    "readTime": "4 min",
    "tags": [
      "monitoring",
      "psutil",
      "metrics",
      "prometheus",
      "admin",
      "resources"
    ],
    "steps": [
      {
        "title": "Install resource monitoring",
        "body": "The monitoring extra installs psutil for the admin Resource Monitor. Enable the admin console and grant a superadmin account to view CPU, memory, PID and thread information. Set ADMIN_MONITORING_ENABLED=False to hide it.",
        "filename": "Terminal",
        "code": "python -m pip install 'lenapi[monitoring]'"
      },
      {
        "title": "Collect request metrics",
        "body": "MetricsMiddleware tracks counts and duration totals in each process. Resource monitoring and HTTP metrics are separate features.",
        "filename": "main.py",
        "code": "from lenapi import LENAPI, MetricsMiddleware\n\napp = LENAPI()\napp.add_middleware(MetricsMiddleware)\n\n@app.get(\"/\")\ndef home():\n    return {\"message\": \"Running\"}"
      },
      {
        "title": "Expose protected Prometheus metrics",
        "body": "PrometheusMiddleware requires an authenticator. Its counters are local to each process; configure your monitoring system to authenticate when scraping.",
        "filename": "main.py",
        "code": "from lenapi import LENAPI, PrometheusMiddleware, authentication\n\napp = LENAPI()\nauth = authentication(\"jwt\", app=app)\napp.add_middleware(PrometheusMiddleware, auth=auth, path=\"/metrics\")"
      }
    ]
  },
  {
    id: "otp",
    group: "Security",
    title: "One-time passwords (OTP)",
    eyebrow: "OTP · VERIFICATION",
    summary: "Configure the OTP secret and generate and verify expiring codes.",
    readTime: "4 min",
    tags: ["otp", "generate_otp", "verify_otp", "LENAPI_OTP_SECRET", "email", "phone", "environment"],
    steps: [
      {
        title: "Set the OTP secret in .env",
        body: "When using shared security storage, set LENAPI_OTP_SECRET to at least 32 bytes. Generate a random value once and use the same value on every worker. Keep the .env file out of Git.",
        filename: "Terminal",
        code: `python -c "import secrets; print(secrets.token_hex(32))"`,
      },
      {
        title: "Load the environment before starting LenAPI",
        body: "Paste the generated value into .env. If your deployment already supplies environment variables, no shell export is needed. For local .env loading, install python-dotenv and call load_dotenv before creating the app.",
        filename: ".env",
        code: `LENAPI_OTP_SECRET=replace_with_generated_value`,
        note: "On Coolify, set LENAPI_OTP_SECRET in the application's environment variables and restart the application. Do not generate a new secret on every restart.",
      },
      {
        title: "Load .env in main.py",
        body: "Install python-dotenv if needed with python -m pip install python-dotenv.",
        filename: "main.py",
        code: `from dotenv import load_dotenv\nfrom lenapi import LENAPI\n\nload_dotenv()\napp = LENAPI()`,
      },
      {
        title: "Generate and verify a code",
        body: "Use the same identifier for generation and verification. Deliver the code by email or SMS. Verification returns a boolean and a successful code can be used once. Defaults are six digits, ten minutes and five attempts.",
        filename: "app/router.py",
        code: `from lenapi import Router\nfrom pydantic import BaseModel\n\napi = Router(prefix="/auth")\n\nclass SendCode(BaseModel):\n    email: str\n\nclass VerifyCode(BaseModel):\n    email: str\n    token: str\n\n@api.post("/send-code")\nasync def send_code(payload: SendCode):\n    code = await api.generate_otp(identifier=payload.email, minutes=20, attempt=3)\n    await send_email(payload.email, f"Your code is {code}")\n    return {"sent": True}\n\n@api.post("/verify-code")\nasync def verify_code(payload: VerifyCode):\n    valid = await api.verify_otp(identifier=payload.email, token=payload.token)\n    return {"valid": valid}`,
        note: "Provide your own send_email function and include the router with app.include_router(api). Rate limit both routes. Router OTP methods require an active request. The application also exposes app.generate_otp() and app.verify_otp().",
      },
    ],
  },
  {
  "id": "email",
  "group": "Realtime and services",
  "title": "Email with SMTP, IMAP and POP",
  "eyebrow": "EMAIL · SERVICES",
  "summary": "Send, queue and retrieve email using Python's built-in mail libraries.",
  "readTime": "7 min",
  "tags": [
    "email",
    "smtp",
    "imap",
    "pop",
    "background",
    "html",
    "attachments"
  ],
  "steps": [
    {
      "title": "Configure the protocols you need",
      "body": "Run these commands from your project directory. Each adds missing settings to settings.py and preserves existing values. No extra mail package is required.",
      "filename": "Terminal",
      "code": "python lenora.py email_smtp\npython lenora.py email_imap\npython lenora.py email_pop"
    },
    {
      "title": "Set server credentials",
      "body": "Replace the example hosts and addresses with your provider's settings. Load environment variables before creating LENAPI(). Set TLS or SSL for SMTP, and use SSL for incoming mail.",
      "filename": "settings.py",
      "code": "import os\n\nEMAIL_HOST = \"smtp.example.com\"\nEMAIL_PORT = 587\nEMAIL_USERNAME = \"support@example.com\"\nEMAIL_PASSWORD = os.getenv(\"EMAIL_PASSWORD\")\nEMAIL_FROM = \"support@example.com\"\nEMAIL_USE_TLS = True\nEMAIL_USE_SSL = False\nEMAIL_TIMEOUT = 30\n\nEMAIL_IMAP_HOST = \"imap.example.com\"\nEMAIL_IMAP_PORT = 993\nEMAIL_IMAP_USERNAME = \"support@example.com\"\nEMAIL_IMAP_PASSWORD = os.getenv(\"EMAIL_IMAP_PASSWORD\")\nEMAIL_IMAP_USE_SSL = True\n\nEMAIL_POP_HOST = \"pop.example.com\"\nEMAIL_POP_PORT = 995\nEMAIL_POP_USERNAME = \"support@example.com\"\nEMAIL_POP_PASSWORD = os.getenv(\"EMAIL_POP_PASSWORD\")\nEMAIL_POP_USE_SSL = True",
      "note": "Use your deployment's environment variables or load a local .env with python-dotenv before settings are imported. Keep credentials out of Git. For implicit SMTP SSL on port 465, set EMAIL_USE_TLS=False and EMAIL_USE_SSL=True."
    },
    {
      "title": "Send from a router",
      "body": "The router resolves the hosting application's email service during a request. Supply HTML directly or read your own HTML file into html_format. Attachments are local file paths inside EMAIL_ATTACHMENT_ROOTS. See Email security and delivery controls for queue encryption and limits.",
      "filename": "app/router.py",
      "code": "from lenapi import Router\n\napi = Router()\n\n@api.post(\"/welcome\")\nasync def welcome():\n    result = await api.send_email(\n        to=\"user@example.com\",\n        subject=\"Welcome\",\n        message=\"Your account is ready.\",\n        html_format=\"<h1>Welcome</h1>\",\n        cc=[\"manager@example.com\"],\n        bcc=[\"audit@example.com\"],\n        attachments=[\"files/invoice.pdf\"],\n    )\n    return {\"refused\": result[\"refused\"]}"
    },
    {
      "title": "Read an inbox",
      "body": "IMAP supports folders and unread filtering. Messages are not marked read unless mark_read=True. POP retrieves from the mailbox and does not support folders or read flags. Both return parsed message fields and attachment bytes.",
      "filename": "app/router.py",
      "code": "from lenapi import Router\n\napi = Router()\n\n@api.get(\"/inbox\")\nasync def inbox():\n    emails = await api.receive_email(\n        protocol=\"imap\", folder=\"INBOX\", limit=20,\n        unread_only=True, mark_read=False,\n    )\n    return [{\"id\": m[\"id\"], \"subject\": m[\"subject\"],\n             \"from\": m[\"from\"], \"message\": m[\"message\"]} for m in emails]\n\n@api.get(\"/pop-inbox\")\nasync def pop_inbox():\n    emails = await api.receive_email(protocol=\"pop\", limit=20)\n    return [{\"id\": m[\"id\"], \"subject\": m[\"subject\"]} for m in emails]",
      "note": "Protect inbox routes with authentication and authorization. Attachment data is bytes, so encode it or serve it through a protected file response when returning it to clients."
    },
    {
      "title": "Configure background delivery",
      "body": "Export the queue from main.py for worker discovery. configure_email registers the delivery handler. The default database queue requires a configured SQL database.",
      "filename": "main.py",
      "code": "from lenapi import LENAPI, configure_email\nfrom app.router import api\n\napp = LENAPI()\nqueue = configure_email(app, max_attempts=3, retry_delay=60)\napp.include_router(api)"
    },
    {
      "title": "Queue or schedule email",
      "body": "A queued send returns a job ID. Start the worker alongside the API. Use a shared database or Redis queue when running separate processes.",
      "filename": "app/router.py",
      "code": "from datetime import datetime, timedelta, timezone\nfrom lenapi import Router\n\napi = Router()\n\n@api.post(\"/welcome\")\nasync def welcome():\n    job = await api.send_email(\n        to=\"user@example.com\", subject=\"Welcome\",\n        message=\"Your account is ready.\", background=True,\n    )\n    return {\"job_id\": job[\"job_id\"]}\n\n@api.post(\"/reminder\")\nasync def reminder():\n    job = await api.send_email(\n        to=\"user@example.com\", subject=\"Reminder\",\n        message=\"Your class starts soon.\",\n        scheduled_at=datetime.now(timezone.utc) + timedelta(hours=1),\n    )\n    return {\"job_id\": job[\"job_id\"]}"
    },
    {
      "title": "Run the worker",
      "body": "Run the worker in a separate process with the same settings as the API. Delivery can be retried after failure; SMTP delivery may be duplicated if a worker stops after sending.",
      "filename": "Terminal",
      "code": "python lenora.py background-worker\n# In another terminal\npython lenora.py run"
    },
    {
      "title": "Use the application directly",
      "body": "LENAPI exposes the same methods. For synchronous code use send_email_sync() or receive_email_sync(). Background scheduling is available on the async send method.",
      "code": "from lenapi import LENAPI\n\napp = LENAPI()\n\n@app.post(\"/send\")\nasync def send():\n    await app.send_email(\n        to=\"user@example.com\", subject=\"Hello\", message=\"Hello\",\n    )\n    return {\"sent\": True}"
    }
  ]
},
  {
  "id": "email-security",
  "group": "Realtime and services",
  "title": "Email security and delivery controls",
  "eyebrow": "EMAIL · OPERATIONS",
  "summary": "Configure sender domains, limits, encrypted queues and scheduled delivery.",
  "readTime": "10 min",
  "tags": [
    "email",
    "smtp",
    "queue",
    "security",
    "schedule"
  ],
  "steps": [
    {
      "title": "Configure delivery policy",
      "body": "Domain lists apply to the sender. An empty allow list permits any domain subject to SAME_DOMAIN and the deny list. EMAIL_FROM is optional and defaults to EMAIL_USERNAME. A per-send email_from overrides it within policy.",
      "filename": "settings.py",
      "code": "SAME_DOMAIN = True\nALLOW_EMAIL_DOMAINS = []\nDISALLOWED_EMAIL_DOMAINS = []\n# EMAIL_FROM = \"support@example.com\"\n\nEMAIL_MAX_MESSAGE_SIZE = 35 * 1024 * 1024\nEMAIL_MAX_BODY_SIZE = 1024 * 1024\nEMAIL_MAX_RECIPIENTS = 50\nEMAIL_MAX_CONCURRENT_SENDS = 5\nEMAIL_MAX_ATTACHMENT_SIZE = 10 * 1024 * 1024\nEMAIL_MAX_TOTAL_ATTACHMENT_SIZE = 25 * 1024 * 1024\nEMAIL_MAX_ATTACHMENTS = 10\nEMAIL_ATTACHMENT_ROOTS = [BASE_DIR / \"mail_attachments\"]\nEMAIL_VERIFY_TLS = True\nEMAIL_RATE_LIMIT = \"100/minute\"",
      "note": "TLS certificate verification is required. SMTP authentication requires TLS or SSL. Attachment paths must be inside trusted configured directories. Rate limits use the configured security store; concurrency is per process."
    },
    {
      "title": "Protect persistent queues",
      "body": "Install the optional encryption extra and set the same secret in the API and worker environments. Generate a Fernet key once and keep it outside Git. Persistent queues require this key unless plaintext is explicitly allowed.",
      "filename": "Terminal",
      "code": "python -m pip install 'lenapi[email-security]'\npython -c \"from cryptography.fernet import Fernet; print(Fernet.generate_key().decode())\""
    },
    {
      "title": "Set queue policy",
      "body": "Completed messages are removed from the payload immediately by default. Failed messages are retained for the configured period for manual resend. Retry settings apply to temporary delivery failures.",
      "filename": "settings.py",
      "code": "EMAIL_QUEUE_KEY = os.getenv(\"EMAIL_QUEUE_KEY\")\nEMAIL_QUEUE_ALLOW_PLAINTEXT = False\nEMAIL_RETAIN_SENT = False\nEMAIL_RETAIN_TIME = 3600\nEMAIL_FAILED_RETENTION_SECONDS = 3600\nEMAIL_MAX_RETRIES = 1\nEMAIL_RETRY_DELAY_SECONDS = 60",
      "note": "Setting EMAIL_QUEUE_ALLOW_PLAINTEXT=True permits unencrypted persistent payloads. Rotate keys only after draining jobs encrypted with the old key. SMTP can deliver twice if a worker crashes after sending."
    },
    {
      "title": "Manage jobs",
      "body": "Use a protected route and verify that the caller owns the job before calling these methods. A job can be cancelled only before delivery starts. Resend requires a retained payload and creates a new job.",
      "filename": "app/router.py",
      "code": "from lenapi import Router\n\napi = Router()\n\n@api.post(\"/schedule\")\nasync def schedule():\n    return await api.send_email(\n        to=\"user@example.com\", subject=\"Reminder\",\n        message=\"Your class starts soon.\", scheduled_at=300,\n    )\n\n# Inside authenticated handlers, after checking job ownership:\n# await api.email_status(job_id=job_id)\n# await api.unschedule_email(job_id=job_id)\n# await api.unqueue_email(job_id=job_id)\n# await api.cancel_email(job_id=job_id)\n# await api.resend_email(job_id=job_id)",
      "note": "scheduled_at accepts nonnegative seconds or a timezone-aware datetime. Omitting it sends directly unless background=True. Run the background worker for queued delivery."
    },
    {
      "title": "Override the sender for one message",
      "body": "The per-message sender takes precedence over EMAIL_FROM and EMAIL_USERNAME. Sender domain restrictions still apply.",
      "filename": "app/router.py",
      "code": "from lenapi import Router\n\napi = Router()\n\n@api.post(\"/send-receipt\")\nasync def send_receipt():\n    result = await api.send_email(\n        to=\"customer@example.com\",\n        email_from=\"billing@example.com\",\n        subject=\"Payment receipt\",\n        message=\"Your payment was received.\",\n        html_format=\"<p>Your payment was received.</p>\",\n        cc=[\"accounts@example.com\"],\n        bcc=[\"audit@example.com\"],\n    )\n    return {\"refused\": result[\"refused\"]}"
    },
    {
      "title": "Send an HTML template and attachment",
      "body": "Read a developer-owned template and supply an attachment from an allowed directory. Escape user-provided values when rendering HTML.",
      "filename": "app/email_tasks.py",
      "code": "from pathlib import Path\nfrom html import escape\n\nasync def send_welcome(api, email, name):\n    template = Path(\"templates/welcome.html\").read_text(encoding=\"utf-8\")\n    html = template.replace(\"{{name}}\", escape(name))\n    return await api.send_email(\n        to=email, subject=\"Welcome\",\n        message=f\"Welcome, {name}.\", html_format=html,\n        attachments=[\"mail_attachments/guide.pdf\"],\n        background=True,\n    )",
      "note": "Set EMAIL_ATTACHMENT_ROOTS = [BASE_DIR / \"mail_attachments\"] and configure the queue before using background=True."
    },
    {
      "title": "Choose direct, background or scheduled delivery",
      "body": "Direct sending waits for SMTP. Background and scheduled sends return a job_id. A delay is measured in seconds from enqueueing. A timezone-aware datetime is also supported.",
      "filename": "app/email_tasks.py",
      "code": "from datetime import datetime, timedelta, timezone\n\nasync def delivery_examples(api):\n    direct = await api.send_email(\n        to=\"user@example.com\", subject=\"Hello\", message=\"Hello\",\n    )\n    queued = await api.send_email(\n        to=\"user@example.com\", subject=\"Welcome\", message=\"Welcome\",\n        background=True,\n    )\n    scheduled = await api.send_email(\n        to=\"user@example.com\", subject=\"Reminder\", message=\"Class soon\",\n        scheduled_at=300,\n    )\n    scheduled_at = datetime.now(timezone.utc) + timedelta(hours=1)\n    later = await api.send_email(\n        to=\"user@example.com\", subject=\"Reminder\", message=\"Class soon\",\n        scheduled_at=scheduled_at,\n    )\n    return queued[\"job_id\"], scheduled[\"job_id\"], later[\"job_id\"]"
    },
    {
      "title": "Check and manage a job",
      "body": "Store the returned job ID with its owner in your application database. Call these helpers only after authenticating the caller and checking ownership. Cancellation succeeds only before processing begins.",
      "filename": "app/email_tasks.py",
      "code": "async def job_status(api, owned_job_id):\n    return await api.email_status(job_id=owned_job_id)\n\nasync def cancel_scheduled(api, owned_job_id):\n    return await api.unschedule_email(job_id=owned_job_id)\n\nasync def cancel_queued(api, owned_job_id):\n    return await api.unqueue_email(job_id=owned_job_id)\n\nasync def cancel_either(api, owned_job_id):\n    return await api.cancel_email(job_id=owned_job_id)\n\nasync def resend_retained(api, owned_job_id):\n    return await api.resend_email(job_id=owned_job_id)",
      "note": "These are application helpers. Pass the Router or LENAPI instance during a request. Resending creates a new job and requires a retained payload. Never expose arbitrary job IDs without an ownership check."
    },
    {
      "title": "Send synchronously",
      "body": "For synchronous handlers use send_email_sync(). For async handlers use await send_email(). Queue scheduling uses the async API.",
      "filename": "main.py",
      "code": "from lenapi import LENAPI\n\napp = LENAPI()\n\n@app.post(\"/send\")\ndef send():\n    result = app.send_email_sync(\n        to=\"user@example.com\", subject=\"Hello\", message=\"Hello\",\n    )\n    return {\"refused\": result[\"refused\"]}"
    }
  ]
},
  {
    id: "dependencies",
    group: "Security",
    title: "Dependencies and shared logic",
    eyebrow: "GUIDE 13 · DEPENDENCY INJECTION",
    summary: "Reuse route logic for authentication, database access, and request-scoped services.",
    readTime: "5 min",
    tags: ["Depends", "dependency", "auth", "session", "injection"],
    steps: [
      {
        title: "Create a dependency",
        body: "A dependency is a normal sync or async callable. Its typed inputs are resolved like endpoint parameters. If a dependency and route both declare user_id, LenAPI passes the matching path value into the dependency, then injects its return value into the route parameter.",
        code: `from lenapi import Depends, LENAPI\n\napp = LENAPI()\n\ndef current_user(user_id: int):\n    return {"id": user_id, "name": "Tolu"}\n\n@app.post("/profile/{user_id}")\ndef profile(user_id: int, user: dict = Depends(current_user)):\n    return user`,
        note: "For POST /profile/12, current_user receives user_id=12 and profile receives the dependency result as user. This example demonstrates injection; replace it with real authentication and authorization logic before using it to protect data.",
      },
      {
        title: "Reuse an authenticator",
        body: "Use Depends for identity in a handler, or pass auth= to enforce authentication at route dispatch and include its security scheme in OpenAPI.",
        code: `from lenapi import Depends, LENAPI, Router, authentication\n\napp = LENAPI()\nauthenticate = authentication("jwt", app=app)\napi = Router(prefix="/api")\n\n@api.get("/profile", auth=authenticate)\ndef profile(user=Depends(authenticate)):\n    return {"user": user}\n\napp.include_router(api)`,
        note: "Dependencies are cached within one request. Sync dependencies run off the event loop so blocking callback code does not stall async routes.",
      },
    ],
  },
  {
    id: "admin-console",
    group: "Security",
    title: "Admin console and project models",
    eyebrow: "OPERATIONS GUIDE · ADMINISTRATION",
    summary: "Enable the optional model admin, choose exposed models and fields, and manage mounted projects from one primary login.",
    readTime: "7 min",
    tags: ["admin", "admin UI", "app/admin.py", "ADMIN_ENABLED", "permissions", "monitoring", "CPU", "RAM", "mounted projects"],
    steps: [
      {
        title: "Enable the admin console",
        body: "The optional /admin/ console is separate from protected Swagger/ReDoc docs. Enable it in settings.py, create the framework tables with migration, then create the first admin through the CLI. Admin accounts are stored in the configured database. Do not add passwords to a URL or source file.",
        code: `# settings.py\nADMIN_ENABLED = True\nADMIN_URL = "/admin/"\nADMIN_MONITORING_ENABLED = True\n\n# First setup, from the generated project directory\npython lenora.py migration\npython lenora.py admin\npython lenora.py run`,
        note: "Keep the admin console disabled when it is not needed. Use HTTPS in deployed environments and protect admin credentials as production secrets.",
      },
      {
        title: "Explicitly register the models and fields to expose",
        body: "Create app/admin.py and register only the models the admin should manage. fields sets the visible/editable allow-list, readonly shows a field without permitting edits, and exclude hides sensitive fields. Credential fields remain protected. The admin supports listing, reading, editing, and deleting records; create records through your app's own API or service logic.",
        code: `# app/admin.py\nfrom lenapi.admin import admin\nfrom .models import Student, Course, Invoice, Staff\n\nadmin.register(\n    Student,\n    fields=("person_name", "course", "email", "profile_image"),\n    readonly=("email",),\n    exclude=("password", "private_notes"),\n)\n\nadmin.register(Course, fields=("title", "description", "is_active"))\n\nadmin.register(\n    Invoice,\n    fields=("invoice_number", "student_id", "amount", "status"),\n    readonly=("invoice_number",),\n    exclude=("payment_token", "provider_response"),\n)\n\nadmin.register(\n    Staff,\n    fields=("name", "work_email", "department"),\n    readonly=("work_email",),\n    exclude=("password", "salary", "hr_notes"),\n)`,
      },
      {
        title: "Grant access per model",
        body: "A superadmin can create admin accounts and grant view, read, write, and delete access per model. view controls whether the model appears in navigation; read permits listing/viewing records; write permits updates; delete permits removal. Keep permissions narrow because the admin UI operates directly on registered model data.",
      },
      {
        title: "Use one admin entry for mounted projects",
        body: "When the primary app mounts sibling projects with app.mount(), its /admin/ groups registered models under each project name and runs queries through each project's own database configuration. Enable admin and create the admin login only in the primary project. In mounted projects, keep ADMIN_ENABLED=False and use their own app/admin.py files to register exposed models. The primary admin only discovers projects that are actually mounted.",
        code: `# win/main.py\nfrom lenapi import LENAPI\n\napp = LENAPI()\napp.mount("/gamer", "games")\n\n# win/settings.py\nADMIN_ENABLED = True\n\n# games/settings.py\nADMIN_ENABLED = False\n\n# games/app/admin.py\nfrom lenapi.admin import admin\nfrom .models import Game\n\nadmin.register(Game, fields=("title", "is_published"))`,
        note: "Mounted-project permission keys are prefixed with the project name, for example games:game. Same-named models in different projects therefore keep distinct permissions.",
      },
      {
        title: "Optionally monitor the application process",
        body: "With the admin enabled, install the monitoring extra and enable ADMIN_MONITORING_ENABLED. The page displays CPU and RAM metrics, the LenAPI process ID, and thread count. This is an on-demand operational view, not an alerting system or full host monitoring service.",
        code: `python -m pip install 'lenapi[monitoring]'\n\n# settings.py\nADMIN_ENABLED = True\nADMIN_MONITORING_ENABLED = True`,
      },
    ],
  },
  {
    id: "websockets",
    group: "Realtime and services",
    title: "WebSockets: chat, video signaling, JSON, text, and bytes",
    eyebrow: "GUIDE 14 · REALTIME",
    summary: "Mount a ready-made WebSocket service or handle low-level ASGI WebSocket connections directly.",
    readTime: "12 min",
    tags: ["websocket", "WebSocketService", "chat", "video", "json", "text", "message", "byte", "binary", "rooms", "room_id", "WebRTC", "heartbeat", "origin", "authentication", "send", "disconnect"],
    steps: [
      {
        title: "Configure trusted browser origins",
        body: "WebSockets keep a two-way connection open for chat, live updates, notifications, and WebRTC signaling. Set WEBSOCKET_ALLOWED_ORIGINS in settings.py to the exact browser origins that may open a socket. The generated default is an empty list, so the handshake is rejected until you add an origin.",
        code: `# settings.py\nWEBSOCKET_ALLOWED_ORIGINS = [\n    "http://127.0.0.1:8009",\n    "https://app.example.com",\n]`,
        note: "An origin includes scheme, hostname, and optional port. Origin checks are not user authentication. Add an authenticator to private sockets, and always check whether the authenticated user may join the requested room.",
      },
      {
        title: "Create and mount an authenticated chat service",
        body: "WebSocketService configures the URL, accepted message shape, optional authentication callback, origin allowlist, payload-size limit, heartbeat, and connection limits. If allowed_origins is omitted, LenAPI reads WEBSOCKET_ALLOWED_ORIGINS from settings.py. An authenticator is a sync or async callable receiving a Request; return an identity when allowed, or None/False to reject.",
        code: `from lenapi import LENAPI, WebSocketService\n\napp = LENAPI()\n\ndef authenticate(request):\n    # Replace with real session/token validation.\n    session_id = request.cookies.get("session_id")\n    return {"user_id": "123"} if session_id == "valid-session" else None\n\nchat = WebSocketService(\n    path="/ws/chat/{room_id}",\n    type="chat",\n    auth=authenticate,\n    max_message_size=64_000,\n    heartbeat_seconds=30,\n    max_connections=6,\n    max_total_connections=100,\n)\napp.include_router(chat.router())`,
        note: "Browser WebSocket APIs cannot set arbitrary Authorization headers. Browser applications typically authenticate with a secure HttpOnly cookie or a custom authenticator that validates a short-lived credential. Do not treat a room ID as an access-control check.",
      },
      {
        title: "Create a room and invite participants",
        body: "Generate the room ID with an ordinary HTTP endpoint, then pass the returned WebSocket path to participants. The service adds the room to its in-memory map when the first socket connects. A random ID can make guessing harder, but it is not authorization and is not stored as a durable room record.",
        code: `from uuid import uuid4\nfrom pydantic import BaseModel\n\nclass RoomInvite(BaseModel):\n    room_id: str\n    websocket_path: str\n\n@app.post("/rooms", response_model=RoomInvite)\ndef create_room():\n    room_id = uuid4().hex\n    return {\n        "room_id": room_id,\n        "websocket_path": f"/ws/chat/{room_id}",\n    }`,
      },
      {
        title: "Pick a message type",
        body: "chat relays JSON objects for room conversations. video accepts WebRTC signaling objects named offer, answer, and candidate. json relays any JSON value on a fixed path. message relays plain text. byte relays binary frames. Chat/video use a room ID; JSON, message, and byte can use fixed paths without one.",
        code: `chat = WebSocketService(path="/ws/chat/{room_id}", type="chat")\nvideo = WebSocketService(path="/ws/video/{room_id}", type="video")\njson_feed = WebSocketService(path="/ws/json", type="json")\ntext_feed = WebSocketService(path="/ws/message", type="message")\nbytes_feed = WebSocketService(path="/ws/byte", type="byte")\n\n# Chat: {"type": "chat.message", "text": "Hi"}\n# Video signaling: {"type": "offer", "sdp": "..."}\n# JSON accepts any JSON value, including object, array, string, number, boolean, or null.`,
      },
      {
        title: "Use the room relay from an HTTP route",
        body: "A normal HTTP handler can publish to currently connected clients or disconnect everyone in a room. send() returns the number of clients that received the event. It does not queue messages for clients that connect later.",
        code: `@app.post("/rooms/{room_id}/announce")\nasync def announce(room_id: str, data: dict):\n    delivered = await chat.send(room_id, data)\n    return {"room_id": room_id, "delivered": delivered}\n\n@app.delete("/rooms/{room_id}/connections")\nasync def close_room(room_id: str):\n    disconnected = await chat.disconnect(room_id)\n    return {"room_id": room_id, "disconnected": disconnected}`,
        note: "Protect these HTTP routes with authentication and authorization too. WebSocket room operations are separate from ordinary HTTP route security.",
      },
      {
        title: "Set payload, heartbeat, and connection limits",
        body: "max_message_size is measured in bytes and applies to incoming and service.send payloads. heartbeat_seconds controls an idle ping/pong check; set it to None to disable the application heartbeat. max_connections limits a room, while max_total_connections limits all rooms managed by this process.",
        code: `chat = WebSocketService(\n    path="/ws/chat/{room_id}",\n    type="chat",\n    max_message_size=64_000,\n    max_connections=6,\n    max_total_connections=100,\n    heartbeat_seconds=30,\n)`,
        note: "The built-in video type caps rooms at two participants by default. Explicitly set max_connections to change that limit. Limits and heartbeat state are per worker because room membership is in local process memory.",
      },
      {
        title: "Connect a browser chat client",
        body: "Use ws:// on an HTTP page and wss:// on an HTTPS page. The service relays each message to every client currently connected to the same room, including the sender. Render incoming user content as text instead of inserting it as HTML.",
        code: `const roomId = new URLSearchParams(location.search).get("room");\nconst scheme = location.protocol === "https:" ? "wss:" : "ws:";\nconst socket = new WebSocket(scheme + "//" + location.host + "/ws/chat/" + roomId);\n\nsocket.addEventListener("open", () => console.log("connected"));\nsocket.addEventListener("message", (event) => {\n  const message = JSON.parse(event.data);\n  if (message.type === "lenapi.ping") {\n    socket.send(JSON.stringify({ type: "lenapi.pong" }));\n    return;\n  }\n  const item = document.createElement("li");\n  item.textContent = event.data;\n  document.querySelector("#messages").append(item);\n});\n\nfunction sendChat(text) {\n  if (socket.readyState === WebSocket.OPEN) {\n    socket.send(JSON.stringify({ type: "chat.message", text }));\n  }\n}\n// Call sendChat(input.value) from your submit button handler.`,
        note: "The browser WebSocket API cannot set arbitrary Authorization headers. For authenticated browser connections, use a secure cookie or a custom authenticator with a short-lived credential.",
      },
      {
        title: "Send JSON, text, and binary frames",
        body: "The service's type controls which WebSocket frame shapes are accepted. JSON clients send JSON.stringify(value), message clients send strings, and byte clients send ArrayBuffer or Blob values.",
        code: `// type="json"\nsocket.send(JSON.stringify({ event: "updated", count: 3 }));\n\n// type="message"\nsocket.send("plain text");\n\n// type="byte"\nsocket.send(new Uint8Array([1, 2, 3]).buffer);\nsocket.binaryType = "arraybuffer";\nsocket.addEventListener("message", (event) => {\n  if (event.data instanceof ArrayBuffer) {\n    console.log(new Uint8Array(event.data));\n  }\n});`,
      },
      {
        title: "Understand deployment boundaries",
        body: "Room membership and broadcasts live in process memory. Multiple workers or hosts cannot see each other's clients without shared pub/sub. Video mode relays only WebRTC offer/answer/candidate signaling; it does not carry camera or microphone media. Real calls need browser RTCPeerConnection code and ICE configuration; TURN is commonly needed across restrictive networks, and multi-party calls generally need an SFU.",
        note: "Video rooms allow two participants by default. Set max_connections if you need a different room cap. The in-memory room manager and connection counters are per process, not shared across workers.",
      },
      {
        title: "Use the low-level connection API when needed",
        body: "Use a low-level app.websocket handler when you need custom authorization, validation, room behavior, or message routing. Accept the handshake before sending data, then receive frames in a loop and catch WebSocketDisconnect for cleanup.",
        code: `from lenapi.service import WebSocket, WebSocketDisconnect\n\n@app.websocket("/ws/{room_id}")\nasync def socket(websocket: WebSocket, room_id: str):\n    await websocket.accept()\n    try:\n        while True:\n            message = await websocket.receive_json()\n            await websocket.send_json({"room_id": room_id, "echo": message})\n    except WebSocketDisconnect:\n        pass`,
        note: "The helper also has receive_text(), receive_bytes(), send_text(), send_bytes(), and close(code=...). WebSocket routes are not ordinary HTTP endpoints and are not shown as REST operations in Swagger.",
      },
    ],
  },
  {
    id: "cache",
    group: "Realtime and services",
    title: "Cache data",
    eyebrow: "GUIDE 15 · CACHE",
    summary: "Store JSON-compatible values with expiration in process memory, the configured database, or Redis.",
    readTime: "4 min",
    tags: ["cache", "redis", "ttl", "database", "get", "set", "delete", "REDIS_URL", "CACHE_BACKEND", "python -m pip install lenapi redis", "memory"],
    steps: [
      {
        title: "Choose a backend",
        body: "Set CACHE_BACKEND to memory, database, or redis. This setting selects only app.cache. REDIS_URL is a connection string: redis://host:port/database-number. Memory is process-local and temporary; database and Redis are shared across app workers when configured to use the same backend.",
        code: `# settings.py\nREDIS_URL = "redis://127.0.0.1:6379/0"\nCACHE_BACKEND = "redis"  # memory, database, or redis`,
      },
      {
        title: "Set, read, and delete cache entries",
        body: "The current Cache service API is asynchronous. Values must be JSON serializable. TTL is specified in seconds.",
        code: `await app.cache.set("profile:42", {"name": "Ada"}, ttl=300)\nprofile = await app.cache.get("profile:42")\nawait app.cache.delete("profile:42")`,
      },
      {
        title: "Initialize persistent storage",
        body: "Database-backed cache uses the internal security-store table and is initialized by the migration command. Redis mode requires the Python redis extra and a separate reachable Redis server. Installing the extra does not install or start the Redis server.",
        code: `# For the database cache backend\npython lenora.py migration\n\n# Install the Redis client extra (quote brackets in zsh)\npython -m pip install 'lenapi[redis]'\n\n# Check a local Redis server\nredis-cli ping  # should print PONG`,
        note: "CACHE_BACKEND='redis' affects app.cache. For Redis-backed sessions, throttles, IP cooldowns, opaque bearer tokens, or HMAC nonce checks, also set SECURITY_STORAGE='redis'.",
      },
      {
        title: "Troubleshoot Redis unavailable errors",
        body: "If LenAPI reports that Redis security storage or cache is unavailable, confirm that the Python Redis client is installed in the same virtual environment or container that runs the app, that Redis is running, and that REDIS_URL is set for the selected backend. The pip warning that its cache directory is not writable only means pip disabled its download cache; it does not prove the Redis client failed to install. CACHE_BACKEND='redis' configures app.cache, while SECURITY_STORAGE='redis' configures security storage; set the one your app actually uses.",
        code: `# Confirm the client exists in this Python environment\npython -m pip show redis\npython -c "import redis; print(redis.__version__)"\n\n# Local app running directly on the host\nREDIS_URL = "redis://127.0.0.1:6379/0"\n\n# Check local Redis\nredis-cli ping  # should print PONG`,
        note: "When LenAPI runs inside Docker, 127.0.0.1 points to the app container. Use the Redis service name on the same Compose network (for example redis://redis:6379/0); when connecting from Docker Desktop to a Redis server on the host, use the host gateway name supported by that platform. Rebuild or restart the app after changing dependencies or environment variables. Install dependencies in the image build, not in a running production container.",
      },
    ],
  },
  {
    id: "webhooks",
    group: "Realtime and services",
    title: "Webhooks: receiving and sending events",
    eyebrow: "GUIDE 16 · WEBHOOKS",
    summary: "Build webhook endpoints, choose provider signature verification, handle unsigned senders safely, and process retries without duplicate work.",
    readTime: "8 min",
    tags: ["webhook", "webhooks", "HMAC", "webhook_auth", "hmac_auth", "signature", "event_id", "idempotency", "retry", "Body", "BackgroundTasks", "API key", "bearer", "callback"],
    steps: [
      {
        title: "Start with a plain webhook endpoint",
        body: "A webhook is an HTTP request sent when an event happens. This plain inbound endpoint reads arbitrary JSON through Request and acknowledges it without signature or authentication checks. LenAPI does not require HMAC; add sender verification when your integration needs it.",
        code: `from typing import Any\nfrom lenapi import LENAPI, Request\n\napp = LENAPI()\n\n@app.post("/webhooks/events")\nasync def receive_event(request: Request):\n    payload: Any = await request.json()\n\n    # Inspect or validate the event before processing it.\n    return {"accepted": True}`,
        note: "This route is intentionally unverified. Use it for local integration tests, trusted internal networks, or nonsensitive events. Before exposing it publicly or triggering sensitive actions, add a verification option below. HTTPS protects data in transit but does not authenticate the sender.",
      },
      {
        title: "Choose how to verify the sender when needed",
        body: "Providers retry webhook requests when delivery times out or receives an error. Verify the sender using the scheme it supports, validate each event, acknowledge promptly, and make processing idempotent.",
        list: [
          "Use a provider's native signature verification when it publishes a signing secret and signature format.",
          "Use LenAPI hmac_auth when both systems can share a secret and agree to LenAPI's timestamp, method, path, body-digest, and nonce format.",
          "If the provider cannot sign requests, require another credential such as a bearer token or a dedicated secret header, and add network restrictions and event deduplication where available.",
          "If a sender supports no signature or credential, keep the route behind a trusted gateway or limit it to non-sensitive actions.",
        ],
      },
      {
        title: "Verify a provider's raw-body HMAC signature",
        body: "Use webhook_auth when the sender signs the raw request body in the format supported by this helper. The dependency verifies the signature before your route acts. Configure the provider's header names exactly. If event_id_header and security_store are enabled, LenAPI records accepted event IDs and acknowledges duplicate deliveries with HTTP 200. A timestamp header is optional; when configured, the timestamp and raw body are signed together and checked for freshness.",
        code: `from typing import Any\nfrom lenapi import Body, Depends, LENAPI\nfrom lenapi.security import webhook_auth\nimport settings\n\napp = LENAPI()\nprovider_hook = webhook_auth(\n    settings.WEBHOOK_SECRET,  # configure this secret securely; use 32+ bytes\n    security_store=app.security_store,\n    provider="billing",\n    signature_header="x-webhook-signature",\n    event_id_header="x-webhook-id",\n    timestamp_header="x-webhook-timestamp",\n    tolerance_seconds=300,\n)\n\n@app.post("/webhooks/billing", auth=provider_hook)\nasync def receive_billing_event(\n    payload: Any = Body(),\n    verified=Depends(provider_hook),\n):\n    # Validate event type and required fields before changing data.\n    return {"received": True, "event_id": verified["event_id"]}`,
        note: "WebhookAuth verifies timestamp + '.' + the exact raw body when timestamp_header is configured; without a timestamp header, it verifies the exact raw body. This provider-style format is different from hmac_auth's canonical request signature. Follow the sending provider's documented format rather than changing its payload before verification.",
      },
      {
        title: "Send a signed billing webhook",
        body: "The sender serializes JSON once and signs the timestamp, a dot, and the exact body bytes with HMAC-SHA256. Send the signature, event ID and timestamp in the headers configured on the receiver. Both services use the same secret.",
        code: "import hashlib\nimport hmac\nimport json\nimport time\nimport uuid\nimport httpx\nimport settings\n\nasync def send_billing_event(payload: dict, event_id: str):\n    body = json.dumps(payload, separators=(\",\", \":\")).encode(\"utf-8\")\n    timestamp = str(int(time.time()))\n    message = timestamp.encode(\"ascii\") + b\".\" + body\n    signature = hmac.new(\n        settings.WEBHOOK_SECRET.encode(\"utf-8\"), message, hashlib.sha256\n    ).hexdigest()\n\n    async with httpx.AsyncClient(timeout=15) as client:\n        response = await client.post(\n            settings.BILLING_WEBHOOK_URL,\n            content=body,\n            headers={\n                \"Content-Type\": \"application/json\",\n                \"X-Webhook-Signature\": signature,\n                \"X-Webhook-Id\": event_id,\n                \"X-Webhook-Timestamp\": timestamp,\n            },\n        )\n        response.raise_for_status()\n\n# Generate the ID once per event and retain it for retries.\n# event_id = str(uuid.uuid4())\n# await send_billing_event({\"event\": \"payment.success\"}, event_id)",
        note: "Keep the event ID stable across retries and generate a fresh timestamp and signature for each attempt. This format is for a sender you control. Follow the provider's signing specification for third party integrations.",
      },
      {
        title: "Forward a verified webhook to a callback",
        body: "After webhook_auth verifies an incoming request, read its JSON and POST it to a configured callback URL. The example sends an application callback key that the destination must verify.",
        code: "from typing import Any\nimport httpx\nfrom lenapi import Body, Depends, LENAPI\nfrom lenapi.security import webhook_auth\nimport settings\n\napp = LENAPI()\nprovider_hook = webhook_auth(\n    settings.WEBHOOK_SECRET,\n    security_store=app.security_store,\n    provider=\"billing\",\n    signature_header=\"x-webhook-signature\",\n    event_id_header=\"x-webhook-id\",\n    timestamp_header=\"x-webhook-timestamp\",\n    tolerance_seconds=300,\n)\n\n@app.post(\"/webhooks/billing\", auth=provider_hook)\nasync def receive_billing_event(\n    payload: Any = Body(),\n    verified=Depends(provider_hook),\n):\n    # Validate the event before forwarding.\n    async with httpx.AsyncClient(timeout=15) as client:\n        response = await client.post(\n            settings.BILLING_CALLBACK_URL,\n            json={\"event_id\": verified[\"event_id\"], \"payload\": payload},\n            headers={\"X-Callback-Key\": settings.CALLBACK_KEY},\n        )\n        response.raise_for_status()\n    return {\"received\": True, \"event_id\": verified[\"event_id\"]}",
        note: "Set WEBHOOK_SECRET, BILLING_CALLBACK_URL and CALLBACK_KEY through your environment or secret manager. The current webhook helper records event IDs before the handler runs. If forwarding fails, a provider retry can be acknowledged as a duplicate. For reliable delivery, persist the event and forwarding job together and retry from a durable queue. Validate event IDs from signed payload data when available.",
      },
      {
        title: "Use hmac_auth for a partner-defined request signature",
        body: "Use hmac_auth when your partner can sign each request using LenAPI's canonical format: timestamp, HTTP method, path and query, SHA-256 digest of the exact body, and unique nonce. This format binds the signature to the route and rejects stale timestamps and replayed nonces. The sender must use the same canonicalization and header names.",
        code: `from lenapi import Depends, LENAPI, Request\nfrom lenapi.security import hmac_auth\nimport settings\n\napp = LENAPI()\npartner_auth = hmac_auth(\n    settings.PARTNER_HMAC_SECRET,\n    tolerance_seconds=300,\n    nonce_store=app.security_store,\n    header_name="X-Partner-Signature",\n)\n\n@app.post("/webhooks/partner", auth=partner_auth)\nasync def receive_partner_event(\n    request: Request,\n    identity=Depends(partner_auth),\n):\n    payload = await request.json()  # can be any JSON shape\n    return {"accepted": True, "payload": payload}`,
        note: "Keep the secret out of source control. Database-backed security storage is the default; for multi-worker replay protection, use a shared database or configure SECURITY_STORAGE='redis'. Install the Redis client with python -m pip install 'lenapi[redis]' if you choose Redis.",
      },
      {
        title: "Accept a sender that does not support HMAC",
        body: "Some integrations provide only a static bearer token or secret header. Require and compare that credential in constant time, use HTTPS, and rotate the secret if it is exposed. A static key does not sign the payload, prove its freshness, or stop replay by itself. Use the provider's API-key or bearer option when it offers one; never treat an unguessable callback URL as authentication.",
        code: `import hmac\nfrom typing import Any\nfrom lenapi import Body, Depends, HTTPException, LENAPI, Request\nimport settings\n\napp = LENAPI()\nasync def verify_shared_secret(request: Request):\n    supplied = request.headers.get("x-provider-key", "")\n    expected = settings.PROVIDER_WEBHOOK_KEY\n    if not supplied or not hmac.compare_digest(supplied, expected):\n        raise HTTPException(401, "Invalid webhook credential")\n    return {"provider": "partner"}\n\n@app.post("/webhooks/unsigned-provider", auth=verify_shared_secret)\nasync def receive_unsigned_event(\n    payload: Any = Body(),\n    identity=Depends(verify_shared_secret),\n):\n    # Validate the schema and reject event IDs already processed.\n    return {"received": True, "provider": identity["provider"]}`,
        note: "If the sender supports no signature or credential at all, keep the endpoint read-only or put verification at a trusted gateway/network boundary. Do not process sensitive actions from an unauthenticated public callback.",
      },
      {
        title: "Send an event to another service",
        body: "For an outbound webhook, POST to the subscriber's configured endpoint and use a timeout. Include a stable event ID so the receiver can deduplicate retries. If the receiving service requires HMAC or an API key, send the credentials and signature format it documents; LenAPI does not force one scheme on outbound requests.",
        code: `import httpx\n\nasync def send_outbound_event(target_url: str, event_id: str, payload: dict):\n    async with httpx.AsyncClient(timeout=10) as client:\n        response = await client.post(\n            target_url,\n            json=payload,\n            headers={"Idempotency-Key": event_id},\n        )\n        response.raise_for_status()`,
        note: "Retry transient failures with bounded exponential backoff in a durable background job. Do not retry an event forever, and do not assume a receiver supports Idempotency-Key unless its documentation says so.",
      },
      {
        title: "Acknowledge quickly and handle retries safely",
        body: "Return a success response after the event is verified and safely accepted. For slow processing, queue an idempotent task instead of holding the provider connection open. Store provider event IDs with a unique constraint or use webhook_auth's security-store deduplication; retries must not repeat charges, emails, or other side effects.",
        code: `from lenapi import BackgroundTasks, Body, Depends\n\n@app.post("/webhooks/billing", auth=provider_hook)\nasync def billing_event(\n    background_tasks: BackgroundTasks,\n    payload: dict = Body(),\n    verified=Depends(provider_hook),\n):\n    background_tasks.add_task(\n        process_billing_event, verified["event_id"], payload\n    )\n    return {"received": True}`,
        note: "BackgroundTasks is in-process: a process crash can lose work. Use BackgroundQueue with the database or Redis backend when a job must survive restarts, and make the handler idempotent because durable queues provide at-least-once delivery.",
      },
    ],
  },
  {
    id: "background",
    group: "Realtime and services",
    title: "Background tasks, queues and cron",
    eyebrow: "GUIDE 17 · BACKGROUND WORK",
    summary: "Run post-response tasks, durable jobs, recurring intervals and cron schedules.",
    readTime: "6 min",
    tags: ["background", "queue", "worker", "database", "redis", "task", "cron", "cronjob", "scheduled", "daily_at", "every"],
    steps: [
      {
        title: "Use short-lived response tasks",
        body: "BackgroundTasks runs work after the response is sent. Sync callbacks are run in a worker thread; async callbacks are awaited. This is in-process and is not a durable queue.",
        code: `from lenapi import BackgroundTasks\n\ndef send_receipt(email: str):\n    ...\n\n@app.post("/orders")\ndef create_order(background_tasks: BackgroundTasks):\n    order = save_order()\n    background_tasks.add_task(send_receipt, order.email)\n    return {"id": order.id}`,
      },
      {
        title: "Persist jobs in a worker queue",
        body: "BackgroundQueue supports database, Redis, and process-cache backends. Configure max_attempts and retry_delay when creating the queue: max_attempts is the total number of executions, and retry_delay is the base delay in seconds. Failed jobs wait retry_delay × attempt number before the next attempt. Pass delay_seconds to enqueue() to schedule the first attempt for later; it is not passed to the task function. Database and Redis jobs are delivered at least once, so task handlers should be idempotent.",
        code: `from lenapi import BackgroundQueue\n\nqueue = BackgroundQueue(\n    app.database,\n    max_attempts=3,\n    retry_delay=10,  # seconds between retries, multiplied by attempt number\n)\n\n@queue.task("send_welcome")\nasync def send_welcome(email: str):\n    ...\n\njob_id = await queue.enqueue(\n    "send_welcome",\n    "ada@example.com",\n    delay_seconds=300,  # run in five minutes\n)`,
      },
      {
        title: "Run the worker separately",
        body: "Export the queue and register tasks in main.py. Start a separate worker process with the project CLI. The worker applies its queue migration before consuming jobs.",
        code: `python lenora.py background-worker`,
        note: "The cache/memory backend is ephemeral and cannot be shared between an API process and a separate worker process.",
      },
      {
        "title": "Schedule recurring tasks",
        "body": "Register recurring jobs in the module that exports queue. Both the API and worker must load the same queue and task definitions.",
        "filename": "main.py",
        "code": "from lenapi import LENAPI, BackgroundQueue\n\napp = LENAPI()\nqueue = BackgroundQueue(app.database)\n\n@queue.every(minutes=5, name=\"cleanup\")\nasync def cleanup():\n    print(\"Run cleanup\")\n\n@queue.every(hours=2, name=\"refresh_reports\", run_immediately=True)\ndef refresh_reports():\n    print(\"Refresh reports\")\n\n@queue.daily_at(\"09:00\", timezone=\"Africa/Lagos\", name=\"daily_report\")\nasync def daily_report():\n    print(\"Send daily report\")",
        "note": "every() accepts seconds, minutes, hours and days. The first run is at the next interval boundary unless run_immediately=True. daily_at() uses HH:MM and defaults to UTC."
      },
      {
        "title": "Schedule jobs with cron",
        "body": "Use queue.cron() for calendar schedules. The five fields represent minute, hour, day of month, month and day of week.",
        "filename": "main.py",
        "code": "@queue.cron(\"*/5 * * * *\", name=\"cleanup\")\nasync def cleanup():\n    print(\"Run cleanup\")\n\n@queue.cron(\"0 9 * * 1-5\", timezone=\"Africa/Lagos\", name=\"weekday_report\")\nasync def weekday_report():\n    print(\"Send weekday report\")\n\n@queue.cron(\"0 0 1 * *\", timezone=\"Africa/Lagos\", name=\"monthly_report\")\nasync def monthly_report():\n    print(\"Send monthly report\")",
        "note": "Define these after creating queue. Use unique task names if combining these examples with the interval example."
      },
      {
        "title": "Cron expression reference",
        "body": "Use numeric values, lists, ranges and steps. Sunday is 0 or 7. When both day of month and day of week are restricted, either can match.",
        "list": [
          "*/5 * * * * — every five minutes",
          "0 * * * * — every hour",
          "0 9 * * * — daily at 09:00",
          "0 9 * * 1-5 — weekdays at 09:00",
          "0 0 * * 0 — Sundays at midnight",
          "0 0 1 * * — first day of each month"
        ],
        "note": "The default timezone is UTC. Nonexistent local times are skipped and repeated local times run once at their first occurrence."
      },
      {
        "title": "Run scheduled jobs",
        "body": "Start the same background worker for queued and recurring jobs. Database and Redis backends deduplicate scheduled jobs across workers sharing the same queue and schedule names.",
        "filename": "Terminal",
        "code": "python lenora.py background-worker",
        "note": "Missed occurrences during downtime are skipped. Jobs can be retried, so make handlers idempotent. Memory queues cannot share jobs with a separate worker."
      },
    ],
  },
  {
    id: "ai",
    group: "Realtime and services",
    title: "OpenAI, Ollama, and Faker services",
    eyebrow: "GUIDE 18 · INTEGRATIONS",
    summary: "Call OpenAI or local Ollama models asynchronously and generate deterministic fake data for development.",
    readTime: "6 min",
    tags: ["openai", "ollama", "faker", "ai", "fake data", "seed"],
    steps: [
      {
        title: "Install optional integration dependencies",
        body: "Install the AI extra for the HTTP client. OpenAI reads its key from OPENAI_API_KEY by default. Ollama must be running at its base URL, and the requested model must already be pulled there.",
        code: `python -m pip install 'lenapi[ai]'\nexport OPENAI_API_KEY="your-openai-api-key"\nollama pull qwen3:0.6b`,
      },
      {
        title: "Call OpenAI asynchronously",
        body: "Use the Responses API through OpenAI.responses(). The client uses OPENAI_API_KEY from the environment unless you pass api_key directly. It returns the provider's JSON response; output_text contains the generated text when available.",
        code: `import os\nfrom lenapi import OpenAI\n\nasync def ask_openai():\n    async with OpenAI(\n        model="gpt-4.1-mini",\n        api_key=os.environ["OPENAI_API_KEY"],\n    ) as openai:\n        response = await openai.responses(\n            "Explain what an API is in one sentence."\n        )\n    return response.get("output_text", response)`,
        note: "You can omit api_key=... to let OpenAI read OPENAI_API_KEY itself. Keep the key in your environment or secret manager, never in source code or a public repository.",
      },
      {
        title: "Call Ollama asynchronously",
        body: "The Ollama wrapper defaults to the local server at http://127.0.0.1:11434. Set base_url to the URL of your own Ollama server when it is hosted elsewhere. The call is non-streaming and returns Ollama's JSON response.",
        code: `from lenapi import Ollama\n\nasync def ask_ollama():\n    async with Ollama(\n        model="qwen3:0.6b",\n        base_url="http://127.0.0.1:11434",\n    ) as ollama:\n        response = await ollama.chat([\n            {\n                "role": "user",\n                "content": "Explain what an API is in one sentence.",\n            }\n        ])\n    return response["message"]["content"]`,
        note: "Use the Ollama host URL only, such as http://127.0.0.1:11434. Do not add /api/chat; the LenAPI client appends that endpoint itself.",
      },
      {
        title: "Generate repeatable test data",
        body: "The Faker service delegates provider methods such as name, email, phone_number, and password. A seed makes an instance's generation sequence repeatable.",
        code: `from lenapi.service import Faker\n\nfake = Faker("en_NG", seed=42)\nname = fake.name()\nemail = fake.email()\nphone = fake.phone_number()\npassword = fake.password()`,
        note: "Faker is an optional integration. Install it with python -m pip install 'lenapi[faker]'.",
      },
    ],
  },
  {
    id: "testing",
    group: "Ship it",
    title: "Automated testing",
    eyebrow: "GUIDE 19 · QUALITY",
    summary: "Run the framework test suite or generate application endpoint checks and CSV reports.",
    readTime: "5 min",
    tags: ["pytest", "test", "testing", "csv", "api"],
    steps: [
      {
        title: "Run application checks",
        body: "Inside a generated application, the LenAPI CLI can inspect endpoints, generate tests, execute the suite, and write a CSV report under outputs/.",
        code: `python lenora.py test`,
      },
      {
        title: "Generate and run tests separately",
        body: "Use separate commands when you want to inspect the generated endpoint tests or execute them later. The CSV-output command writes endpoint and pytest results.",
        code: `python lenora.py generate_test\npython lenora.py run_test\npython lenora.py run_test_output`,
      },
      {
        title: "Test route logic directly with ASGI clients",
        body: "Use HTTPX's ASGI transport to exercise an application without opening a network port. Keep test databases isolated from development or production data.",
        code: `import httpx\n\nasync def test_health(app):\n    transport = httpx.ASGITransport(app=app)\n    async with httpx.AsyncClient(\n        transport=transport, base_url="http://test"\n    ) as client:\n        response = await client.get("/health")\n    assert response.status_code == 200`,
      },
    ],
  },
  {
    id: "deploy",
    group: "Ship it",
    title: "Configuration and deployment",
    eyebrow: "GUIDE 20 · OPERATIONS",
    summary: "Configure the server, database, secrets, proxy boundary, and production process.",
    readTime: "6 min",
    tags: ["production", "uvicorn", "settings", "host", "port", "deployment", "secret", "docker", "postgresql", "redis", "sqlite", "cache", "vps", "cpanel", "nginx", "systemd", "asgi"],
    steps: [
      {
        title: "Set deployment configuration",
        body: "The generated settings module controls host, port, database type and URL, async mode, docs paths, and security settings. Defaults target local development.",
        code: `# settings.py\nHOST = ""  # blank uses 127.0.0.1\nPORT = 8009\nDATABASE_TYPE = "postgresql"\nDATABASE_URL = "postgresql+psycopg://user:password@db/app"\nACTIVATE_ASYNC = True`,
      },
      {
        title: "Distinguish omitted values from None",
        body: "LENAPI() inherits optional configuration from settings.py when an argument is omitted. Passing None explicitly can disable options such as Swagger docs or request body limits. Use the public UNSET sentinel in your own functions when omission and None need different meanings.",
        code: `from lenapi import LENAPI, UNSET\n\n# Explicitly disable docs and body limits, even if settings.py enables them.\napp = LENAPI(docs_url=None, max_request_body_size=None)\n\ndef update_value(value=UNSET):\n    if value is UNSET:\n        return \"leave the stored value unchanged\"\n    return value  # None is an explicit value and may clear a nullable field.`,
        note: "For Pydantic PATCH bodies, use model_dump(exclude_unset=True); Pydantic already tracks the fields the client sent.",
      },
      {
        title: "Run a production ASGI server",
        body: "Run Uvicorn against the application object. Use a process manager or container platform to supervise production workers, and configure trusted proxy behavior at the edge.",
        code: `uvicorn main:app --host 0.0.0.0 --port 8009`,
      },
      {
        title: "Build and run with Docker",
        body: "Choose one Dockerfile based on how you install LenAPI. The PyPI version does not install Git. The GitHub version installs Git before pip processes a Git URL in requirements.txt. Both examples use Python 3.12, expose port 8009, and start the ASGI app with Uvicorn. Keep secrets and local database files out of the build context; persist SQLite data in a volume and apply reviewed migrations as a release step.",
        code: `# Option A — install LenAPI from PyPI
# requirements.txt includes your application dependencies, for example:
lenapi

# Dockerfile.pypi
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8009
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8009"]

# Option B — install LenAPI directly from GitHub
# requirements.txt:
# git+https://github.com/Mikandex/lenapi.git@main

# Dockerfile.github
FROM python:3.12-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
RUN apt-get update && apt-get install -y --no-install-recommends git && rm -rf /var/lib/apt/lists/**
COPY requirements.txt .
RUN python -m pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8009
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8009"]

# Build either option:
docker build -f Dockerfile.pypi -t my-lenapi-app .
# or
docker build -f Dockerfile.github -t my-lenapi-app .`,
        note: "For reproducible production builds, pin the PyPI version or Git commit/tag rather than tracking @main. The requirements file must also include your app's other dependencies. Add .env, .venv/, __pycache__/, *.db, *.sqlite*, and .git/ to .dockerignore. Set secrets through the container platform, not in the Dockerfile.",
      },
      {
        title: "Deploy with SQLite and an in-memory cache",
        body: "This single-container option uses SQLite for application data and LenAPI's in-process memory cache. Attach a persistent volume at /data so records survive container replacement. Keep SECURITY_STORAGE on the database so sessions, rate-limit state, and related security records are persisted with SQL. The cache is process-local and clears when the container restarts; use one application worker for this configuration.",
        code: `# requirements.txt
lenapi==0.1.4.1

# settings.py
import os
from pathlib import Path

DATA_DIR = Path(os.getenv("LENAPI_DATA_DIR", "/data"))
DATA_DIR.mkdir(parents=True, exist_ok=True)
HOST = ""
PORT = int(os.getenv("LENAPI_PORT", "8003"))
DATABASE_TYPE = "sqlite"
DATABASE_URL = f"sqlite:///{DATA_DIR / 'lenapi.db'}"
ACTIVATE_ASYNC = True
CACHE_BACKEND = "memory"
SECURITY_STORAGE = "database"
SECRET_KEY = os.environ["LENAPI_SECRET_KEY"]

# Build, migrate once, and start the container.
docker build -t my-lenapi-app .
docker volume create lenapi-data
docker run --rm --env-file .env --mount source=lenapi-data,target=/data my-lenapi-app python lenora.py migrate
docker run -d --name my-lenapi-app --restart unless-stopped \\
  -p 8003:8003 --env-file .env \\
  --mount source=lenapi-data,target=/data my-lenapi-app`,
        note: "Set LENAPI_SECRET_KEY to a stable random value in .env, for example with python -c 'import secrets; print(secrets.token_urlsafe(48))'. Do not commit .env. The database volume is durable; the memory cache is not shared across replicas.",
      },
      {
        title: "Deploy with PostgreSQL and Redis",
        body: "Use PostgreSQL for application tables and LenAPI's database-backed security storage, and Redis for the cache. The app image needs the postgres and redis extras from PyPI. Compose starts the database and cache as private services, waits for their health checks, and publishes only the API port. Use a persistent PostgreSQL volume. Redis is configured as the cache here, not as the framework security store.",
        code: `# requirements.txt
lenapi[postgres,redis]==0.1.4.1

# settings.py
import os

HOST = ""
PORT = int(os.getenv("LENAPI_PORT", "8003"))
DATABASE_TYPE = "postgresql"
DATABASE_URL = os.environ["LENAPI_DATABASE_URL"]
ACTIVATE_ASYNC = True
CACHE_BACKEND = "redis"
REDIS_URL = os.environ["REDIS_URL"]
SECURITY_STORAGE = "database"
SECRET_KEY = os.environ["LENAPI_SECRET_KEY"]

# compose.yaml
services:
  app:
    build: .
    ports: ["8003:8003"]
    env_file: .env
    environment:
      LENAPI_DATABASE_URL: postgresql+psycopg://\${POSTGRES_USER}:\${POSTGRES_PASSWORD}@db:5432/\${POSTGRES_DB}
      REDIS_URL: redis://redis:6379/0
      LENAPI_PORT: "8003"
    depends_on:
      db: {condition: service_healthy}
      redis: {condition: service_healthy}
    restart: unless-stopped
  db:
    image: postgres:17-alpine
    env_file: .env
    volumes: ["postgres-data:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U \${POSTGRES_USER} -d \${POSTGRES_DB}"]
      interval: 5s
      timeout: 5s
      retries: 10
  redis:
    image: redis:7-alpine
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 10
volumes:
  postgres-data:

# .env — keep out of Git and the Docker build context
POSTGRES_DB=lenapi
POSTGRES_USER=lenapi
POSTGRES_PASSWORD=replace-with-a-long-random-password
LENAPI_SECRET_KEY=replace-with-a-long-random-signing-key

# Apply reviewed migrations, then start services.
docker compose build
docker compose run --rm app python lenora.py migrate
docker compose up -d`,
        note: "Inside the container, db is the PostgreSQL hostname and redis is the Redis hostname; localhost would refer back to the app container. Keep SECURITY_STORAGE='database' when security state should stay in PostgreSQL. Set it to 'redis' only if you intentionally want shared security state in Redis.",
      },
      {
        title: "Deploy from Coolify",
        body: "Create an application from the Git repository, select the Dockerfile build pack, and point Coolify at the directory containing the app Dockerfile. Set the container port to match EXPOSE, add secrets through Coolify environment variables, attach persistent storage if using SQLite, and configure the HTTPS domain. Run migrations once as a deployment or release step before serving traffic.",
        code: `# Coolify application settings
Build pack: Dockerfile
Dockerfile: ./Dockerfile
Container port: 8003
Start command: use the Dockerfile CMD

# Example Coolify environment variables for PostgreSQL + Redis:
LENAPI_DATABASE_TYPE=postgresql
LENAPI_DATABASE_URL=postgresql+psycopg://user:password@postgres-host:5432/app
CACHE_BACKEND=redis
REDIS_URL=redis://redis-host:6379/0
SECURITY_STORAGE=database
LENAPI_SECRET_KEY=<generated-secret>

# Release step: apply reviewed, checked-in revisions only
python lenora.py migrate`,
        note: "Do not commit production .env files or database files. Configure Coolify build context and Dockerfile path for the application directory. Add PostgreSQL and Redis as reachable services, configure persistent database storage, and do not expose Redis publicly.",
      },
      {
        title: "Deploy on a VPS with Uvicorn and Nginx",
        body: "On a VPS, run LenAPI as an ASGI process managed by systemd and keep Uvicorn bound to localhost. Let Nginx handle the public domain, HTTPS, and reverse proxying. Point the domain's DNS records at the VPS, install the app in a virtual environment, configure production environment variables, and run migrations before starting the service. Forward WebSocket upgrade headers if the application uses WebSockets.",
        code: `# Example systemd unit: /etc/systemd/system/lenapi.service
[Unit]
Description=LenAPI ASGI application
After=network.target

[Service]
User=www-data
Group=www-data
WorkingDirectory=/srv/myapi
EnvironmentFile=/etc/myapi/myapi.env
ExecStart=/srv/myapi/.venv/bin/uvicorn main:app --host 127.0.0.1 --port 8009 --proxy-headers --forwarded-allow-ips=127.0.0.1
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target

# Example Nginx site configuration
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://127.0.0.1:8009;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}

# After configuring the unit and Nginx:
sudo systemctl daemon-reload
sudo systemctl enable --now lenapi
sudo nginx -t && sudo systemctl reload nginx`,
        note: "Adjust paths, service user, domain, and environment file to your VPS. Restrict Uvicorn's port to localhost or the private network; expose only the reverse proxy publicly. Configure TLS using your host's certificate workflow. For production, use a stable database and shared cache/security storage when running multiple workers.",
      },
      {
        title: "Use LenAPI with cPanel",
        body: "Check the hosting plan before uploading the app. cPanel's documented Python Application Manager / Passenger workflow is for Python WSGI applications. LenAPI is ASGI, so that standard workflow does not by itself run a LenAPI app. Ask the host specifically whether it supports a persistent Uvicorn/ASGI process, domain reverse proxying, and WebSocket proxying. If it only offers the standard WSGI Passenger setup, deploy LenAPI on a VPS or another ASGI-capable service instead.",
        list: [
          "If the provider supports ASGI: create the Python environment, install requirements, configure the app's environment variables, and have the provider proxy the domain to the Uvicorn process. Run migrations as a deployment step.",
          "If you have a VPS with cPanel and root access: run Uvicorn separately under systemd on a private localhost port, then configure the web server to proxy your domain to that port. cPanel can manage the domain, while the ASGI process runs independently.",
          "If the plan provides only Passenger/WSGI with no ASGI process or reverse proxy support: use an ASGI-capable VPS/host. Do not point Passenger at a WSGI adapter and assume it supports LenAPI's ASGI features or WebSockets.",
        ],
        note: "cPanel capabilities vary by host and server configuration. Confirm ASGI, long-running process, reverse proxy, and WebSocket support with the hosting provider before choosing the plan. Official cPanel references: https://docs.cpanel.net/knowledge-base/web-services/how-to-install-a-python-wsgi-application/ and https://docs.cpanel.net/knowledge-base/web-services/using-passenger-applications/.",
      },
      {
        title: "Protect secrets and persistent data",
        body: "Keep generated signing keys, OAuth client secrets, and API keys outside source control. Use HTTPS, persistent database storage, shared throttle/session storage for multiple workers, and backups.",
        note: "The built-in WebSocket room manager and memory cache are process-local. Use a shared backend or external service when scaling across processes or hosts.",
      },
      {
        title: "Use the docs and health endpoints deliberately",
        body: "Swagger and OpenAPI are enabled by default and can be renamed or protected. Decide whether your production API documentation should be public or gated by the database-backed admin session feature.",
        code: `app = LENAPI(\n    title="My API",\n    version="1.0.0",\n    docs_url="/docs/",\n    openapi_url="/openapi.json",\n)`,
      },
    ],
  },
];

export const guideGroups = Array.from(new Set(guides.map((guide) => guide.group))).map((group) => ({
  title: group,
  guides: guides.filter((guide) => guide.group === group),
}));
