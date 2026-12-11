import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  documents: defineTable({
    tenantId: v.optional(v.string()),
    ownerUserId: v.string(),
    title: v.string(),
    fileKey: v.string(),
    pageCount: v.optional(v.number()),
    status: v.union(
      v.literal("draft"),
      v.literal("ready"),
      v.literal("signed"),
      v.literal("archived"),
    ),
    sourceApp: v.optional(v.literal("assets")),
    sourceRef: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_owner", ["ownerUserId", "updatedAt"])
    .index("by_tenant", ["tenantId", "updatedAt"]),
});
