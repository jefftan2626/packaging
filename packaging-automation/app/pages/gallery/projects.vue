<script setup lang="ts">
// Redirect /gallery/projects to /gallery (the gallery page has a Projects tab)
await navigateTo('/gallery', { replace: true })
</script>
