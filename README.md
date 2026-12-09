# Shyam R S: portfolio

React site: Home, About, Projects (each with its own diagram), Experience, Contact.
The contact form sends email through Resend using a Vercel serverless function (`api/contact.js`).

```bash
npm install
npm start        # site only (form needs the function)
npx vercel dev   # site + contact function locally
npm run build
```

- Content: `src/data.js`
- Resume: `public/Shyam_resume.pdf`
- Deploy: import the repo in Vercel (framework: Create React App). Add `RESEND_API_KEY` under Settings > Environment Variables, then redeploy. Do not commit the key.
