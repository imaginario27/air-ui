<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionBody class="items-center gap-10">
            <Heading title="Title" headingTag="h2" :size="HeadingSize.LG" :align="Align.CENTER" class="max-w-3xl" />

            <Grid :cols="4" :tabletCols="2" :mobileCols="1" class="w-full">
                <div v-for="(column, index) in columns" :key="index" class="flex flex-col gap-6">
                    <TestimonialCard
                        v-for="testimonial in column"
                        :key="testimonial.id"
                        displayName="Name"
                        role="Role"
                        :text="testimonial.text"
                        :ratingValue="5"
                        :ratingStarColor="RatingItemColor.PRIMARY_BRAND"
                    />
                </div>
            </Grid>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// Data
const columns = [
    [
        {
            id: 1,
            text: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean fermentum velit nec tellus efficitur."',
        },
        { id: 2, text: '"Aliquam erat volutpat."' },
        { id: 3, text: '"Donec nec turpis in libero viverra lobortis. Sed imperdiet justo."' },
    ],
    [
        { id: 4, text: '"Curabitur ac sapien nec justo aliquet porta."' },
        {
            id: 5,
            text: '"Vestibulum in dui at orci dapibus congue. Integer in libero nec ligula fringilla luctus. Phasellus non tellus eget dolor viverra vehicula."',
        },
        {
            id: 6,
            text: '"Suspendisse potenti. Nullam finibus felis sit amet purus aliquam, ac tristique nisl porttitor."',
        },
    ],
    [
        { id: 7, text: '"Nam at sem vitae augue blandit fringilla. Sed non eros ut velit rutrum vulputate."' },
        { id: 8, text: '"Fusce dignissim urna sit amet ante facilisis."' },
        { id: 9, text: '"Similique sunt in culpa qui officia deserunt mollitia animi."' },
    ],
    [
        { id: 10, text: '"Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam."' },
        {
            id: 11,
            text: '"Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?"',
        },
        {
            id: 12,
            text: '"Morbi eget turpis et erat tempor dignissim. Sed malesuada, sapien eget cursus vulputate, urna nunc pretium metus, at facilisis turpis erat sed nulla."',
        },
    ],
]
</script>
