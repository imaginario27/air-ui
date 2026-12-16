export interface DesignSystemConfig {
    forms: {
        responsiveSize: boolean
        optionalLabelText: () => string
        selectPlaceholderText: () => string
        searchText: () => string
        noResultsText: () => string
        loadingOptionsText: () => string
        clearSelectionText: () => string
        clearSearchText: () => string
        togglePasswordVisibilityText: () => string
        suffixActionText: () => string
        sliderMinText: () => string
        sliderMaxText: () => string
        signHereText: () => string
        clearSignatureText: () => string
        tagsPlaceholderText: () => string
        numberIncrementText: () => string
        numberDecrementText: () => string
        fileUpload: {
            dragDropText: () => string
            selectFilesText: () => string
            uploadingText: () => string
            uploadedText: () => string
            uploadFailedText: () => string
            removeFileText: () => string
            selectFileText: () => string
            dragDropSingleText: () => string
            replaceFileText: () => string
            replaceDescriptionText: () => string
            allFileTypesText: () => string
            upToText: () => string
            invalidFilesText: () => string
            pendingText: () => string
            retryUploadText: () => string
        }
        repeater: {
            addText: () => string
            removeText: () => string
            moveUpAriaText: () => string
            moveDownAriaText: () => string
            moveUpText: () => string
            moveDownText: () => string
            dragHandleAriaText: () => string
        }
        rules: {
            itemAriaText: () => string
            operatorAriaText: () => string
            valueAriaText: () => string
            addText: () => string
            removeText: () => string
            moveUpAriaText: () => string
            moveDownAriaText: () => string
            dragHandleAriaText: () => string
            itemPlaceholderText: () => string
            operatorPlaceholderText: () => string
            valuePlaceholderText: () => string
        }
    }
    dropdowns: {
        responsiveSize: boolean
    }
    actions: {
        cancelText: () => string
        clearAllText: () => string
        closeText: () => string
        clearText: () => string
        deleteText: () => string
        removeText: () => string
        processingText: () => string
        goBackText: () => string
        tryAgainText: () => string
        copyText: () => string
        renameText: () => string
        moreOptionsText: () => string
        backToHomeText: () => string
    }
    common: {
        loadingText: () => string
        notDefinedText: () => string
        copiedText: () => string
        copyFailedText: () => string
        dropHereText: () => string
    }
    pagination: {
        resultTextMultiplePages: () => string
        resultTextSinglePage: () => string
        resultTextSingleItem: () => string
        previousPageText: () => string
        nextPageText: () => string
        pageText: () => string
        rowsText: () => string
    }
    gallery: {
        loadMoreText: () => string
    }
    lightbox: {
        dialogText: () => string
        openImageText: () => string
        fullscreenText: () => string
    }
    calendar: {
        previousMonthText: () => string
        nextMonthText: () => string
        previousYearText: () => string
        nextYearText: () => string
        openText: () => string
        doneText: () => string
        clearText: () => string
        placeholderText: () => string
        monthPlaceholderText: () => string
        weekPlaceholderText: () => string
        dateTimePlaceholderText: () => string
        weekText: () => string
        weekAbbreviationText: () => string
        todayText: () => string
        moreText: () => string
        dayText: () => string
        monthText: () => string
        yearText: () => string
        daySegmentText: () => string
        monthSegmentText: () => string
        yearSegmentText: () => string
        weekSegmentText: () => string
        agendaText: () => string
        viewText: () => string
        allDayText: () => string
        noEventsText: () => string
        editEventText: () => string
        deleteEventText: () => string
        previousText: () => string
        nextText: () => string
    }
    timePicker: {
        openText: () => string
        placeholderText: () => string
        hoursText: () => string
        minutesText: () => string
        secondsText: () => string
        periodText: () => string
        hoursSegmentText: () => string
        minutesSegmentText: () => string
        secondsSegmentText: () => string
        periodSegmentText: () => string
    }
    colorPicker: {
        placeholderText: () => string
        openText: () => string
        areaText: () => string
        hueText: () => string
        alphaText: () => string
        eyeDropperText: () => string
        formatText: () => string
        swatchesText: () => string
        addSwatchText: () => string
        hexText: () => string
        redText: () => string
        greenText: () => string
        blueText: () => string
        hueShortText: () => string
        saturationShortText: () => string
        lightnessShortText: () => string
        alphaShortText: () => string
    }
    slides: {
        previousText: () => string
        nextText: () => string
        goToSlideText: () => string
    }
    loaders: {
        errorTitleText: () => string
        errorDescriptionText: () => string
        retryLimitReachedText: () => string
        retryInText: () => string
    }
    tables: {
        toggleSortText: () => string
    }
    navigation: {
        responsiveSize: boolean
        openSidebarText: () => string
        closeSidebarText: () => string
        collapseSidebarText: () => string
        expandSidebarText: () => string
        openMobileMenuText: () => string
        breadcrumbText: () => string
        tableOfContentsText: () => string
    }
    cards: {
        selectText: () => string
        selectedText: () => string
        detailsText: () => string
    }
    notifications: {
        removeText: () => string
        emptyText: () => string
        loadingText: () => string
        titleText: () => string
        viewAllText: () => string
        markAllAsReadText: () => string
        allText: () => string
        unreadText: () => string
    }
    toast: {
        // `native` keeps vue3-toastify (default); `design-system` uses the built-in toast
        driver: ToastDriver
    }
    treeView: {
        responsiveSize: boolean
        loadErrorText: () => string
        labelText: () => string
    }
    accessibility: {
        toggleText: () => string
        toggleOptionsText: () => string
        optionsText: () => string
        selectStepText: () => string
        angleSliderText: () => string
        ratingText: () => string
        ratingValueText: () => string
        qrCodeText: () => string
        progressText: () => string
        navigationButtonText: () => string
        tabDecorationText: () => string
        avatarText: () => string
        spinnerText: () => string
        signaturePadText: () => string
        pinCodeText: () => string
        sliderText: () => string
        sliderThumbText: () => string
        sliderThumbIndexText: () => string
        ratingStarText: () => string
        ratingStarsText: () => string
    }
    buttons: {
        responsiveSize: boolean
        mobileSizeMap: Record<ButtonSize, ButtonSize>
    }
    spinner: {
        variant: SpinnerVariant
        useOpacity: boolean
    }
    glow: {
        card: GlowSettings
        modal: GlowSettings
        button: GlowSettings
        input: GlowSettings
        fileUpload: GlowSettings
    }
}
