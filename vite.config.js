import { sveltekit } from '@sveltejs/kit/vite';

// /map/ reads the published vault, which is another Pages site on the same
// origin; `npm run dev` and `npm run preview` fetch it from there.
const proxy = { '/ewe-map': { target: 'https://prj786.github.io', changeOrigin: true } };

export default { plugins: [sveltekit()], server: { proxy }, preview: { proxy } };
