const cron = require('node-cron');
const Post = require('../models/Post');
const { notifyPublishedPost } = require('../utils/blogPublish');

async function publishDuePosts() {
  const now = new Date();
  const due = await Post.find({
    status: 'scheduled',
    $or: [
      { scheduledAt: { $lte: now } },
      { scheduledAt: { $exists: false }, publishedAt: { $lte: now } },
    ],
  });

  for (const post of due) {
    post.status = 'published';
    if (!post.publishedAt) post.publishedAt = post.scheduledAt || now;
    await post.save();
    notifyPublishedPost(post);
  }
}

function setupScheduledPosts() {
  cron.schedule('* * * * *', async () => {
    try {
      await publishDuePosts();
    } catch (error) {
      console.error('Scheduled post publish error:', error);
    }
  });
}

module.exports = { setupScheduledPosts, publishDuePosts };
