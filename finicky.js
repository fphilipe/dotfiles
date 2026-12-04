const slackTeamIds = {
  "livemap-group": "T0ARPKM04R3",
};

function slackTeamId(url) {
  const [, workspace] = url.host.match(/^([\w-]+)\.slack\.com$/) || [];
  return Object.hasOwn(slackTeamIds, workspace) ? slackTeamIds[workspace] : undefined;
}

export default {
  defaultBrowser: "Safari",
  rewrite: [
    // Skip Microsoft Office link protection which significantly slows down opening URLs
    {
      match: /https:\/\/(\w+\.safelinks\.protection\.outlook\.com\/|statics\.teams\.cdn\.office\.net\/evergreen-assets\/safelinks\/2\/atp-safelinks.html)/,
      url: url => url.searchParams.get("url") || url
    },
    // Strip UTM parameters
    {
      match: /[?&]utm_\w+=/,
      url: url => {
        const params = url.searchParams;

        for (const key of [...params.keys()]) {
          if (/^utm_/.test(key)) {
            params.delete(key);
          }
        }

        return url
      }
    },
    // The Slack app ignores web URLs given to it, so convert them to its deep links
    {
      match: url => url.protocol === "https:" && slackTeamId(url) && /^\/archives\/\w+/.test(url.pathname),
      url: url => {
        const [, channel, message] = url.pathname.match(/^\/archives\/(\w+)(?:\/p(\d+))?/);
        const deepLink = new URL(`slack://channel?team=${slackTeamId(url)}&id=${channel}`);

        if (message) {
          deepLink.searchParams.set("message", `${message.slice(0, -6)}.${message.slice(-6)}`);
        }

        const threadTs = url.searchParams.get("thread_ts");
        if (threadTs) {
          deepLink.searchParams.set("thread_ts", threadTs);
        }

        return deepLink
      }
    },
  ],
  handlers: [
    // Open Google products (except search) in Chromium
    {
      match: [/(?<!www)\.google\.com\/.*/, "*.goo.gl/*", "*.google/*"],
      browser: "Chromium"
    },
    // Figma
    {
      match: /www\.figma\.com\/(?!app_auth|email\/).*/,
      browser: "Figma"
    },
    // Linear
    {
      match: /linear\.app\/(livemapai|bungi)\//,
      browser: "Linear"
    },
    // Slack
    {
      match: /^slack:/,
      browser: "Slack"
    },
    // Microsoft Teams
    {
      match: "teams.microsoft.com/*",
      browser: "Microsoft Teams"
    },
    // Notion
    {
      match: /www\.notion\.so\/(?!(invoice\/|passkeyauthverify)).*/,
      browser: "Notion"
    },
  ]
}
