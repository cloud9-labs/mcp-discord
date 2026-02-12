/**
 * Discord MCP Tools Registration
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { DiscordClient } from "./client.js";
import {
  SendMessageSchema,
  EditMessageSchema,
  DeleteMessageSchema,
  GetChannelSchema,
  ListGuildChannelsSchema,
  GetChannelMessagesSchema,
  GetGuildSchema,
  ListGuildMembersSchema,
  GetUserSchema,
  AddReactionSchema,
  CreateChannelSchema,
  SearchGuildMembersSchema,
} from "./schemas.js";

export function registerTools(server: McpServer): void {
  let _client: DiscordClient | null = null;

  const getClient = () => {
    if (!_client) {
      _client = new DiscordClient();
    }
    return _client;
  };

  // Send Message
  server.tool(
    "discord_send_message",
    "Send a message to a Discord channel",
    SendMessageSchema.shape,
    async (params) => {
      try {
        const result = await getClient().sendMessage(
          params.channelId,
          params.content,
          params.embeds
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Edit Message
  server.tool(
    "discord_edit_message",
    "Edit an existing Discord message",
    EditMessageSchema.shape,
    async (params) => {
      try {
        const result = await getClient().editMessage(
          params.channelId,
          params.messageId,
          params.content
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Delete Message
  server.tool(
    "discord_delete_message",
    "Delete a Discord message",
    DeleteMessageSchema.shape,
    async (params) => {
      try {
        const result = await getClient().deleteMessage(
          params.channelId,
          params.messageId
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Get Channel
  server.tool(
    "discord_get_channel",
    "Get Discord channel details",
    GetChannelSchema.shape,
    async (params) => {
      try {
        const result = await getClient().getChannel(params.channelId);
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // List Guild Channels
  server.tool(
    "discord_list_guild_channels",
    "List all channels in a Discord guild (server)",
    ListGuildChannelsSchema.shape,
    async (params) => {
      try {
        const result = await getClient().listGuildChannels(params.guildId);
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Get Channel Messages
  server.tool(
    "discord_get_channel_messages",
    "Get message history from a Discord channel",
    GetChannelMessagesSchema.shape,
    async (params) => {
      try {
        const result = await getClient().getChannelMessages(
          params.channelId,
          params.limit,
          params.before
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Get Guild
  server.tool(
    "discord_get_guild",
    "Get Discord guild (server) details",
    GetGuildSchema.shape,
    async (params) => {
      try {
        const result = await getClient().getGuild(params.guildId);
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // List Guild Members
  server.tool(
    "discord_list_guild_members",
    "List members in a Discord guild (server)",
    ListGuildMembersSchema.shape,
    async (params) => {
      try {
        const result = await getClient().listGuildMembers(
          params.guildId,
          params.limit
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Get User
  server.tool(
    "discord_get_user",
    "Get Discord user details",
    GetUserSchema.shape,
    async (params) => {
      try {
        const result = await getClient().getUser(params.userId);
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Add Reaction
  server.tool(
    "discord_add_reaction",
    "Add a reaction emoji to a Discord message",
    AddReactionSchema.shape,
    async (params) => {
      try {
        const result = await getClient().addReaction(
          params.channelId,
          params.messageId,
          params.emoji
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Create Channel
  server.tool(
    "discord_create_channel",
    "Create a new channel in a Discord guild (server)",
    CreateChannelSchema.shape,
    async (params) => {
      try {
        const result = await getClient().createChannel(
          params.guildId,
          params.name,
          params.type
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );

  // Search Guild Members
  server.tool(
    "discord_search_guild_members",
    "Search for members in a Discord guild (server) by username or nickname",
    SearchGuildMembersSchema.shape,
    async (params) => {
      try {
        const result = await getClient().searchGuildMembers(
          params.guildId,
          params.query
        );
        return {
          content: [
            {
              type: "text" as const,
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      } catch (error) {
        return errorResult(error);
      }
    }
  );
}

function errorResult(error: unknown) {
  const message =
    error instanceof Error ? error.message : "An unknown error occurred";
  return {
    content: [
      {
        type: "text" as const,
        text: `Error: ${message}`,
      },
    ],
    isError: true,
  };
}
