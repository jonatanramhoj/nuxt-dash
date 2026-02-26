import { details } from "~shared/data/mock-details";

export default defineEventHandler((event) => {
  const categoryId = getRouterParam(event, "id");

  console.log("categoryId", categoryId);

  const categoryDetails = details.find(
    (page) => page.id === Number(categoryId),
  );

  return categoryDetails;
});
