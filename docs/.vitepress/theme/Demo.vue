<!-- Runs the example listed above it and shows what it logs. On the page, not in
     an iframe: WebUSB's user activation and device grant are per-frame. -->
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { fmt } from './format.js'
import sdkUrl from 'yolocard-sdk?url'

// `src` is the example file's source — import it with `?raw`.
const props = defineProps({ src: { type: String, required: true } })

const lines = ref([])
const busy = ref(false)

// Stays hooked past the run: device frames keep arriving after it settles.
const native = {}
onMounted(() => {
  for (const level of ['log', 'warn', 'error']) {
    native[level] = console[level]
    console[level] = (...args) => {
      lines.value.push((level === 'log' ? '' : level + ': ') + args.map(fmt).join(' '))
      native[level](...args)
    }
  }
})
onUnmounted(() => Object.assign(console, native))

async function go() {
  lines.value = []
  busy.value = true
  // A blob module gets no import map, so the one bare specifier is rewritten to
  // the bundle Vite serves. Fresh blob per click, so Run re-runs.
  const js = props.src.replace("'yolocard-sdk'", `'${new URL(sdkUrl, location.href).href}'`)
  const url = URL.createObjectURL(new Blob([js], { type: 'text/javascript' }))
  try {
    await import(/* @vite-ignore */ url) // top-level code — importing it runs it
  } catch (err) {
    lines.value.push('error: ' + err.message)
  } finally {
    URL.revokeObjectURL(url)
    busy.value = false
  }
}
</script>

<template>
  <div class="demo">
    <button class="demo-run" :disabled="busy" @click="go">{{ busy ? 'Running…' : 'Run' }}</button>
    <pre class="demo-out">{{ lines.join('\n') || 'Console output appears here. Needs Chromium and the YoloCard plugged in.' }}</pre>
  </div>
</template>

<style scoped>
.demo {
  margin: 16px 0;
}
.demo-run {
  padding: 8px 22px;
  border-radius: 8px;
  border: 1px solid var(--vp-button-brand-border);
  background-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
}
.demo-run:disabled {
  opacity: 0.6;
  cursor: default;
}
.demo-out {
  margin-top: 12px;
  padding: 14px 16px;
  min-height: 3.2em;
  max-height: 320px;
  overflow: auto;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  line-height: 1.6;
  white-space: pre;
  tab-size: 2;
}
</style>
