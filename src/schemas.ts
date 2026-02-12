/**
 * Zod schemas for Discord MCP tools
 */

import { z } from "zod";

export const SendMessageSchema = z.object({
  channelId: z.string().describe("The ID of the channel to send the message to"),
  content: z.string().describe("The message content"),
  embeds: z.array(z.unknown()).optional().describe("Optional message embeds"),
});

export const EditMessageSchema = z.object({
  channelId: z.string().describe("The ID of the channel containing the message"),
  messageId: z.string().describe("The ID of the message to edit"),
  content: z.string().describe("The new message content"),
});

export const DeleteMessageSchema = z.object({
  channelId: z.string().describe("The ID of the channel containing the message"),
  messageId: z.string().describe("The ID of the message to delete"),
});

export const GetChannelSchema = z.object({
  channelId: z.string().describe("The ID of the channel to retrieve"),
});

export const ListGuildChannelsSchema = z.object({
  guildId: z.string().describe("The ID of the guild (server)"),
});

export const GetChannelMessagesSchema = z.object({
  channelId: z.string().describe("The ID of the channel"),
  limit: z.number().min(1).max(100).optional().describe("Number of messages to retrieve (1-100, default 50)"),
  before: z.string().optional().describe("Get messages before this message ID"),
});

export const GetGuildSchema = z.object({
  guildId: z.string().describe("The ID of the guild (server) to retrieve"),
});

export const ListGuildMembersSchema = z.object({
  guildId: z.string().describe("The ID of the guild (server)"),
  limit: z.number().min(1).max(1000).optional().describe("Number of members to retrieve (1-1000, default 100)"),
});

export const GetUserSchema = z.object({
  userId: z.string().describe("The ID of the user to retrieve"),
});

export const AddReactionSchema = z.object({
  channelId: z.string().describe("The ID of the channel containing the message"),
  messageId: z.string().describe("The ID of the message to add reaction to"),
  emoji: z.string().describe("The emoji to react with (e.g., '👍', '❤️', or custom emoji 'name:id')"),
});

export const CreateChannelSchema = z.object({
  guildId: z.string().describe("The ID of the guild (server) to create the channel in"),
  name: z.string().describe("The name of the channel"),
  type: z.number().optional().describe("The channel type (0=text, 2=voice, 4=category, default 0)"),
});

export const SearchGuildMembersSchema = z.object({
  guildId: z.string().describe("The ID of the guild (server)"),
  query: z.string().describe("Search query (username or nickname)"),
});
