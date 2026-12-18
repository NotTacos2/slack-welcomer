require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
    token: process.env.bottoken,
    signingSecret: process.env.signing // ig we're doing this instead of app token now?
});

(async () => {
    await app.start();
    console.log("bot is running!");
})();