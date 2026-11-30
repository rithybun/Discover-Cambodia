"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { ThemeToggle } from "@/components/ThemeToggle";
import { STORIES, VIDEOS } from "@/data/mockContent";
import { useLanguage } from "@/i18n/LanguageContext";
import { getLocalizedCategoryLabel } from "@/i18n/translations";

export type TopBarMode = "default" | "detail" | "form";

interface AppShellProps {
    children: React.ReactNode;
    defaultCollapsed?: boolean;
    topBarMode?: TopBarMode;
    backHref?: string;
    backgroundClassName?: string;
}

interface NavItem {
    labelKey:
    | "allStories"
    | "foodAndDrink"
    | "cultureAndTraditional"
    | "peopleAndStories"
    | "videos"
    | "about"
    | "contact";
    href: string;
    icon: string;
    activeIcon?: string;
}

const PRIMARY_NAV: NavItem[] = [
    {
        labelKey: "allStories",
        href: "/",
        icon: "/assets/compass.svg",
        activeIcon: "/assets/compass-active.svg",
    },
    {
        labelKey: "foodAndDrink",
        href: "/category/food-and-drink",
        icon: "/assets/cloud-drizzle.svg",
        activeIcon: "/assets/cloud-drizzle-active.svg",
    },
    {
        labelKey: "cultureAndTraditional",
        href: "/category/culture-and-traditional",
        icon: "/assets/tv.svg",
    },
    {
        labelKey: "peopleAndStories",
        href: "/category/people-and-stories",
        icon: "/assets/gitlab.svg",
    },
    {
        labelKey: "videos",
        href: "/videos",
        icon: "/assets/youtube.svg",
        activeIcon: "/assets/youtube-active.svg",
    },
];

const SECONDARY_NAV: NavItem[] = [
    {
        labelKey: "about",
        href: "/about",
        icon: "/assets/info.svg",
    },
    {
        labelKey: "contact",
        href: "/contact",
        icon: "/assets/phone.svg",
    },
];

export function AppShell({
    children,
    defaultCollapsed = false,
    topBarMode = "default",
    backHref = "/",
    backgroundClassName = "bg-[var(--sds-color-background-default-default)]",
}: AppShellProps) {
    const pathname = usePathname();
    const router = useRouter();
    const { locale, t } = useLanguage();
    const [collapsed, setCollapsed] = useState(defaultCollapsed);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [copiedNotice, setCopiedNotice] = useState(false);

    const isActive = (item: NavItem) => {
        if (item.href === "/") {
            return pathname === "/" || pathname === "/category/all-stories";
        }
        return pathname === item.href || pathname.startsWith(`${item.href}/`);
    };

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopiedNotice(true);
            setTimeout(() => setCopiedNotice(false), 2000);
        } catch {
            setCopiedNotice(true);
            setTimeout(() => setCopiedNotice(false), 2000);
        }
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: document.title,
                    url: window.location.href,
                });
                return;
            } catch {
                // Fallback to copy link
            }
        }
        await handleCopyLink();
    };

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchingStories = normalizedQuery
        ? STORIES.filter(
            (s) =>
                s.title[locale].toLowerCase().includes(normalizedQuery) ||
                s.title.en.toLowerCase().includes(normalizedQuery) ||
                s.category.toLowerCase().includes(normalizedQuery) ||
                s.author.toLowerCase().includes(normalizedQuery)
        ).slice(0, 5)
        : STORIES.slice(0, 4);

    const matchingVideos = normalizedQuery
        ? VIDEOS.filter(
            (v) =>
                v.title[locale].toLowerCase().includes(normalizedQuery) ||
                v.title.en.toLowerCase().includes(normalizedQuery) ||
                v.category.toLowerCase().includes(normalizedQuery)
        ).slice(0, 3)
        : [];

    return (
        <div className="flex min-h-screen w-full overflow-x-clip bg-[var(--sds-color-background-default-default)] text-[var(--sds-color-text-default-default)]">
            {/* Desktop Left Navigation */}
            <aside
                className={`sticky top-0 hidden h-screen shrink-0 flex-col justify-between border-r border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] transition-[width] duration-200 md:flex ${collapsed ? "w-[48px]" : "w-[220px]"
                    }`}
            >
                <div className="flex flex-col gap-2">
                    {/* Header */}
                    <div
                        className={`flex h-[55px] items-center border-b border-[var(--sds-color-border-default-default)] px-2 py-[6px] ${collapsed ? "justify-center" : "justify-between"
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                aria-label={
                                    collapsed ? t.nav.expandNav : t.nav.collapseNav
                                }
                                onClick={() => setCollapsed((prev) => !prev)}
                                className="flex cursor-pointer items-center justify-center rounded-[32px] p-2 transition-colors hover:bg-[var(--sds-color-background-default-secondary)]"
                            >
                                <img
                                    src="/assets/menu.svg"
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="sds-icon-adaptive size-4"
                                />
                            </button>
                            {!collapsed && (
                                <Link
                                    href="/"
                                    className="relative flex h-8 w-[124px] shrink-0 items-center overflow-hidden"
                                >
                                    <img
                                        src="/assets/logo.svg"
                                        alt="Discover Cambodia"
                                        width={125}
                                        height={32}
                                        className="sds-icon-adaptive h-8 w-auto"
                                    />
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Primary Nav Items */}
                    <nav
                        aria-label="Categories"
                        className={`flex flex-col gap-2 py-2 ${collapsed ? "items-center px-2" : "px-4"}`}
                    >
                        {PRIMARY_NAV.map((item) => {
                            const active = isActive(item);
                            const label = t.nav[item.labelKey];
                            const iconSrc =
                                active && item.activeIcon ? item.activeIcon : item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    title={collapsed ? label : undefined}
                                    className={`flex items-center gap-3 rounded-[8px] py-2 transition-colors hover:text-[var(--sds-color-text-brand-secondary)] ${collapsed ? "justify-center px-1" : "w-full px-0"
                                        }`}
                                >
                                    <img
                                        src={iconSrc}
                                        alt=""
                                        width={16}
                                        height={16}
                                        className={`size-4 shrink-0 ${active && item.activeIcon ? "" : "sds-icon-adaptive"}`}
                                    />
                                    {!collapsed && (
                                        <span
                                            className={`font-sans text-[14px] font-semibold leading-none whitespace-nowrap ${active
                                                ? "text-[var(--sds-color-text-brand-secondary)]"
                                                : "text-[var(--sds-color-text-default-secondary)]"
                                                }`}
                                        >
                                            {label}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Bottom Nav Items */}
                <nav
                    aria-label="Information"
                    className={`flex flex-col gap-2 py-2 ${collapsed ? "items-center px-2" : "px-4"}`}
                >
                    {SECONDARY_NAV.map((item) => {
                        const active = isActive(item);
                        const label = t.nav[item.labelKey];
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                title={collapsed ? label : undefined}
                                className={`flex items-center gap-3 rounded-[8px] py-2 transition-colors hover:text-[var(--sds-color-text-brand-secondary)] ${collapsed ? "justify-center px-1" : "w-full px-0"
                                    }`}
                            >
                                <img
                                    src={item.icon}
                                    alt=""
                                    width={16}
                                    height={16}
                                    className="sds-icon-adaptive size-4 shrink-0"
                                />
                                {!collapsed && (
                                    <span
                                        className={`font-sans text-[14px] font-semibold leading-none whitespace-nowrap ${active
                                            ? "text-[var(--sds-color-text-brand-secondary)]"
                                            : "text-[var(--sds-color-text-default-secondary)]"
                                            }`}
                                    >
                                        {label}
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                    {!collapsed && (
                        <p className="py-2 font-sans text-[12px] font-normal leading-[1.4] text-[var(--sds-color-text-default-secondary)] whitespace-nowrap">
                            © 2026 Discover Cambodia.
                        </p>
                    )}
                </nav>
            </aside>

            {/* Main Content Column */}
            <div className={`flex min-w-0 flex-1 flex-col ${backgroundClassName}`}>
                {/* Top Nav */}
                <header
                    className={`sticky top-0 z-30 flex h-[55px] w-full items-center justify-between gap-2 px-3 sm:px-6 ${topBarMode === "default"
                        ? "bg-[var(--sds-color-background-default-default)]/95 backdrop-blur-sm"
                        : "border-b border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)]/95 backdrop-blur-sm"
                        }`}
                >
                    {topBarMode === "default" ? (
                        <>
                            {/* Mobile Menu + Logo */}
                            <div className="flex items-center gap-1.5 md:hidden">
                                <button
                                    type="button"
                                    aria-label={t.nav.expandNav}
                                    onClick={() => setMobileMenuOpen(true)}
                                    className="flex cursor-pointer items-center justify-center rounded-[32px] p-2 transition-colors hover:bg-[var(--sds-color-background-default-secondary)]"
                                >
                                    <img
                                        src="/assets/menu.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="sds-icon-adaptive size-4"
                                    />
                                </button>
                                <Link
                                    href="/"
                                    className="hidden h-7 items-center overflow-hidden min-[400px]:flex"
                                >
                                    <img
                                        src="/assets/logo.svg"
                                        alt="Discover Cambodia"
                                        width={110}
                                        height={28}
                                        className="sds-icon-adaptive h-7 w-auto"
                                    />
                                </Link>
                            </div>

                            <div className="flex flex-1 items-center justify-end gap-2 sm:gap-4">
                                <button
                                    type="button"
                                    aria-label={t.nav.searchPlaceholder}
                                    onClick={() => setSearchOpen(true)}
                                    className="flex cursor-pointer items-center justify-center rounded-[32px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] p-2 transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)]"
                                >
                                    <img
                                        src="/assets/search.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="sds-icon-adaptive size-4"
                                    />
                                </button>
                                <ThemeToggle />
                                <LanguageSwitcher variant="globe" />
                                <Link
                                    href="/new-story"
                                    className="flex items-center justify-center gap-1.5 rounded-full border border-[var(--sds-color-border-brand-default)] bg-[var(--sds-color-background-brand-default)] px-2.5 py-2 font-sans text-[14px] font-normal leading-none text-[var(--sds-color-text-brand-on-brand)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-brand-hover)] sm:min-w-[136px] sm:gap-2 sm:px-3 sm:text-[16px]"
                                >
                                    <img
                                        src="/assets/plus.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="size-4 shrink-0"
                                    />
                                    <span className="hidden min-[430px]:inline">{t.nav.submit}</span>
                                </Link>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    aria-label={t.nav.expandNav}
                                    onClick={() => setMobileMenuOpen(true)}
                                    className="flex cursor-pointer items-center justify-center rounded-[32px] p-2 transition-colors hover:bg-[var(--sds-color-background-default-secondary)] md:hidden"
                                >
                                    <img
                                        src="/assets/menu.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="sds-icon-adaptive size-4"
                                    />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (window.history.length > 1) {
                                            router.back();
                                        } else {
                                            router.push(backHref);
                                        }
                                    }}
                                    className="flex cursor-pointer items-center gap-1.5 rounded-full p-2 font-sans text-[14px] font-normal leading-none text-[var(--sds-color-text-default-default)] transition-colors hover:bg-[var(--sds-color-background-default-secondary)] sm:gap-2 sm:text-[16px]"
                                >
                                    <img
                                        src="/assets/arrow-left.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="sds-icon-adaptive size-4"
                                    />
                                    <span>{t.nav.back}</span>
                                </button>
                            </div>

                            <div className="flex items-center gap-2 sm:gap-4">
                                <ThemeToggle />
                                <LanguageSwitcher variant="globe" />
                                {topBarMode === "detail" && (
                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-secondary)] px-2.5 py-2 font-sans text-[14px] font-normal leading-none text-[var(--sds-color-text-default-default)] whitespace-nowrap transition-colors hover:bg-[var(--sds-color-background-default-secondary-hover)] sm:min-w-[97px] sm:gap-2 sm:px-3 sm:text-[16px]"
                                    >
                                        <img
                                            src="/assets/share-2.svg"
                                            alt=""
                                            width={16}
                                            height={16}
                                            className="sds-icon-adaptive size-4"
                                        />
                                        <span className="hidden min-[430px]:inline">
                                            {copiedNotice ? t.nav.copied : t.nav.share}
                                        </span>
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </header>

                {/* Page Body */}
                <main className="flex flex-1 flex-col">{children}</main>
            </div>

            {/* Mobile Slide-Over Drawer */}
            {mobileMenuOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                    className="fixed inset-0 z-50 flex bg-[var(--sds-color-background-utilities-scrim)] backdrop-blur-[2px] md:hidden"
                    onClick={() => setMobileMenuOpen(false)}
                >
                    <aside
                        className="flex h-full w-[260px] max-w-[82vw] flex-col justify-between border-r border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] shadow-xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col gap-2">
                            <div className="flex h-[55px] items-center justify-between border-b border-[var(--sds-color-border-default-default)] px-3">
                                <Link
                                    href="/"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex h-8 items-center overflow-hidden"
                                >
                                    <img
                                        src="/assets/logo.svg"
                                        alt="Discover Cambodia"
                                        width={125}
                                        height={32}
                                        className="sds-icon-adaptive h-8 w-auto"
                                    />
                                </Link>
                                <button
                                    type="button"
                                    aria-label={t.nav.collapseNav}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex cursor-pointer items-center justify-center rounded-full p-2 text-[var(--sds-color-text-default-secondary)] hover:bg-[var(--sds-color-background-default-secondary)]"
                                >
                                    <img
                                        src="/assets/chevron-left.svg"
                                        alt=""
                                        width={16}
                                        height={16}
                                        className="sds-icon-adaptive size-4"
                                    />
                                </button>
                            </div>

                            <nav aria-label="Mobile categories" className="flex flex-col gap-2 px-4 py-2">
                                {PRIMARY_NAV.map((item) => {
                                    const active = isActive(item);
                                    const label = t.nav[item.labelKey];
                                    const iconSrc =
                                        active && item.activeIcon ? item.activeIcon : item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="flex items-center gap-3 rounded-[8px] py-2.5 transition-colors hover:text-[var(--sds-color-text-brand-secondary)]"
                                        >
                                            <img
                                                src={iconSrc}
                                                alt=""
                                                width={16}
                                                height={16}
                                                className={`size-4 shrink-0 ${active && item.activeIcon ? "" : "sds-icon-adaptive"}`}
                                            />
                                            <span
                                                className={`font-sans text-[14px] font-semibold leading-none ${active
                                                    ? "text-[var(--sds-color-text-brand-secondary)]"
                                                    : "text-[var(--sds-color-text-default-secondary)]"
                                                    }`}
                                            >
                                                {label}
                                            </span>
                                        </Link>
                                    );
                                })}
                            </nav>
                        </div>

                        <nav aria-label="Mobile information" className="flex flex-col gap-2 border-t border-[var(--sds-color-border-default-default)] px-4 py-3">
                            {SECONDARY_NAV.map((item) => {
                                const active = isActive(item);
                                const label = t.nav[item.labelKey];
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center gap-3 rounded-[8px] py-2 transition-colors hover:text-[var(--sds-color-text-brand-secondary)]"
                                    >
                                        <img
                                            src={item.icon}
                                            alt=""
                                            width={16}
                                            height={16}
                                            className="sds-icon-adaptive size-4 shrink-0"
                                        />
                                        <span
                                            className={`font-sans text-[14px] font-semibold leading-none ${active
                                                ? "text-[var(--sds-color-text-brand-secondary)]"
                                                : "text-[var(--sds-color-text-default-secondary)]"
                                                }`}
                                        >
                                            {label}
                                        </span>
                                    </Link>
                                );
                            })}
                            <p className="py-1 font-sans text-[12px] font-normal leading-[1.4] text-[var(--sds-color-text-default-secondary)]">
                                © 2026 Discover Cambodia.
                            </p>
                        </nav>
                    </aside>
                </div>
            )}

            {/* Search Modal */}
            {searchOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Search Discover Cambodia"
                    className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--sds-color-background-utilities-scrim)] px-4 pt-16 backdrop-blur-[2px] sm:pt-20"
                    onClick={() => setSearchOpen(false)}
                >
                    <div
                        className="w-full max-w-[600px] overflow-hidden rounded-[12px] border border-[var(--sds-color-border-default-default)] bg-[var(--sds-color-background-default-default)] shadow-[0px_16px_16px_0px_rgba(12,12,13,0.1)]"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center gap-3 border-b border-[var(--sds-color-border-default-default)] px-4 py-3">
                            <img
                                src="/assets/search.svg"
                                alt=""
                                width={16}
                                height={16}
                                className="sds-icon-adaptive size-4 shrink-0"
                            />
                            <input
                                type="text"
                                autoFocus
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t.nav.searchPlaceholder}
                                className="min-w-0 flex-1 bg-transparent font-sans text-[16px] text-[var(--sds-color-text-default-default)] placeholder-[var(--sds-color-text-default-tertiary)] focus:outline-none"
                            />
                            <button
                                type="button"
                                onClick={() => setSearchOpen(false)}
                                className="cursor-pointer rounded-full px-3 py-1 text-[14px] text-[var(--sds-color-text-default-secondary)] hover:bg-[var(--sds-color-background-default-secondary)]"
                            >
                                Esc
                            </button>
                        </div>
                        <div className="max-h-[380px] overflow-y-auto p-3">
                            <p className="px-2 pb-2 font-mono text-[12px] uppercase tracking-wide text-[var(--sds-color-text-brand-default)]">
                                {normalizedQuery ? t.nav.matchingStories : t.nav.featuredStories}
                            </p>
                            {matchingStories.length === 0 ? (
                                <p className="px-2 py-3 text-[14px] text-[var(--sds-color-text-default-secondary)]">
                                    {t.nav.noMatches} &ldquo;{searchQuery}&rdquo;.
                                </p>
                            ) : (
                                <div className="flex flex-col gap-1">
                                    {matchingStories.map((story) => (
                                        <Link
                                            key={story.id}
                                            href={`/story/${story.slug}`}
                                            onClick={() => setSearchOpen(false)}
                                            className="flex flex-col gap-1 rounded-[8px] px-3 py-2 hover:bg-[var(--sds-color-background-default-secondary)]"
                                        >
                                            <span className="font-mono text-[12px] text-[var(--sds-color-text-brand-default)]">
                                                {getLocalizedCategoryLabel(story.categorySlug, locale)}
                                            </span>
                                            <span className="font-sans text-[15px] font-semibold text-[var(--sds-color-text-default-default)]">
                                                {story.title[locale]}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            )}

                            {matchingVideos.length > 0 && (
                                <>
                                    <p className="mt-3 px-2 pb-2 font-mono text-[12px] uppercase tracking-wide text-[var(--sds-color-text-danger-secondary)]">
                                        {t.nav.matchingVideos}
                                    </p>
                                    <div className="flex flex-col gap-1">
                                        {matchingVideos.map((video) => (
                                            <Link
                                                key={video.id}
                                                href="/videos"
                                                onClick={() => setSearchOpen(false)}
                                                className="flex items-center justify-between rounded-[8px] px-3 py-2 hover:bg-[var(--sds-color-background-default-secondary)]"
                                            >
                                                <span className="font-sans text-[15px] font-semibold text-[var(--sds-color-text-default-default)]">
                                                    {video.title[locale]}
                                                </span>
                                                <span className="ml-3 shrink-0 font-mono text-[12px] text-[var(--sds-color-text-default-secondary)]">
                                                    {video.duration}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
