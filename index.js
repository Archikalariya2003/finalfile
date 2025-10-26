import { useState } from 'react'
import dynamic from 'next/dynamic'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'

const ReactMarkdown = dynamic(() => import('react-markdown'), { ssr: false })
import rehypeHighlight from 'rehype-highlight'

const DEFAULT_MD = `# Your Name\n\nShort bio or intro.\n\n## Projects\n\n- Project A — description\n- Project B — description\n\n## Contact\n\n- Email: you@example.com\n- GitHub: @username\n`;

export default function Home({ theme }) {
  const [md, setMd] = useState(DEFAULT_MD)
  const [title, setTitle] = useState('My Portfolio')

  async function handleExport() {
    // Build a minimal static index.html using Tailwind CDN and the markdown content
    const template = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/styles/github.min.css">
    <style>body{padding:32px}</style>
  </head>
  <body class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
    <div class="prose dark:prose-invert max-w-3xl mx-auto">\n${mdToHtmlEscaped(md)}\n    </div>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.8.0/highlight.min.js"></script>
    <script>hljs.highlightAll();</script>
  </body>
</html>`

    const zip = new JSZip()
    zip.file('index.html', template)
    const blob = await zip.generateAsync({ type: 'blob' })
    saveAs(blob, `${slugify(title || 'portfolio')}.zip`)
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <section>
        <label className="block mb-2">Site title</label>
        <input value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full mb-3 p-2 rounded border" />
        <label className="block mb-2">Markdown</label>
        <textarea value={md} onChange={(e)=>setMd(e.target.value)} rows={18} className="w-full p-3 rounded border bg-white dark:bg-gray-800"></textarea>

        <div className="mt-4 flex gap-2">
          <button onClick={handleExport} className="px-4 py-2 bg-blue-600 text-white rounded">Export ZIP</button>
          <a href="https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-github-cli" target="_blank" rel="noreferrer" className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded">Deploy guide</a>
        </div>
      </section>

      <section>
        <div className="mb-3">
          <strong>Preview</strong>
        </div>
        <div className="prose dark:prose-invert max-w-none bg-white dark:bg-gray-800 p-4 rounded shadow-inner overflow-auto">
          <ReactMarkdown rehypePlugins={[rehypeHighlight]}>{md}</ReactMarkdown>
        </div>
      </section>
    </div>
  )
}

function slugify(s){
  return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')
}

function escapeHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}

function mdToHtmlEscaped(md){
  // For static export we convert some common markdown patterns to minimal HTML.
  // Keep this simple: headings, lists, paragraphs, code fences (pre). This is intentionally minimal.
  // Use react-markdown on server if stronger conversion required. For a shipped app, consider using remark.
  let out = md
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^- (.*$)/gim, '<li>$1</li>')
  out = '<p>' + out + '</p>'
  out = out.replace(/<p><\/p>/g, '')
  // wrap lists
  out = out.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>')
  return out
}
