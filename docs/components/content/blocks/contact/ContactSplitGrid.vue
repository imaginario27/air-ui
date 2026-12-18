<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody :class="['grid', 'items-center', 'gap-12', 'md:grid-cols-2']">
            <Heading
                title="Title"
                description="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam."
                headingTag="h2"
                :size="HeadingSize.LG"
                :align="Align.LEFT"
            />

            <Grid :cols="2" :tabletCols="2" :mobileCols="1" class="w-full">
                <ContactDetailsCard
                    v-for="contact in contacts"
                    :key="contact.id"
                    name="Name"
                    email="Email"
                    phone="Phone"
                />
            </Grid>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const contacts = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]
</script>
