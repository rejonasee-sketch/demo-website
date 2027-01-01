# Rejo Garments website with AI chatbot

## Publish on Netlify
1. Unzip. On github.com create a new repository, choose "uploading an existing file",
   and drag in everything INSIDE the `rejo` folder (netlify.toml must be at the top level). Commit.
2. In Netlify: Add new project > Import an existing project > GitHub > pick the repository > Deploy.
3. In Netlify: Project configuration > Environment variables > add GEMINI_API_KEY.
4. Deploys > Trigger deploy, so the key takes effect.

Do not use drag-and-drop for this site: the chatbot needs a Netlify Function.
Never put the API key in any file.

Optional variable: GEMINI_MODEL (default gemini-3.8-flash).

## Edit the shop
Open /admin.html, edit, download business.json, and replace public/data/business.json on GitHub.

## Where things are
- netlify/lib/engine.mjs: reusable AI engine
- public/data/business.json: this shop's data and bot instructions
- netlify/functions/chat.mjs: web chat channel

## Pictures
The pictures are illustrations. Put your own photos in public/images and change "Picture path".
