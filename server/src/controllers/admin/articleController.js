// controllers/admin/articleController.js
import Article from '../../models/Article.js';
import ArticleImage from '../../models/ArticleImage.js';
import { handleServerError, handleNotFound } from '../../errorHandling/errorHandler.js';

export const createArticle = async (req, res) => {
  const { title, content, summary } = req.body;
  try {
    const newArticle = await Article.create({
      title,
      content,
      summary,
    });

    // آپلود تصاویر
    if (req.files && req.files.length > 0) {
      const images = req.files.map(file => ({
        article_id: newArticle.id,
        image_url: file.path, // مسیر تصویر
      }));
      await ArticleImage.bulkCreate(images); // ذخیره چندین تصویر
    }

    res.status(201).json({ message: 'مقاله با موفقیت ایجاد شد', articleId: newArticle.id });
  } catch (e) {
    return handleServerError(res, e);
  }
};


export const updateArticle = async (req, res) => {
  const { id } = req.params;
  const { title, content, summary } = req.body;
  try {
    const article = await Article.findByPk(id);
    if (!article) return handleNotFound(res, 'مقاله');

    article.title = title || article.title;
    article.content = content || article.content;
    article.summary = summary || article.summary;

    await article.save();

    // آپلود تصاویر جدید
    if (req.files && req.files.length > 0) {
      const images = req.files.map(file => ({
        article_id: article.id,
        image_url: file.path,
      }));
      await ArticleImage.bulkCreate(images);
    }

    res.json({ message: 'مقاله با موفقیت ویرایش شد' });
  } catch (e) {
    return handleServerError(res, e);
  }
};

// controllers/admin/articleController.js

// دریافت تمام مقالات
export const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.findAll({
      include: [{ model: ArticleImage, attributes: ['image_url'] }]  // اضافه کردن تصاویر هر مقاله
    });
    res.json(articles);
  } catch (e) {
    return handleServerError(res, e);
  }
};

export const getArticleById = async (req, res) => {
  const { id } = req.params;
  try {
    const article = await Article.findByPk(id, {
      include: [{ model: ArticleImage, attributes: ['image_url'] }]  // اضافه کردن تصاویر هر مقاله
    });
    if (!article) return handleNotFound(res, 'مقاله');
    res.json(article);
  } catch (e) {
    return handleServerError(res, e);
  }
};



export const deleteArticle = async (req, res) => {
  const { id } = req.params;
  try {
    const article = await Article.findByPk(id);
    if (!article) return handleNotFound(res, 'مقاله');

    await ArticleImage.destroy({ where: { article_id: id } });

    await article.destroy();

    res.json({ message: 'مقاله و تصاویر آن با موفقیت حذف شد' });
  } catch (e) {
    return handleServerError(res, e);
  }
};
