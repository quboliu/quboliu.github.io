import { getCollection, type CollectionEntry } from "astro:content";
import { getPostSlug } from "./getPostPaths";
import { getSortedPosts } from "./getSortedPosts";
import { getRepostKind } from "./getRepostKind";
import { postFilter } from "./postFilter";

function adjacentPost(post: CollectionEntry<"posts"> | undefined) {
  return post
    ? { id: post.id, title: post.data.title, filePath: post.filePath }
    : null;
}

export async function getArticlePages() {
  const posts = await getCollection("posts");
  const sortedPosts = getSortedPosts(posts, { includeBookChapters: true });

  const postGroups = [
    sortedPosts.filter(post => getRepostKind(post) === null),
    sortedPosts.filter(post => getRepostKind(post) !== null),
  ];

  return postGroups.flatMap(group => {
    const listedPosts = group.filter(postFilter);
    return group.map(post => {
      const index = listedPosts.indexOf(post);
      return {
        params: { slug: getPostSlug(post.id, post.filePath) },
        props: {
          post,
          prevPost: index < 0 ? null : adjacentPost(listedPosts[index - 1]),
          nextPost: index < 0 ? null : adjacentPost(listedPosts[index + 1]),
        },
      };
    });
  });
}
