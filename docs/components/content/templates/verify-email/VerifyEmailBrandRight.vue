<template>
    <div class="grid w-full md:grid-cols-2">
        <div
            :class="[
                'flex',
                'flex-col',
                'items-center',
                'justify-center',
                'gap-8',
                'px-content-side-padding-mobile',
                'py-section-lg',
            ]"
        >
            <img src="/images/logo/air-ui-logo-color.svg" alt="AirUI" class="h-10 md:hidden" />
            <div class="flex w-full max-w-sm flex-col items-center gap-6">
                <ContainedIcon
                    icon="mdi:email-check-outline"
                    :styleType="IconContainerStyleType.FLAT"
                    :color="ColorAccent.PRIMARY_BRAND"
                    :size="IconContainerSize.XL"
                />

                <Heading
                    title="Check your email"
                    description="We sent a verification link to sarah.wilder@greensource.org. Click the link to activate your account."
                    headingTag="h1"
                    :size="HeadingSize.SM"
                    :align="Align.CENTER"
                />

                <div class="flex w-full flex-col gap-3">
                    <ActionButton :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" text="Resend email" isFullWidth />
                    <ActionButton
                        :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                        :iconPosition="IconPosition.LEFT"
                        icon="mdi:keyboard-backspace"
                        text="Back to login"
                        isFullWidth
                    />
                </div>

                <p class="text-center text-sm text-text-neutral-subtle">
                    Wrong email address?
                    <NavLink text="Change it" to="#" />
                </p>
            </div>
        </div>

        <div
            :class="[
                'hidden',
                'items-center',
                'justify-center',
                'md:flex',
                'bg-[url(/images/auth-bg.jpg)]',
                'bg-cover',
                'bg-center',
                'md:min-h-screen',
            ]"
        >
            <img src="/images/logo/air-ui-logo-white.svg" alt="AirUI" class="h-12" />
        </div>
    </div>
</template>
