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
                            <CardTitle title="Notifications" />
                        </CardHeader>
                        <CardBody>
                            <Form @submit="submit">
                                <FormFieldGroup title="Email notifications">
                                    <FormRow>
                                        <SwitchField
                                            id="notifications-product-updates"
                                            v-model="formData.productUpdates"
                                            label="Product updates"
                                            helpText="News about new features and improvements."
                                        />
                                    </FormRow>
                                    <FormRow>
                                        <SwitchField
                                            id="notifications-security-alerts"
                                            v-model="formData.securityAlerts"
                                            label="Security alerts"
                                            helpText="Get notified about suspicious activity on your account."
                                        />
                                    </FormRow>
                                    <FormRow>
                                        <SwitchField
                                            id="notifications-weekly-digest"
                                            v-model="formData.weeklyDigest"
                                            label="Weekly digest"
                                            helpText="A summary of what happened in your workspace."
                                        />
                                    </FormRow>
                                </FormFieldGroup>

                                <FormFieldGroup title="Push notifications">
                                    <FormRow>
                                        <SwitchField
                                            id="notifications-mentions"
                                            v-model="formData.mentions"
                                            label="Mentions"
                                            helpText="When someone mentions you in a comment."
                                        />
                                    </FormRow>
                                    <FormRow>
                                        <SwitchField
                                            id="notifications-comments"
                                            v-model="formData.comments"
                                            label="Comments"
                                            helpText="When someone replies to your comments."
                                        />
                                    </FormRow>
                                </FormFieldGroup>

                                <FormActions>
                                    <ActionButton
                                        type="submit"
                                        :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                                        text="Save preferences"
                                    />
                                    <ActionButton
                                        type="reset"
                                        :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                                        text="Cancel"
                                    />
                                </FormActions>
                            </Form>
                        </CardBody>
                    </Card>
                </TabContent>
            </TabsContainer>
        </SectionBody>
    </Section>
</template>
<script setup lang="ts">
// States
const activeTabIndex = ref(2)

const tabs: TabItem[] = [
    { text: 'Profile', icon: 'mdi:account-outline' },
    { text: 'Security', icon: 'mdi:shield-lock-outline' },
    { text: 'Notifications', icon: 'mdi:bell-outline' },
    { text: 'Billing', icon: 'mdi:credit-card-outline' },
    { text: 'Team', icon: 'mdi:account-group-outline' },
]

const formData = reactive({
    productUpdates: true,
    securityAlerts: true,
    weeklyDigest: false,
    mentions: true,
    comments: false,
})

// Methods
const submit = () => {}
</script>
