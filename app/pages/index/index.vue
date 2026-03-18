<template>
  <div class="page-container">
    <h1 class="page-title">{{ $t('common.middle') }}{{ $t('common.and') }}{{ $t('common.vowel') }}</h1>
    <audio ref="audioRef" src="" class="hidden" />
    <ul class="card-list">
      <li v-for="item in middleList" :key="item.id" class="card-list__item">
        <NuxtLink :to="`/detail/${item.id}`" class="card link-card">
          <div class="card__header">
            <button
              type="button"
              class="play-btn"
              aria-label="play audio"
              @click.prevent="play({ audio: item.audio, id: item.id })"
            >
              <Icon
                :name="currentAudio === item.id ? 'ic:baseline-pause' : 'ic:baseline-play-arrow'"
                size="24"
              />
            </button>
            <span class="card__letter thai-text">{{ item.thai }}</span>
            <span class="card__pronunciation">/ {{ item.pronunciation }} /</span>
          </div>
          <ul class="card__words">
            <li
              v-for="(word, idx) in item.words.slice(0, 3)"
              :key="idx"
              class="card__word"
            >
              <span class="card__word-thai thai-text">{{ word.thai }}</span>
              <span class="card__word-meaning">{{ $t(word.meaningKey) }}</span>
            </li>
          </ul>
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { middleList } from '~/data/middle'

const audioRef = ref<HTMLAudioElement | null>(null)
const currentAudio = ref<number | null>(null)

const play = ({ audio, id }: { audio: string; id: number }) => {
  if (!audioRef.value) return
  const isSameAndPlaying = currentAudio.value === id
  if (isSameAndPlaying) {
    audioRef.value.pause()
    audioRef.value.currentTime = 0
    currentAudio.value = null
  } else {
    currentAudio.value = id
    audioRef.value.src = audio
    audioRef.value.play()
  }
}

onMounted(() => {
  if (audioRef.value) {
    audioRef.value.addEventListener('ended', () => {
      currentAudio.value = null
    })
  }
})
</script>

<style scoped lang="scss">
.card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-lg);
  list-style: none;
  padding: 0;
  margin: 0;
}

.card-list__item {
  min-width: 0;
}

.card {
  padding: var(--spacing-xl);
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);

  &:hover {
    .card__letter {
      color: var(--color-primary);
    }
  }
}

.card__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

.card__letter {
  font-size: 2.5rem;
  transition: color var(--transition-fast);
}

.card__pronunciation {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  font-family: monospace;
}

.card__words {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  padding-top: var(--spacing-md);
  border-top: 1px solid var(--color-border-light);
}

.card__word {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-sm);
  font-size: 0.95rem;
}

.card__word-thai {
  font-size: 1.25rem;
  min-width: 3rem;
}

.card__word-meaning {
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
