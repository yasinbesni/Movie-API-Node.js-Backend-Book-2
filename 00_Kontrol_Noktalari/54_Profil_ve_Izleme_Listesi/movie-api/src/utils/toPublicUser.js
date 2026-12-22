export const toPublicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio ?? "",
  createdAt: user.createdAt,
});
