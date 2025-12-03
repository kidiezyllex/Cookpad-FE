import { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const usePathname = () => {
	const location = useLocation();
	return location.pathname;
};

export const useSearchParams = () => {
	const location = useLocation();
	return useMemo(() => new URLSearchParams(location.search), [location.search]);
};

interface RouterLike {
	push: (href: string) => void;
	replace: (href: string) => void;
	back: () => void;
	forward: () => void;
	refresh: () => void;
	pathname: string;
}

export const useRouter = (): RouterLike => {
	const navigate = useNavigate();
	const location = useLocation();

	return useMemo(
		() => ({
			push: (href: string) => navigate(href),
			replace: (href: string) => navigate(href, { replace: true }),
			back: () => navigate(-1),
			forward: () => navigate(1),
			refresh: () => window.location.reload(),
			pathname: location.pathname
		}),
		[navigate, location.pathname]
	);
};

