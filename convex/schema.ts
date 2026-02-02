import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    image: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_email", ["email"]),

  creators: defineTable({
    userId: v.id("users"),
    name: v.string(),
    description: v.optional(v.string()),
    avatar: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  socialAccounts: defineTable({
    creatorId: v.id("creators"),
    platform: v.union(
      v.literal("x"),
      v.literal("instagram"),
      v.literal("youtube")
    ),
    accountName: v.string(),
    accountId: v.string(), // Platform-specific ID
    accessToken: v.optional(v.string()), // Encrypted in production
    refreshToken: v.optional(v.string()),
    tokenExpiresAt: v.optional(v.number()),
    isActive: v.boolean(),
    connectedAt: v.number(),
  })
    .index("by_creator", ["creatorId"])
    .index("by_platform", ["platform"]),

  posts: defineTable({
    creatorId: v.id("creators"),
    accountId: v.id("socialAccounts"),
    platform: v.union(
      v.literal("x"),
      v.literal("instagram"),
      v.literal("youtube")
    ),
    content: v.string(),
    mediaUrls: v.optional(v.array(v.string())),
    scheduledFor: v.number(),
    status: v.union(
      v.literal("draft"),
      v.literal("scheduled"),
      v.literal("published"),
      v.literal("failed")
    ),
    publishedAt: v.optional(v.number()),
    externalPostId: v.optional(v.string()), // ID from social platform
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_creator", ["creatorId"])
    .index("by_account", ["accountId"])
    .index("by_scheduled", ["scheduledFor"])
    .index("by_status", ["status"]),
});
