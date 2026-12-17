<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="items-center">
            <div class="flex w-full max-w-2xl flex-col items-start gap-6">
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
