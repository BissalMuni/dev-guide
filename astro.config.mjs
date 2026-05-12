// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeExternalLinks from 'rehype-external-links';

// https://astro.build/config
export default defineConfig({
	markdown: {
		rehypePlugins: [
			[
				rehypeExternalLinks,
				{
					target: '_blank',
					rel: ['noopener', 'noreferrer'],
				},
			],
		],
	},
	integrations: [
		starlight({
			title: '바이브 코딩 가이드',
			description: '아이디어부터 배포까지, 바이브 코딩으로 웹 만드는 전 과정 툴 가이드',
			customCss: ['./src/styles/custom.css'],
			defaultLocale: 'root',
			locales: {
				root: { label: '한국어', lang: 'ko' },
			},
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/' },
			],
			sidebar: [
				{
					label: '초급 — 일단 인터넷에 띄우기',
					items: [
						{ label: '1️⃣  코드편집기', link: '/beginner/editor/' },
						{ label: '2️⃣  코드저장소', link: '/beginner/version-control/' },
						{ label: '3️⃣  코드배포', link: '/beginner/deploy/' },
					],
				},
				{
					label: '중급 — 데이터 다루기',
					items: [
						{ label: '백엔드 / DB', link: '/intermediate/backend/' },
						{ label: '모니터링 / 로그', link: '/intermediate/monitoring/' },
					],
				},
			],
		}),
	],
});
