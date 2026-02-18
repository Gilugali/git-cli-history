export const fetchUser = async (username: string) => {
  try {
    const githubUrl = `https://api.github.com/users/${username}/events`;
    const response = await fetch(githubUrl);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = response.json();
    return result;
  } catch (error) {
    console.log(error);
  }
};
