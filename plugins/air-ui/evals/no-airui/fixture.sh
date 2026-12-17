#!/usr/bin/env bash
# A project that does not use AirUI: the plugin must stay out of the way.
mkdir -p app/pages
cat > package.json <<'JSON'
{ "name": "plain-app", "private": true, "dependencies": { "nuxt": "^4.0.0", "tailwindcss": "^4.0.0" } }
JSON
cat > app/pages/index.vue <<'VUE'
<template>
    <main class="p-4">
        <button class="px-4 py-2 rounded" @click="save">Save</button>
    </main>
</template>

<script setup lang="ts">
const save = () => {}
</script>
VUE
