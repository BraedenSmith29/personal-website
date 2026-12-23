export const router = $state({
	path: getPath()
});

function getPath() {
	return window.location.pathname || '/';
}

export function navigate(path) {
	window.history.pushState(undefined, '', path);
	router.path = path;
	window.scrollTo(0, 0);
}

export function anchorNavigate(e) {
    if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.metaKey
    ) {
        return;
    }

    e.preventDefault();
    navigate(e.currentTarget.getAttribute('href'));
}

if (typeof window !== 'undefined') {
	window.addEventListener('popstate', () => {
		router.path = getPath();
	});
}