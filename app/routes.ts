import {
  index,
  layout,
  prefix,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  index("routes/_index.tsx"),

  layout("routes/_marketing.tsx", [
    route(":lang", "routes/_marketing.$lang.tsx", [
      index("routes/_marketing.$lang._index.tsx"),
      route("services", "routes/_marketing.$lang.services._index.tsx"),
      route("services/:slug", "routes/_marketing.$lang.services.$slug.tsx"),
      route("about", "routes/_marketing.$lang.about.tsx"),
      route("insights", "routes/_marketing.$lang.insights._index.tsx"),
      route("insights/:slug", "routes/_marketing.$lang.insights.$slug.tsx"),
      route("contact", "routes/_marketing.$lang.contact.tsx"),
      route("privacy", "routes/_marketing.$lang.privacy.tsx"),
      route("terms", "routes/_marketing.$lang.terms.tsx"),
    ]),
  ]),

  route("robots.txt", "routes/robots[.]txt.tsx"),
  route("sitemap.xml", "routes/sitemap[.]xml.tsx"),

  route("admin/login", "routes/admin.login.tsx"),
  route("admin/logout", "routes/admin.logout.tsx"),

  ...prefix("admin", [
    layout("routes/admin.tsx", [
      index("routes/admin._index.tsx"),
      route("leads", "routes/admin.leads.tsx"),
      route("insights", "routes/admin.insights.tsx"),
      route("insights/new", "routes/admin.insights.new.tsx"),
      route("insights/:id/edit", "routes/admin.insights.$id.edit.tsx"),
    ]),
  ]),
] satisfies RouteConfig;
