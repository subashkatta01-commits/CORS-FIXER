export const FRAMEWORKS = [
  { id: "express", name: "Express", npmPackage: "cors" },
  { id: "django", name: "Django", npmPackage: "django-cors-headers" },
  { id: "flask", name: "Flask", npmPackage: "flask-cors" },
  { id: "fastapi", name: "FastAPI", npmPackage: "fastapi" },
  { id: "spring", name: "Spring Boot", npmPackage: "spring-boot-starter-web" },
  { id: "laravel", name: "Laravel", npmPackage: "fruitcake/laravel-cors" },
  { id: "aspnet", name: "ASP.NET Core", npmPackage: "Microsoft.AspNetCore.Cors" },
  { id: "nextjs", name: "Next.js", npmPackage: "@next/cors" },
  { id: "nestjs", name: "NestJS", npmPackage: "@nestjs/cors" },
  { id: "koa", name: "Koa", npmPackage: "@koa/cors" },
  { id: "hapi", name: "Hapi", npmPackage: "hapi-cors-headers" },
  { id: "nextjs-app-router", name: "Next.js App Router", npmPackage: "@next/cors" },
  { id: "nuxt", name: "Nuxt", npmPackage: "" },
  { id: "sveltekit", name: "SvelteKit", npmPackage: "" },
  { id: "remix", name: "Remix", npmPackage: "" },
  { id: "python-http", name: "Python http.server", npmPackage: "" },
  { id: "ruby-rails", name: "Ruby on Rails", npmPackage: "rack-cors" },
  { id: "go-echo", name: "Go Echo", npmPackage: "" },
  { id: "go-fiber", name: "Go Fiber", npmPackage: "" },
  { id: "java-spark", name: "Java Spark", npmPackage: "" },
  { id: "php-laravel", name: "PHP Laravel", npmPackage: "fruitcake/laravel-cors" },
  { id: "unknown", name: "Unknown", npmPackage: "" },
];

export function getFramework(id) {
  return FRAMEWORKS.find((f) => f.id === id) || null;
}

export function getAllFrameworks() {
  return FRAMEWORKS;
}

const BACKEND_SIGNATURES = {
  express: ["express", "x-powered-by"],
  django: ["django", "csrftoken", "sessionid"],
  flask: ["flask", "werkzeug"],
  fastapi: ["fastapi", "starlette"],
  spring: ["spring", "x-application-context"],
  laravel: ["laravel", "x-powered-by: php"],
  aspnet: ["asp.net", "x-aspnet-version", "x-powered-by: asp.net"],
  nextjs: ["x-nextjs-cache", "next"],
  nestjs: ["nestjs"],
  koa: ["koa"],
  hapi: ["hapi", "x-hapi"],
  nuxt: ["x-nuxt", "nuxt"],
  sveltekit: ["sveltekit", "x-sveltekit"],
  remix: ["remix"],
};

const FRONTEND_SIGNATURES = {
  react: ["react", "_react"],
  nextjs: ["next", "_next"],
  angular: ["ng-version", "angular"],
  vue: ["__vue", "vue"],
  javascript: [],
  sveltekit: ["svelte"],
  remix: ["remix"],
};

function matchSignatures(text, signatures) {
  const lower = (text || "").toLowerCase();
  const hits = [];
  for (const [id, sigs] of Object.entries(signatures)) {
    for (const sig of sigs) {
      if (lower.includes(sig.toLowerCase())) {
        hits.push(id);
        break;
      }
    }
  }
  return hits;
}

export function detectFrameworks(ctx) {
  const allText = [
    ctx.message,
    ctx.backendCode,
    ctx.frontendCode,
    JSON.stringify(ctx.reqHeaders.raw),
    JSON.stringify(ctx.resHeaders.raw),
  ].join(" ");

  const backendHits = matchSignatures(allText, BACKEND_SIGNATURES);
  const frontendHits = matchSignatures(allText, FRONTEND_SIGNATURES);

  const backend =
    backendHits.length > 0 ? backendHits[0] : ctx.backendFramework || "unknown";
  const frontend =
    frontendHits.length > 0 ? frontendHits[0] : ctx.frontendFramework || "unknown";

  return {
    frontend,
    backend,
    frontendDetected: frontendHits.length > 0,
    backendDetected: backendHits.length > 0,
  };
}
