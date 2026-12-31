const Post = require('../models/Post');
const axios = require('axios');
const FormData = require('form-data');
const { normalizePostPayload } = require('../utils/normalizePost');
const { extractFaqFromHtml } = require('../utils/blogFaq');
const { notifyPublishedPost, revalidateBlog, blogPathsFor } = require('../utils/blogPublish');

function builtinGuides() {
  try {
    return require('../data/builtinGuides.json');
  } catch (error) {
    console.error('Built-in guides file is missing:', error.message);
    return [];
  }
}

exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    console.error('Error fetching all posts:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getPostForEditing = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }
    res.json(post);
  } catch (error) {
    console.error('Error fetching post for editing:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.createPost = async (req, res) => {
  try {
    const postData = normalizePostPayload(req.body);

    if (postData.slug) {
      let uniqueSlug = postData.slug;
      let counter = 2;
      while (await Post.findOne({ slug: uniqueSlug })) {
        uniqueSlug = `${postData.slug}-${counter}`;
        counter++;
      }
      postData.slug = uniqueSlug;
    }

    const newPost = new Post(postData);
    await newPost.save();
    notifyPublishedPost(newPost);

    res.status(201).json(newPost);
  } catch (error) {
    console.error('Error creating post:', error);
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
};

exports.updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    const previousSlug = post.slug;
    const postData = normalizePostPayload(req.body);

    if (postData.slug) {
      const existingPostWithSlug = await Post.findOne({ slug: postData.slug, _id: { $ne: id } });
      if (existingPostWithSlug) {
        return res.status(400).json({ error: 'Slug already exists' });
      }
    }

    Object.assign(post, postData);
    await post.save();
    notifyPublishedPost(post, previousSlug);
    if (post.status !== 'published') {
      revalidateBlog(blogPathsFor(previousSlug));
    }

    res.json(post);
  } catch (error) {
    console.error('Error updating post:', error);
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
};

exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedPost = await Post.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({ error: 'Post not found' });
    }

    revalidateBlog(blogPathsFor(deletedPost.slug));
    res.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.importBuiltinGuides = async (req, res) => {
  try {
    const incoming = Array.isArray(req.body?.guides) && req.body.guides.length
      ? req.body.guides
      : builtinGuides();

    if (!incoming.length) {
      return res.status(500).json({ error: 'No built-in guides are available to import.' });
    }

    const imported = [];
    const skipped = [];
    const errors = [];

    for (const guide of incoming) {
      const slug = String(guide?.slug || '').trim().toLowerCase();
      if (!slug || !guide?.title || !guide?.content) {
        errors.push({ slug: slug || '(missing)', error: 'Guide is missing title, slug or content' });
        continue;
      }

      const exists = await Post.findOne({ slug });
      if (exists) {
        skipped.push(slug);
        continue;
      }

      try {
        const faqItems = Array.isArray(guide.faqItems) && guide.faqItems.length
          ? guide.faqItems
          : extractFaqFromHtml(guide.content);
        const postData = normalizePostPayload({
          title: guide.title,
          slug,
          excerpt: guide.excerpt || '',
          content: guide.content,
          coverImage: guide.coverImage || '',
          category: guide.category || 'Email Marketing',
          tags: guide.tags || [],
          author: guide.author || { name: 'Rashedul Islam' },
          status: 'published',
          publishedAt: guide.publishedAt,
          metaTitle: guide.metaTitle || '',
          metaDescription: guide.metaDescription || '',
          canonical: guide.canonical || `https://mailstora.com/blog/${slug}/`,
          ogImage: guide.ogImage || guide.coverImage || '',
          faqItems,
          relatedSlugs: guide.relatedSlugs || [],
          readingTime: guide.readingTime,
        }, { extractFaq: true });

        const post = new Post(postData);
        if (guide.updatedAt) post.updatedAt = new Date(guide.updatedAt);
        await post.save();
        if (guide.updatedAt) {
          await Post.updateOne({ _id: post._id }, { $set: { updatedAt: new Date(guide.updatedAt) } });
        }
        imported.push(slug);
        notifyPublishedPost(post);
      } catch (error) {
        errors.push({ slug, error: error.message });
      }
    }

    revalidateBlog(blogPathsFor());
    res.json({
      imported: imported.length,
      skipped: skipped.length,
      importedSlugs: imported,
      skippedSlugs: skipped,
      errors,
    });
  } catch (error) {
    console.error('Error importing built-in guides:', error);
    res.status(500).json({ error: 'Internal server error', details: error.message });
  }
};

exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const imageFile = req.file;

    const apiKey = process.env.IMGBB_API_KEY;
    if (!apiKey) {
      console.warn("IMGBB_API_KEY not set. Using fallback logic for image upload.");
      return res.status(500).json({ error: 'IMGBB API Key is missing in server environment.' });
    }

    const formData = new FormData();
    formData.append('image', imageFile.buffer.toString('base64'));

    const response = await axios.post(`https://api.imgbb.com/1/upload?key=${apiKey}`, formData, {
        headers: formData.getHeaders(),
    });

    if (response.data && response.data.data && response.data.data.url) {
        res.json({ url: response.data.data.url });
    } else {
        throw new Error("Invalid response from ImgBB");
    }

  } catch (error) {
    console.error('Error uploading image:', error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
};
