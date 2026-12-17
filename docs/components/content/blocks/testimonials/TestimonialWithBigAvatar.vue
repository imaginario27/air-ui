<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody
            :class="[
                'grid',
                'items-center',
                'gap-10',
                'w-full',
                'max-w-4xl',
                'self-center',
                'md:grid-cols-[14rem_1fr]',
            ]"
        >
            <ContentPlaceholder text="Replace" class="aspect-square w-full" />

            <div class="flex flex-col items-start gap-6">
                <Icon name="mdi:format-quote-open" :size="IconSize.XL" iconClass="text-icon-primary-brand-default" />

                <p class="text-lg font-semibold">
                    Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,
                    totam rem aperiam.
                </p>

                <Author name="Name" role="Role" :detailsOrientation="Orientation.HORIZONTAL" />
            </div>
        </SectionBody>
    </Section>
</template>
