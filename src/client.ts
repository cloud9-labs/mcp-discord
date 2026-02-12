/**
 * Discord API Client with rate limiting
 */

const DISCORD_API_BASE = "https://discord.com/api/v10";
const RATE_LIMIT_PER_SECOND = 5;
const RATE_LIMIT_WINDOW_MS = 1000;

interface RateLimitState {
  tokens: number;
  lastRefill: number;
}

export class DiscordClient {
  private token: string;
  private rateLimitState: RateLimitState;

  constructor() {
    const token = process.env.DISCORD_BOT_TOKEN;
    if (!token) {
      throw new Error("DISCORD_BOT_TOKEN environment variable is required");
    }
    this.token = token;
    this.rateLimitState = {
      tokens: RATE_LIMIT_PER_SECOND,
      lastRefill: Date.now(),
    };
  }

  /**
   * Token bucket rate limiting
   */
  private async waitForRateLimit(): Promise<void> {
    const now = Date.now();
    const timePassed = now - this.rateLimitState.lastRefill;

    if (timePassed >= RATE_LIMIT_WINDOW_MS) {
      this.rateLimitState.tokens = RATE_LIMIT_PER_SECOND;
      this.rateLimitState.lastRefill = now;
    }

    if (this.rateLimitState.tokens <= 0) {
      const waitTime = RATE_LIMIT_WINDOW_MS - timePassed;
      await new Promise((resolve) => setTimeout(resolve, waitTime));
      this.rateLimitState.tokens = RATE_LIMIT_PER_SECOND;
      this.rateLimitState.lastRefill = Date.now();
    }

    this.rateLimitState.tokens--;
  }

  /**
   * Make a request to Discord API
   */
  private async request(
    method: string,
    endpoint: string,
    body?: unknown
  ): Promise<unknown> {
    await this.waitForRateLimit();

    const url = `${DISCORD_API_BASE}${endpoint}`;
    const headers: Record<string, string> = {
      Authorization: `Bot ${this.token}`,
      "Content-Type": "application/json",
    };

    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });

    // Handle rate limit responses
    if (response.status === 429) {
      const retryAfter = response.headers.get("Retry-After");
      const waitMs = retryAfter ? parseInt(retryAfter) * 1000 : 1000;
      await new Promise((resolve) => setTimeout(resolve, waitMs));
      return this.request(method, endpoint, body);
    }

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Discord API error (${response.status}): ${errorText}`
      );
    }

    // DELETE requests may return 204 No Content
    if (response.status === 204) {
      return { success: true };
    }

    return response.json();
  }

  // Channel Methods
  async sendMessage(channelId: string, content: string, embeds?: unknown[]): Promise<unknown> {
    return this.request("POST", `/channels/${channelId}/messages`, {
      content,
      embeds,
    });
  }

  async editMessage(
    channelId: string,
    messageId: string,
    content: string
  ): Promise<unknown> {
    return this.request("PATCH", `/channels/${channelId}/messages/${messageId}`, {
      content,
    });
  }

  async deleteMessage(channelId: string, messageId: string): Promise<unknown> {
    return this.request("DELETE", `/channels/${channelId}/messages/${messageId}`);
  }

  async getChannel(channelId: string): Promise<unknown> {
    return this.request("GET", `/channels/${channelId}`);
  }

  async getChannelMessages(
    channelId: string,
    limit?: number,
    before?: string
  ): Promise<unknown> {
    let endpoint = `/channels/${channelId}/messages?limit=${limit || 50}`;
    if (before) {
      endpoint += `&before=${before}`;
    }
    return this.request("GET", endpoint);
  }

  // Guild Methods
  async getGuild(guildId: string): Promise<unknown> {
    return this.request("GET", `/guilds/${guildId}`);
  }

  async listGuildChannels(guildId: string): Promise<unknown> {
    return this.request("GET", `/guilds/${guildId}/channels`);
  }

  async listGuildMembers(guildId: string, limit?: number): Promise<unknown> {
    const endpoint = `/guilds/${guildId}/members?limit=${limit || 100}`;
    return this.request("GET", endpoint);
  }

  async searchGuildMembers(guildId: string, query: string): Promise<unknown> {
    const endpoint = `/guilds/${guildId}/members/search?query=${encodeURIComponent(query)}`;
    return this.request("GET", endpoint);
  }

  async createChannel(
    guildId: string,
    name: string,
    type?: number
  ): Promise<unknown> {
    return this.request("POST", `/guilds/${guildId}/channels`, {
      name,
      type: type || 0, // 0 = text channel
    });
  }

  // User Methods
  async getUser(userId: string): Promise<unknown> {
    return this.request("GET", `/users/${userId}`);
  }

  // Reaction Methods
  async addReaction(
    channelId: string,
    messageId: string,
    emoji: string
  ): Promise<unknown> {
    const encodedEmoji = encodeURIComponent(emoji);
    return this.request(
      "PUT",
      `/channels/${channelId}/messages/${messageId}/reactions/${encodedEmoji}/@me`
    );
  }
}
