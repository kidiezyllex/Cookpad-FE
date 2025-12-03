import { forwardRef, type ReactNode } from 'react';
import { Link as RouterLink, type LinkProps as RouterLinkProps } from 'react-router-dom';

export interface NextLinkProps extends Omit<RouterLinkProps, 'to'> {
    href: RouterLinkProps['to'];
    children: ReactNode;
    prefetch?: boolean;
}

const NextLink = forwardRef<HTMLAnchorElement, NextLinkProps>(({ href, children, ...rest }, ref) => (
    <RouterLink ref={ref} to={href} {...rest}>
        {children}
    </RouterLink>
));

NextLink.displayName = 'NextLink';

export default NextLink;

