export default defineEventHandler((event) => {
  // Simulate fetching user details from a database or external API
  const userDetails = {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
  };

  return userDetails;
});
