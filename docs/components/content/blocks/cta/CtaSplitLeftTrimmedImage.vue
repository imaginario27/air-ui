<template>
    <Section :spacing="SectionSpacing.MD" :hasSidePadding="false">
        <SectionBody :class="['grid', 'items-stretch', 'gap-12', 'w-full', 'md:grid-cols-2']">
            <ContentPlaceholder text="Replace" class="h-full min-h-80" />

            <div
                :class="[
                    'flex',
                    'flex-col',
                    'justify-center',
                    'gap-8',
                    'px-content-side-padding-mobile',
                    'md:pl-0',
                    'md:pr-16',
                ]"
            >
                <Heading
                    title="Title"
                    description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                    headingTag="h2"
                    :size="HeadingSize.LG"
                    :align="Align.LEFT"
                />

                <div class="flex gap-3">
                    <ActionButton :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" text="Button text" />
                    <ActionButton text="Button text" />
                </div>
            </div>
        </SectionBody>
    </Section>
</template>
