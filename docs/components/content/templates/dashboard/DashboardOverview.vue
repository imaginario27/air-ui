<template>
    <Section :spacing="SectionSpacing.LG">
        <SectionHeader>
            <Heading
                title="Overview"
                description="Welcome back, Sarah. Here is what is happening today."
                headingTag="h1"
                :size="HeadingSize.SM"
            />
        </SectionHeader>

        <SectionBody>
            <Grid :cols="4" :tabletCols="2" :mobileCols="1">
                <MetricCard
                    v-for="metric in metrics"
                    :key="metric.title"
                    :title="metric.title"
                    :icon="metric.icon"
                    :defaultStyleIconColor="metric.color"
                    :amount="metric.amount"
                    :trend="metric.trend"
                    :trendDirection="metric.trendDirection"
                    description="vs last month"
                />
            </Grid>

            <div class="grid gap-6 xl:grid-cols-3">
                <Card class="xl:col-span-2">
                    <CardHeader>
                        <CardTitle title="Recent orders" />
                    </CardHeader>
                    <CardBody>
                        <TableWrapper v-if="orders.length">
                            <Table>
                                <TableHeader>
                                    <TableHeaderCell>Order</TableHeaderCell>
                                    <TableHeaderCell>Customer</TableHeaderCell>
                                    <TableHeaderCell>Amount</TableHeaderCell>
                                    <TableHeaderCell>Status</TableHeaderCell>
                                    <TableHeaderCell><!-- Cell actions --></TableHeaderCell>
                                </TableHeader>
                                <TableBody>
                                    <TableRow class="group" v-for="(order, index) in paginatedOrders" :key="index">
                                        <TableCell>{{ order.id }}</TableCell>
                                        <TableCell>{{ order.customer }}</TableCell>
                                        <TableCell fitToContent>{{ order.amount }}</TableCell>
                                        <TableCell fitToContent>
                                            <Badge
                                                :shape="BadgeShape.PILL"
                                                :text="order.status"
                                                :color="statusColor[order.status]"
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
                                                <ActionIconButton :size="ButtonSize.SM" icon="mdi:eye-outline" />
                                            </div>
                                        </TableCellActions>
                                    </TableRow>
                                </TableBody>
                            </Table>
                            <ButtonPagination
                                v-model:modelValue="currentPage"
                                v-model:items-per-page="currentItemsPerPage"
                                :totalItems="orders.length"
                            />
                        </TableWrapper>
                        <EmptyState v-else title="No orders yet" icon="mdi:cart-outline" />
                    </CardBody>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle title="Recent activity" />
                    </CardHeader>
                    <CardBody>
                        <Timeline :items="activity" />
                    </CardBody>
                </Card>
            </div>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const currentPage = ref(1)
const currentItemsPerPage = ref(5)

const metrics = [
    {
        title: 'Revenue',
        icon: 'mdi:currency-usd',
        color: ColorAccent.PRIMARY_BRAND,
        amount: '$48,250',
        trend: '12.5%',
        trendDirection: MetricTrendDirection.UP,
    },
    {
        title: 'Orders',
        icon: 'mdi:cart-outline',
        color: ColorAccent.SECONDARY_BRAND,
        amount: '1,284',
        trend: '8.2%',
        trendDirection: MetricTrendDirection.UP,
    },
    {
        title: 'Customers',
        icon: 'mdi:account-group-outline',
        color: ColorAccent.INFO,
        amount: '3,920',
        trend: '2.1%',
        trendDirection: MetricTrendDirection.DOWN,
    },
    {
        title: 'Conversion',
        icon: 'mdi:percent-outline',
        color: ColorAccent.WARNING,
        amount: '3.4%',
        trend: '0.0%',
        trendDirection: MetricTrendDirection.NEUTRAL,
    },
]

const orders = [
    { id: '#3210', customer: 'Sarah Wilder', amount: '$250.00', status: 'Completed' },
    { id: '#3209', customer: 'Daniel Ortega', amount: '$120.50', status: 'Pending' },
    { id: '#3208', customer: 'Laura Fischer', amount: '$89.99', status: 'Completed' },
    { id: '#3207', customer: 'Mark Jensen', amount: '$310.00', status: 'Cancelled' },
    { id: '#3206', customer: 'Ana Ruiz', amount: '$45.00', status: 'Completed' },
    { id: '#3205', customer: 'Tom Becker', amount: '$178.25', status: 'Pending' },
]

const statusColor: Record<string, ColorAccent> = {
    Completed: ColorAccent.SUCCESS,
    Pending: ColorAccent.WARNING,
    Cancelled: ColorAccent.DANGER,
}

const activity: TimelineItem[] = [
    {
        title: 'New order received',
        date: '5 min ago',
        description: 'Order #3210 from Sarah Wilder.',
        icon: 'mdi:cart-outline',
    },
    {
        title: 'Payment confirmed',
        date: '1 hour ago',
        description: 'Order #3208 was paid.',
        icon: 'mdi:credit-card-check-outline',
    },
    {
        title: 'New customer',
        date: '3 hours ago',
        description: 'Ana Ruiz created an account.',
        icon: 'mdi:account-plus-outline',
    },
    {
        title: 'Order cancelled',
        date: 'Yesterday',
        description: 'Order #3207 was cancelled.',
        icon: 'mdi:close-circle-outline',
    },
]

// Computed
const paginatedOrders = computed(() => getPaginatedData(orders, currentPage.value, currentItemsPerPage.value))
</script>
