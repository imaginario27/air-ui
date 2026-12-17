<template>
    <Section class="!gap-6">
        <SectionHeader v-if="templateList.length">
            <Form>
                <FormRow>
                    <SearchField
                        id="search"
                        v-model="searchQuery"
                        placeholder="Search a template"
                        :size="InputSize.LG"
                        :maxLength="FormFieldMaxLength.SEARCH"
                        inputCustomClass="bg-background-neutral-subtlest/60"
                    />
                </FormRow>
            </Form>
        </SectionHeader>
        <SectionBody>
            <template v-if="groupedTemplates.length">
                <div
                    v-for="group in groupedTemplates"
                    :key="group.title"
                    :id="`template-group-${group.title.toLowerCase().replace(/\s+/g, '-')}`"
                    class="mb-12 scroll-mt-6"
                >
                    <Heading :size="HeadingSize.SM" headingTag="h2" :class="['mb-8', 'flex', 'items-center', 'gap-2']">
                        <template #title>
                            <Icon v-if="group.sectionIcon" :name="group.sectionIcon" class="relative top-[2px]" />
                            {{ group.title }}
                        </template>
                    </Heading>

                    <Grid :cols="4">
                        <ContentItem
                            v-for="item in group.items"
                            :key="item.to"
                            :title="item.title"
                            :to="item.to"
                            :imgUrl="item.imgUrl"
                            :description="item.description"
                            imgHoverIconClass="text-icon-primary-brand-default"
                            :imgContainerClass="isDark ? 'bg-theme-neutral-950' : 'bg-background-neutral-subtlest/60'"
                            :imgHoverEffect="ImageHoverEffect.ZOOM_IN"
                            :hasImageHoverIcon="false"
                        />
                    </Grid>
                </div>
            </template>

            <EmptyState
                v-else-if="!groupedTemplates.length"
                :title="`No templates found for ${searchQuery}`"
                icon="mdi:magnify"
                description="Try with another search input."
                hasContainer
                :containerStyle="EmptyPlaceholderContainerStyle.FILLED_NEUTRAL"
            />

            <EmptyState
                v-else-if="!templateList.length"
                title="No templates available"
                icon="mdi:database-off"
                description="There are currently no templates to display."
                hasContainer
                :containerStyle="EmptyPlaceholderContainerStyle.FILLED_NEUTRAL"
            />
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const searchQuery = useState<string>('templates-search', () => '')

// Stores
const darkModeStore = useDarkMode()
const { isDark } = darkModeStore

// Computed
const groupedTemplates = computed<GroupedTemplatePortfolioItem[]>(() => {
    const query = searchQuery.value.trim().toLowerCase()
    const groups: GroupedTemplatePortfolioItem[] = []
    let currentGroup: GroupedTemplatePortfolioItem | null = null

    for (const item of templateList) {
        if (item.isSectionTitle) {
            // Create a new group
            currentGroup = {
                title: item.title,
                sectionIcon: item.sectionIcon,
                items: [],
            }
            groups.push(currentGroup)
        } else if (currentGroup) {
            // Filter items by query match (title or description)
            const matches =
                !query || item.title.toLowerCase().includes(query) || item.description?.toLowerCase().includes(query)

            if (matches) {
                currentGroup.items.push(item)
            }
        }
    }

    // Sort only the items within each group alphabetically by title
    for (const group of groups) {
        group.items.sort((a, b) => a.title.localeCompare(b.title))
    }

    // Remove empty groups when search is active
    return query ? groups.filter((group) => group.items.length > 0) : groups
})
</script>
