<template>
    <Footer :class="['border-t', 'border-t-border-neutral-subtle']">
        <div
            :class="['flex', 'flex-wrap', 'items-center', 'gap-x-3', 'gap-y-1', 'text-sm', 'text-text-neutral-subtle']"
        >
            <span>
                © 2025
                <a
                    href="https://imaginario27.com/en"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-bold hover:text-text-primary-brand-default transition-colors"
                >
                    Imaginario27
                </a>
            </span>
            <span aria-hidden="true">|</span>
            <span>Crafted with Nuxt & Tailwind CSS</span>
            <span aria-hidden="true">|</span>
            <NuxtLink to="/privacy" class="hover:text-text-primary-brand-default transition-colors">
                Privacy policy
            </NuxtLink>
        </div>
    </Footer>
</template>
