<template>
    <div
        :class="[
            'flex',
            'flex-col',
            'w-full',
            'items-center',
            'justify-center',
            'gap-8',
            'px-content-side-padding-mobile',
            'py-section-lg',
            'min-h-screen',
            'bg-[url(/images/auth-bg.jpg)]',
            'bg-cover',
            'bg-center',
        ]"
    >
        <img src="/images/logo/air-ui-logo-white.svg" alt="AirUI" class="h-12" />

        <Card class="w-full max-w-lg !py-10">
            <CardBody class="items-center">
                <div class="flex w-full max-w-md flex-col items-center gap-6 text-center">
                    <ContainedIcon
                        icon="mdi:wrench-outline"
                        :styleType="IconContainerStyleType.FLAT"
                        :color="ColorAccent.WARNING"
                        :size="IconContainerSize.XL"
                    />

                    <Heading
                        overtitle="Scheduled maintenance"
                        title="We'll be back soon"
                        description="We are improving AirUI to give you a better experience. Everything will be up and running again shortly."
                        headingTag="h1"
                        :size="HeadingSize.SM"
                        :align="Align.CENTER"
                    />

                    <div class="flex w-full flex-col gap-2">
                        <ProgressBar :progress="65" />
                        <p class="text-sm text-text-neutral-subtle">Estimated time remaining: 45 minutes</p>
                    </div>

                    <div class="flex w-full flex-col gap-3 md:flex-row md:justify-center">
                        <ActionButton
                            :styleType="ButtonStyleType.PRIMARY_BRAND_FILLED"
                            :iconPosition="IconPosition.LEFT"
                            icon="mdi:pulse"
                            text="Check system status"
                            isMobileFullWidth
                        />
                        <ActionButton
                            :styleType="ButtonStyleType.NEUTRAL_OUTLINED"
                            :iconPosition="IconPosition.LEFT"
                            icon="mdi:email-outline"
                            text="Contact support"
                            isMobileFullWidth
                        />
                    </div>
                </div>
            </CardBody>
        </Card>
    </div>
</template>
