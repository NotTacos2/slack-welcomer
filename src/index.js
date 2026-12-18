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
    await say({
        blocks: [ // from block kit builder
            {
                type: "section",
                text: {
                    type: "mrkdwn",
                    text: "How's it going champ?"
                }
            },
            {
                type: "actions",
                elements: [
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Good",
                            emoji: false
                        },
                        style: "primary",
                        action_id: "goodbutton"
                    },
                    {
                        type: "button",
                        text: {
                            type: "plain_text",
                            text: "Bad",
                            emoji: false
                        },
                        style: "danger",
                        action_id: "badbutton"
                    }
                ]
            }
        ]
    });
});

app.action("goodbutton", async ({ ack, say, body }) => {
    await ack();
    await say(`That's nice to hear! <@${body.user.id}>`);
});

app.action("badbutton", async ({ ack, say, body }) => {
    await ack();
    await say(`Aw sorry to hear that, hope you feel better tho! <@${body.user.id}>`);
});

(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.channelid) {
            await say(`Let's welcome <@${event.user}>!!`)
        }
    });
    app.event("member_left_channel", async ({ event, say }) => {
        if (event.channel === process.env.channelid) {
            await say(`Aww, <@${event.user}> has left us :(`)
        }
    });

    await app.start();
    console.log("bot is running!");
})();