export function isActiveNavigationRoute(
    pathname: string,
    href: string,
): boolean {
    if (href === "/") {
        return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}