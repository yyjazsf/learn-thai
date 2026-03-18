<template>
  <header class="app-header">
    <nav class="app-header__nav">
      <div class="app-header__menu">
        <NuxtLink to="/" class="app-header__link" active-class="app-header__link--active">
          {{ $t('nav.home') }}
        </NuxtLink>
      </div>
      <div class="app-header__right">
        <div class="app-header__lang">
          <NuxtLink
            v-for="locale in availableLocales"
            :key="locale.code"
            :to="switchLocalePath(locale.code as 'zh-CN' | 'en-US')"
            class="app-header__lang-btn"
            :class="{ 'app-header__lang-btn--active': locale.code === localeCode }"
            :aria-label="locale.name"
          >
            <Icon :name="locale.icon" class="app-header__lang-icon" />
          </NuxtLink>
        </div>
        <div class="app-header__userinfo">
          <!-- User info placeholder -->
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
const { locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const localeCode = computed(() => locale.value)

const availableLocales = computed(() =>
  (locales.value as Array<{ code: string; name: string }>).map((loc) => ({
    ...loc,
    icon: loc.code === 'zh-CN' ? 'circle-flags:cn' : 'circle-flags:us',
  }))
)
</script>

<style scoped lang="scss">
.app-header {
  display: none;
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--color-bg-card);
  border-bottom: 1px solid var(--color-border-light);
  box-shadow: var(--shadow-sm);

  @media (min-width: 480px) {
    display: block;
  }
}

.app-header__nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-md) var(--spacing-lg);
}

.app-header__menu {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.app-header__link {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-text-secondary);
  text-decoration: none;
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  transition: color var(--transition-fast), background var(--transition-fast);

  &:hover {
    color: var(--color-primary);
    background: rgba(45, 90, 74, 0.06);
  }

  &--active {
    color: var(--color-primary);
    font-weight: 600;
  }
}

.app-header__right {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.app-header__lang {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.app-header__lang-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity var(--transition-fast), background var(--transition-fast);

  &:hover {
    opacity: 1;
    background: rgba(45, 90, 74, 0.08);
  }

  &--active {
    opacity: 1;
    background: rgba(45, 90, 74, 0.1);
  }
}

.app-header__lang-icon {
  width: 24px;
  height: 24px;
}

.app-header__userinfo {
  min-width: 80px;
  height: 32px;
  /* Placeholder for future user info */
}
</style>
