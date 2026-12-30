import type { CardId } from "../../cardArt";
import { t } from "../../i18n";
import { links } from "../links";

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "steps"; items: string[] }
  | { type: "list"; items: string[]; links?: Record<string, { text: string; url: string }> }
  | { type: "tip"; text: string }
  | { type: "links"; items: { text: string; url: string }[] }
  | { type: "video"; id: string }
  | { type: "card"; id: CardId };

export type Guide = {
  id: string;
  title: string;
  summary: string;
  card?: CardId;
  blocks: GuideBlock[];
  related: string[];
};

export const guides: Guide[] = [
  {
    id: "getting-started",
    title: t("Getting started: your first stream"),
    summary: t("Create a stream with the wizard, select it and go live."),
    blocks: [
      {
        type: "p",
        text: t("A stream is a saved destination with its own video, audio and platform settings."),
      },
      { type: "h", text: t("Create a stream") },
      {
        type: "steps",
        items: [
          t(
            "Tap Setup in the control bar. With a stream already, tap the gear icon and go to " +
              "[[Settings → Streams]] → Create.",
          ),
          t(
            "Pick the platform: Twitch, Kick, YouTube, SOOP, OBS or doink.tv, Mobcam to use " +
              "the phone as a USB camera, or Custom for any other server.",
          ),
          t(
            "Fill in the platform page and tap Next. Logging in is optional but simplifies " +
              "the setup.",
          ),
          t("For Twitch, Kick, YouTube and SOOP, choose a network setup (see below)."),
          t("On the General page, tap Create."),
        ],
      },
      { type: "h", text: t("Network setups") },
      {
        type: "list",
        items: [
          t("Moblin → OBS → platform: good stability in most network conditions."),
          t(
            "Moblin → BELABOX cloud → OBS → platform: bonding, through a paid third-party " +
              "service.",
          ),
          t("Moblin → doink.tv → platform: bonding, through a third-party service."),
          t("Moblin → platform: direct, often unstable on a bad connection."),
          t("Moblin → My server(s) → platform: the most flexible setup."),
        ],
      },
      { type: "h", text: t("Go live") },
      { type: "card", id: "background" },
      {
        type: "p",
        text: t(
          "A new stream is selected automatically. Close Settings, tap Go Live in the control " +
            "bar and confirm. Tap End to stop.",
        ),
      },
      { type: "h", text: t("Good to know") },
      { type: "card", id: "website" },
      {
        type: "list",
        items: [
          t("To select another stream, turn on its toggle in [[Settings → Streams]]."),
          t(
            "Background streaming, in the stream's settings, keeps you live and recording " +
              "when the app is in the background.",
          ),
          t(
            "Go live notification, in the stream's settings, posts to Discord and lists you " +
              "on moblin.app. Send it from the dialog after tapping Go Live, or with the Stream " +
              "quick button.",
          ),
          t("Resolution, FPS and codec are in [[Settings → Streams → <your stream> → Video]]."),
          t("The stream URL is in [[Settings → Streams → <your stream>]] → URL."),
          t("Swipe left on a stream in the list to duplicate or delete it."),
          t(
            "The Switch stream quick button switches to another stream and goes live " +
              "automatically.",
          ),
          t("Settings that would stop the stream are disabled while you are live."),
        ],
      },
    ],
    related: ["streams", "stream", "stream-video", "background-streaming", "go-live-notification"],
  },
  {
    id: "quick-buttons",
    title: t("Quick buttons and the control bar"),
    summary: t("Choose which quick buttons are shown in the control bar and how they look."),
    blocks: [
      {
        type: "p",
        text: t(
          "Quick buttons toggle features or open panels. They sit in the control bar on up " +
            "to five pages on iOS 17 and later. Swipe between the pages, or tap the page dots " +
            "in landscape.",
        ),
      },
      { type: "h", text: t("Choose your buttons") },
      {
        type: "steps",
        items: [
          t("Go to [[Settings → Display → Quick buttons]]."),
          t("Turn buttons on or off in the page lists. Use Filter to find a button by name."),
          t("Tap a button to set its page, position and background color."),
          t("Under Appearance, set Scroll, Two columns, Big buttons and Show name."),
        ],
      },
      {
        type: "tip",
        text: t("Long press any quick button in the control bar to open its settings directly."),
      },
      { type: "h", text: t("Find a button quickly") },
      { type: "video", id: "QWYT2eC-cio" },
      {
        type: "p",
        text: t(
          "Double tap the control bar outside the buttons, or on iOS 18 and later drag the " +
            "quick buttons past their end, and type a few letters. Each word matches the " +
            "start of a word in the button name, so “s w” finds Scene widgets.",
        ),
      },
      { type: "h", text: t("Useful buttons") },
      { type: "card", id: "pixellate" },
      {
        type: "list",
        items: [
          t(
            "Stream: set title and category on Twitch and Kick, manage YouTube streams and " +
              "send the go live notification.",
          ),
          t("Bitrate: pick one of your bitrate presets, also while live."),
          t("Moderation: moderate your Twitch and Kick chat and raid another channel."),
          t(
            "Scene widgets: turn widgets in the current scene on and off, open their " +
              "settings and control timers, scoreboards, wheel of luck, bingo cards and " +
              "Pomodoro timers. Widget controls has only those controls.",
          ),
          t("Scene editor: move, resize and crop widgets on top of the video."),
          t(
            "Reactions: Apple reactions, with the front camera on iOS 17 and later, and " +
              "Moblin reactions such as glasses, clown and dragon on faces in video sources " +
              "with face effects enabled.",
          ),
          t("Sound board: play the bundled sounds and your own from My sounds."),
          t("Effects such as Movie, Gray scale, Pixellate, Blur faces and Beauty."),
          t("Stealth mode: shows a black screen, or an image you select, instead of the app."),
          t("Local overlays: shows or hides everything on top of the video."),
        ],
      },
      { type: "video", id: "2nCTa-3D9vM" },
      { type: "video", id: "qJaUdIUuIhM" },
      { type: "h", text: t("Zoom and scene controls") },
      {
        type: "p",
        text: t(
          "The zoom preset and scene buttons are shown on top of the video, never on stream. " +
            "[[Settings → Display → Zoom and scene controls]] sets their Layout in landscape " +
            "(stacked, in one row or in columns), Big buttons, and whether the zoom Buttons and " +
            "Slider show.",
        ),
      },
      {
        type: "p",
        text: t(
          "[[Settings → Display → Status]] chooses the status information shown on top of the " +
            "video.",
        ),
      },
    ],
    related: ["quick-buttons", "button", "display", "zoom-and-scene-controls", "status"],
  },
  {
    id: "twitch",
    title: t("Streaming to Twitch"),
    summary: t("Set up a Twitch stream with chat, viewer count, alerts, title and category."),
    blocks: [
      { type: "h", text: t("Create the stream") },
      {
        type: "steps",
        items: [
          t("Open the create stream wizard ([[Settings → Streams]] → Create) and pick Twitch."),
          t(
            "Tap Login (optional; fills in your channel name, channel id and stream key), or " +
              "enter your Channel name and optionally the Channel id.",
          ),
          t("Pick a network setup. Moblin → Twitch needs a Stream key, prefilled when logged in."),
          t("On the General page, tap Create."),
        ],
      },
      { type: "h", text: t("What needs a login") },
      {
        type: "list",
        items: [
          t("Chat only needs the channel name."),
          t("Viewer count needs login and the channel id."),
          t("Alerts, and setting the title and category, need login."),
        ],
      },
      { type: "h", text: t("Twitch settings") },
      {
        type: "p",
        text: t(
          "Title and Category are in [[Settings → Streams → <your stream> → Twitch]] when " +
            "logged in. Under Alerts, choose which events are shown in Chat and as Toasts.",
        ),
      },
      {
        type: "tip",
        text: t(
          "The Stream quick button changes title and category without opening Settings, and " +
            "the Stream marker quick button creates a stream marker.",
        ),
      },
      { type: "h", text: t("Raid a channel") },
      { type: "video", id: "r-60-f4prss" },
      {
        type: "steps",
        items: [
          t("Tap the Moderation quick button and go to Twitch → Raid channel."),
          t(
            "Search for a channel, or pick one under Raided before, Raided you or Followed " +
              "channels.",
          ),
          t("Tap Raid on the channel."),
        ],
      },
    ],
    related: ["twitch", "category", "twitch-chat", "toasts", "streams"],
  },
  {
    id: "kick",
    title: t("Streaming to Kick"),
    summary: t("Set up a Kick stream with chat, viewer count, events, title and category."),
    blocks: [
      { type: "h", text: t("Create the stream") },
      {
        type: "steps",
        items: [
          t("Open the create stream wizard ([[Settings → Streams]] → Create) and pick Kick."),
          t("Tap Login (optional, but simplifies the setup), or enter your Channel name."),
          t(
            "Pick a network setup. For Moblin → Kick, copy the Stream URL and Stream key from" +
              " https://kick.com/dashboard/settings/stream (requires login).",
          ),
          t("On the General page, tap Create."),
        ],
      },
      { type: "h", text: t("Kick settings") },
      {
        type: "list",
        items: [
          t("Chat and viewer count only need the channel name."),
          t(
            "When logged in, [[Settings → Streams → <your stream> → Kick]] lets you set Title " +
              "and Category.",
          ),
          t(
            "Under Alerts, choose which events are shown in Chat and as Toasts: " +
              "subscriptions, gift subscriptions, rewards, hosts, kicks (with a minimum) and, " +
              "in chat, bans and timeouts.",
          ),
        ],
      },
    ],
    related: ["kick", "kick-category", "kick-chat", "kick-toasts"],
  },
  {
    id: "youtube",
    title: t("Streaming to YouTube"),
    summary: t("Set up a YouTube stream, get chat working and manage scheduled streams."),
    blocks: [
      { type: "h", text: t("Create the stream") },
      {
        type: "steps",
        items: [
          t("Open the create stream wizard ([[Settings → Streams]] → Create) and pick YouTube."),
          t(
            "Tap Login (optional; fetches your channel handle and stream key), or enter your " +
              "Channel handle, which chat needs.",
          ),
          t(
            "Pick a network setup. Without login, Moblin → YouTube needs the Stream key from " +
              "youtube.com.",
          ),
          t("On the General page, tap Create."),
        ],
      },
      { type: "h", text: t("Chat and viewers") },
      {
        type: "list",
        items: [
          t(
            "Chat is tied to the Video ID of each live stream. When you go live, Moblin tries" +
              " for up to a minute to fetch it, which needs login or the Channel handle. You " +
              "must be live on YouTube for this to work.",
          ),
          t(
            "Or tap Fetch Video IDs, or enter them, in [[Settings → Streams → <your stream> → " +
              "YouTube]].",
          ),
          t("The viewer count needs login and a Video ID."),
        ],
      },
      { type: "h", text: t("Manage streams") },
      {
        type: "p",
        text: t(
          "When logged in, Manage streams in the YouTube settings lets you schedule a " +
            "stream before going live (Title, Visibility and Auto-stop), end live streams and" +
            " delete upcoming ones.",
        ),
      },
    ],
    related: ["youtube", "chat"],
  },
  {
    id: "obs-and-own-server",
    title: t("Streaming to OBS or your own server"),
    summary: t("Send SRT(LA) to OBS or a server and let Moblin switch OBS scenes for you."),
    blocks: [
      {
        type: "p",
        text: t(
          "Streaming to OBS on a computer, which then streams to the platform, is more " +
            "stable than streaming directly.",
        ),
      },
      { type: "h", text: t("Set up with the wizard") },
      {
        type: "steps",
        items: [
          t(
            "[[Settings → Streams]] → Create → OBS (or pick a platform and the Moblin → OBS → " +
              "platform network setup).",
          ),
          t(
            "Enter the OBS computer's IP address or domain name (your public IP address if " +
              "streaming over the internet) and a Port, and forward that port in your router.",
          ),
          t("In OBS, create a Media Source configured as shown in the wizard, with your port."),
          t(
            "Optionally enable OBS remote control (see below), then tap Create. Moblin creates " +
              "an srt:// stream using H.265/HEVC.",
          ),
        ],
      },
      { type: "h", text: t("OBS remote control and BRB scene") },
      {
        type: "steps",
        items: [
          t(
            "In OBS, open Tools → WebSocket Server Settings → Show Connect Info for the IP " +
              "address, port and password.",
          ),
          t(
            "On the wizard's OBS remote control page, or later in [[Settings → Streams → <your " +
              "stream> → OBS remote control]], turn on Enabled and enter the URL " +
              "(ws://<ip>:<port>), the Password, your Main scene, BRB scene and the Source name " +
              "that receives the stream from Moblin.",
          ),
        ],
      },
      {
        type: "list",
        items: [
          t(
            "Moblin switches to the BRB scene when the stream is likely broken, and back to " +
              "the main scene once it works again.",
          ),
          t(
            "Streaming directly to OBS should be on when Moblin streams straight to OBS. The " +
              "wizard turns it on for you.",
          ),
          t(
            "The OBS quick button switches scenes, starts and stops OBS streaming and " +
              "recording, mutes audio inputs and, with a Source name, adjusts audio sync and " +
              "fixes the source.",
          ),
          t(
            "OBS streaming and recording can start and stop automatically when you go live and " +
              "end, with the Auto start and Auto stop toggles.",
          ),
        ],
      },
      { type: "h", text: t("Your own server") },
      {
        type: "p",
        text: t(
          "Pick Custom in the wizard (SRT(LA), RTMP(S), RIST or WHIP), or the My server(s) " +
            "network setup (SRT(LA) or RTMP(S)), to stream to an SRT server, SRTLA receiver or " +
            "BELABOX cloud. [[Settings → Streams → <your stream> → SRT(LA)]] has Latency (3000 " +
            "ms by default), adaptive bitrate and connection priorities.",
        ),
      },
    ],
    related: ["obs-remote-control", "srt-la", "adaptive-bitrate", "stream"],
  },
  {
    id: "bonding",
    title: t("Bonding with SRTLA and Moblink"),
    summary: t("Combine cellular, WiFi, Ethernet and other phones into one stable connection."),
    card: "bonding",
    blocks: [
      {
        type: "p",
        text: t(
          "With an srtla:// URL (or RIST with bonding), Moblin sends the stream over " +
            "cellular, WiFi and Ethernet at the same time. The receiving server, for example " +
            "BELABOX cloud, puts it back together.",
        ),
      },
      { type: "h", text: t("Adaptive bitrate") },
      { type: "card", id: "abr" },
      {
        type: "p",
        text: t(
          "On by default, it lowers the bitrate when the network cannot keep up. Choose the " +
            "algorithm in [[Settings → Streams → <your stream> → SRT(LA) → Adaptive bitrate]]. " +
            "BELABOX (the default) and Fast IRL are the safest.",
        ),
      },
      { type: "h", text: t("Connection priorities") },
      {
        type: "list",
        items: [
          t(
            "SRTLA only: a stable connection with high priority is used more than one with " +
              "low priority. Disabled connections are not used.",
          ),
          t(
            "Turn them on and set them in [[Settings → Streams → <your stream> → SRT(LA)]] → " +
              "Connection priorities, or with the Connection priorities quick button.",
          ),
        ],
      },
      { type: "h", text: t("Moblink: phones as extra connections") },
      { type: "card", id: "moblink" },
      {
        type: "steps",
        items: [
          t(
            "On the streaming device, go to [[Settings → Moblink]], set a Password and turn on " +
              "Enabled under Streamer.",
          ),
          t(
            "On each extra phone (Moblink on Android, or Moblin on another iPhone), enter the " +
              "same password and turn on Enabled under Relay. It must have cellular data " +
              "enabled.",
          ),
          t(
            "The relay finds streamers on your local network. Turn on Manual to enter one of " +
              "the streamer's URLs as Streamer URL instead.",
          ),
        ],
      },
      {
        type: "links",
        items: [{ text: t("Get Moblink for Android on Google Play"), url: links.moblinkAndroid }],
      },
      {
        type: "tip",
        text: t(
          "The Bonding status in the top left shows how each connection performs. Turn on " +
            "Bonding RTTs in [[Settings → Display → Status]] for round-trip times.",
        ),
      },
    ],
    related: ["srt-la", "adaptive-bitrate", "rist", "moblink", "status"],
  },
  {
    id: "scenes-and-widgets",
    title: t("Scenes and widgets"),
    summary: t("Create, change and delete scenes and widgets in the scene editor."),
    blocks: [
      {
        type: "p",
        text: t(
          "A scene has a video source (a camera, screen capture, ingest or media player) " +
            "and a list of widgets. A widget can be used in zero or more scenes, with its own " +
            "layout in each. Almost all of it is done in the scene editor, on top of the video.",
        ),
      },
      { type: "h", text: t("Open the scene editor") },
      {
        type: "p",
        text: t(
          "Tap the Scene editor quick button, or Scene editor in [[Settings → Scenes]]. It " +
            "shows the video with an outline around each widget, and a toolbar: at the side " +
            "in landscape, at the bottom in portrait. The toolbar starts with the scenes and " +
            "undo buttons; the rest are for the scene, or for the widget when one is selected.",
        ),
      },
      { type: "h", text: t("Scenes") },
      {
        type: "list",
        items: [
          t(
            "The scenes button lists the scenes. Tap one to edit it, drag them to reorder, " +
              "and tap Create scene for the wizard, which asks for a name and a video source.",
          ),
          t(
            "With Switch to scene on, picking a scene also makes it the live scene. Turn it " +
              "off to edit another scene without viewers noticing: the video is then black, " +
              "marked Scene not live.",
          ),
          t(
            "The eye enables or disables the scene; a disabled scene cannot be switched to. " +
              "The sliders button opens the scene's settings, " +
              "such as its name and video source, and the trash deletes it.",
          ),
        ],
      },
      { type: "h", text: t("Add and create widgets") },
      { type: "video", id: "LvI8mal2Rk4" },
      {
        type: "steps",
        items: [
          t("With no widget selected, tap +."),
          t(
            "Tap a widget in the list to add it to the scene, or Create widget to make a new " +
              "one: pick a Type and a Name and follow the wizard.",
          ),
          t("The widget is added to the scene and selected, ready to be placed."),
        ],
      },
      {
        type: "p",
        text: t(
          "The trash next to a widget in that list deletes it everywhere, which is how to " +
            "clean up widgets no scene uses.",
        ),
      },
      { type: "h", text: t("Select, move, resize and crop") },
      {
        type: "list",
        items: [
          t(
            "Tap a widget to select it. Tap the same spot again for the widget under it, or " +
              "pick it from the list button when it is hard to hit. Tap outside to deselect.",
          ),
          t(
            "Drag the selected widget to move it. It snaps to the edges and center of the " +
              "video and to other widgets.",
          ),
          t("Drag a corner to resize it."),
          t(
            "Drag the edge handles of an image, browser, map, QR code, video source or " +
              "snapshot widget to crop it.",
          ),
          t("Undo takes back the latest layout changes, up to 50, in the scene you are editing."),
        ],
      },
      { type: "h", text: t("Change, hide, remove and delete a widget") },
      {
        type: "p",
        text: t("With a widget selected, the toolbar has:"),
      },
      {
        type: "list",
        items: [
          t("The eye, which shows or hides the widget in every scene it is in."),
          t("The two layer buttons, which move it in front of or behind the other widgets."),
          t(
            "The sliders button, which opens its settings next to the video, so you see " +
              "every change. They start with the layout in this scene, with Copy layout and " +
              "Paste layout to reuse it in other scenes.",
          ),
          t(
            "The trash, which asks whether to remove the widget from this scene only or to " +
              "delete it everywhere.",
          ),
        ],
      },
      {
        type: "p",
        text: t(
          "Widgets shown through a Scene widget are edited in the same way, and change in " +
            "the scene they belong to. Select the Scene widget and tap + to add widgets to " +
            "its scene.",
        ),
      },
      { type: "h", text: t("Widget types") },
      { type: "card", id: "pip" },
      {
        type: "list",
        items: [
          t(
            "Content: Text (also clock, weather, location and timers), Image, Browser (a web " +
              "page from a URL, files or your own HTML), Video source (picture in picture), Map, " +
              "QR code, Slideshow and Snapshot.",
          ),
          t("Viewers: Alerts, Chat and Chat emote combo."),
          t(
            "Other: Scene (another scene's widgets), VTuber, PNGTuber, Scoreboard, Wheel of " +
              "luck, Bingo card and Pomodoro timer.",
          ),
        ],
      },
      { type: "card", id: "vtuber" },
      {
        type: "p",
        text: t(
          "Image, browser, video source, map, QR code and snapshot widgets have an Effects " +
            "section, with for example Shape, Remove background, Dewarp 360, LUT, Opacity and " +
            "Mask.",
        ),
      },
      { type: "h", text: t("In Settings") },
      {
        type: "p",
        text: t(
          "[[Settings → Scenes]] lists the same scenes and widgets, each with the settings the " +
            "editor opens, and has what the editor does not: Scene switching, Auto scene " +
            "switchers and Disconnect protection, which shows a fallback scene when the live " +
            "scene's video source disconnects. On Mac, [[Settings → Screen captures]] adds " +
            "displays, applications and windows as video sources.",
        ),
      },
    ],
    related: [
      "scenes",
      "scene",
      "widget",
      "text",
      "effect",
      "video-source",
      "screen-captures",
      "scene-switching",
      "auto-scene-switchers",
      "disconnect-protection",
    ],
  },
  {
    id: "text-widget-variables",
    title: t("Text widget variables"),
    summary: t("Show live data such as time, speed, weather and bitrate in a text widget."),
    card: "textwidget",
    blocks: [
      {
        type: "p",
        text: t(
          "A text widget's text can contain variables in curly braces that Moblin replaces " +
            "with live values.",
        ),
      },
      { type: "h", text: t("Add variables") },
      {
        type: "steps",
        items: [
          t("Open [[Settings → Scenes → <your text widget> → Text]]."),
          t(
            "Pick a ready-made text under Suggestions, or open a category under Variables and " +
              "tap a variable to add it to the text.",
          ),
        ],
      },
      { type: "h", text: t("Examples") },
      {
        type: "list",
        items: [
          t("General: {muted}, {checkbox}, {rating} and {gForce}."),
          t("Time: {time}, {shortTime}, {date}, {timer}, {stopwatch}, {lapTimes}."),
          t(
            "Location: {country}, {countryFlag}, {city}, {speed}, {altitude}, {distance}, " +
              "{slope}.",
          ),
          t("Weather: {conditions}, {temperature}, {feelsLikeTemperature}, {wind}."),
          t("Language: {subtitles} for speech to text."),
          t("Workout: {heartRate}, {stepCount}, {cyclingPower}."),
          t("Streaming: {latestFollower}, {latestSubscriber}."),
          t("Debug: {bitrate}, {bitrateAndTotal}, {bonding}, {resolution}, {fps}."),
        ],
      },
      {
        type: "tip",
        text: t(
          "Location and weather variables need Location enabled, and Apple workout variables " +
            "a started workout. Control timers, stopwatches, checkboxes and ratings while " +
            "live with the Scene widgets or Widget controls quick button.",
        ),
      },
    ],
    related: [
      "text",
      "text-text",
      "general",
      "time",
      "text-text-location",
      "weather",
      "language",
      "workout",
      "streaming",
      "text-text-debug",
    ],
  },
  {
    id: "chat",
    title: t("Chat and text to speech"),
    summary: t("Show, filter and read chat aloud from Twitch, Kick, YouTube and more."),
    card: "chat",
    blocks: [
      {
        type: "p",
        text: t("Moblin shows chat from the platforms configured on the selected stream."),
      },
      { type: "h", text: t("Read and send messages") },
      {
        type: "list",
        items: [
          t("Turn chat on or off in [[Settings → Chat]] → Enabled."),
          t(
            "The Chat quick button reads and sends messages. Messages you send go to all " +
              "platforms you are logged in to (Twitch and Kick).",
          ),
          t("The Scrollable chat quick button lets you scroll the on-screen chat."),
          t("To show chat on stream, add a Chat widget to a scene. It shows up to 10 messages."),
        ],
      },
      { type: "h", text: t("Appearance and layout") },
      {
        type: "list",
        items: [
          t(
            "[[Settings → Chat → Appearance]]: font, colors, timestamps, badges and animated " +
              "emotes.",
          ),
          t(
            "[[Settings → Chat → Layout]]: height, width, bottom position, New messages at top " +
              "and Mirrored.",
          ),
          t("Maximum age, in [[Settings → Chat]] and in the Chat widget, hides old messages."),
        ],
      },
      { type: "h", text: t("Emotes") },
      {
        type: "list",
        items: [
          t(
            "BTTV, FFZ and 7TV emotes are turned on per stream in [[Settings → Streams → <your " +
              "stream> → Emotes]]. They are off by default.",
          ),
          t(
            "Reload emotes in [[Settings → Chat]] fetches them again, for example after the " +
              "channel added new ones.",
          ),
        ],
      },
      { type: "h", text: t("Text to speech") },
      {
        type: "steps",
        items: [
          t("Turn on [[Settings → Chat → Text to speech]] to have messages read aloud."),
          t(
            "Pick voices (Apple's, TTS.Monster or ElevenLabs), the pause between messages and " +
              "a default language or Detect language per message.",
          ),
        ],
      },
      {
        type: "list",
        items: [
          t("Options include Say username, Subscribers only and Bluetooth speaker only."),
          t("The Skip current TTS and Pause TTS quick buttons control it while live."),
        ],
      },
      { type: "h", text: t("Filters and nicknames") },
      {
        type: "list",
        items: [
          t(
            "[[Settings → Chat → Filters]] match messages by username and message start. The " +
              "first match decides if the message is shown in chat and the activity feed, read " +
              "aloud, handled by the chat bot, counted in polls or printed.",
          ),
          t("Nicknames replace usernames in chat."),
        ],
      },
    ],
    related: [
      "chat",
      "appearance",
      "layout",
      "text-to-speech",
      "voices",
      "tts-monster",
      "elevenlabs",
      "filters",
      "nicknames",
      "emotes",
      "widget-chat",
    ],
  },
  {
    id: "alerts",
    title: t("Alerts"),
    summary: t(
      "Show follow, subscription, raid and other alerts on stream with sound and " + "speech.",
    ),
    blocks: [
      { type: "h", text: t("Set up an alert") },
      {
        type: "steps",
        items: [
          t(
            "For Twitch alerts, log in to Twitch in [[Settings → Streams → <your stream> → " +
              "Twitch]]. Kick alerts need the channel name and chat enabled.",
          ),
          t("Create a widget of type Alerts in [[Settings → Scenes]] and add it to your scenes."),
          t(
            "Open the widget, pick an alert, for example Twitch → Follows or Kick → Gift " +
              "subscriptions, and turn it on.",
          ),
          t(
            "Choose the media (GIF and sound, or Video), the position (Scene or Face), text " +
              "colors, font and optional Text to speech.",
          ),
          t("Tap Test to see it."),
        ],
      },
      { type: "h", text: t("Alert types") },
      {
        type: "list",
        items: [
          t("Twitch: follows, subscriptions, raids and cheers."),
          t("Kick: subscriptions, gift subscriptions, hosts, rewards and kicks."),
          t("Moblin Cloud: messages from your tip page."),
          t("Chat bot: trigger an alert with the chat message !moblin alert <name>."),
          t("Speech to text: trigger an alert when you say a given string."),
        ],
      },
      {
        type: "tip",
        text: t(
          "Cheers and kicks play the first item that matches the amount. Add your own GIFs " +
            "and sounds with My images and My sounds in an alert's Image and Sound pickers.",
        ),
      },
    ],
    related: [
      "alerts",
      "alerts-twitch",
      "alert",
      "cheers",
      "alerts-kick",
      "kicks",
      "alerts-moblin-cloud",
      "speech-to-text",
      "voices",
    ],
  },
  {
    id: "moblin-cloud",
    title: t("Moblin Cloud: your tip page"),
    summary: t("Let viewers tip you from your own page on cloud.moblin.app."),
    blocks: [
      {
        type: "p",
        text: t(
          "Moblin Cloud gives you a page on cloud.moblin.app. Viewers tip you there in the " +
            "ways you turn on, and Moblin shows it on stream. The money goes straight to your " +
            "PayPal or Stripe account.",
        ),
      },
      { type: "h", text: t("Set up") },
      {
        type: "steps",
        items: [
          t("Open cloud.moblin.app and sign in with Twitch or Kick."),
          t(
            "Under Tips → Payments, connect PayPal or Stripe. Stripe asks for your country, " +
              "which cannot be changed later.",
          ),
          t(
            "In Moblin, go to [[Settings → Moblin Cloud]] and tap Login with Twitch or Login with " +
              "Kick, with the account you signed in to cloud.moblin.app with. Or tap Show QR code " +
              "in the dashboard's Moblin section and scan it with the camera of the device " +
              "running Moblin. Up to 5 devices can be connected.",
          ),
          t("Turn on the ways to tip you want in the dashboard and set their amounts."),
        ],
      },
      { type: "h", text: t("Ways to tip") },
      {
        type: "list",
        items: [
          t(
            "Message: always shows in Moblin's chat. To also show it as an alert, create an " +
              "Alerts widget, or use the one you have, and pick it under [[Settings → Moblin " +
              "Cloud]] → Message. Style it in the widget under Moblin Cloud → Message.",
          ),
          t(
            "Wheel of luck: create a Wheel of luck widget with your options and pick it under " +
              "[[Settings → Moblin Cloud]] → Wheel of luck. Your page draws the same wheel.",
          ),
          t("Effect: viewers play one of Moblin's sounds. It needs no widget."),
          t(
            "Media share: viewers share YouTube videos and Twitch clips. Create a Browser widget " +
              "with Mode Audio and video only and Local only off, and pick it under [[Settings → " +
              "Moblin Cloud]] → Media share. Set the price per video and the longest video in the " +
              "dashboard.",
          ),
        ],
      },
      {
        type: "tip",
        text: t(
          "Add each widget to the scenes you stream with. Spins and videos need Moblin " +
            "connected with the widget picked. Messages and effects sent while Moblin is " +
            "offline show up when it connects.",
        ),
      },
      {
        type: "p",
        text: t(
          "Shared videos play one at a time. Pause and skip them in the dashboard's media " +
            "share queue, which can also require you to approve every video. Sign in to " +
            "YouTube in Moblin's browser to play videos with your account.",
        ),
      },
      { type: "h", text: t("Test it and share your page") },
      {
        type: "steps",
        items: [
          t(
            "Each dashboard section has a free test, which shows up in Moblin like a real " +
              "tip.",
          ),
          t(
            "Copy your page's address from the dashboard's Page section and put it in your " +
              "chat, panels or bio, or show it on stream with a QR code widget.",
          ),
        ],
      },
      { type: "h", text: t("More") },
      {
        type: "list",
        items: [
          t(
            "Subscribers: give your Twitch or Kick subscribers free tips every month, in the " +
              "dashboard sections that offer it.",
          ),
          t(
            "Assistants: add assistants in the dashboard. They can see your dashboard, send " +
              "tests and use the remote control, and you can turn on more for each of them.",
          ),
          t(
            "Remote control: the dashboard's Moblin section has a Remote control for each " +
              "connected device. It also changes scenes, widgets, streams, macros and the chat, " +
              "audio, display, camera and location settings.",
          ),
          t(
            "Travels: your places are on your page's map. Add them in the dashboard, or turn on " +
              "[[Settings → Moblin Cloud]] → Add a place when going live, which needs Location.",
          ),
          t(
            "Keep your key to yourself, since anyone with it can connect as your Moblin. " +
              "Reset key in the dashboard disconnects every device, and each one has to log in " +
              "again.",
          ),
        ],
      },
      { type: "h", text: t("Troubleshooting") },
      {
        type: "list",
        items: [
          t(
            "Messages only show up in chat? Check that the alerts widget is picked, is in the " +
              "current scene and has Moblin Cloud → Message on.",
          ),
          t(
            "The page says the wheel is not available right now? Moblin is not connected, or " +
              "no wheel is picked.",
          ),
          t(
            "A tip is sent but nothing shows? Add the widget to the scene you are in. The " +
              "dashboard's received lists show which devices got each one.",
          ),
          t(
            "Moblin says Failed to identify? Five devices are already connected with the key." +
              " Disconnect one, or update Moblin if it is old.",
          ),
        ],
      },
    ],
    related: ["moblin-cloud", "place", "alerts-moblin-cloud", "wheel-of-luck", "browser"],
  },
  {
    id: "chat-bot",
    title: t("Chat bot"),
    summary: t("Let you and your moderators control Moblin with !moblin chat commands."),
    card: "chatbot",
    blocks: [
      {
        type: "p",
        text: t(
          "The chat bot reacts to chat messages starting with !moblin, for example to " +
            "switch scene, take a snapshot or trigger an alert. The full command list is on " +
            "the Chat bot commands page.",
        ),
      },
      { type: "h", text: t("Turn it on") },
      {
        type: "steps",
        items: [
          t("Turn on [[Settings → Chat → Bot]]."),
          t(
            "In Bot → Commands, pick a command and set who may use it: Moderators, " +
              "Subscribers (with a Minimum subscriber tier) and Others, an optional Cooldown, " +
              "and Send chat responses to reply in Twitch and Kick chat.",
          ),
        ],
      },
      { type: "h", text: t("Who can run commands") },
      {
        type: "list",
        items: [
          t("You can always use all commands."),
          t(
            "Moderators are allowed by default, except for the scene, stream and macro " +
              "commands. Subscribers and others are not.",
          ),
          t("Cooldowns do not apply to you and your moderators."),
        ],
      },
      { type: "h", text: t("More commands") },
      {
        type: "list",
        items: [
          t(
            "Custom commands: !moblin custom <name> sends a configured text to chat. Turn on " +
              "Create alias when creating one to let users send !<name> instead.",
          ),
          t("Aliases: a one-word !alias that expands to a !moblin command."),
          t(
            "!moblin ai ask <question> needs an OpenAI compatible service (base URL, API key " +
              "and model).",
          ),
          t('Put names with spaces in quotes: !moblin scene "My scene".'),
        ],
      },
      {
        type: "tip",
        text: t(
          "Set Estimated viewer delay in [[Settings → Streams → <your stream>]]. It makes " +
            "snapshots taken by the chat bot match what viewers saw, without delaying the stream.",
        ),
      },
    ],
    related: ["bot", "commands", "custom-commands", "aliases", "moblin-ai-ask-question"],
  },
  {
    id: "recording-replays-snapshots",
    title: t("Recording, replays and snapshots"),
    summary: t("Record to disk, show instant replays and share snapshots to Discord."),
    blocks: [
      { type: "h", text: t("Recording") },
      {
        type: "list",
        items: [
          t("Tap the Record quick button to record to an MP4 file, live or not."),
          t("Find recordings in Settings → Recordings."),
          t(
            "[[Settings → Streams → <your stream> → Recording]] sets resolution, codec, bitrate " +
              "and folder, records without widgets (Clean recordings) and can start and stop " +
              "recording with the stream.",
          ),
        ],
      },
      {
        type: "tip",
        text: t(
          "Recordings are fragmented MP4 to survive crashes. Help in Settings → Recordings " +
            "shows ffmpeg commands to convert them to standard MP4.",
        ),
      },
      { type: "h", text: t("Replays") },
      {
        type: "steps",
        items: [
          t(
            "Turn on [[Settings → Streams → <your stream> → Replay]] → Enabled. Post trigger " +
              "delay sets how many seconds are recorded after the button is pressed.",
          ),
          t(
            "Use the Replay quick button to save and play replays, or Instant replay to save " +
              "the last moments and play them right away.",
          ),
        ],
      },
      { type: "h", text: t("Snapshots") },
      { type: "card", id: "snapshot" },
      { type: "video", id: "MHUT8al6Wg8" },
      {
        type: "list",
        items: [
          t(
            "The Snapshot quick button takes a snapshot and saves it to Photos. A Snapshot " +
              "widget shows it on stream.",
          ),
          t(
            "To upload snapshots to Discord, create a webhook in your Discord server's settings " +
              "and paste its URL as Webhook URL in [[Settings → Streams → <your stream> → " +
              "Snapshot]]. Chat bot webhook URL is for snapshots taken with the chat bot.",
          ),
          t(
            "Snapshots are only uploaded while live, unless you turn off Only when live. " +
              "Uploads are rate limited so they do not disturb the stream, with up to 20 " +
              "snapshots queued.",
          ),
          t("Photo shoot takes pictures at an interval."),
        ],
      },
    ],
    related: ["recording", "replay", "snapshot", "widget-snapshot"],
  },
  {
    id: "location",
    title: t("Location, maps and RealtimeIRL"),
    summary: t("Share where you are with a map widget, location text and RealtimeIRL."),
    blocks: [
      { type: "h", text: t("Show your location") },
      {
        type: "steps",
        items: [
          t(
            "Turn on [[Settings → Location]] → Enabled and allow Moblin to access your location " +
              "in iOS Settings.",
          ),
          t(
            "Add a Map widget to a scene. It rotates with your direction of movement. Turn on " +
              "North up to keep north at the top.",
          ),
          t("Add location variables such as {city}, {speed} or {distance} to a text widget."),
        ],
      },
      { type: "h", text: t("More") },
      {
        type: "list",
        items: [
          t(
            "Reset when going live resets distances, average speed and slope. Split, in " +
              "[[Settings → Location]], resets the split distance and altitude.",
          ),
          t("Privacy regions: inside one, your location is not shared with any service."),
          t(
            "RealtimeIRL: turn it on and enter your Push key in [[Settings → Streams → <your " +
              "stream> → RealtimeIRL]] to send your location to https://rtirl.com.",
          ),
          t(
            "With the chat bot, viewers can zoom out the map widget temporarily with !moblin " +
              "map zoom out.",
          ),
        ],
      },
    ],
    related: ["location", "map", "text-text-location", "realtimeirl"],
  },
  {
    id: "remote-control",
    title: t("Remote control"),
    summary: t("Monitor and control the streaming phone from another device or a web browser."),
    card: "remote",
    blocks: [
      {
        type: "p",
        text: t(
          "Monitor and control the streaming device from another device running Moblin (the " +
            "assistant) or a website: go live, record, mute, scene, mic, bitrate, zoom, " +
            "macros and a video preview.",
        ),
      },
      { type: "h", text: t("Streamer and assistant") },
      {
        type: "steps",
        items: [
          t("Set the same Password in [[Settings → Remote control]] on both devices."),
          t(
            "On the assistant device, go to Assistant, tap Create and select the new streamer " +
              "as Current streamer. Open it and copy one of its URLs (port 2345).",
          ),
          t(
            "On the streamer device, go to Streamer, turn on Enabled, tap Assistant and enter" +
              " the copied URL.",
          ),
          t("On the assistant device, use the Remote quick button to control the streamer."),
        ],
      },
      {
        type: "list",
        items: [
          t(
            "If the assistant is behind CGNAT or similar, enable Relay on the streamer entry " +
              "and use the relay URL.",
          ),
          t("The Assistant page also links to websites that work as assistants."),
          t(
            "Moblin Cloud needs no ports or relay: its dashboard has a Remote control for " +
              "each connected device.",
          ),
        ],
      },
      { type: "h", text: t("Web remote control") },
      {
        type: "p",
        text: t(
          "[[Settings → Remote control → Web]] → Enabled lets any browser on your network " +
            "monitor and control the device (port 80 by default). There is no authentication or " +
            "encryption, so be careful.",
        ),
      },
      {
        type: "tip",
        text: t(
          "[[Settings → Scenes]] → Remote scene shows the widgets of a scene on the device the " +
            "assistant is connected to.",
        ),
      },
    ],
    related: [
      "remote-control",
      "streamer",
      "assistant",
      "assistant-streamer",
      "web",
      "moblin-cloud",
    ],
  },
  {
    id: "ingests",
    title: t("Ingests: drones, DJI, GoPro and other cameras"),
    summary: t("Receive video from drones, action cameras and other phones and use it in scenes."),
    card: "ingests",
    blocks: [
      {
        type: "p",
        text: t(
          "Ingests let Moblin receive video from other devices over the network and use it " +
            "as a camera.",
        ),
      },
      { type: "h", text: t("Receive a stream") },
      {
        type: "list",
        items: [
          t(
            "Servers, which the device sends to: RTMP (port 1935 by default), SRT (4000), " +
              "SRTLA (5000), RIST (6500) and WHIP (8310).",
          ),
          t(
            "Clients, which pull from a URL: SRT, RTSP and WHEP. On Mac also Mobcam client, " +
              "an iPhone or iPad running Moblin over a USB cable.",
          ),
        ],
      },
      {
        type: "steps",
        items: [
          t(
            "In [[Settings → Ingests]], open a server, add a stream (each stream receives one " +
              "publisher) and turn the server on. Disable the server to change its settings. For a " +
              "client, create a stream, enter the URL and turn the stream on.",
          ),
          t(
            "For a server, enter one of the stream's publish URLs in the sending device, " +
              "usually the WiFi or Personal Hotspot URL.",
          ),
          t(
            "In [[Settings → Scenes → <your scene>]] → Video source, pick the stream by name. It " +
              "can also be shown with a Video source widget.",
          ),
        ],
      },
      {
        type: "list",
        items: [
          t(
            "Increase a stream's Latency if the video stutters. It is 2000 ms by default for " +
              "RTMP, RIST and RTSP, and 100 ms for WHIP and WHEP.",
          ),
          t("Talkback plays audio from an ingest in your speakers."),
        ],
      },
      { type: "h", text: t("DJI and GoPro cameras") },
      {
        type: "steps",
        items: [
          t("Create an RTMP server stream as above and turn the RTMP server on."),
          t(
            "DJI: in [[Settings → DJI devices]], tap Create and select the camera, which is " +
              "controlled over Bluetooth. GoPro: [[Settings → GoPro]] pairs HERO9 Black or newer.",
          ),
          t("Enter the WiFi network's SSID and password that the camera should use."),
          t(
            "Under RTMP, choose Server to stream into Moblin's RTMP server, or Custom for any" +
              " RTMP destination.",
          ),
          t("Tap Start live stream, or use the DJI devices or GoPro quick button."),
        ],
      },
      {
        type: "p",
        text: t(
          "A GoPro also has resolution, maximum bitrate and lens. QR codes creates launch live " +
            "stream, WiFi credentials and RTMP URL QR codes that the GoPro quick button shows.",
        ),
      },
    ],
    related: [
      "ingests",
      "rtmp-server",
      "srt-la-server",
      "rist-server",
      "whip-server",
      "srt-client",
      "rtsp-client",
      "whep-client",
      "talkback",
      "dji-device",
      "gopro",
      "gopro-device",
      "qr-codes",
    ],
  },
  {
    id: "mobcam",
    title: t("Mobcam: the phone as a USB camera"),
    summary: t("Use Moblin as a low latency camera in OBS Studio over a USB cable."),
    card: "mobcam",
    blocks: [
      {
        type: "p",
        text: t(
          "You need an iPhone or iPad with Moblin, a USB cable and a computer with OBS Studio " +
            "28 or newer: macOS 12 or newer, Windows or Linux.",
        ),
      },
      { type: "h", text: t("Install the plugin on the computer") },
      { type: "video", id: "biypDyBuCzw" },
      {
        type: "p",
        text: t(
          "Quit OBS Studio, download the mobcam-obs-plugin file for your operating system and " +
            "install it.",
        ),
      },
      {
        type: "list",
        items: [
          t("macOS: open the .pkg file and follow the installer."),
          t(
            "Windows: first install {appleDevices} from the Microsoft Store, or {itunes}, so the " +
              "computer can talk to the phone. Then run the Installer.exe file, click More " +
              "info and Run anyway if Windows asks, and select the folder OBS Studio is " +
              "installed in.",
          ),
          t(
            "Linux: first install usbmuxd. Then install the .deb file on Debian and Ubuntu, or " +
              "unpack the .tar.xz file into /usr on other distributions. OBS Studio installed " +
              "as a Flatpak or a Snap does not find the plugin.",
          ),
        ],
        links: {
          appleDevices: {
            text: "Apple Devices",
            url: "https://apps.microsoft.com/detail/9np83lwlpz9k",
          },
          itunes: { text: "iTunes", url: "https://www.apple.com/itunes/" },
        },
      },
      {
        type: "links",
        items: [
          {
            text: t("Download the Mobcam OBS Plugin for macOS, Windows and Linux"),
            url: links.mobcamRelease,
          },
          {
            text: t("Full install and uninstall instructions for each operating system"),
            url: "https://github.com/eerimoq/mobcam/tree/main/crates/obs-plugin#install",
          },
        ],
      },
      { type: "h", text: t("Connect and go live") },
      { type: "video", id: "_4ISwYTKV3s" },
      {
        type: "steps",
        items: [
          t(
            "In Moblin, open [[Settings → Streams]] → Create, pick Mobcam and tap Next, then " +
              "Create. Auto go live on that page goes live whenever the app enters the foreground.",
          ),
          t(
            "Connect the phone to the computer with the USB cable. The first time, unlock the " +
              "phone and tap Trust when it asks.",
          ),
          t("Start OBS Studio and add a source of the type Mobcam to your scene."),
          t("Tap Go Live in Moblin. The camera shows up in OBS."),
        ],
      },
      { type: "h", text: t("If it does not work") },
      {
        type: "list",
        items: [
          t(
            "Mobcam is not in the list of source types in OBS: the plugin is not installed " +
              "where OBS looks for it. Install it again and restart OBS Studio.",
          ),
          t(
            "No video in OBS: check that the phone is unlocked and trusted by the computer, " +
              "that the Mobcam stream is selected in Moblin and that Moblin is live.",
          ),
        ],
      },
      {
        type: "tip",
        text: t(
          "For the lowest latency, keep [[Settings → Camera]] → Video stabilization Off and " +
            "set [[Settings → Debug]] → Builtin audio and video delay to 0.",
        ),
      },
    ],
    related: ["stream", "streams", "camera", "debug"],
  },
  {
    id: "apple-watch",
    title: t("Apple Watch"),
    summary: t("See status and chat and control your stream from the Apple Watch app."),
    card: "watch",
    blocks: [
      {
        type: "list",
        items: [
          t(
            "Shows a stream preview, audio level, bitrate, number of viewers, the iPhone's " +
              "thermal state and chat.",
          ),
          t(
            "Lets you zoom, switch scene, go live, record, mute, skip the current TTS " +
              "message, use instant replay, create stream markers, start workouts and update " +
              "scoreboards.",
          ),
        ],
      },
      { type: "h", text: t("Settings") },
      {
        type: "list",
        items: [
          t("[[Settings → Apple Watch]] is only on iPhone."),
          t("Chat: font size, timestamps, badges and notifications on new messages."),
          t("Display: show or hide thermal state, audio level and bitrate."),
          t(
            "Remote control assistant makes the watch act as a remote control assistant, but " +
              "then chat, skip current TTS and a few other features are not supported.",
          ),
        ],
      },
    ],
    related: ["apple-watch", "apple-watch-chat", "local-overlays"],
  },
  {
    id: "deep-links-and-settings",
    title: t("Deep links, import and export"),
    summary: t("Share stream setups with moblin:// links and back up your settings."),
    blocks: [
      {
        type: "p",
        text: t(
          "A moblin:// deep link imports settings, for example streams (URL, video, SRT(LA), " +
            "Twitch, Kick and OBS), quick buttons or the web browser home page. Opening one " +
            "asks for confirmation. Settings cannot be imported while live or recording.",
        ),
      },
      { type: "h", text: t("Create a deep link") },
      {
        type: "p",
        text: t(
          "Open [[Settings → Deep link creator]] and fill in Streams, Quick buttons or Web " +
            "browser. A QR code and a Copy to clipboard button appear once something differs " +
            "from the defaults.",
        ),
      },
      { type: "h", text: t("Import and export settings") },
      {
        type: "list",
        items: [
          t(
            "[[Settings → Import and export settings]] exports all settings and imports them " +
              "from a file or the clipboard.",
          ),
          t(
            "Exported settings may contain stream keys, so do not share them. To move a setup " +
              "to another device, use a deep link instead.",
          ),
        ],
      },
    ],
    related: [
      "deep-link-creator",
      "deep-link-creator-streams",
      "deep-link-creator-quick-buttons",
      "web-browser",
    ],
  },
  {
    id: "troubleshooting",
    title: t("Troubleshooting"),
    summary: t("Fixes for settings you cannot find, greyed out options and unstable streams."),
    card: "community",
    blocks: [
      { type: "h", text: t("Settings") },
      {
        type: "list",
        items: [
          t("Cannot find a setting? Use the search field at the top of Settings."),
          t(
            "A setting is greyed out? Settings that would stop the stream are disabled while " +
              "live. End the stream first.",
          ),
          t(
            "Bitrate is under [[Settings → Streams → <your stream> → Video]]. While live, use " +
              "the Bitrate quick button.",
          ),
        ],
      },
      { type: "h", text: t("Stream problems") },
      {
        type: "list",
        items: [
          t(
            "RTMP does not connect? The error toast names the likely cause, such as a server " +
              "that cannot be reached or a wrong stream key.",
          ),
          t(
            "Unstable stream? Use SRT(LA) with adaptive bitrate instead of streaming directly" +
              " with RTMP, or stream through OBS or a bonding server.",
          ),
          t(
            "SRT latency below 1000 ms? Select the Official implementation in the stream's " +
              "SRT(LA) settings.",
          ),
          t("Android hotspot fails? Turn off Big packets in the stream's SRT(LA) settings."),
          t(
            "Video or audio issues in OBS? With OBS remote control and its Source name set, " +
              "use Fix in the OBS quick button, or !moblin obs fix in chat.",
          ),
        ],
      },
      {
        type: "tip",
        text: t(
          "Need more help? Settings → Help and support has short videos of features and " +
            "links to the Moblin Discord server and GitHub.",
        ),
      },
    ],
    related: ["srt-la", "adaptive-bitrate", "stream-video", "obs-remote-control"],
  },
  {
    id: "camera",
    title: t("Camera, zoom and portrait"),
    summary: t("Pick a lens, zoom, stream in portrait and control focus, exposure and colors."),
    blocks: [
      { type: "h", text: t("Pick a camera") },
      {
        type: "list",
        items: [
          t(
            "Each scene has its own camera. Pick it in [[Settings → Scenes → <your scene>]] → " +
              "Video source → Name: a back or front lens such as Wide, Ultra wide or Telephoto, or " +
              "an external camera.",
          ),
          t(
            "Triple, Dual and Wide dual switch lens as you zoom. The (auto) ones keep several " +
              "lenses powered on to switch quickly, which uses more energy. The (low power) " +
              "ones have one lens active at a time.",
          ),
          t(
            "Mirror front camera, in [[Settings → Camera]], is Stream and screen, Screen only or " +
              "Off.",
          ),
        ],
      },
      {
        type: "tip",
        text: t(
          "The ultra wide lens does not perform well in low light, and the auto cameras use " +
            "it when zoom is 0.5-1.0x.",
        ),
      },
      { type: "h", text: t("Zoom") },
      { type: "video", id: "5v07BwaDe0s" },
      {
        type: "list",
        items: [
          t("Pinch the video to zoom, or tap a zoom preset button."),
          t(
            "[[Settings → Camera → Zoom]] has the presets of the back and the front camera. Tap " +
              "Create, then the preset to set its X. Speed sets how fast a preset zooms, and " +
              "Camera switching the zoom to set when switching to the back or front camera.",
          ),
          t(
            "[[Settings → Display → Zoom and scene controls]] sets the Layout of the zoom and " +
              "scene buttons in landscape, Big buttons, and whether the zoom Buttons and Slider " +
              "show.",
          ),
        ],
      },
      { type: "h", text: t("Portrait") },
      {
        type: "list",
        items: [
          t(
            "To stream in portrait, turn on [[Settings → Streams → <your stream>]] → Portrait. " +
              "It cannot be changed while live or recording.",
          ),
          t(
            "Portrait in [[Settings → Display]], also the Portrait quick button, only turns the " +
              "user interface, which is useful with an external camera and a portrait phone " +
              "holder. Video position moves the video up and down.",
          ),
          t(
            "Auto rotate to portrait, in [[Settings → Display]], rotates the user interface when " +
              "the phone is held in portrait.",
          ),
        ],
      },
      { type: "h", text: t("Stabilization, focus and colors") },
      {
        type: "list",
        items: [
          t(
            "Video stabilization, in [[Settings → Camera]], is Off, Standard, Cinematic or, on " +
              "iOS 18 and later, Cinematic extended enhanced. Override video stabilization in a " +
              "scene sets it for that scene only.",
          ),
          t("Fixed horizon keeps the horizon level with the phone's own cameras."),
          t(
            "The Camera quick button shows EXB (exposure bias), WB (white balance), ISO, EXP " +
              "(exposure) and FOC (focus). Tap one for its slider. All but EXB have a lock " +
              "that switches between manual and automatic.",
          ),
          t(
            "With Tap screen to focus, tap the video to focus there and long press it to " +
              "return to autofocus. It does not work well with interactive chat.",
          ),
          t(
            "Camera controls adds zoom and exposure bias to the iPhone's Camera Control on " +
              "iOS 18 and later. It takes over the volume buttons, and the selfie stick " +
              "button stops working.",
          ),
          t(
            "Color space, in [[Settings → Camera]], offers Apple Log on supported iPhones, with " +
              "an Apple Log LUT. Add your own .cube and .png LUTs in [[Settings → Camera → LUTs]] " +
              "and turn them on with the LUTs quick button.",
          ),
        ],
      },
    ],
    related: ["camera", "zoom", "zoom-and-scene-controls", "luts", "display", "scene", "stream"],
  },
  {
    id: "audio",
    title: t("Audio and mics"),
    summary: t("Pick the mic, mute, watch the audio level and fix audio that is out of sync."),
    blocks: [
      { type: "h", text: t("Choose the mic") },
      {
        type: "steps",
        items: [
          t(
            "Tap the Mic quick button, or go to [[Settings → Audio]] → Mic. The list has the " +
              "built-in mics, external mics, and ingest streams, media players and screen capture.",
          ),
          t("Tap a connected mic to use it."),
          t("Drag the mics into order, with the highest priority mic at the top of the list."),
        ],
      },
      {
        type: "list",
        items: [
          t(
            "Moblin switches to a mic with higher priority than the current one when it " +
              "connects, and to the highest priority connected mic when the current one " +
              "disconnects.",
          ),
          t(
            "To use another mic in one scene, turn on Override under Mic in [[Settings → Scenes " +
              "→ <your scene>]] and pick the mic. It is used, if connected, when you switch to " +
              "that scene.",
          ),
          t(
            "Bluetooth output only, in [[Settings → Audio]], is on by default and makes most " +
              "Bluetooth speakers work better. Turn it off to use a Bluetooth mic.",
          ),
          t("Talkback, in [[Settings → Talkback]], plays audio from an ingest in your speakers."),
        ],
      },
      { type: "h", text: t("Mute and audio level") },
      {
        type: "list",
        items: [
          t("The Mute quick button mutes the audio."),
          t(
            "The audio level in the status at the top right is a green, yellow and red bar. " +
              "It shows Muted when muted.",
          ),
          t(
            "[[Settings → Display → Status]] has Audio level to show or hide it and Big audio " +
              "level meter for a larger bar.",
          ),
        ],
      },
      { type: "h", text: t("Audio settings") },
      {
        type: "list",
        items: [
          t(
            "[[Settings → Streams → <your stream> → Audio]]: Codec, AAC by default or Opus, and " +
              "Bitrate, 32 to 320 Kbps and 128 Kbps by default. 128 Kbps or higher is recommended. " +
              "WHIP generally only supports Opus.",
          ),
          t(
            "Output gain, in [[Settings → Audio]], makes all audio up to 24 dB louder. Gains " +
              "adds -24 to 24 dB per mic on top of it.",
          ),
          t("Input gain is typically only supported by external mics."),
          t(
            "Prefer stereo mic records in stereo. It only works when the front or back mic is " +
              "selected.",
          ),
          t(
            "Output channel 1 and Output channel 2 map the mic's input channels to the output " +
              "channels. Mono audio only uses output channel 1.",
          ),
        ],
      },
      { type: "h", text: t("Audio and video out of sync") },
      {
        type: "p",
        text: t(
          "Go to [[Settings → Audio]] → Delays and move the mic's slider, from -0.5 to 0.5 " +
            "seconds. A positive delay makes the audio later, a negative delay earlier.",
        ),
      },
    ],
    related: ["audio", "stream-audio", "scene", "status", "talkback"],
  },
  {
    id: "macros-and-controllers",
    title: t("Macros, keyboards and controllers"),
    summary: t(
      "Run several actions with one tap, and control Moblin with a keyboard, game " +
        "controller, gimbal, selfie stick or Stream Deck.",
    ),
    card: "macros",
    blocks: [
      {
        type: "p",
        text: t(
          "A macro is a sequence of actions that runs with a single tap. It can also wait " +
            "for events, such as a new follower, before continuing.",
        ),
      },
      { type: "h", text: t("Create a macro") },
      {
        type: "steps",
        items: [
          t("Go to [[Settings → Macros]], tap Create and open the new macro to name it."),
          t(
            "Under Actions, tap Create for each action and pick its Function. Actions run " +
              "from top to bottom.",
          ),
          t(
            "Set Repeat to Count or Forever to run the actions more than once, and turn on " +
              "Run at app start for macros that wait for events.",
          ),
          t("Tap Run to try it. Cancel stops a running macro."),
        ],
      },
      { type: "h", text: t("Actions") },
      {
        type: "list",
        items: [
          t(
            "Change things: Scene, Zoom, Filters, Reaction, Scenes (enable and disable " +
              "scenes), Record, Snapshot, Mute, Torch, Auto scene switcher, DJI devices and " +
              "Move to gimbal preset.",
          ),
          t(
            "Tell people: Send chat message, Notification, Play sound and Send Twitch " +
              "shoutout.",
          ),
          t(
            "Control the flow: Delay (1 to 60 seconds), Wait for event, If, which runs a " +
              "given number of the following actions if a condition is met, and Run macro.",
          ),
          t(
            "Wait for event waits for a Twitch or Kick event, such as a follow, subscription " +
              "or raid, or for Go live, End, Start recording, Stop recording and Switch scene.",
          ),
        ],
      },
      { type: "h", text: t("Run a macro") },
      {
        type: "list",
        items: [
          t("The Macros quick button lists your macros with Run and Cancel."),
          t(
            "A key or button with the Macro function (see below) starts the macro, and " +
              "cancels it when it is running.",
          ),
          t(
            "With the chat bot: !moblin macro run <name> and !moblin macro cancel <name>, " +
              "which moderators are not allowed to use by default.",
          ),
          t("The remote control assistant has Macros with Run and Cancel for each macro."),
        ],
      },
      { type: "h", text: t("Keyboards and controllers") },
      { type: "card", id: "gamepad" },
      {
        type: "list",
        items: [
          t(
            "Keyboard: in [[Settings → Keyboard]], tap Create, type the key and pick its " +
              "Function. On Mac, turn on Global hotkey for a key to use it in any app together " +
              "with the global hotkey modifier keys, Control, Option and Command by default.",
          ),
          t(
            "Game controllers: [[Settings → Game controllers → Controller]] 1 is the first " +
              "connected controller. Its buttons have defaults, such as zoom on Up and Down, Torch " +
              "on A and Mute on B. A thumb stick can do Gimbal pan and tilt.",
          ),
          t(
            "Gimbal: gimbals that support DockKit. [[Settings → Gimbal]] has the zoom Speed, " +
              "Tracking, the functions of the Shutter button (Record by default) and Flip button " +
              "(Switch scene by default), and Presets. Save current position adds a preset.",
          ),
          t(
            "Selfie stick: turn on [[Settings → Selfie stick]] → Enabled to run a function, " +
              "Switch scene by default, with the stick's button or the volume buttons. The volume " +
              "can then only be changed in Control Center, and it does not work with Camera " +
              "controls enabled.",
          ),
          t(
            "Stream decks (iPad only): install Stream Deck Connect from the App Store and enable " +
              "the Stream Deck Device Driver in its settings. In [[Settings → Stream decks]], " +
              "create a layout, pick its Model (Mini, Classic or XL), tap each key to set its " +
              "Function, Text and Color, and select the layout as Current.",
          ),
        ],
      },
      {
        type: "p",
        text: t(
          "They all share one list of functions, such as Record, Stream, Mute, Torch, Stealth " +
            "mode, Scene, Switch scene, Widget, Macro, Play sound, Instant replay, Snapshot, " +
            "Pause TTS, the gimbal movements and presets, and the filters. Zoom in and Zoom " +
            "out are not available for the gimbal's buttons, the selfie stick and Stream Deck " +
            "keys.",
        ),
      },
    ],
    related: [
      "macros",
      "macro",
      "action",
      "keyboard",
      "game-controllers",
      "controller-button",
      "gimbal",
      "selfie-stick",
      "stream-decks",
    ],
  },
];

const group = (title: string, ids: string[]) => ({
  title,
  guides: ids.map((id) => guides.find((guide) => guide.id === id)!),
});

export const guideGroups = [
  group(t("Go live"), [
    "getting-started",
    "twitch",
    "kick",
    "youtube",
    "obs-and-own-server",
    "bonding",
    "troubleshooting",
  ]),
  group(t("On the stream"), [
    "scenes-and-widgets",
    "text-widget-variables",
    "chat",
    "alerts",
    "chat-bot",
    "location",
    "recording-replays-snapshots",
  ]),
  group(t("Control Moblin"), [
    "quick-buttons",
    "macros-and-controllers",
    "remote-control",
    "moblin-cloud",
    "apple-watch",
    "deep-links-and-settings",
  ]),
  group(t("Cameras and audio"), ["camera", "audio", "ingests", "mobcam"]),
];

export const orderedGuides = guideGroups.flatMap((group) => group.guides);
