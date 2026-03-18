<template>
  <div class="page page-detail">
    <div class="page-container">
      <NuxtLink to="/" class="back-link">
        <Icon name="ic:baseline-arrow-back" size="20" />
        {{ $t('common.back') }}
      </NuxtLink>

      <template v-if="item">
        <div class="detail-hero card">
          <div class="detail-hero__main">
            <button
              type="button"
              class="play-btn play-btn--large"
              @click="playAudio"
            >
              <Icon
                :name="isPlaying ? 'ic:baseline-pause' : 'ic:baseline-play-arrow'"
                size="32"
              />
            </button>
            <div class="detail-hero__letter">
              <span class="thai-text thai-text--large">{{ item.thai }}</span>
              <span class="detail-hero__pronunciation">/ {{ item.pronunciation }} /</span>
            </div>
          </div>

          <!-- Placeholder: stroke demo and handwriting -->
          <div class="detail-placeholder">
            <p class="detail-placeholder__text">{{ $t('common.comingSoon') }}</p>
          </div>
        </div>

        <section class="detail-words card">
          <h2 class="detail-section-title">{{ $t('common.relatedWords') }}</h2>
          <ul class="word-list">
            <li
              v-for="(word, idx) in item.words"
              :key="idx"
              class="word-list__item"
            >
              <span class="word-list__thai thai-text">{{ word.thai }}</span>
              <span class="word-list__meaning">{{ $t(word.meaningKey) }}</span>
            </li>
          </ul>
        </section>
      </template>

      <div v-else class="detail-empty">
        <p>{{ $t('common.notFound') }}</p>
        <NuxtLink to="/" class="back-link">{{ $t('common.back') }}</NuxtLink>
      </div>
    </div>
    <audio ref="audioRef" src="" class="hidden" />
  </div>
</template>

<script setup lang="ts">
import { middleList } from '~/data/middle'
import type { LetterItem } from '~/data/middle'

const route = useRoute()
const audioRef = ref<HTMLAudioElement | null>(null)
const isPlaying = ref(false)

const id = computed(() => Number(route.params.id))
const item = computed<LetterItem | undefined>(() =>
  middleList.find((v) => v.id === id.value)
)

const playAudio = () => {
  if (!item.value || !audioRef.value) return
  if (isPlaying.value) {
    audioRef.value.pause()
    audioRef.value.currentTime = 0
    isPlaying.value = false
  } else {
    audioRef.value.src = item.value.audio
    audioRef.value.play()
    isPlaying.value = true
  }
}

onMounted(() => {
  if (audioRef.value) {
    audioRef.value.addEventListener('ended', () => {
      isPlaying.value = false
    })
  }
})
</script>

<style scoped lang="scss">
.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-sm);
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: 0.95rem;
  margin-bottom: var(--spacing-xl);
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary);
  }
}

.detail-hero {
  padding: var(--spacing-2xl);
  margin-bottom: var(--spacing-xl);
}

.detail-hero__main {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
  flex-wrap: wrap;
}

.play-btn--large {
  width: 64px;
  height: 64px;
}

.detail-hero__letter {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

.detail-hero__pronunciation {
  font-size: 1.25rem;
  color: var(--color-text-secondary);
  font-family: monospace;
}

.detail-placeholder {
  margin-top: var(--spacing-2xl);
  padding-top: var(--spacing-xl);
  border-top: 1px dashed var(--color-border);
}

.detail-placeholder__text {
  color: var(--color-text-muted);
  font-size: 0.95rem;
}

.detail-words {
  padding: var(--spacing-xl);
}

.detail-section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--spacing-lg);
}

.word-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.word-list__item {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-lg);
  padding: var(--spacing-md) 0;
  border-bottom: 1px solid var(--color-border-light);

  &:last-child {
    border-bottom: none;
  }
}

.word-list__thai {
  font-size: 1.5rem;
  min-width: 4rem;
}

.word-list__meaning {
  color: var(--color-text-secondary);
  font-size: 1rem;
}

.detail-empty {
  text-align: center;
  padding: var(--spacing-2xl);
  color: var(--color-text-secondary);
}

.hidden {
  position: absolute;
  width: 0;
  height: 0;
  opacity: 0;
  pointer-events: none;
}
</style>
