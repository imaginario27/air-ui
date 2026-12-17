export const sidebarTemplatesMenu: SidebarMenuItem[] = templateList.map(
    ({ imgUrl, description, sectionIcon, ...item }) => ({
        ...item,
        icon: sectionIcon,
        text: item.title,
    }),
)
