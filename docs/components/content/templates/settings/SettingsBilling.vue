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
                    <div class="flex flex-col gap-6">
                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Current plan" />
                                <Badge :shape="BadgeShape.PILL" text="Active" :color="ColorAccent.SUCCESS" />
                            </CardHeader>
                            <CardBody>
                                <div class="flex flex-col gap-1">
                                    <p class="text-2xl font-semibold">Pro plan</p>
                                    <p class="text-sm text-text-neutral-subtle">
                                        $29 per month. Your next payment is on January 15, 2027.
                                    </p>
                                </div>
                            </CardBody>
                            <CardFooter>
                                <CardActions>
                                    <ActionButton
                                        :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                                        text="Upgrade plan"
                                    />
                                    <ActionButton
                                        :styleType="ButtonStyleType.DELETE_TRANSPARENT"
                                        text="Cancel subscription"
                                    />
                                </CardActions>
                            </CardFooter>
                        </Card>

                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Payment method" />
                            </CardHeader>
                            <CardBody>
                                <div class="flex items-center gap-4">
                                    <ContainedIcon icon="mdi:credit-card-outline" :color="ColorAccent.NEUTRAL" />
                                    <div class="flex flex-col">
                                        <p class="font-semibold">Visa ending in 4242</p>
                                        <p class="text-sm text-text-neutral-subtle">Expires 08/2028</p>
                                    </div>
                                </div>
                            </CardBody>
                            <CardFooter>
                                <CardActions>
                                    <ActionButton
                                        :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                                        text="Update payment method"
                                    />
                                </CardActions>
                            </CardFooter>
                        </Card>

                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Invoices" />
                            </CardHeader>
                            <CardBody>
                                <TableWrapper v-if="invoices.length">
                                    <Table>
                                        <TableHeader>
                                            <TableHeaderCell>Invoice</TableHeaderCell>
                                            <TableHeaderCell>Date</TableHeaderCell>
                                            <TableHeaderCell>Amount</TableHeaderCell>
                                            <TableHeaderCell>Status</TableHeaderCell>
                                            <TableHeaderCell><!-- Cell actions --></TableHeaderCell>
                                        </TableHeader>
                                        <TableBody>
                                            <TableRow
                                                class="group"
                                                v-for="(invoice, index) in paginatedInvoices"
                                                :key="index"
                                            >
                                                <TableCell>{{ invoice.number }}</TableCell>
                                                <TableCell fitToContent noWrap>{{ invoice.date }}</TableCell>
                                                <TableCell fitToContent>{{ invoice.amount }}</TableCell>
                                                <TableCell fitToContent>
                                                    <Badge
                                                        :shape="BadgeShape.PILL"
                                                        :text="invoice.status"
                                                        :color="
                                                            invoice.status === 'Paid'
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
                                                        <ActionIconButton
                                                            :size="ButtonSize.SM"
                                                            icon="mdi:download-outline"
                                                        />
                                                    </div>
                                                </TableCellActions>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                    <ButtonPagination
                                        v-model:modelValue="currentPage"
                                        v-model:items-per-page="currentItemsPerPage"
                                        :totalItems="invoices.length"
                                    />
                                </TableWrapper>
                                <EmptyState v-else title="No invoices yet" icon="mdi:file-document-outline" />
                            </CardBody>
                        </Card>
                    </div>
                </TabContent>
            </TabsContainer>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const activeTabIndex = ref(3)

const tabs: TabItem[] = [
    { text: 'Profile', icon: 'mdi:account-outline' },
    { text: 'Security', icon: 'mdi:shield-lock-outline' },
    { text: 'Notifications', icon: 'mdi:bell-outline' },
    { text: 'Billing', icon: 'mdi:credit-card-outline' },
    { text: 'Team', icon: 'mdi:account-group-outline' },
]

const currentPage = ref(1)
const currentItemsPerPage = ref(5)

const invoices = [
    { number: 'INV-0012', date: 'Dec 15, 2026', amount: '$29.00', status: 'Paid' },
    { number: 'INV-0011', date: 'Nov 15, 2026', amount: '$29.00', status: 'Paid' },
    { number: 'INV-0010', date: 'Oct 15, 2026', amount: '$29.00', status: 'Paid' },
    { number: 'INV-0009', date: 'Sep 15, 2026', amount: '$29.00', status: 'Pending' },
    { number: 'INV-0008', date: 'Aug 15, 2026', amount: '$29.00', status: 'Paid' },
    { number: 'INV-0007', date: 'Jul 15, 2026', amount: '$29.00', status: 'Paid' },
]

// Computed
const paginatedInvoices = computed(() => getPaginatedData(invoices, currentPage.value, currentItemsPerPage.value))
</script>
