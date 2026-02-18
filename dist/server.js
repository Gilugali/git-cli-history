#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_service_1 = require("./services/user.service");
const [, , command, args] = process.argv;
(async () => {
    try {
        if (command === "activity") {
            const username = args;
            if (!username) {
                throw new Error("No username given");
            }
            const response = await (0, user_service_1.fetchUser)(username);
            const groupedRepos = {};
            const counts = {};
            for (const repo of response) {
                if (!Object.values(groupedRepos).includes(repo.repo.id)) {
                    groupedRepos[repo.repo.id] = repo.repo.name;
                }
            }
            const repoIds = Object.keys(groupedRepos);
            repoIds.forEach((id) => {
                const repository = response.filter((repo) => repo.repo.id === Number(id));
                for (const event of repository) {
                    counts[event.type] = (counts[event.type] ?? 0) + 1;
                }
                const repoName = groupedRepos[Number(id)];
                if (counts["PushEvent"]) {
                    console.log(`Pushed ${counts["PushEvent"]} times to ${repoName}`);
                }
                if (counts["PullRequestEvent"]) {
                    console.log(`Opened ${counts["PullRequestEvent"]} pull requests in ${repoName}`);
                }
                if (counts["CreateEvent"]) {
                    console.log(`Created ${counts["CreateEvent"]} items in ${repoName}`);
                }
                if (counts["DeleteEvent"]) {
                    console.log(`Deleted ${counts["DeleteEvent"]} items in ${repoName}`);
                }
                console.log(""); // spacing
            });
        }
        else {
            throw new Error("Command not found");
        }
    }
    catch (error) {
        console.log(error);
    }
})();
//# sourceMappingURL=server.js.map