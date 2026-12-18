require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");

const app = new App({
    token: process.env.bottoken,
    appToken: process.env.apptoken,
    socketMode: true
});

app.command("/tellmeajokelarp", async ({ command, ack, say }) => {
    await ack();
    const joke = await axios.get("https://v2.jokeapi.dev/joke/Any?type=single&safe-mode"); // I hope it's actually safe this time :skull:
    const realjoke = joke.data?.joke;
    if (realjoke) {
        console.log({realjoke});
    }
    if (joke.status === 200 && realjoke) {
        await say(realjoke);
    } else {
        await say("Aww no joke came back :( try again soon");
    }
});

app.command("/tellmeadadjokelarp", async ({ command, ack, say }) => {
    await ack();
    const joke = await axios.get("https://icanhazdadjoke.com/", {
        headers: {
            Accept: "application/json",
            "User-Agent": "Slack Welcomer Bot made for Hack Club's Advent" // dad joke please don't take down this
        }
    });
    const realjoke = joke.data?.joke;
    if (realjoke) {
        console.log({realjoke});
    }
    if (joke.status === 200 && realjoke) {
        await say(realjoke);
    } else {
        await say("Aww no dad joke came back :( try again soon");
    }
});

app.message(/^(hi|hello|hey|yo|wsg|hru)\b/i, async ({ message, say, client }) => {
    await client.reactions.add({
        channel: message.channel,
        timestamp: message.ts,
        name: "wave"
    });
    await say("How's it going champ?");
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.channelid) {
            await say(`Let's welcome <@${event.user}>!!`)
        }
    });

    await app.start();
    console.log("bot is running!");
})();