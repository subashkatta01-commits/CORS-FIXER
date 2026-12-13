const FRAMEWORK_FIXES = {
  express: {
    cors_missing_header: {
      file: "server.js / app.js",
      language: "javascript",
      original_code: "app.use(cors());",
      corrected_code: `const cors = require("cors");\napp.use(cors({ origin: "https://your-frontend-domain.com", credentials: true }));\n\n// Or for multiple origins:\napp.use(cors({\n  origin: (origin, callback) => {\n    const allowed = ["https://your-frontend-domain.com"];\n    if (!origin || allowed.includes(origin)) callback(null, true);\n    else callback(new Error("Not allowed by CORS"));\n  },\n  credentials: true,\n}));`,
      config_changes: ["npm install cors", "Add CORS middleware with your frontend origin"],
      changes: [
        { change: "Install cors package", "why": "Express does not include CORS handling by default" },
        { change: "Set origin to your frontend domain", "why": "Browsers require an exact origin match (not *) when credentials are sent" },
        { change: "Enable credentials: true", "why": "Required if your frontend sends cookies or Authorization headers" },
      ],
      verification_steps: ["Restart the Express server", "Retry the request and check access-control-allow-origin header"],
    },
    cors_preflight: {
      file: "server.js / app.js",
      language: "javascript",
      original_code: "app.use(cors());",
      corrected_code: `const cors = require("cors");\napp.use(cors({\n  origin: "https://your-frontend-domain.com",\n  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],\n  allowedHeaders: ["Content-Type", "Authorization"],\n  credentials: true,\n  optionsSuccessStatus: 204,\n}));\napp.options("*", cors());`,
      config_changes: ["Handle OPTIONS preflight with optionsSuccessStatus 204"],
      changes: [
        { change: "Add optionsSuccessStatus: 204", "why": "Some older clients choke on 200 for OPTIONS" },
        { change: "Register app.options('*', cors())", "why": "Explicitly handle preflight on all routes" },
      ],
      verification_steps: ["Send an OPTIONS request and confirm it returns 204"],
    },
  },
  django: {
    cors_missing_header: {
      file: "settings.py",
      language: "python",
      original_code: "INSTALLED_APPS = [...]",
      corrected_code: `INSTALLED_APPS = [\n    ...,\n    "corsheaders",\n    ...,\n]\n\nMIDDLEWARE = [\n    "corsheaders.middleware.CorsMiddleware",\n    "django.middleware.common.CommonMiddleware",\n    ...\n]\n\nCORS_ALLOWED_ORIGINS = [\n    "https://your-frontend-domain.com",\n]\nCORS_ALLOW_CREDENTIALS = True`,
      config_changes: ["pip install django-cors-headers", "Add corsheaders to INSTALLED_APPS and MIDDLEWARE", "Set CORS_ALLOWED_ORIGINS"],
      changes: [
        { change: "Install django-cors-headers", "why": "Django does not include CORS support by default" },
        { change: "Place CorsMiddleware before CommonMiddleware", "why": "Order matters — CORS middleware must run early" },
        { change: "Set CORS_ALLOW_CREDENTIALS = True", "why": "Required if frontend sends cookies or auth headers" },
      ],
      verification_steps: ["Restart Django dev server", "Verify access-control-allow-origin in response headers"],
    },
  },
  flask: {
    cors_missing_header: {
      file: "app.py",
      language: "python",
      original_code: "from flask import Flask\napp = Flask(__name__)",
      corrected_code: `from flask import Flask\nfrom flask_cors import CORS\n\napp = Flask(__name__)\nCORS(app, origins=["https://your-frontend-domain.com"], supports_credentials=True)`,
      config_changes: ["pip install flask-cors", "Initialize CORS with your frontend origin"],
      changes: [
        { change: "Install flask-cors", "why": "Flask does not include CORS support by default" },
        { change: "Set supports_credentials=True", "why": "Required if frontend sends cookies or Authorization headers" },
      ],
      verification_steps: ["Restart Flask app", "Check response headers for access-control-allow-origin"],
    },
  },
  fastapi: {
    cors_missing_header: {
      file: "main.py",
      language: "python",
      original_code: "from fastapi import FastAPI\napp = FastAPI()",
      corrected_code: `from fastapi import FastAPI\nfrom fastapi.middleware.cors import CORSMiddleware\n\napp = FastAPI()\n\napp.add_middleware(\n    CORSMiddleware,\n    allow_origins=["https://your-frontend-domain.com"],\n    allow_credentials=True,\n    allow_methods=["*"],\n    allow_headers=["*"],\n)`,
      config_changes: ["Add CORSMiddleware with allow_origins and allow_credentials"],
      changes: [
        { change: "Set allow_credentials=True", "why": "Required for cookies and Authorization headers" },
        { change: "List specific origins instead of *", "why": "Browsers reject * when credentials are sent" },
      ],
      verification_steps: ["Restart FastAPI server", "Verify CORS headers in response"],
    },
  },
  spring: {
    cors_missing_header: {
      file: "SecurityConfig.java",
      language: "java",
      original_code: "http.cors().and()...",
      corrected_code: `@Bean\npublic CorsConfigurationSource corsConfigurationSource() {\n    CorsConfiguration config = new CorsConfiguration();\n    config.setAllowedOrigins(List.of("https://your-frontend-domain.com"));\n    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));\n    config.setAllowedHeaders(List.of("Content-Type", "Authorization"));\n    config.setAllowCredentials(true);\n    config.setMaxAge(3600L);\n    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();\n    source.registerCorsConfiguration("/**", config);\n    return source;\n}`,
      config_changes: ["Configure CorsConfigurationSource with allowed origins and credentials"],
      changes: [
        { change: "setAllowCredentials(true)", "why": "Required if frontend sends cookies or auth headers" },
        { change: "setMaxAge(3600L)", "why": "Cache preflight response to reduce OPTIONS traffic" },
      ],
      verification_steps: ["Restart Spring Boot application", "Verify CORS headers in response"],
    },
  },
  laravel: {
    cors_missing_header: {
      file: "config/cors.php",
      language: "php",
      original_code: "'allowed_origins' => [],",
      corrected_code: `return [\n    'allowed_origins' => ['https://your-frontend-domain.com'],\n    'allowed_origins_patterns' => [],\n    'allowed_headers' => ['*'],\n    'allowed_methods' => ['*'],\n    'exposed_headers' => [],\n    'max_age' => 0,\n    'supports_credentials' => true,\n];`,
      config_changes: ["Install fruitcake/laravel-cors", "Set allowed_origins and supports_credentials"],
      changes: [
        { change: "composer require fruitcake/laravel-cors", "why": "Laravel CORS package" },
        { change: "supports_credentials => true", "why": "Required for cookies and auth headers" },
      ],
      verification_steps: ["php artisan config:cache", "Verify CORS headers in response"],
    },
  },
  aspnet: {
    cors_missing_header: {
      file: "Program.cs / Startup.cs",
      language: "csharp",
      original_code: "builder.Services.AddCors();",
      corrected_code: `builder.Services.AddCors(options =>\n{\n    options.AddPolicy("AllowFrontend", policy =>\n    {\n        policy.WithOrigins("https://your-frontend-domain.com")\n              .AllowAnyMethod()\n              .AllowAnyHeader()\n              .AllowCredentials();\n    });\n});\n\nbuilder.Services.AddControllers();\napp.UseCors("AllowFrontend");`,
      config_changes: ["Add CORS policy with WithOrigins and AllowCredentials"],
      changes: [
        { change: "Use WithOrigins instead of AllowAnyOrigin", "why": "AllowAnyOrigin cannot be combined with AllowCredentials" },
        { change: "AllowCredentials()", "why": "Required if frontend sends cookies or Authorization headers" },
      ],
      verification_steps: ["Restart the ASP.NET Core application", "Verify access-control-allow-origin header"],
    },
  },
};

const GENERIC_FIXES = {
  cors_missing_header: {
    file: "backend server config",
    language: "text",
    original_code: "# No CORS headers",
    corrected_code: "Response header: Access-Control-Allow-Origin: https://your-frontend-domain.com\nResponse header: Access-Control-Allow-Credentials: true",
    config_changes: ["Configure backend to send Access-Control-Allow-Origin header"],
    changes: [
      { change: "Set Access-Control-Allow-Origin to your frontend origin", "why": "Browsers require explicit origin allowance" },
      { change: "Set Access-Control-Allow-Credentials: true if using cookies/auth", "why": "Required for authenticated requests" },
    ],
    verification_steps: ["Check response headers in DevTools Network tab"],
  },
  cors_preflight: {
    file: "backend server config",
    language: "text",
    original_code: "# No OPTIONS handler",
    corrected_code: "OPTIONS /api/endpoint 204 No Content\nAccess-Control-Allow-Origin: https://your-frontend-domain.com\nAccess-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS\nAccess-Control-Allow-Headers: Content-Type, Authorization",
    config_changes: ["Handle OPTIONS preflight requests with 204 status"],
    changes: [
      { change: "Return 204 for OPTIONS requests", "why": "Successful preflight response" },
      { change: "List allowed methods and headers", "why": "Browser needs to know what's permitted" },
    ],
    verification_steps: ["Send OPTIONS request and confirm 204 status"],
  },
};

export function buildFix({ ctx, issue, frameworks }) {
  const category = issue?.category || "insufficient";
  const backend = frameworks?.backend || "unknown";
  const frameworkFix = FRAMEWORK_FIXES[backend]?.[category];
  const genericFix = GENERIC_FIXES[category];

  const fix = frameworkFix || genericFix || {
    file: "n/a",
    language: "text",
    original_code: "",
    corrected_code: "No fix available for this category yet.",
    config_changes: ["Review the error details and check backend configuration"],
    changes: [],
    verification_steps: ["Retry the request after making changes"],
  };

  return {
    file: fix.file,
    original_code: fix.original_code || "",
    corrected_code: fix.corrected_code || "",
    language: fix.language || "text",
    config_changes: fix.config_changes || [],
    changes: fix.changes || [],
    verification_steps: fix.verification_steps || [],
  };
}

export function getFix(id) {
  for (const fw of Object.values(FRAMEWORK_FIXES)) {
    const found = fw[id];
    if (found) return found;
  }
  return GENERIC_FIXES[id] || null;
}

export function getFixesForScenario(scenarioId) {
  const result = [];
  for (const fw of Object.values(FRAMEWORK_FIXES)) {
    for (const [cat, fix] of Object.entries(fw)) {
      // scenarioId maps to category in this implementation
      result.push(fix);
    }
  }
  return result;
}
