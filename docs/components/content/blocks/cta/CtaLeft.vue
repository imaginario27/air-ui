<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="items-start gap-8">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
                class="max-w-3xl"
            />

            <div class="flex gap-3 justify-start">
                <ActionButton :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED" text="Button text" />
                <ActionButton text="Button text" />
            </div>
        </SectionBody>
    </Section>
</template>
