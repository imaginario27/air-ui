<template>
    <div class="flex w-full flex-col">
        <Section :spacing="SectionSpacing.XL" :bottomSpacing="SectionSpacing.SM">
            <SectionBody class="items-center gap-8">
                <Heading
                    title="How can we help you?"
                    description="Search our guides or browse the topics below."
                    headingTag="h1"
                    :size="HeadingSize.LG"
                    :align="Align.CENTER"
                    class="max-w-2xl"
                />

                <div class="w-full max-w-xl">
                    <SearchField
                        id="help-center-search"
                        v-model="searchQuery"
                        placeholder="Search for articles"
                        :maxLength="80"
                        :size="InputSize.LG"
                    />
                </div>
            </SectionBody>
        </Section>

        <Section :spacing="SectionSpacing.SM">
            <SectionHeader>
                <Heading title="Browse by topic" headingTag="h2" :size="HeadingSize.SM" />
            </SectionHeader>
            <SectionBody>
                <Grid :cols="3" :tabletCols="2" :mobileCols="1">
                    <HelpTopicCard
                        v-for="topic in topics"
                        :key="topic.title"
                        :icon="topic.icon"
                        :title="topic.title"
                        :description="topic.description"
                        to="#"
                    />
                </Grid>
            </SectionBody>
        </Section>

        <Section :spacing="SectionSpacing.SM">
            <SectionHeader>
                <Heading title="Popular questions" headingTag="h2" :size="HeadingSize.SM" />
            </SectionHeader>
            <SectionBody>
                <Accordion :items="faqItems" />
            </SectionBody>
        </Section>
    </div>
</template>
<script setup lang="ts">
// States
const searchQuery = ref('')

const topics = [
    {
        icon: 'mdi:rocket-launch-outline',
        title: 'Getting started',
        description: 'Install AirUI and build your first page.',
    },
    {
        icon: 'mdi:account-cog-outline',
        title: 'Account',
        description: 'Manage your profile, security and preferences.',
    },
    { icon: 'mdi:credit-card-outline', title: 'Billing', description: 'Plans, invoices and payment methods.' },
    { icon: 'mdi:puzzle-outline', title: 'Components', description: 'Learn how to use and customize each component.' },
    { icon: 'mdi:palette-outline', title: 'Theming', description: 'Adapt colors and tokens to your brand.' },
    { icon: 'mdi:shield-check-outline', title: 'Privacy and security', description: 'How we protect your data.' },
]

const faqItems: AccordionItem[] = [
    {
        id: 1,
        title: 'How do I reset my password?',
        content: 'Go to the login page and select "Forgot your password?".',
    },
    { id: 2, title: 'How do I invite a teammate?', content: 'Open Settings, select Team and choose "Invite member".' },
    { id: 3, title: 'How do I change my plan?', content: 'Go to Settings, select Billing and choose "Upgrade plan".' },
]
</script>
