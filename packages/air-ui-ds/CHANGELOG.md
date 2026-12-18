# Changelog

All notable changes to this package are documented in this file.

Historical releases were reconstructed from git history (GitHub repository) and npm publish dates.
Future releases will include detailed entries generated with Changesets.

## 1.41.0 - 2026-12-18

Release type: minor.
Commits found in range: 5.

### Added

1. add default minimum width to `DropdownMenu` ([3b8b9c5](https://github.com/imaginario27/air-ui/commit/3b8b9c5792850b65fd92b375676b337916360a85))

### Fixed

1. position `DropdownMenu` correctly inside iframes ([f78fa86](https://github.com/imaginario27/air-ui/commit/f78fa86f2d0900564e16ae1170c967f3009bf3a3))
2. use `ColorPickerField` for `InputField` type color ([22ac3f4](https://github.com/imaginario27/air-ui/commit/22ac3f43741ee28007e621fb8fd39bfb5c8c3335))
3. use `markerIcon` prop in subscription plan cards ([7fbe8ad](https://github.com/imaginario27/air-ui/commit/7fbe8ad575881b1de67f6f11631f1330635cbaff))

### Maintenance

1. bump @imaginario27/air-ui-ds to v1.41.0 ([c0e916e](https://github.com/imaginario27/air-ui/commit/c0e916e6e9f432c7d57d0293b310cd7a34c7e205))

- Package: @imaginario27/air-ui-ds.

## 1.40.0 - 2026-12-16

Release type: minor.
Commits found in range: 5.

### Added

1. add `ColorPicker` and `ColorPickerField` ([1450d87](https://github.com/imaginario27/air-ui/commit/1450d87d2783d474145ee714dfb671f98e56fc65))
2. improve `color` type of `InputField` ([612c2df](https://github.com/imaginario27/air-ui/commit/612c2dfd7f6093c35cace59283052dee87e0003e))

### Fixed

1. fix typecheck in `InputField` hex normalization ([809a048](https://github.com/imaginario27/air-ui/commit/809a0482f860be047df289c886dd9bc81f2e5e7a))

### Changed

1. format `ColorPickerField`, `ColorPicker` and `ColorPickerField` tests ([92648a4](https://github.com/imaginario27/air-ui/commit/92648a4c7e4847358c82f26c82375710ddecb6b6))

### Maintenance

1. bump @imaginario27/air-ui-ds to v1.40.0 ([76f3f71](https://github.com/imaginario27/air-ui/commit/76f3f7117a7558b34ce390873cda3fcd14059755))

- Package: @imaginario27/air-ui-ds.

## 1.39.0 - 2026-12-16

Release type: minor.
Commits found in range: 1.

### Maintenance

1. bump @imaginario27/air-ui-ds to v1.39.0 ([a472d87](https://github.com/imaginario27/air-ui/commit/a472d87a3f0939d8493700eb02969fd3b75b9393))

- Package: @imaginario27/air-ui-ds.

## 1.38.0 - 2026-12-15

Release type: minor.
Commits found in range: 29.

### Added

1. add `virtualized` prop to `DropdownSelect` and `DropdownCombobox` ([811aede](https://github.com/imaginario27/air-ui/commit/811aede0b8408e1235329242d0352a9b1a7f8aac))
2. add `isSheet` prop to `Drawer` ([f4735cc](https://github.com/imaginario27/air-ui/commit/f4735cc96c4eec1aa0b6553bf5b4e9784f196069))
3. add `Chip` and `ChipGroup` components ([1870259](https://github.com/imaginario27/air-ui/commit/18702591894e7d7c2eedc2dc6b3223df05f82dae))
4. add `Timeline` component ([e0b9338](https://github.com/imaginario27/air-ui/commit/e0b93387c482488e8e5e3058d4d4899962161905))
5. add `NumberField` component ([5e0da85](https://github.com/imaginario27/air-ui/commit/5e0da85e0b8221ee6076b946a1cd5f05fc8403e4))
6. add built-in `Toast` driver ([3f794a1](https://github.com/imaginario27/air-ui/commit/3f794a1d8e96c3ad250539a4f6dcb305fa3ca898))

### Fixed

1. use a relative import for `ToastContainer` in `vue3-toastify` plugin ([4209128](https://github.com/imaginario27/air-ui/commit/42091286db894f804c48e4165ba3474ecafd5e3f))

### Changed

1. wrap long class binding in `ToastItem` ([ba6d7dc](https://github.com/imaginario27/air-ui/commit/ba6d7dce1bbc9c650fade41a27590e97baf2335a))
2. wrap long class bindings ([e837c32](https://github.com/imaginario27/air-ui/commit/e837c320f3f6910044b3625ba5688b3579d4034d))

### Maintenance

1. bump @imaginario27/air-ui-ds to v1.38.0 ([893d4cb](https://github.com/imaginario27/air-ui/commit/893d4cbf6cc917ff29a4a47cda3dd1302952ef24))

- Package: @imaginario27/air-ui-ds.

## 1.37.0 - 2026-11-30

Release type: minor.
Commits found in range: 5.

### Added

1. add keyboard navigation to `DropdownMenu` and `DropdownSelect` ([6e78765](https://github.com/imaginario27/air-ui/commit/6e78765bf1898c8caec1bac00d96e16a494431bc))

### Fixed

1. go back to the last page in `ButtonPagination` when the total drops ([6dc73cd](https://github.com/imaginario27/air-ui/commit/6dc73cd4432a4b4ed6d1c25bda8499c80fba54f7))
2. create the form validation mode per form ([977b733](https://github.com/imaginario27/air-ui/commit/977b733dad62aaeaaa904a910880cd68467fc243))
3. pass `required` and `aria-required` to the `InputField` input ([2de5aa2](https://github.com/imaginario27/air-ui/commit/2de5aa2581dfd68c299f4f1af516c6bb08673461))
4. close only the top `ModalDialog` on Escape ([0e30c14](https://github.com/imaginario27/air-ui/commit/0e30c1491f3b83ecb9e664f253ba3caa9ce59158))

- Package: @imaginario27/air-ui-ds.

## 1.36.0 - 2026-11-27

Release type: minor.
Commits found in range: 2.

### Added

1. add `navMenuAlign` prop and group submenus in `CompactHeader` mobile menu ([ffac605](https://github.com/imaginario27/air-ui/commit/ffac605e041090ac5692e361c094a6770c6c8172))
2. add selectable `Spinner` variants with DS config defaults ([10dcb03](https://github.com/imaginario27/air-ui/commit/10dcb0332d78f82b89b46bb5608be101067984a8))

- Package: @imaginario27/air-ui-ds.

## 1.35.0 - 2026-11-25

Release type: minor.
Commits found in range: 3.

### Added

1. add `user-menu-activator` slot to `CompactHeader` ([a41d48f](https://github.com/imaginario27/air-ui/commit/a41d48fcee2c842bfa64d677a0571716197bddb5))
2. add `title-prefix` slot to `Collapsible` ([6451f8f](https://github.com/imaginario27/air-ui/commit/6451f8f8ea13f35dd895fb8780bb2951b5681d99))

### Fixed

1. size `DateTimeSegments` inputs from real glyph widths ([5c2f84c](https://github.com/imaginario27/air-ui/commit/5c2f84c9fc4772c5579c5da4d0965ae468c80d3e))

- Package: @imaginario27/air-ui-ds.

## 1.34.1 - 2026-11-23

Release type: patch.
Commits found in range: 1.

### Fixed

1. left-align title in horizontal `DangerModalDialog` and `InfoModalDialog` ([09ff90a](https://github.com/imaginario27/air-ui/commit/09ff90a243c7907364355398d546bb5482e313ee))

- Package: @imaginario27/air-ui-ds.

## 1.34.0 - 2026-11-22

Release type: minor.
Commits found in range: 2.

### Added

1. use `ariaLabel` as tooltip in `ActionIconButton` ([469235a](https://github.com/imaginario27/air-ui/commit/469235a2dd9c5de01c0f6c121ef554946847943b))

### Fixed

1. avoid `ModalTitle` overlapping the corner close button ([862091f](https://github.com/imaginario27/air-ui/commit/862091f1e852af9520177d20c20cea84f66baf87))

- Package: @imaginario27/air-ui-ds.

## 1.33.3 - 2026-11-19

Release type: patch.
Commits found in range: 1.

### Fixed

1. replace missing image PNG with Tailwind `MissingImage` component ([4dc85a1](https://github.com/imaginario27/air-ui/commit/4dc85a1244c473ca57ced3828985aa7db82a8894))

- Package: @imaginario27/air-ui-ds.

## 1.33.2 - 2026-11-08

Release type: patch.
Commits found in range: 1.

### Fixed

1. keep move up/down buttons on one row on mobile in `RepeaterField` ([91915bc](https://github.com/imaginario27/air-ui/commit/91915bc5fc2b0965ea108bc5571a904906d4769d))

- Package: @imaginario27/air-ui-ds.

## 1.33.1 - 2026-11-01

Release type: patch.
Commits found in range: 2.

### Fixed

1. scale horizontal padding of toggle buttons with `responsiveSize` ([1e3a3f4](https://github.com/imaginario27/air-ui/commit/1e3a3f404b4523ecc7c338a4dd82bf7b185ac93a))

### Changed

1. pin the date in `Calendar` and `DatePickerField` tests ([fbfeea3](https://github.com/imaginario27/air-ui/commit/fbfeea3e737925d727116e8396714075da48843d))

- Package: @imaginario27/air-ui-ds.

## 1.33.0 - 2026-11-01

Release type: minor.
Commits found in range: 1.

### Added

1. add `responsiveSize` to toggle buttons and stack `NotificationsPopover` footer on mobile ([618fb18](https://github.com/imaginario27/air-ui/commit/618fb18e031f12c701b060f4c91c359d243ea4f4))

- Package: @imaginario27/air-ui-ds.

## 1.32.2 - 2026-10-30

Release type: patch.
Commits found in range: 1.

### Fixed

1. prevent `closest` error in `DropdownMenu` outside click ([f055c04](https://github.com/imaginario27/air-ui/commit/f055c047e885315882dbbe8a1c20a0027b2d1a36))

- Package: @imaginario27/air-ui-ds.

## 1.32.1 - 2026-10-29

Release type: patch.
Commits found in range: 1.

### Fixed

1. add `size` and `responsiveSize` props to `TagsField` ([3f0b672](https://github.com/imaginario27/air-ui/commit/3f0b67282d2087da8426605a42aa5e3bd5573875))

- Package: @imaginario27/air-ui-ds.

## 1.32.0 - 2026-10-29

Release type: minor.
Commits found in range: 6.

### Added

1. make responsive sizes opt-in with `responsiveSize` ([4084033](https://github.com/imaginario27/air-ui/commit/408403344f04a997277d4278eea56cacee1eebb1))
2. make compact sidebar menu items taller below the `lg` breakpoint ([8fffeb6](https://github.com/imaginario27/air-ui/commit/8fffeb628e3b2b78787bbd12b3bdbc68fecaf292))
3. make `TreeView` rows taller below the `lg` breakpoint ([bfc2220](https://github.com/imaginario27/air-ui/commit/bfc2220073d4e37027e0114b997c4df17c6be884))

### Fixed

1. keep config files out of the Nuxt 4.6 client dependency scan ([b8521b2](https://github.com/imaginario27/air-ui/commit/b8521b2c233fd37789996bd58ff5d0a2213240eb))
2. always use the md size on the `RowsPerPage` select ([9c75837](https://github.com/imaginario27/air-ui/commit/9c7583706e7a3faffcb17cfd93eb5c379e466d8c))
3. respect `showRowsPerPage` in mobile `ButtonPagination` rows selector ([331a9d1](https://github.com/imaginario27/air-ui/commit/331a9d1d3f98800fc923161e7c6906edb59eaf9d))

- Package: @imaginario27/air-ui-ds.

## 1.31.0 - 2026-10-29

Release type: minor.
Commits found in range: 2.

### Added

1. add section title props to `NavSidebar` ([196366d](https://github.com/imaginario27/air-ui/commit/196366d7cf376a42170afe086985bdbc2172fc75))
2. add style options to `NavSidebarMenuSectionTitle` and section title items ([1cc57b3](https://github.com/imaginario27/air-ui/commit/1cc57b39847672a48fad02ba982b28b27d5038ea))

- Package: @imaginario27/air-ui-ds.

## 1.30.0 - 2026-10-29

Release type: minor.
Commits found in range: 7.

### Added

1. add `responsiveSize` to `ActionButton` and `ActionIconButton` ([103b1f5](https://github.com/imaginario27/air-ui/commit/103b1f5e09b71442d94c863a7b829ddf8795bdf3))
2. add `DateTimeSegments` to type dates and times in segments ([466c1e3](https://github.com/imaginario27/air-ui/commit/466c1e37cb702f2383000854298bd138dc9a3f3b))
3. add `action` slot to `EmptyState` ([379b716](https://github.com/imaginario27/air-ui/commit/379b7169f6905bc5711158d4780aad40b077c4bb))
4. use `LG` form fields on mobile and add `header-quick-actions` slot ([382b477](https://github.com/imaginario27/air-ui/commit/382b47792b665ca153bb522358ba10c4869dd56c))

### Fixed

1. replace the missing `text-md` class with `text-base` ([18520a1](https://github.com/imaginario27/air-ui/commit/18520a1e55ccaa53b1b767bcb463549ff308c994))
2. center the toggle icon of `DropdownCombobox` ([c02d647](https://github.com/imaginario27/air-ui/commit/c02d647aeb32e13b4acd42266f796884ab8f45e2))

### Maintenance

1. update `nuxt` to 4.6.3 and `happy-dom` to 21.0.4 ([c2e421a](https://github.com/imaginario27/air-ui/commit/c2e421a72e5d1157c1e51613ef42e5d83f9ca1de))

- Package: @imaginario27/air-ui-ds.

## 1.29.1 - 2026-10-21

Release type: patch.
Commits found in range: 1.

### Fixed

1. keep `Card` shadow in the theme where the glow is not shown ([0b38275](https://github.com/imaginario27/air-ui/commit/0b382752bc646c63e3e306456ff31178989380b5))

- Package: @imaginario27/air-ui-ds.

## 1.29.0 - 2026-10-20

Release type: minor.
Commits found in range: 2.

### Added

1. add configurable texts and `aria-labels` to `useDSConfig` ([1aa700a](https://github.com/imaginario27/air-ui/commit/1aa700a52be678a1b351c38f753e2b9692d9ec73))

### Fixed

1. show focus ring only on keyboard focus in action buttons ([cb2e330](https://github.com/imaginario27/air-ui/commit/cb2e33098e2b0244ebc5d32f58b1dfea4ad2ac48))

- Package: @imaginario27/air-ui-ds.

## 1.28.0 - 2026-10-20

Release type: minor.
Commits found in range: 2.

### Added

1. add `readonly` prop to form fields ([21c095b](https://github.com/imaginario27/air-ui/commit/21c095b8f66461c5b0c7682fa42bc2b555149207))

### Fixed

1. center compact `Alert` row vertically ([06d8d06](https://github.com/imaginario27/air-ui/commit/06d8d06c6b410466d012701fb56b60e5f2793e7f))

- Package: @imaginario27/air-ui-ds.

## 1.27.0 - 2026-10-20

Release type: minor.
Commits found in range: 2.

### Added

1. add `ULTRA_COMPACT` style to `SidebarNavMenuItemStyleType` ([7ee5668](https://github.com/imaginario27/air-ui/commit/7ee5668fad5fa797c3d52c78a84a4045dfac6647))

### Fixed

1. run action button `callback` in `Alert` and improve responsive layout ([7377fca](https://github.com/imaginario27/air-ui/commit/7377fca408a3f678f346a8eba277bebf28aa7871))

- Package: @imaginario27/air-ui-ds.

## 1.26.1 - 2026-10-19

Release type: patch.
Commits found in range: 1.

### Added

1. add glow props and `glow.modal` config to modal dialogs ([e5d9204](https://github.com/imaginario27/air-ui/commit/e5d9204bd4c9905232eaaa95e3b0071e17e29af1))

- Package: @imaginario27/air-ui-ds.

## 1.26.0 - 2026-10-16

Release type: minor.
Commits found in range: 2.

### Added

1. default form field glow to inner on focus and add `fileUpload` glow group ([42732f0](https://github.com/imaginario27/air-ui/commit/42732f0f46b0260216cde25a707ac2f44a6ac53b))
2. add glow type, opacity, size and DS config to glow components ([23d5951](https://github.com/imaginario27/air-ui/commit/23d59517a37aea4c682d5b948e665f7cc0992c6a))

- Package: @imaginario27/air-ui-ds.

## 1.25.0 - 2026-10-16

Release type: minor.
Commits found in range: 8.

### Added

1. add `background-field` token for form fields on any surface ([0fd2e32](https://github.com/imaginario27/air-ui/commit/0fd2e32ab3b4aa62dc25a19ae2233986ae434506))
2. add glow to `ActionButton` and `ActionIconButton` ([f135e5b](https://github.com/imaginario27/air-ui/commit/f135e5bf8f826b4cda096c675f4faace2d7f062e))

### Fixed

1. match native and `ScrollArea` scrollbars to the theme in dark mode ([9e09d3c](https://github.com/imaginario27/air-ui/commit/9e09d3c76380af9231d280e70f31e93f7cec6653))
2. apply saved theme before first paint to avoid dark mode flash ([a87ed51](https://github.com/imaginario27/air-ui/commit/a87ed5166c294fc15a59895f45cc7021cc0abfcc))

### Changed

1. reformat conditional background classes ([c1795a5](https://github.com/imaginario27/air-ui/commit/c1795a5a53800ff04cf7c68bf4790f3fb6779509))
2. mark container layers with `data-surface` instead of classes ([e2c6b9e](https://github.com/imaginario27/air-ui/commit/e2c6b9e814638b498b8e9b2d3cd3180237f368b0))
3. rename `GlowType` to `GlowColorMode` ([2860e4f](https://github.com/imaginario27/air-ui/commit/2860e4ff5df8973ce63bc405e38eaa67b441d932))

### Maintenance

1. update dependencies ([4e3010e](https://github.com/imaginario27/air-ui/commit/4e3010e3d05aca2ba29648d9aba98d825c7078ed))

- Package: @imaginario27/air-ui-ds.

## 1.24.1 - 2026-10-14

Release type: patch.
Commits found in range: 1.

### Fixed

1. make `modelValue` optional in `CalendarProps` ([5c1edf9](https://github.com/imaginario27/air-ui/commit/5c1edf9a1082c03c4d253a88282015f0c3a2bad6))

- Package: @imaginario27/air-ui-ds.

## 1.24.0 - 2026-10-13

Release type: minor.
Commits found in range: 4.

### Added

1. add edit button to the event popover of `FullCalendar` ([9497ca3](https://github.com/imaginario27/air-ui/commit/9497ca31ba78206c13090bcc43f705b10dfc74e5))
2. add done and clear buttons to `DatePickerField` ([eb4aec0](https://github.com/imaginario27/air-ui/commit/eb4aec0f483f9036149ea4ff715d3d4b1127dc78))
3. add event popover, add and delete to `FullCalendar` ([42d64f8](https://github.com/imaginario27/air-ui/commit/42d64f837d4d16d4baaf12a8d81eac7c4c24a37c))

### Fixed

1. improve form field contrast inside `ModalDialog` in dark mode ([ffacbc1](https://github.com/imaginario27/air-ui/commit/ffacbc13d6d878f4a1fe6c41d1e59e6c8d6a5921))

- Package: @imaginario27/air-ui-ds.

## 1.23.0 - 2026-10-12

Release type: minor.
Commits found in range: 10.

### Added

1. add day, week, year and agenda views to `FullCalendar` ([e0a3577](https://github.com/imaginario27/air-ui/commit/e0a3577a2fbab86a0018d9850f8b3fef8b441b0a))
2. add `headingTag`, `+N more` popover, `meta` and `getEventColor` to `FullCalendar` ([2de061a](https://github.com/imaginario27/air-ui/commit/2de061a7617927a6f473c3e542df19b4eefcb7a6))
3. add `FullCalendar` month view and use active color for selected day ([fdeeb57](https://github.com/imaginario27/air-ui/commit/fdeeb57a654f47bb21ef583559e0338067a564d5))
4. add `autoFlip` to dropdown and picker fields ([9671126](https://github.com/imaginario27/air-ui/commit/96711264f6ba3d0765df9765f7bca4383e61b9ab))
5. add `unit`, markers and day popover to `Calendar` ([b2cc4c6](https://github.com/imaginario27/air-ui/commit/b2cc4c656b4ddc4c9c5073f27aef9dd8812408b2))
6. add `TimePicker` and `TimePickerField` and extend date types ([23a95a5](https://github.com/imaginario27/air-ui/commit/23a95a5400a43b37000708f8bf1ea3e07529c6a7))
7. add `Calendar` and `DatePickerField` components ([cdeb554](https://github.com/imaginario27/air-ui/commit/cdeb5547feaa1d12c74f3b665b6d073a38db6a0c))
8. add `ComboboxField` and share `Easing` across sliders ([eb77145](https://github.com/imaginario27/air-ui/commit/eb77145ebd5bf30775160c9db72b012eb75c6a89))
9. add `Carousel` component ([2e0f1a6](https://github.com/imaginario27/air-ui/commit/2e0f1a63938a0526c642bf42d36320f673c9fb1e))

### Changed

1. format codebase with prettier ([6516dfc](https://github.com/imaginario27/air-ui/commit/6516dfc831961c291b25a79be9ad219cf6284bb3))

- Package: @imaginario27/air-ui-ds.

## 1.22.2 - 2026-10-11

Release type: patch.
Commits found in range: 1.

### Fixed

1. prevent dark theme flash on client-side navigation ([8a2e62d](https://github.com/imaginario27/air-ui/commit/8a2e62d08eed65ea034f3490bdffcf4c65c29546))

- Package: @imaginario27/air-ui-ds.

## 1.22.1 - 2026-10-11

Release type: patch.
Commits found in range: 13.

### Added

1. highlight design system names in release history ([147171b](https://github.com/imaginario27/air-ui/commit/147171b4940605cade39e38921648198a12b5951))
2. import `defaults.css` in generated theme ([b54d2c3](https://github.com/imaginario27/air-ui/commit/b54d2c3f92799d1373d317109755e0d5082b6a5a))
3. describe empty releases by comparing published packages ([bbb024e](https://github.com/imaginario27/air-ui/commit/bbb024e6e8a44d90d30ac076c72c5539af763974))

### Fixed

1. make `useDarkMode` hydration-safe ([9940764](https://github.com/imaginario27/air-ui/commit/9940764700f62634066b168b964066942a52003f))
2. remove invalid nested buttons and header rows that break SSR hydration ([843d3c8](https://github.com/imaginario27/air-ui/commit/843d3c8a3b1b998bf98afc2333b3a33f27d6e82e))
3. guard browser-only code in `Lightbox`, `Loading` and `ModalDialog` for SSR ([36918bf](https://github.com/imaginario27/air-ui/commit/36918bf6f3d5fbd1eada2e52c68f650e32c54485))
4. hide pagination ellipsis from assistive tech ([406160e](https://github.com/imaginario27/air-ui/commit/406160ebc2c5f46d1f29ce0cc96e7d4a6c13e27e))
5. improve release history for empty and wrapped entries ([a16f3ed](https://github.com/imaginario27/air-ui/commit/a16f3ed59234d169b8b65769036002ad72c998a2))

### Changed

1. use arrow functions in scripts ([471ce86](https://github.com/imaginario27/air-ui/commit/471ce864b2f7a71cd1d84d591d9978dd75b1be85))

### Maintenance

1. convert `pointsToPath` to an arrow function ([7a90c28](https://github.com/imaginario27/air-ui/commit/7a90c28d783a3c63bd6fcb0c4abd8d658668f8ce))

- Package: @imaginario27/air-ui-ds.

## 1.22.0 - 2026-10-10

Release type: minor.
Commits found in range: 13.

### Added

1. add `Image`, `Gallery` and `Lightbox` components ([72c5539](https://github.com/imaginario27/air-ui/commit/72c5539f13bced86e1f328e7796af03779893623))
2. add `SignaturePad` and `SignatureField` components ([00e0a79](https://github.com/imaginario27/air-ui/commit/00e0a790339b3c88e7aea230bca8836fc2bce203))
3. add `Marquee` component ([60704bd](https://github.com/imaginario27/air-ui/commit/60704bd85937018e9836fd49dfb5c292c5d7da28))
4. add `TreeView` double click event and rename on click ([60350a0](https://github.com/imaginario27/air-ui/commit/60350a05eb61aad21c047e5531a89801327232fc))
5. split `TreeView` logic into composables and add sorting ([a7e6e60](https://github.com/imaginario27/air-ui/commit/a7e6e604cd58892130b4be591d3e17dad9062e13))
6. improve `TreeView` selection, performance and features ([3e1116b](https://github.com/imaginario27/air-ui/commit/3e1116bf7e1ad3702e40e27603ab790e35661843))
7. add `TreeView` component ([bb4fba6](https://github.com/imaginario27/air-ui/commit/bb4fba659b75c8d97c3ebcb0597c19c2a2ba233c))
8. add `ProgressCircle` component ([76d9fd5](https://github.com/imaginario27/air-ui/commit/76d9fd5e4c359ee17c54858e168c277084cf8d08))
9. add `isRounded` prop to `AngleSlider` ([bcdffd9](https://github.com/imaginario27/air-ui/commit/bcdffd9c8a9eedf2e838cd3c9ef62a6bc5f45ccb))

### Fixed

1. type `ActionButton` label offset map ([704fda5](https://github.com/imaginario27/air-ui/commit/704fda5a9c46d1ff85d6575d3491bff012da6cab))

- Package: @imaginario27/air-ui-ds.

## 1.21.0 - 2026-10-06

Release type: minor.
Commits found in range: 2.

### Added

1. add step switch item types to dropdown menus ([766ec75](https://github.com/imaginario27/air-ui/commit/766ec7588c7ccaefe37ee5654791aad08e359722))
2. add `StepSwitch` and `StepSwitchField` components ([85cb618](https://github.com/imaginario27/air-ui/commit/85cb61815f4d63639b33a32dc098cd16e2b2d137))

- Package: @imaginario27/air-ui-ds.

## 1.20.4 - 2026-10-06

Release type: patch.
Commits found in range: 1.

### Fixed

1. emit `update:modelValue` when clearing multiple select ([da81402](https://github.com/imaginario27/air-ui/commit/da814021096574a614d93ae57d40a7b164bad2d9))

- Package: @imaginario27/air-ui-ds.

## 1.20.3 - 2026-10-02

Release type: patch.
Commits found in range: 1.

### Added

1. add option divider and full-row click to checkbox/radio fields ([d004986](https://github.com/imaginario27/air-ui/commit/d004986472d7973e2fd2f6641783e55396aa83bc))

- Package: @imaginario27/air-ui-ds.

## 1.20.2 - 2026-10-01

Release type: patch.
Commits found in range: 1.

### Added

1. add size prop to `ToggleButtonGroup` and toggle field ([2e04708](https://github.com/imaginario27/air-ui/commit/2e04708010e205aa282b7b4880ffb2a80c68eb77))

- Package: @imaginario27/air-ui-ds.

## 1.20.1 - 2026-09-30

Release type: patch.
Commits found in range: 2.

### Fixed

1. flip sidebar more-actions dropdown to avoid viewport overflow ([1ca2ec4](https://github.com/imaginario27/air-ui/commit/1ca2ec44ae9af5440b82d00576af62339145cdb0))
2. revert active `NavSidebar` item to neutral-hover styling ([3acc90f](https://github.com/imaginario27/air-ui/commit/3acc90fe71b4bae5679d7d37e2bbfea188902778))

- Package: @imaginario27/air-ui-ds.

## 1.20.0 - 2026-09-29

Release type: minor.
Commits found in range: 1.

### Added

1. add truncation, marquee and more-actions support to `NavSidebar` ([c73e1ec](https://github.com/imaginario27/air-ui/commit/c73e1eccd98f92fdf7d09512cf04dda4a98f6ff6))

- Package: @imaginario27/air-ui-ds.

## 1.19.0 - 2026-09-29

Release type: minor.
Commits found in range: 7.

### Added

1. extend `useDSConfig` to cover more component text ([8bd9079](https://github.com/imaginario27/air-ui/commit/8bd90790db9a1cd64814db0c1ae644bd889d6cd1))
2. add sidebar-menu slot to `NavSidebar` ([a25aeaf](https://github.com/imaginario27/air-ui/commit/a25aeaf2fcc60491ab0bb264f94f9d1e8627a5ad))
3. add configurable optional-label hint and fix dropdown teleport clipping ([eef6e96](https://github.com/imaginario27/air-ui/commit/eef6e96cd90b3c5f03db161e820de3d521e876fd))

### Fixed

1. render `Alert` description as plain text instead of v-html ([ae7693c](https://github.com/imaginario27/air-ui/commit/ae7693c890fb4221083809ae6da6b41df3b74389))
2. replace v-html label rendering with a label slot in form fields ([a3731a4](https://github.com/imaginario27/air-ui/commit/a3731a420a42d8d15c41e73b8b3cb7c56e6d027f))

### Changed

1. fix `NavSidebar` scrollY stub for happy-dom upgrade ([1adf956](https://github.com/imaginario27/air-ui/commit/1adf956be6cee5b37bf5db598e39846c0193559e))

### Maintenance

1. update dependencies across all workspaces ([cbfaa0c](https://github.com/imaginario27/air-ui/commit/cbfaa0c2a907c4950b93290d0653f3016a4295a5))

- Package: @imaginario27/air-ui-ds.

## 1.18.3 - 2026-09-23

Release type: patch.
Commits found in range: 3.

### Added

1. add icon variants for dropdown checkbox, switch, and check types ([1065080](https://github.com/imaginario27/air-ui/commit/1065080b9d86bdcd0c58dbe961d7d6a64f81d3d9))
2. add `noWrap` prop to `TableHeaderCell` ([849a46e](https://github.com/imaginario27/air-ui/commit/849a46eb7b6bcd61a2e43d360b03b574661f1817))

### Fixed

1. focus first focusable slot content in `ModalDialog`, not the close button ([cc726c5](https://github.com/imaginario27/air-ui/commit/cc726c563b404688e4f87a56fbf73788d345eff0))

- Package: @imaginario27/air-ui-ds.

## 1.18.2 - 2026-09-21

Release type: patch.
Commits found in range: 1.

### Added

1. add `titleClass` and `buttonSize` props to `Collapsible` ([8c76a69](https://github.com/imaginario27/air-ui/commit/8c76a69938edc3ca46a8c560d28e0791e52f4ef3))

- Package: @imaginario27/air-ui-ds.

## 1.18.1 - 2026-09-18

Release type: patch.
Commits found in range: 2.

### Added

1. add check type to `DropdownMenuItem` ([0e834c3](https://github.com/imaginario27/air-ui/commit/0e834c3253f1b2e968668db1049b3eb2e44ccc98))

### Fixed

1. support check type in `DropdownMenuContextItem` and `DropdownMenu` ([ef6925a](https://github.com/imaginario27/air-ui/commit/ef6925adca8b627e3a6b0d5797f393cf88ee5bfe))

- Package: @imaginario27/air-ui-ds.

## 1.18.0 - 2026-09-17

Release type: minor.
Commits found in range: 5.

### Added

1. support checkbox and switch items in dropdown menu ([1731244](https://github.com/imaginario27/air-ui/commit/1731244b0bbab760dec6aae255440fefd2a87d80))
2. add tri-state checkbox and switch components ([8bc99bd](https://github.com/imaginario27/air-ui/commit/8bc99bd4730ee247c247c2f1bc335c43475d50f4))

### Fixed

1. fix badge stack overrides, group field sizing, and layout components ([ad91d0b](https://github.com/imaginario27/air-ui/commit/ad91d0bce352a9649bdb99976f0f2f9d55cfbd34))

### Changed

1. update switch test imports to new subfolder path ([2cf9bd9](https://github.com/imaginario27/air-ui/commit/2cf9bd9ec019d79f6a75b117d2ea479fc1506a58))
2. move switch field components into switch/ subfolder ([4392a0c](https://github.com/imaginario27/air-ui/commit/4392a0c53d2df7f22327f8c4d453e0f666c438b9))

- Package: @imaginario27/air-ui-ds.

## 1.17.6 - 2026-09-01

Release type: patch.
Commits found in range: 1.

### Added

1. add divider items and `detectActive` opt-out to `NavSidebar` ([3b5b894](https://github.com/imaginario27/air-ui/commit/3b5b8942ef8a354793e64ab7b7ae6a1fd6e3712c))

- Package: @imaginario27/air-ui-ds.

## 1.17.5 - 2026-09-01

Release type: patch.
Commits found in range: 1.

### Changed

1. rename NotificationItem interface to `AppNotificationItem` ([514b46b](https://github.com/imaginario27/air-ui/commit/514b46bf7a108f741f9be00b7278ebce7ff613e9))

- Package: @imaginario27/air-ui-ds.

## 1.17.4 - 2026-08-09

Release type: patch.
Commits found in range: 1.

### Fixed

1. close dropdown menus on child item click in `CompactHeader` ([d908fe7](https://github.com/imaginario27/air-ui/commit/d908fe7c468fef5d5d776607aad35ffe20bcd56b))

- Package: @imaginario27/air-ui-ds.

## 1.17.3 - 2026-08-09

Release type: patch.
Commits found in range: 1.

### Fixed

1. honor `setAutoTitle` in `CompactHeader` ([eb79a35](https://github.com/imaginario27/air-ui/commit/eb79a3594e3a60458f2351af79b483e5e225ea5e))

- Package: @imaginario27/air-ui-ds.

## 1.17.2 - 2026-07-21

Release type: patch.
Commits found in range: 1.

### Added

1. add `Alert` description slot, action button gating, and `MetricCard` slots ([c8384f1](https://github.com/imaginario27/air-ui/commit/c8384f1ab4e8e7664c60727bd48b27aecf4eec14))

- Package: @imaginario27/air-ui-ds.

## 1.17.1 - 2026-07-14

Release type: patch.
Commits found in range: 1.

### Fixed

1. support dragging items into the last position in `RepeaterField` and `RulesField` ([f956083](https://github.com/imaginario27/air-ui/commit/f9560831c4df10e8d9a2278792d9327d1ee07f97))

- Package: @imaginario27/air-ui-ds.

## 1.17.0 - 2026-07-14

Release type: minor.
Commits found in range: 2.

### Added

1. expand `RepeaterField` into a full-featured form field ([0380511](https://github.com/imaginario27/air-ui/commit/038051135acd113e040f3183db7cc542e2e00bf9))
2. add row reordering to `RulesField` via new `DragPlaceholder` ([a966db6](https://github.com/imaginario27/air-ui/commit/a966db6c30346d5912bc1fa037a20239c07c6af9))

- Package: @imaginario27/air-ui-ds.

## 1.16.0 - 2026-07-07

Release type: minor.
Commits found in range: 1.

### Added

1. extract standalone `Switch` component and polish interaction transitions ([4c28c2d](https://github.com/imaginario27/air-ui/commit/4c28c2d34dc07f299f100e3badc491d67ebf8ca4))

- Package: @imaginario27/air-ui-ds.

## 1.15.3 - 2026-07-03

Release type: patch.
Commits found in range: 1.

### Fixed

1. add accessible `aria-labels` to pagination buttons ([58b1770](https://github.com/imaginario27/air-ui/commit/58b1770522a70786df5a02e7ad32ed8646b363a9))

- Package: @imaginario27/air-ui-ds.

## 1.15.2 - 2026-07-02

Release type: patch.
Commits found in range: 1.

### Fixed

1. close notifications popover on view-all and item click ([9c1c041](https://github.com/imaginario27/air-ui/commit/9c1c04193f63767785504892dc2e19c2efec07e2))

- Package: @imaginario27/air-ui-ds.

## 1.15.1 - 2026-07-01

Release type: patch.
Commits found in range: 1.

### Added

1. pass unit prop verbatim and add limit prop to `NotificationsPopover` ([3fe78ba](https://github.com/imaginario27/air-ui/commit/3fe78ba2f4b2d42a16205e08b9669bddc2eabdeb))

- Package: @imaginario27/air-ui-ds.

## 1.15.0 - 2026-06-30

Release type: minor.
Commits found in range: 1.

### Added

1. add `NotificationsPopover`; enhance `MetricCard`, `ContainedIcon`, `SectionTitle`, and `Popover` ([352e809](https://github.com/imaginario27/air-ui/commit/352e809a77a63b6ef70d3877ad5d8c4b20a4e65e))

- Package: @imaginario27/air-ui-ds.

## 1.14.2 - 2026-06-23

Release type: patch.
Commits found in range: 1.

### Added

1. add `zIndex` prop to `CompactHeader` and `NavMenu` ([5bed1f1](https://github.com/imaginario27/air-ui/commit/5bed1f16e9315eed16ed042020416c9a1a528762))

- Package: @imaginario27/air-ui-ds.

## 1.14.1 - 2026-06-22

Release type: patch.
Commits found in range: 1.

### Added

1. add transparent, `isSticky`, and grid layout props ([f730d67](https://github.com/imaginario27/air-ui/commit/f730d67ad16ecbf8610946a88728529f71a41c0a))

- Package: @imaginario27/air-ui-ds.

## 1.14.0 - 2026-06-16

Release type: minor.
Commits found in range: 1.

### Added

1. add `CheckboxGroupField` and refactor checkbox components ([da239fc](https://github.com/imaginario27/air-ui/commit/da239fcfb515038233a56089fcee4924081826f5))

- Package: @imaginario27/air-ui-ds.

## 1.13.13 - 2026-06-16

Release type: patch.
Commits found in range: 1.

### Added

1. add `HelpText` component and `helpTextPosition` prop to field components ([9ad36a5](https://github.com/imaginario27/air-ui/commit/9ad36a5a283884fbfcbfd4227384c0082928e7dc))

- Package: @imaginario27/air-ui-ds.

## 1.13.12 - 2026-06-15

Release type: patch.
Commits found in range: 2.

### Added

1. propagate `aria-label` props to compound components ([3bd194a](https://github.com/imaginario27/air-ui/commit/3bd194ad760ebdf2da5e5c833752c4b06eced913))
2. add customizable `aria-label` props for i18n support ([3b432b0](https://github.com/imaginario27/air-ui/commit/3b432b07690fa63933bdd866aaf3e834a900dd11))

- Package: @imaginario27/air-ui-ds.

## 1.13.11 - 2026-06-11

Release type: patch.
Commits found in range: 1.

### Added

1. propagate `aria-label` props to compound components ([c1b13e6](https://github.com/imaginario27/air-ui/commit/c1b13e619a8285ee1c7fc564b4c1b4286d2bc937))

- Package: @imaginario27/air-ui-ds.

## 1.13.10 - 2026-06-11

Release type: patch.
Commits found in range: 2.

### Added

1. add customizable `aria-label` props for i18n support ([faed17c](https://github.com/imaginario27/air-ui/commit/faed17c29dff732de56d798e7914215cf514fe6a))

### Maintenance

1. update ds package version fix (#119) ([223e918](https://github.com/imaginario27/air-ui/commit/223e918d6d22808adb8377fbca6b49a5d0371a27) (PR [#119](https://github.com/imaginario27/air-ui/pull/119)))

- Package: @imaginario27/air-ui-ds.

## 1.13.9 - 2026-06-09

Release type: patch.
Commits found in range: 2.

### Added

1. make `Heading` `headingTag` prop required with `HeadingTag` type ([82248a2](https://github.com/imaginario27/air-ui/commit/82248a2043ca30916adac5154e8c3743d8a2fe2b))
2. improve accessibility across ds components and docs (#115) ([f5b5278](https://github.com/imaginario27/air-ui/commit/f5b5278a7bba94fec6fbb4345baa45576eb6f867) (PR [#115](https://github.com/imaginario27/air-ui/pull/115)))

- Package: @imaginario27/air-ui-ds.

## 1.13.8 - 2026-06-03

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: ButtonField, Checkbox, CheckboxField, DataField, DropdownSelect, FileUploadField, InputField, OptionButtonGroup, OptionButtonsGroupField, PinField and 16 more

- Package: @imaginario27/air-ui-ds.

## 1.13.7 - 2026-06-03

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: InputField, NavSidebar

- Package: @imaginario27/air-ui-ds.

## 1.13.6 - 2026-06-03

Release type: patch.
Commits found in range: 1.

### Added

1. add accessibility attributes and fix typescript errors (#114) ([0b7bedb](https://github.com/imaginario27/air-ui/commit/0b7bedb6f9ae921a3422f8a0cbca471faadd7d42) (PR [#114](https://github.com/imaginario27/air-ui/pull/114)))

- Package: @imaginario27/air-ui-ds.

## 1.13.5 - 2026-06-03

Release type: patch.
Commits found in range: 1.

### Added

1. make `MetricCard` description optional and rewrite README (#113) ([fe0e88a](https://github.com/imaginario27/air-ui/commit/fe0e88a59be6171a15d1bf7cb894f12319c3fd23) (PR [#113](https://github.com/imaginario27/air-ui/pull/113)))

- Package: @imaginario27/air-ui-ds.

## 1.13.4 - 2026-05-26

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: MetricCard

- Package: @imaginario27/air-ui-ds.

## 1.13.3 - 2026-05-21

Release type: patch.
Commits found in range: 1.

### Added

1. merge `InteractiveRating` into `Rating` and add disabled option to `DropdownSelect` ([15a4b1c](https://github.com/imaginario27/air-ui/commit/15a4b1c8bdec9f54d5e733c0ab834aba40a1c50b))

- Package: @imaginario27/air-ui-ds.

## 1.13.2 - 2026-05-20

Release type: patch.
Commits found in range: 1.

### Maintenance

1. update package dependencies ([ea35b85](https://github.com/imaginario27/air-ui/commit/ea35b85045cab6d160a4914f5f762844e4ae673d))

- Package: @imaginario27/air-ui-ds.

## 1.13.1 - 2026-05-19

Release type: patch.
Commits found in range: 1.

### Added

1. make mobile breakpoint behavior configurable ([8cd4eb6](https://github.com/imaginario27/air-ui/commit/8cd4eb6047046ba64f96177f284e0ee2db910cc3))

- Package: @imaginario27/air-ui-ds.

## 1.13.0 - 2026-04-22

Release type: minor.
Commits found in range: 1.

### Added

1. update `MetricCard` with new props ([4841cb3](https://github.com/imaginario27/air-ui/commit/4841cb3e6c0a8385825ff91f505b9e5ca732ca44))

- Package: @imaginario27/air-ui-ds.

## 1.12.2 - 2026-04-22

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix focus ring in form fields and icon span rendering when icon is not set ([4b0d548](https://github.com/imaginario27/air-ui/commit/4b0d5484271d25db6902eb1888a532291830fa4d))

- Package: @imaginario27/air-ui-ds.

## 1.12.1 - 2026-04-16

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix `NavSidebar` menu items gap ([4a9cee9](https://github.com/imaginario27/air-ui/commit/4a9cee9bdede4bb3bbb1f8fc9c528bf932f62976))

- Package: @imaginario27/air-ui-ds.

## 1.12.0 - 2026-04-16

Release type: minor.
Commits found in range: 1.

### Added

1. add `ContextMenu` and `Kbd` components ([9d4acce](https://github.com/imaginario27/air-ui/commit/9d4acce4d33fefec3eeab657bebfe5a5e4ff41ea))

- Package: @imaginario27/air-ui-ds.

## 1.11.0 - 2026-04-15

Release type: minor.
Commits found in range: 1.

### Added

1. add nested dropdown menus, sidebar menu items and section titles ([2c49dbf](https://github.com/imaginario27/air-ui/commit/2c49dbf1fae116b377dea988f80a3fdf28ef4c4f))

- Package: @imaginario27/air-ui-ds.

## 1.10.2 - 2026-04-14

Release type: patch.
Commits found in range: 3.

### Fixed

1. fix typecheck errors in selects ([eee12f8](https://github.com/imaginario27/air-ui/commit/eee12f87045fcb12556f3f38e80f87e5078a0d5c))
2. remove duplicated imports ([a277959](https://github.com/imaginario27/air-ui/commit/a2779590034a360e1685193455e978391870a69f))
3. fix duplicated imports ([5a324a3](https://github.com/imaginario27/air-ui/commit/5a324a3ea43ae5fdf794e345b54c57207860efbd))

- Package: @imaginario27/air-ui-ds.

## 1.10.1 - 2026-04-09

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix TypeScript errors in `TabBar.vue` ([273925b](https://github.com/imaginario27/air-ui/commit/273925bdca00ac9ad58c1c43de5668ed78a85da1))

- Package: @imaginario27/air-ui-ds.

## 1.10.0 - 2026-04-09

Release type: minor.
Commits found in range: 1.

### Added

1. add `prefetchOn` and disabled states to navigation components ([04f9124](https://github.com/imaginario27/air-ui/commit/04f91246519958fdf3619427f39504269a49a911))

- Package: @imaginario27/air-ui-ds.

## 1.9.4 - 2026-04-06

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix `CardTitle` text color ([6a8807b](https://github.com/imaginario27/air-ui/commit/6a8807b9c4a3b22aa3f2b78eada1d8421ae9ed85))

- Package: @imaginario27/air-ui-ds.

## 1.9.3 - 2026-04-06

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix `SelectField` empty div with multiple option and badge stack ([041fd2d](https://github.com/imaginario27/air-ui/commit/041fd2df2eab1a17c83b51cc736d0d7ce591faf6))

- Package: @imaginario27/air-ui-ds.

## 1.9.2 - 2026-03-31

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix typecheck issues ([763c932](https://github.com/imaginario27/air-ui/commit/763c932692a380b5b172d1258dcbb38083a27fde))

- Package: @imaginario27/air-ui-ds.

## 1.9.1 - 2026-03-31

Release type: patch.
Commits found in range: 1.

### Added

1. add `titleClass` prop to `ContentPageHeader` component ([17c3276](https://github.com/imaginario27/air-ui/commit/17c32762b19ac5333e87efad54fcb022a4624c0f))

- Package: @imaginario27/air-ui-ds.

## 1.9.0 - 2026-03-28

Release type: minor.
Commits found in range: 1.

### Added

1. add new `Dropzone` and update `FileUploadField` component ([0be8a1f](https://github.com/imaginario27/air-ui/commit/0be8a1fcf96373f9fbf6e048113cf83b638bb0d4))

- Package: @imaginario27/air-ui-ds.

## 1.8.0 - 2026-03-28

Release type: minor.
Commits found in range: 2.

### Added

1. add `Slider` and `SliderField` components ([5454fba](https://github.com/imaginario27/air-ui/commit/5454fba3558ddb98172fed4805def34d0bf1aeed))

### Maintenance

1. reset file upload field test to original state ([ee864ae](https://github.com/imaginario27/air-ui/commit/ee864aede742d940f282bd322c7d187bfb1d20b3))

- Package: @imaginario27/air-ui-ds.

## 1.7.2 - 2026-03-25

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix disable state for link types in `ActionButton` and `ActionIconButton` ([cd538d7](https://github.com/imaginario27/air-ui/commit/cd538d7722d6c68da6180cc48799b5ae168e1886))

- Package: @imaginario27/air-ui-ds.

## 1.7.1 - 2026-03-25

Release type: patch.
Commits found in range: 1.

### Fixed

1. remove inexisting description prop and replace it with `separatorIcon` prop ([4d5ad0a](https://github.com/imaginario27/air-ui/commit/4d5ad0a0a538e685ccfb40697c54a8c368732d0b))

- Package: @imaginario27/air-ui-ds.

## 1.7.0 - 2026-03-25

Release type: minor.
Commits found in range: 1.

### Added

1. add `ConfirmationDetailsCard` and `noWrap` support ([a136530](https://github.com/imaginario27/air-ui/commit/a136530bd990cdfbe0afc0dbce7098d19a3d0b8e))

- Package: @imaginario27/air-ui-ds.

## 1.6.0 - 2026-03-24

Release type: minor.
Commits found in range: 1.

### Added

1. add `SlotField` form component ([d1e71a9](https://github.com/imaginario27/air-ui/commit/d1e71a903c25a39eedf86c4547496ad238a9da84))

- Package: @imaginario27/air-ui-ds.

## 1.5.0 - 2026-03-23

Release type: minor.
Commits found in range: 1.

### Added

1. add new standalone checkbox component and fixes style issues ([560de2b](https://github.com/imaginario27/air-ui/commit/560de2b7f700565c087790c1eb3c581c0b782ba9))

- Package: @imaginario27/air-ui-ds.

## 1.4.7 - 2026-03-21

Release type: patch.
Commits found in range: 3.

### Fixed

1. fix design token grammar error ([b9b9178](https://github.com/imaginario27/air-ui/commit/b9b9178e4992569c1ea2a10550e9a69ac78f9fa1))

### Maintenance

1. fix package version ([0c24e5a](https://github.com/imaginario27/air-ui/commit/0c24e5a9274f781198c74c834870235f2dc130f7))
2. fix package version ([ea835e7](https://github.com/imaginario27/air-ui/commit/ea835e72910f611021a9284364a8cba4fdabf35a))

- Package: @imaginario27/air-ui-ds.

## 1.4.4 - 2026-03-21

Release type: patch.
Commits found in range: 1.

### Added

1. update package versions ([c5a01a1](https://github.com/imaginario27/air-ui/commit/c5a01a186b047bceca41d6cf50d1f9da4e1aa15e))

- Package: @imaginario27/air-ui-ds.

## 1.4.3 - 2026-03-20

Release type: patch.
Commits found in range: 2.

### Fixed

1. fix whitespace wraps in docs table and fix items custom classes in nav sidebar ([96c3040](https://github.com/imaginario27/air-ui/commit/96c30402ae8464e8ad66d9a74e2f3f98db183e45))

### Maintenance

1. add release automatization and changelogs ([e63500c](https://github.com/imaginario27/air-ui/commit/e63500cacb06d97fc8be8de1016f20f8b6a85a0b))

- Package: @imaginario27/air-ui-ds.

## 1.4.2 - 2026-03-20

Release type: patch.
Commits found in range: 1.

### Fixed

1. fix tags field cursor issue and updates docs ([131e48c](https://github.com/imaginario27/air-ui/commit/131e48ce977c67042996b1de036de10a43aceddd))

- Package: @imaginario27/air-ui-ds.

## 1.4.1 - 2026-03-19

Release type: patch.
Commits found in range: 1.

### Added

1. add new `TagsField` and `RulesField` components + component fixes ([c8c125e](https://github.com/imaginario27/air-ui/commit/c8c125eb110eedc16f29706778578514bc28eb4f))

- Package: @imaginario27/air-ui-ds.

## 1.4.0 - 2026-03-18

Release type: minor.
Commits found in range: 1.

### Added

1. add submenus to compact header and collapsed sidebar ([15af22f](https://github.com/imaginario27/air-ui/commit/15af22fb36573e517d27781b23e0e619c52cbc89))

- Package: @imaginario27/air-ui-ds.

## 1.3.0 - 2026-03-17

Release type: minor.
Commits found in range: 1.

### Fixed

1. fix placeholder color in inputs ([f42f3d7](https://github.com/imaginario27/air-ui/commit/f42f3d7d35095c03b156fbc0ae347dd70cd77bca))

- Package: @imaginario27/air-ui-ds.

## 1.2.11 - 2026-03-08

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: InputField, PinField, SearchField, TextareaField

- Package: @imaginario27/air-ui-ds.

## 1.2.10 - 2026-03-07

Release type: patch.
Commits found in range: 4.

### Added

1. add close on esc key in Dropdown menus ([b99930e](https://github.com/imaginario27/air-ui/commit/b99930ee272d8d4a59d7921cf7281e4626255e27))
2. Improves feedback modal and add new props to TexteareaField ([a6d8267](https://github.com/imaginario27/air-ui/commit/a6d8267cf9bc1ce87618c8980a89313ff09156d8))
3. Add basic feedback system, updates docs pages and add listeners + new section component ([c78ddd3](https://github.com/imaginario27/air-ui/commit/c78ddd34ccedde4191faaecc40c7c13dadb82dad))

### Fixed

1. fix close on escape click in modal dialog ([5085248](https://github.com/imaginario27/air-ui/commit/50852488c4a9a6ed22558aa8f8a715e76b8332f1))

- Package: @imaginario27/air-ui-ds.

## 1.2.9 - 2026-03-03

Release type: patch.
Commits found in range: 1.

### Added

1. fix docs search modal and add missing docs info ([6463e28](https://github.com/imaginario27/air-ui/commit/6463e28b96433c47b3f5d7002005bf71c2b2d333))

- Package: @imaginario27/air-ui-ds.

## 1.2.8 - 2026-03-03

Release type: patch.
Commits found in range: 1.

### Added

1. add copy button to prose pre and fix drawer teleport issue ([030ad03](https://github.com/imaginario27/air-ui/commit/030ad03d2df515e861260f2960674d4507d001fd))

- Package: @imaginario27/air-ui-ds.

## 1.2.7 - 2026-03-01

Release type: patch.
Commits found in range: 1.

### Added

1. updage drawer component ([67f31e9](https://github.com/imaginario27/air-ui/commit/67f31e95f50979b01679103868571a9304a18f50))

- Package: @imaginario27/air-ui-ds.

## 1.2.6 - 2026-02-28

Release type: patch.
Commits found in range: 1.

### Added

1. add `Drawer` component ([0f1dac4](https://github.com/imaginario27/air-ui/commit/0f1dac4e25eaed45c4bb24e10b62b3d190f24524))

- Package: @imaginario27/air-ui-ds.

## 1.2.5 - 2026-02-28

Release type: patch.
Commits found in range: 1.

### Added

1. bump package version ([227e98b](https://github.com/imaginario27/air-ui/commit/227e98b6b8fc6fe487e3b50e0dc6e6665395cafb))

- Package: @imaginario27/air-ui-ds.

## 1.2.4 - 2026-02-28

Release type: patch.
Commits found in range: 5.

### Added

1. add `customRoute` to `Breadcrumbs` and scope prop to `TableHeaderCell` ([08faa89](https://github.com/imaginario27/air-ui/commit/08faa897195307e3cd21f03ebabc031af3e629fe))
2. improve search modal, badge and action button ([1635bec](https://github.com/imaginario27/air-ui/commit/1635becd7ee132929b085dc7f6bc197efb69b041))

### Fixed

1. updates components code, fixes file upload file and updates docs pages ([1823325](https://github.com/imaginario27/air-ui/commit/1823325462331827d2b5aef8a36e512609c19629))
2. adjust text top padding ([568da6a](https://github.com/imaginario27/air-ui/commit/568da6a72ab4ded0178d581ddd0719bf6eb32682))
3. removes aspect-square class from `ActionButton` ([147f2d4](https://github.com/imaginario27/air-ui/commit/147f2d4b95d497ddd0bf95e57bfbde698ec15366))

- Package: @imaginario27/air-ui-ds.

## 1.2.3 - 2026-02-26

Release type: patch.
Commits found in range: 1.

### Fixed

1. renames modal dialog cardClasses prop to `cardClass` ([0f6dde3](https://github.com/imaginario27/air-ui/commit/0f6dde3399e63f6cdde9f2f0e958bf743ba55385))

- Package: @imaginario27/air-ui-ds.

## 1.2.2 - 2026-02-23

Release type: patch.
Commits found in range: 1.

### Added

1. add basic search modal dialog + add custom wrapper classes to modal dialog component ([23067a1](https://github.com/imaginario27/air-ui/commit/23067a10a84f353593cb9430a8d94c673a494c1d))

- Package: @imaginario27/air-ui-ds.

## 1.2.1 - 2026-02-22

Release type: patch.
Commits found in range: 1.

### Changed

1. update dependencies and improve toggles ([a119bf4](https://github.com/imaginario27/air-ui/commit/a119bf4396147b8e24652682ada438744416c0b1))

- Package: @imaginario27/air-ui-ds.

## 1.2.0 - 2026-02-18

Release type: minor.
Commits found in range: 1.

### Fixed

1. fix app header style issues and new props to Form/Data field groups ([f43acaf](https://github.com/imaginario27/air-ui/commit/f43acaf6c16850f25ee0c7adfa1ab05e55bfbd1e))

- Package: @imaginario27/air-ui-ds.

## 1.1.19 - 2026-02-13

Release type: patch.
Commits found in range: 1.

### Added

1. Improve documentation, toggle buttons field, composables and more ([0ddcb0c](https://github.com/imaginario27/air-ui/commit/0ddcb0cc09c8ad8b7a31922c82d8f12d1dea8343))

- Package: @imaginario27/air-ui-ds.

## 1.1.18 - 2026-02-12

Release type: patch.
Commits found in range: 1.

### Added

1. Improves docs styling and updates the background of ToCSidebar ([ba5c7bd](https://github.com/imaginario27/air-ui/commit/ba5c7bd02c82884b8da8eecb01d0c27a3e875a3b))

- Package: @imaginario27/air-ui-ds.

## 1.1.17 - 2026-02-10

Release type: patch.
Commits found in range: 1.

### Added

1. add `PinField` and `ScrollArea` component + add fit to content prop to `SwitchField` ([7891200](https://github.com/imaginario27/air-ui/commit/789120048f32c4bd594031d9067a068eae6723c7))

- Package: @imaginario27/air-ui-ds.

## 1.1.16 - 2026-02-09

Release type: patch.
Commits found in range: 1.

### Added

1. Improves breadcrumbs, fixes tab styling issues and adds new functionalities to tabs an tables. ([6f35018](https://github.com/imaginario27/air-ui/commit/6f35018388a750e726ce95570c77d6b9c05deb8f))

- Package: @imaginario27/air-ui-ds.

## 1.1.15 - 2026-02-09

Release type: patch.
Commits found in range: 1.

### Added

1. add `SelectableCard` and `SelectableCardField` components and docs pages + Improves TOC components and collapsible ([085df49](https://github.com/imaginario27/air-ui/commit/085df49cd271372508d2cc1430abcf79ce64efdc))

- Package: @imaginario27/air-ui-ds.

## 1.1.14 - 2026-02-08

Release type: patch.
Commits found in range: 1.

### Added

1. add transitions to dropdowns and modals ([9c837a5](https://github.com/imaginario27/air-ui/commit/9c837a567265118b6607e9633632ed8e7a216fad))

- Package: @imaginario27/air-ui-ds.

## 1.1.13 - 2026-02-06

Release type: patch.
Commits found in range: 1.

### Added

1. adds missing utils docs pages and fixes general issues ([3f31a47](https://github.com/imaginario27/air-ui/commit/3f31a477d1bb1c04b2065b940093cfa59c6089ae))

- Package: @imaginario27/air-ui-ds.

## 1.1.12 - 2026-02-05

Release type: patch.
Commits found in range: 1.

### Fixed

1. removes export depedencies and jsPDF + bumps package versions ([9139e12](https://github.com/imaginario27/air-ui/commit/9139e1221a00638c4cdb8021006c7276d2ccaed5))

- Package: @imaginario27/air-ui-ds.

## 1.1.11 - 2026-02-02

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: DropdownMenu, DropdownMenuItem, dropdowns (enums), dropdowns (types), package.json

- Package: @imaginario27/air-ui-ds.

## 1.1.10 - 2026-02-02

Release type: patch.
Commits found in range: 1.

### Added

1. Add utils docs pages + Updates components props ([6f65f04](https://github.com/imaginario27/air-ui/commit/6f65f044b0ccc85dcc00f3ba6735232ce957a02b))

- Package: @imaginario27/air-ui-ds.

## 1.1.9 - 2026-01-31

Release type: patch.
Commits found in range: 4.

### Maintenance

1. Fixes tests and add silence to vitest warnings ([6927422](https://github.com/imaginario27/air-ui/commit/6927422c9d1be5fc7619349569d5a79b70230a0a))
2. Updates dependencies to latest version ([425f4e9](https://github.com/imaginario27/air-ui/commit/425f4e966c4a3a64437259e845fcfcad9c0041f0))
3. Updates outdated dependencies to resolve audit conflicts ([3b783d7](https://github.com/imaginario27/air-ui/commit/3b783d7656e7f92dd5aa53c8bc1386ff0cb3f6e1))
4. Updates the update color script ([6227cd0](https://github.com/imaginario27/air-ui/commit/6227cd0fefa66df1e8588f68999822695634a9ce))

- Package: @imaginario27/air-ui-ds.

## 1.1.8 - 2026-01-28

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: scripts/update-ui-theme-colors.ts

- Package: @imaginario27/air-ui-ds.

## 1.1.7 - 2026-01-25

Release type: patch.
Commits found in range: 2.

### Added

1. add missing component thumbnails and fix styles ([35eea46](https://github.com/imaginario27/air-ui/commit/35eea46f366995f8dace66a03b0e36ad3eeca119))
2. Adds teleport to dropdowns + Updates dropdown activator references + Updates unit tests ([ea96bcf](https://github.com/imaginario27/air-ui/commit/ea96bcff1eaf5ec5c45695349b0acd25eda5b952))

- Package: @imaginario27/air-ui-ds.

## 1.1.6 - 2026-01-21

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: DropdownMenu, DropdownSelect

- Package: @imaginario27/air-ui-ds.

## 1.1.5 - 2026-01-20

Release type: patch.
Commits found in range: 1.

### Fixed

1. Fixes color and sizes issues + Add teleport version to `DropdownMenu` ([3419e6e](https://github.com/imaginario27/air-ui/commit/3419e6e1845e0e065dc1fcd0ebff3e0a7cbcc0eb))

- Package: @imaginario27/air-ui-ds.

## 1.1.4 - 2026-01-20

Release type: patch.
Commits found in range: 1.

### Fixed

1. Adds text-inherit to `Icon` component ([e15bcb6](https://github.com/imaginario27/air-ui/commit/e15bcb61c39fdc42fe8538428f212bbeba5d0650))

- Package: @imaginario27/air-ui-ds.

## 1.1.2 - 2026-01-19

Release type: patch.
Commits found in range: 1.

### Fixed

1. Fixes icons colors and bump version ([fa03dfd](https://github.com/imaginario27/air-ui/commit/fa03dfd197e9a63c8658230ab52a3c732ee7dd9a))

- Package: @imaginario27/air-ui-ds.

## 1.1.1 - 2026-01-19

Release type: patch.
Commits found in range: 1.

### Fixed

1. Fixes packages bump version ([7fe0732](https://github.com/imaginario27/air-ui/commit/7fe0732ec573c05b08c687f802c7c4e5c3a78c24))

- Package: @imaginario27/air-ui-ds.

## 1.1.0 - 2026-01-19

Release type: minor.
Commits found in range: 2.

### Added

1. Replaces the Nuxt MDI icon module with Nuxt `Icon` module ([b3343f1](https://github.com/imaginario27/air-ui/commit/b3343f152ee8726f4312059428bec15097b64ce8))
2. add iconify module and introduce unified icon components ([6afb8a5](https://github.com/imaginario27/air-ui/commit/6afb8a587e7fad52d7a96a9f2b4d1a8cff80bba3))

- Package: @imaginario27/air-ui-ds.

## 1.0.23 - 2026-01-06

Release type: patch.
Commits found in range: 1.

### Added

1. Add `ProgressBar` component and bump package version ([e2ff708](https://github.com/imaginario27/air-ui/commit/e2ff7085a50cca4e869c93fdbe8ada0cda0afe91))

- Package: @imaginario27/air-ui-ds.

## 1.0.22 - 2026-01-05

Release type: patch.
Commits found in range: 2.

### Added

1. Improves the `NavSidebar` and completes the component dock page ([55c74b6](https://github.com/imaginario27/air-ui/commit/55c74b63ffda9d4b3c7ba4c8d064ac3808d55bce))

### Maintenance

1. Updates `NavSidebar` components tests ([fb32dda](https://github.com/imaginario27/air-ui/commit/fb32ddae417cd208492007683897b9dc826cceab))

- Package: @imaginario27/air-ui-ds.

## 1.0.21 - 2026-01-03

Release type: patch.
Commits found in range: 1.

### Added

1. Add `setPageTitle` to `ErrorDisplay` component and updates AirUI package ([406cdbb](https://github.com/imaginario27/air-ui/commit/406cdbb15efb34c9160876b15b541a5bfdac55ef))

- Package: @imaginario27/air-ui-ds.

## 1.0.20 - 2025-12-31

Release type: patch.
Commits found in range: 1.

### Added

1. Rename error component to `ErrorDisplay` and add error mappings ([8ad4276](https://github.com/imaginario27/air-ui/commit/8ad4276ccc2090adbcfacab748bcfa8d695abbfa))

- Package: @imaginario27/air-ui-ds.

## 1.0.19 - 2025-12-31

Release type: patch.
Commits found in range: 1.

### Added

1. Add `Error` component and adjust heading breakpoints ([2a56847](https://github.com/imaginario27/air-ui/commit/2a568475daf8581a426232cde65d99a1809419ea))

- Package: @imaginario27/air-ui-ds.

## 1.0.18 - 2025-12-30

Release type: patch.
Commits found in range: 1.

### Added

1. add footer component, new docs pages, and unit tests; remove unused components ([717eb0d](https://github.com/imaginario27/air-ui/commit/717eb0d2f9076512288920b5f84832dee392d955))

- Package: @imaginario27/air-ui-ds.

## 1.0.17 - 2025-12-29

Release type: patch.
Commits found in range: 0.

### Changed

1. Added: Footer
2. Changed: ContentPageHeader, Heading, headings (enums), navigation (types), Overtitle
3. Removed: ContainerWrapper, WebAppHeader

- Package: @imaginario27/air-ui-ds.

## 1.0.16 - 2025-12-29

Release type: patch.
Commits found in range: 2.

### Added

1. Improves the copy button + Fixes links and table description text sizes + Adds redirects middleware ([5b28953](https://github.com/imaginario27/air-ui/commit/5b289539957d2a9901cf23acead7660fb06373c7))
2. Adds new components docs pages + Fixes Toc composable ([675a956](https://github.com/imaginario27/air-ui/commit/675a95642dd4e3ce214f9ac8b9c2a8ceea3f7eab))

- Package: @imaginario27/air-ui-ds.

## 1.0.15 - 2025-12-26

Release type: patch.
Commits found in range: 1.

### Added

1. Adds new docs pages and new info in the options in components pages + Updates some components ([3bff6ac](https://github.com/imaginario27/air-ui/commit/3bff6ac43bb9291346101252f6ba83fa872e7cb7))

- Package: @imaginario27/air-ui-ds.

## 1.0.14 - 2025-12-24

Release type: patch.
Commits found in range: 1.

### Added

1. add interactive script to update UI theme color schemes ([a846e0a](https://github.com/imaginario27/air-ui/commit/a846e0a06eabbcdd15fd5b491257a6e34ad4c910))

- Package: @imaginario27/air-ui-ds.

## 1.0.13 - 2025-12-23

Release type: patch.
Commits found in range: 1.

### Added

1. improve getting started pages and UI components ([999f965](https://github.com/imaginario27/air-ui/commit/999f9654e821630af762593dc712d47a46913e35))

- Package: @imaginario27/air-ui-ds.

## 1.0.12 - 2025-12-13

Release type: patch.
Commits found in range: 0.

### Changed

1. Added: assets/images/logo/air-ui-logo-color.svg, assets/images/logo/air-ui-logo-white.svg

- Package: @imaginario27/air-ui-ds.

## 1.0.11 - 2025-12-13

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: AppLogo, package.json

- Package: @imaginario27/air-ui-ds.

## 1.0.10 - 2025-12-10

Release type: patch.
Commits found in range: 0.

### Changed

1. Republished without changes to the package contents.

- Package: @imaginario27/air-ui-ds.

## 1.0.9 - 2025-12-10

Release type: patch.
Commits found in range: 1.

### Maintenance

1. fix type check issues, update ESLint config, upgrade packages, and clean up utils ([26ef525](https://github.com/imaginario27/air-ui/commit/26ef52509856d9666e4d20725501ee55b73b3152))

- Package: @imaginario27/air-ui-ds.

## 1.0.8 - 2025-12-10

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: FileUploadField

- Package: @imaginario27/air-ui-ds.

## 1.0.7 - 2025-12-10

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: DropdownSelect, eslint.config.mjs, FileUploadField, package.json, useForm

- Package: @imaginario27/air-ui-ds.

## 1.0.6 - 2025-12-09

Release type: patch.
Commits found in range: 0.

### Changed

1. Republished without changes to the package contents.

- Package: @imaginario27/air-ui-ds.

## 1.0.5 - 2025-12-09

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: package.json, tsconfig.json

- Package: @imaginario27/air-ui-ds.

## 1.0.4 - 2025-12-09

Release type: patch.
Commits found in range: 0.

### Changed

1. Added: tsconfig.typecheck.json
2. Changed: AccordionGroup, ActionButton, ActionIconButton, CircleStepper, DataField, FileUploadField, NavFooterMenu, navigation (types), package.json, RowsPerPage and 5 more

- Package: @imaginario27/air-ui-ds.

## 1.0.3 - 2025-12-08

Release type: patch.
Commits found in range: 1.

### Maintenance

1. Update packages version and README files ([aa56e89](https://github.com/imaginario27/air-ui/commit/aa56e898ecc65cca54f5eb552082706c0abcb001))

- Package: @imaginario27/air-ui-ds.

## 1.0.2 - 2025-12-07

Release type: patch.
Commits found in range: 0.

### Changed

1. Changed: README.md

- Package: @imaginario27/air-ui-ds.

## 1.0.1 - 2025-12-07

Release type: patch.
Commits found in range: 3.

### Changed

1. improve app header, docs index, utils and navigation ([e81f70f](https://github.com/imaginario27/air-ui/commit/e81f70f1ea6aa21e85cd7c8faff4437712794734))
2. Init ([f153db6](https://github.com/imaginario27/air-ui/commit/f153db6d125daee38fd029ac4bcdb81190893024))

### Maintenance

1. update package metadata and Vitest config, add package READMEs ([9f62a32](https://github.com/imaginario27/air-ui/commit/9f62a32f9dc6c974830d817ce7bd3b20ce09f610))

- Package: @imaginario27/air-ui-ds.

## 1.0.0 - 2025-12-05

Release type: initial.
Commits found in range: 0.

### Changed

1. Initial public release.

- Package: @imaginario27/air-ui-ds.

