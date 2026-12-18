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
                                <CardTitle title="Password" />
                            </CardHeader>
                            <CardBody>
                                <Form @submit="submit">
                                    <FormRow>
                                        <InputField
                                            id="security-current-password"
                                            v-model="formData.currentPassword"
                                            v-model:error="formErrors.currentPassword"
                                            :validator="validateField"
                                            type="password"
                                            label="Current password"
                                            icon="mdi:lock-outline"
                                            autocomplete="current-password"
                                            required
                                            placeholder="Your current password"
                                            :maxLength="64"
                                        />
                                    </FormRow>
                                    <FormRow>
                                        <InputField
                                            id="security-new-password"
                                            v-model="formData.newPassword"
                                            v-model:error="formErrors.newPassword"
                                            :validator="validateField"
                                            type="password"
                                            label="New password"
                                            icon="mdi:lock-outline"
                                            autocomplete="new-password"
                                            required
                                            placeholder="Your new password"
                                            :maxLength="64"
                                        />
                                        <InputField
                                            id="security-confirm-password"
                                            v-model="formData.confirmPassword"
                                            v-model:error="formErrors.confirmPassword"
                                            :validator="validateField"
                                            type="password"
                                            label="Confirm new password"
                                            icon="mdi:lock-check-outline"
                                            autocomplete="new-password"
                                            required
                                            placeholder="Repeat your new password"
                                            :maxLength="64"
                                        />
                                    </FormRow>
                                    <FormActions>
                                        <ActionButton
                                            type="submit"
                                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                                            text="Update password"
                                        />
                                    </FormActions>
                                </Form>
                            </CardBody>
                        </Card>

                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Two-factor authentication" />
                            </CardHeader>
                            <CardBody>
                                <SwitchField
                                    id="security-two-factor"
                                    v-model="isTwoFactorEnabled"
                                    label="Enable two-factor authentication"
                                    helpText="Add an extra layer of security by requiring a code when you log in."
                                />
                            </CardBody>
                        </Card>

                        <Card class="shadow-xs!">
                            <CardHeader>
                                <CardTitle title="Active sessions" />
                            </CardHeader>
                            <CardBody>
                                <TableWrapper v-if="sessions.length">
                                    <Table>
                                        <TableHeader>
                                            <TableHeaderCell>Device</TableHeaderCell>
                                            <TableHeaderCell>Location</TableHeaderCell>
                                            <TableHeaderCell>Last active</TableHeaderCell>
                                            <TableHeaderCell><!-- Cell actions --></TableHeaderCell>
                                        </TableHeader>
                                        <TableBody>
                                            <TableRow class="group" v-for="(session, index) in sessions" :key="index">
                                                <TableCell>{{ session.device }}</TableCell>
                                                <TableCell>{{ session.location }}</TableCell>
                                                <TableCell>{{ session.lastActive }}</TableCell>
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
                                                        <ActionButton
                                                            :styleType="ButtonStyleType.DELETE_TRANSPARENT"
                                                            :size="ButtonSize.SM"
                                                            text="Revoke"
                                                        />
                                                    </div>
                                                </TableCellActions>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </TableWrapper>
                                <EmptyState v-else title="No active sessions" icon="mdi:laptop-off" />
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
const activeTabIndex = ref(1)

const tabs: TabItem[] = [
    { text: 'Profile', icon: 'mdi:account-outline' },
    { text: 'Security', icon: 'mdi:shield-lock-outline' },
    { text: 'Notifications', icon: 'mdi:bell-outline' },
    { text: 'Billing', icon: 'mdi:credit-card-outline' },
    { text: 'Team', icon: 'mdi:account-group-outline' },
]

const isTwoFactorEnabled = ref(true)

const formData = reactive({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
})

const sessions = [
    { device: 'MacBook Pro - Chrome', location: 'Madrid, Spain', lastActive: 'Now' },
    { device: 'iPhone 15 - Safari', location: 'Madrid, Spain', lastActive: '2 hours ago' },
    { device: 'Windows PC - Edge', location: 'Barcelona, Spain', lastActive: '3 days ago' },
]

// Validators
const { formErrors, validateFormFields } = useForm({
    formData,
    requiredFields: ['currentPassword', 'newPassword', 'confirmPassword'],
    validators: {
        currentPassword: validateField,
        newPassword: validateField,
        confirmPassword: validateField,
    },
})

// Methods
const submit = () => {
    if (!validateFormFields()) return
}
</script>
