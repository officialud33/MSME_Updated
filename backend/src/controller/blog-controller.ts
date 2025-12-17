import { Context } from "koa";
import knex from "../database/db";

const BLOG_TYPES = [
  "udyam-update-certificate-form",
  "udyam-udyog-certificate-form",
  "udyam-re-registration-form",
  "udyam-registration-form",
  "udyam-print-certificate-form",
  "udyam-forgot-registration-form",
  "udyam-cancel-registration-form",
] as const;

const isValidBlogType = (type: unknown): type is (typeof BLOG_TYPES)[number] =>
  typeof type === "string" && BLOG_TYPES.includes(type as (typeof BLOG_TYPES)[number]);

export const createBlog = async (ctx: any) => {
  try {
    const { title, content, type } = ctx.request.body;
    const author = ctx.state.user.userId; // Get author from authenticated user

    if (!title || !content) {
      ctx.status = 400;
      ctx.body = { message: "Title and content are required" };
      return;
    }

    if (type !== undefined && type !== null && !isValidBlogType(type)) {
      ctx.status = 400;
      ctx.body = {
        message: "Invalid type value",
        allowedTypes: BLOG_TYPES,
      };
      return;
    }

    try {
      const [blog] = await knex("blogs")
        .insert({ title, content, author, ...(type ? { type } : {}) })
        .returning("*");

      ctx.status = 201;
      ctx.body = { message: "Blog created successfully", blog };
    } catch (err: any) {
      // Unique violation in Postgres
      if (err?.code === "23505") {
        ctx.status = 409;
        ctx.body = {
          message: "This type is already in use. 'type' must be unique when provided.",
        };
        return;
      }

      throw err;
    }
  } catch (err) {
    ctx.status = 500;
    ctx.body = { message: "Internal server error", error: err };
  }
};

export const getBlogs = async (ctx: any) => {
  try {
    const blogs = await knex("blogs")
      .select("*")
      .orderBy("created_at", "desc");

    ctx.status = 200;
    ctx.body = { blogs };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { message: "Internal server error", error: err };
  }
};

export const updateBlog = async (ctx: any) => {
  try {
    const { blogId } = ctx.params;
    const { title, content, type } = ctx.request.body;

    if (!title && !content && type === undefined) {
      ctx.status = 400;
      ctx.body = { message: "At least one field to update is required" };
      return;
    }

    if (type !== undefined && type !== null && !isValidBlogType(type)) {
      ctx.status = 400;
      ctx.body = {
        message: "Invalid type value",
        allowedTypes: BLOG_TYPES,
      };
      return;
    }

    const updateData: Record<string, unknown> = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;
    if (type !== undefined) updateData.type = type || null;

    try {
      const [updatedBlog] = await knex("blogs")
        .where({ id: blogId })
        .update(updateData)
        .returning("*");

      if (!updatedBlog) {
        ctx.status = 404;
        ctx.body = { message: "Blog not found" };
        return;
      }

      ctx.status = 200;
      ctx.body = { message: "Blog updated successfully", blog: updatedBlog };
    } catch (err: any) {
      if (err?.code === "23505") {
        ctx.status = 409;
        ctx.body = {
          message: "This type is already in use. 'type' must be unique when provided.",
        };
        return;
      }

      throw err;
    }
  } catch (err) {
    ctx.status = 500;
    ctx.body = { message: "Internal server error", error: err };
  }
};

export const deleteBlog = async (ctx: Context) => {
  try {
    const { blogId } = ctx.params;

    const deleted = await knex("blogs").where({ id: blogId }).del();

    if (!deleted) {
      ctx.status = 404;
      ctx.body = { message: "Blog not found" };
      return;
    }

    ctx.status = 200;
    ctx.body = { message: "Blog deleted successfully" };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { message: "Internal server error", error: err };
  }
};