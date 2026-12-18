<template>
    <div class="flex min-h-screen w-full items-center">
        <Section :spacing="SectionSpacing.XL">
            <SectionBody :class="['grid', 'items-center', 'gap-12', 'md:grid-cols-2', 'md:px-12']">
                <div class="flex flex-col gap-6">
                    <div class="flex flex-col gap-3">
                        <p class="text-base font-semibold text-text-primary-brand-default">Error code</p>
                        <h1 :class="['text-4xl', 'sm:text-5xl', 'tracking-tight', 'font-bold']">
                            Oops! An unexpected error occurred
                        </h1>
                        <p class="text-base sm:text-lg text-text-neutral-subtle">Error description</p>
                    </div>

                    <div :class="['flex', 'flex-col md:flex-row', 'gap-3']">
                        <ActionButton
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            :size="ButtonSize.LG"
                            :iconPosition="IconPosition.LEFT"
                            icon="mdi:arrow-left"
                            text="Back to homepage"
                            isMobileFullWidth
                        />
                        <ActionButton
                            :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                            :size="ButtonSize.LG"
                            :iconPosition="IconPosition.LEFT"
                            icon="mdi:message-text-outline"
                            text="Report the error"
                            isMobileFullWidth
                        />
                    </div>
                </div>

                <ContentPlaceholder text="Replace" class="aspect-square" />
            </SectionBody>
        </Section>
    </div>
</template>
