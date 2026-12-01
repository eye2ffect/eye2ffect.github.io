/* ================================================================
	 Projects v3 — with image fallback & demo modal
	 ================================================================ */

$(document).ready(function () {
	render_projects('all');
});

// Research paper thumbnail (keeps the original typo for compatibility)
var reseahch = {
	image: 'assets/images/research.png'
};
var research = reseahch;

var aws = {
	image: 'assets/images/aws.png'
};

var projects_data = [
	{
		image: 'assets/images/c++.png',
		link: 'https://app.notion.com/p/C-4230c0b210bf80fc9733d65552fc15fd?source=copy_link',
		title: 'C++ 프로그래밍',
		demo: false,
		technologies: ['C++', 'CUDA', 'Ray Tracing'],
		description: 'C++와 CUDA로 광선의 경로를 계산해 장면을 렌더링하는 프로젝트입니다. GPU 병렬 처리와 컴퓨터 그래픽스 기초를 함께 다룹니다. 코드는 AI 없이 직접 작성하고 풀이했습니다.',
		categories: ['Personal project'],
		icon: 'fa-code'
	},
	{
		image: 'assets/images/data.png',
		link: 'https://app.notion.com/p/4230c0b210bf80118084de843e283cd7?source=copy_link',
		title: '자료구조 & 알고리즘',
		demo: false,
		technologies: ['Data Structures', 'Algorithms', 'Java'],
		description: '오목 보드의 상태를 표현하고 가능한 수를 탐색해 다음 수를 선택하는 프로젝트입니다. 자료 표현부터 알고리즘 적용까지 담았습니다. 코드는 AI 없이 직접 작성하고 풀이했습니다.',
		categories: ['Personal project'],
		icon: 'fa-project-diagram'
	},
	{
		image: 'assets/images/algo.png',
		link: 'https://app.notion.com/p/4230c0b210bf80fd992afd1fae3d6d7b?source=copy_link',
		title: '고급 알고리즘',
		demo: false,
		technologies: ['Minimax', 'Game Tree', 'AI'],
		description: 'Minimax 탐색으로 오목의 여러 수를 비교하고 최선의 수를 선택하는 AI입니다. 게임 트리 탐색을 실제 문제에 적용했습니다. 코드는 AI 없이 직접 작성하고 풀이했습니다.',
		categories: ['Personal project'],
		icon: 'fa-project-diagram'
	},
	{
		image: 'assets/images/Omuk.png',
		link: 'https://github.com/eye2ffect/OMock',
		title: 'OMock 오목',
		demo: false,
		technologies: ['Java', 'Swing', 'Minimax', 'AI'],
		description: '사용자와 대결할 수 있는 Java Swing 기반 오목 AI 구현 프로젝트입니다. Minimax 알고리즘을 핵심 로직으로 적용해 보드 상태를 평가하고, 상대의 공격을 방어하거나 자신의 5목을 완성하는 최적의 수를 선택합니다.',
		categories: ['Personal project'],
		icon: 'fa-chess-board'
	},
	{
		image: 'assets/images/soket.png',
		link: 'https://github.com/eye2ffect/Talk/tree/main',
		title: 'C# 1:1 TCP Chatting Program',
		demo: false,
		technologies: ['C#', '.NET WinForms', 'System.Net.Sockets', 'Multi-Threading'],
		 description: 'TCP 소켓 통신과 멀티스레딩 환경에서 UI 동기화를 학습한 개인 프로젝트입니다.',
		categories: ['Personal project'],
		icon: 'fa-comments'
	},
	{
		image: 'assets/images/Pill_solution.png',
		link: 'https://github.com/eye2ffect/PROJECT-pill_solution-Fronet',
		title: 'Pill Solution',
		demo: false,
		technologies: ['React', 'Bootstrap'],
		description: 'React와 Bootstrap으로 만든 팀 프로젝트입니다.',
		categories: ['Team Project'],
		icon: 'fa-pills'
	},
	{
		image: 'assets/images/ray.webp',
		link: 'https://github.com/eye2ffect/RayTracing_one_weekend',
		title: 'CUDA 기반 레이트레이싱 렌더러',
		demo: false,
		technologies: ['C++', 'CUDA', 'Ray Tracing'],
		description: 'CUDA 병렬 처리와 메모리 최적화를 통해 렌더링 성능을 개선하고, 결과를 GitHub 레포지토리로 공유했습니다.',
		categories: ['featured', 'Personal project'],
		icon: 'fa-tv'
	},
	{
		image: 'assets/images/image.png',
		link: 'https://github.com/eye2ffect/Unity-VR-Fire-Evacuation',
		title: 'VR·Unity·GPT AI 학교 화재 대피훈련',
		demo: 'https://youtu.be/f5NpII6tLfI',
		technologies: ['Unity', 'VR', 'GPT AI'],
		description: 'VR 환경에서 화재 상황을 안전하게 체험하고 GPT AI와 상호작용하며 대피 절차를 학습하는 교육 프로젝트입니다.',
		categories: ['featured', 'Team Project'],
		icon: 'fa-vr-cardboard'
	},
	{
		image: reseahch.image,
		link: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12000767',
		title: 'Smart Factory Security Research',
		demo: false,
		technologies: ['Research', 'Security', 'Paper'],
		description: '스마트팩토리 테스트베드 보안 동향 분석 및 단계별 대응 로드맵 연구 논문입니다.',
		categories: ['Personal project'],
		icon: 'fa-file-alt',
		linkLabel: 'DBpia',
		linkIconClass: 'fas fa-book'
	},
	{
		image: aws.image,
		link: 'https://drive.google.com/file/d/1CoP6Yy0wh-c0dBn5382NRrotRyKwC2uC/view?usp=sharing',
		title: 'AWS EC2 Hosting',
		demo: false,
		technologies: ['AWS EC2', 'Ubuntu', 'Apache', 'SSH'],
		description: 'AWS EC2 인스턴스 구축, 탄력적 IP 할당 및 Apache 웹 서버 호스팅 과정을 문서화한 실무 가이드입니다.',
		categories: ['Personal project'],
		icon: 'fa-cloud',
		linkLabel: 'View PDF',
		linkIconClass: 'fas fa-file-pdf'
	}
];

function render_projects(slug) {
	var area = $('.projects-wrapper');

	$('.white-button').removeClass('white-button-hover');
	$('#' + slug).addClass('white-button-hover');

	var filtered = projects_data.filter(function (p) {
		if (slug === 'all') return true;
		return p.categories.indexOf(slug) !== -1;
	});

	area.fadeOut(150, function () {
		var html = filtered.map(function (p) {
			var primaryLinkLabel = p.linkLabel || 'Code';
			var primaryLinkIconClass = p.linkIconClass || 'fab fa-github';
			var isYouTubeDemo = typeof p.demo === 'string' && /(?:youtube\.com|youtu\.be)/i.test(p.demo);

			var demoBtn = p.demo
				? (isYouTubeDemo
					? '<a href="' + p.demo + '" target="_blank" class="project-link demo-link" onclick="event.stopPropagation()"><i class="fas fa-play"></i> Demo</a>'
					: '<a href="javascript:void(0)" class="project-link demo-link" onclick="event.stopPropagation(); openVideoModal(\'' + p.title.replace(/'/g, "\\'") + '\', \'' + p.demo + '\')"><i class="fas fa-play"></i> Demo</a>')
				: '';

			// Image or icon placeholder
			var imageHtml;
			if (p.image) {
				imageHtml = '<img src="' + p.image + '" alt="' + p.title + '" loading="lazy" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'flex\';">' +
					'<div class="project-image-placeholder" style="display:none;"><i class="fas ' + (p.icon || 'fa-code') + '"></i><span>' + p.title + '</span></div>';
			} else {
				imageHtml = '<div class="project-image-placeholder" style="display:flex;"><i class="fas ' + (p.icon || 'fa-code') + '"></i><span>' + p.title + '</span></div>';
			}

			return '<div class="project-card" onclick="window.open(\'' + p.link + '\', \'_blank\')">' +
				'<div class="project-image">' + imageHtml + '</div>' +
				'<div class="project-content">' +
					'<div class="project-title">' + p.title + '</div>' +
					'<p class="paragraph-text-normal">' + p.description + '</p>' +
					'<div class="project-technologies" style="margin-bottom:0;">' +
						p.technologies.map(function (t) { return '<span class="project-technology" onclick="event.stopPropagation();">' + t + '</span>'; }).join('') +
					'</div>' +
					'<div class="project-links">' +
						'<a href="' + p.link + '" target="_blank" class="project-link" onclick="event.stopPropagation()"><i class="' + primaryLinkIconClass + '"></i> ' + primaryLinkLabel + '</a>' +
						demoBtn +
					'</div>' +
				'</div>' +
			'</div>';
		}).join('');

		area.html(html);

		area.fadeIn(250, function () {
			document.querySelectorAll('.project-card').forEach(function (card, idx) {
				card.style.opacity = '0';
				card.style.transform = 'translateY(16px)';
				card.style.transition = 'opacity 0.35s ease-out ' + (idx * 0.05) + 's, transform 0.35s ease-out ' + (idx * 0.05) + 's';
				setTimeout(function () {
					card.style.opacity = '1';
					card.style.transform = 'translateY(0)';
				}, 30);
			});
		});
	});
}

// Video Modal
function openVideoModal(title, url) {
	var body = document.getElementById('video-modal-body');
	var isYouTube = /(?:youtube\.com|youtu\.be)/i.test(url);

	var isMp4 = /\.mp4($|\?)/i.test(url) || url.indexOf('github.com/user-attachments/assets/') !== -1;

	document.getElementById('video-modal-title').textContent = title + ' — Demo';

	if (isYouTube) {
		window.open(url, '_blank');
		return;
	}

	if (isMp4) {
		body.innerHTML =
			'<video controls autoplay style="width:100%; border:0; border-radius:8px;">' +
			'<source src="' + url + '" type="video/mp4">' +
			'</video>';
	} else {
		body.innerHTML =
			'<div style="padding: 1rem; text-align: center;">이 데모는 새 탭에서 열립니다.</div>';
		window.open(url, '_blank');
	}

	document.getElementById('video-modal').classList.add('active');
	document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
	document.getElementById('video-modal').classList.remove('active');
	document.getElementById('video-modal-body').innerHTML = '';
	document.body.style.overflow = '';
}

document.addEventListener('click', function (e) {
	if (e.target.id === 'video-modal') closeVideoModal();
});
document.addEventListener('keydown', function (e) {
	if (e.key === 'Escape') closeVideoModal();
});

function selected(slug) {
	render_projects(slug);
}