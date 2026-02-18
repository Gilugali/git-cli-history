#!/usr/bin/env node
import { fetchUser } from "./services/user.service";
const [, , command, args] = process.argv;

interface IData {
  id: string;
  type: string;
  actor: {
    login: string;
  };
  repo: {
    name: string;
  };
}
(async () => {
  try {
    if (command === "activity") {
      const username = args;
      if (!username) {
        throw new Error("No username given");
      }

      const response = await fetchUser(username);
      const groupedRepos: Record<number, string> = {};
      const counts: Record<string, number> = {};
      for (const repo of response) {
        if (!Object.values(groupedRepos).includes(repo.repo.id)) {
          groupedRepos[repo.repo.id] = repo.repo.name;
        }
      }
      const repoIds = Object.keys(groupedRepos);

      repoIds.forEach((id) => {
        const repository = response.filter(
          (repo: any) => repo.repo.id === Number(id),
        );
        for (const event of repository) {
          counts[event.type] = (counts[event.type] ?? 0) + 1;
        }

        const repoName = groupedRepos[Number(id)];

        if (counts["PushEvent"]) {
          console.log(`Pushed ${counts["PushEvent"]} times to ${repoName}`);
        }

        if (counts["PullRequestEvent"]) {
          console.log(
            `Opened ${counts["PullRequestEvent"]} pull requests in ${repoName}`,
          );
        }

        if (counts["CreateEvent"]) {
          console.log(`Created ${counts["CreateEvent"]} items in ${repoName}`);
        }

        if (counts["DeleteEvent"]) {
          console.log(`Deleted ${counts["DeleteEvent"]} items in ${repoName}`);
        }

        console.log(""); // spacing
      });
    } else {
      throw new Error("Command not found");
    }
  } catch (error: any) {
    console.log(error);
  }
})();
