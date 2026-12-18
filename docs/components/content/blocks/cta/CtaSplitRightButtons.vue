<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody
            :class="[
                'flex',
                'flex-col',
                'items-start',
                'gap-8',
                'md:flex-row',
                'md:items-center',
                'md:justify-between',
            ]"
        >
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
                class="max-w-3xl"
            />

            <div class="flex shrink-0 gap-3">
                <ActionButton :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" text="Button text" />
                <ActionButton text="Button text" />
            </div>
        </SectionBody>
    </Section>
</template>
