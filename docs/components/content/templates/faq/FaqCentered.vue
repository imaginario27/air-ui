<template>
    <Section :spacing="SectionSpacing.XL" class="!gap-24">
        <SectionHeader>
            <Heading
                overtitle="FAQ"
                title="Frequently asked questions"
                description="Everything you need to know about the product and billing."
                headingTag="h1"
                :size="HeadingSize.LG"
                :align="Align.CENTER"
                class="mx-auto max-w-2xl"
            />
        </SectionHeader>

        <SectionBody class="mx-auto w-full max-w-3xl">
            <AccordionGroup :items="faqItems" defaultGroupName="General" />
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
const faqItems: AccordionItem[] = [
    {
        id: 1,
        title: 'What is AirUI?',
        content: 'AirUI is a design system of Vue and Nuxt components built with Tailwind CSS.',
        group: 'General',
    },
    {
        id: 2,
        title: 'Can I use it in a commercial project?',
        content: 'Yes. You can use AirUI in personal and commercial projects.',
        group: 'General',
    },
    {
        id: 3,
        title: 'How do I install it?',
        content: 'Install the npm package and extend the Nuxt layer in your nuxt.config.ts.',
        group: 'General',
    },
    {
        id: 4,
        title: 'Which payment methods do you accept?',
        content: 'We accept all major credit and debit cards.',
        group: 'Billing',
    },
    {
        id: 5,
        title: 'Can I cancel my subscription at any time?',
        content: 'Yes. You can cancel from the billing settings and keep access until the end of the period.',
        group: 'Billing',
    },
    {
        id: 6,
        title: 'Do you offer refunds?',
        content: 'We offer a full refund within the first 14 days of your subscription.',
        group: 'Billing',
    },
]
</script>
