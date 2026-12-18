"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemas";

const SINGLETONS = new Set(["siteSettings"]);

export default defineConfig({
  name: "sisdial",
  title: "Sisdial website",
  basePath: "/studio",
  projectId: projectId || "not-configured",
  dataset,
  schema: { types: schemaTypes, templates: t => t.filter(({ schemaType }) => !SINGLETONS.has(schemaType)) },
  plugins: [
    structureTool({
      structure: S => S.list().title("Content").items([
        S.listItem().title("Site settings").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
        S.divider(),
        ...S.documentTypeListItems().filter(i => !SINGLETONS.has(i.getId() ?? "")),
      ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  document: { actions: (input, ctx) => (SINGLETONS.has(ctx.schemaType) ? input.filter(({ action }) => action && ["publish", "discardChanges", "restore"].includes(action)) : input) },
});
