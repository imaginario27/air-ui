<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionHeader>
            <Heading
                title="Settings"
                description="Manage your account, security, notifications, billing and team."
                headingTag="h1"
                :size="HeadingSize.SM"
            />
        </SectionHeader>

        <SectionBody>
            <TabsContainer>
                <TabBar v-model="activeTabIndex" :tabs />

                <TabContent>
                    <Card class="shadow-xs!">
                        <CardHeader>
                            <CardTitle title="Team members" />
                            <CardActions>
                                <ActionButton
                                    :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                                    :size="ButtonSize.MD"
                                    :iconPosition="IconPosition.LEFT"
                                    icon="mdi:account-plus-outline"
                                    text="Invite member"
                                />
                            </CardActions>
                        </CardHeader>
                        <CardBody>
                            <TableWrapper v-if="members.length">
                                <Table>
                                    <TableHeader>
                                        <TableHeaderCell>Member</TableHeaderCell>
                                        <TableHeaderCell>Role</TableHeaderCell>
                                        <TableHeaderCell>Status</TableHeaderCell>
                                        <TableHeaderCell><!-- Cell actions --></TableHeaderCell>
                                    </TableHeader>
                                    <TableBody>
                                        <TableRow
                                            class="group"
                                            v-for="(member, index) in paginatedMembers"
                                            :key="index"
                                        >
                                            <TableCell>
                                                <Author
                                                    :name="member.name"
                                                    :role="member.email"
                                                    :size="AvatarSize.SM"
                                                />
                                            </TableCell>
                                            <TableCell fitToContent>{{ member.role }}</TableCell>
                                            <TableCell fitToContent>
                                                <Badge
                                                    :shape="BadgeShape.PILL"
                                                    :text="member.status"
                                                    :color="
                                                        member.status === 'Active'
                                                            ? ColorAccent.SUCCESS
                                                            : ColorAccent.WARNING
                                                    "
                                                />
                                            </TableCell>
                                            <TableCellActions>
                                                <div
                                                    :class="[
                                                        'flex',
                                                        'transition-opacity',
                                                        '[@media(hover:hover)]:pointer-events-none',
                                                        '[@media(hover:hover)]:opacity-0',
                                                        '[@media(hover:hover)]:group-hover:pointer-events-auto',
                                                        '[@media(hover:hover)]:group-hover:opacity-100',
                                                        '[@media(hover:hover)]:group-focus-within:pointer-events-auto',
                                                        '[@media(hover:hover)]:group-focus-within:opacity-100',
                                                    ]"
                                                >
                                                    <DropdownMenu
                                                        :items="memberActions"
                                                        :position="DropdownPosition.LEFT_TOP"
                                                        :positionXOffset="8"
                                                    >
                                                        <template #activator>
                                                            <ActionIconButton
                                                                :size="ButtonSize.SM"
                                                                icon="mdi:dots-vertical"
                                                                :styleType="ButtonStyleType.NEUTRAL_TRANSPARENT"
                                                                ariaLabel="More actions"
                                                            />
                                                        </template>
                                                    </DropdownMenu>
                                                </div>
                                            </TableCellActions>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                                <ButtonPagination
                                    v-model:modelValue="currentPage"
                                    v-model:items-per-page="currentItemsPerPage"
                                    :totalItems="members.length"
                                />
                            </TableWrapper>
                            <EmptyState v-else title="No team members yet" icon="mdi:account-group-outline" />
                        </CardBody>
                    </Card>
                </TabContent>
            </TabsContainer>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const activeTabIndex = ref(4)

const tabs: TabItem[] = [
    { text: 'Profile', icon: 'mdi:account-outline' },
    { text: 'Security', icon: 'mdi:shield-lock-outline' },
    { text: 'Notifications', icon: 'mdi:bell-outline' },
    { text: 'Billing', icon: 'mdi:credit-card-outline' },
    { text: 'Team', icon: 'mdi:account-group-outline' },
]

const memberActions: DropdownMenuItem[] = [
    {
        text: 'Edit member',
        icon: 'mdi:pencil-outline',
        type: DropdownItemType.ICON,
        actionType: DropdownActionType.ACTION,
    },
    {
        text: 'Change role',
        icon: 'mdi:shield-account-outline',
        type: DropdownItemType.ICON,
        actionType: DropdownActionType.ACTION,
        hasSeparator: true,
    },
    {
        text: 'Remove member',
        icon: 'mdi:account-remove-outline',
        type: DropdownItemType.DANGER_ICON,
        actionType: DropdownActionType.ACTION,
    },
]

const currentPage = ref(1)
const currentItemsPerPage = ref(5)

const members = [
    { name: 'Sarah Wilder', email: 'sarah.wilder@greensource.org', role: 'Owner', status: 'Active' },
    { name: 'Daniel Ortega', email: 'daniel.ortega@greensource.org', role: 'Admin', status: 'Active' },
    { name: 'Laura Fischer', email: 'laura.fischer@greensource.org', role: 'Editor', status: 'Active' },
    { name: 'Mark Jensen', email: 'mark.jensen@greensource.org', role: 'Editor', status: 'Pending' },
    { name: 'Ana Ruiz', email: 'ana.ruiz@greensource.org', role: 'Viewer', status: 'Active' },
    { name: 'Tom Becker', email: 'tom.becker@greensource.org', role: 'Viewer', status: 'Pending' },
]

// Computed
const paginatedMembers = computed(() => getPaginatedData(members, currentPage.value, currentItemsPerPage.value))
</script>
