"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchUser = void 0;
const fetchUser = async (username) => {
    try {
        const githubUrl = `https://api.github.com/users/${username}/events`;
        const response = await fetch(githubUrl);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = response.json();
        return result;
    }
    catch (error) {
        console.log(error);
    }
};
exports.fetchUser = fetchUser;
//# sourceMappingURL=user.service.js.map