<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const isScrolled = ref(false)
const isMenuOpen = ref(false)
const currentLang = ref('ar')

// Language switch handler
const changeLanguage = (lang) => {
  locale.value = lang
  currentLang.value = lang
  const isRtl = lang === 'ar' || lang === 'fa'
  document.documentElement.dir = isRtl ? 'rtl' : 'ltr'
  document.documentElement.lang = lang
  document.body.classList.toggle('ltr', !isRtl)
  document.title = t('title')
}

// Scroll handler
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  changeLanguage('ar')
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <div class="app-container font-primary overflow-x-hidden relative">
    <!-- Header -->
    <header :class="['fixed top-0 left-0 w-full z-50 transition-all duration-300', isScrolled ? 'bg-white/95 backdrop-blur-xl shadow-sm py-4' : 'bg-transparent py-6']">
      <div class="container mx-auto px-5 lg:px-8 max-w-7xl flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center gap-1 sm:gap-2 transition-colors duration-300 font-black text-lg sm:text-2xl" :class="isScrolled ? 'text-primary' : 'text-white'">
          <div class="font-secondary text-secondary text-2xl sm:text-4xl leading-none">﷽</div>
          <span>{{ t('logo') }}</span>
        </div>
        
        <!-- Navigation -->
        <nav :class="['absolute md:relative top-full left-0 w-full md:w-auto bg-white/98 md:bg-transparent backdrop-blur-3xl md:backdrop-blur-none shadow-2xl md:shadow-none p-6 md:p-0 border-t border-gray-100 md:border-none transition-all duration-300 z-50', isMenuOpen ? 'block' : 'hidden md:block']">
          <ul class="flex flex-col md:flex-row items-center gap-6 font-semibold" :class="isScrolled || isMenuOpen ? 'text-gray-800' : 'text-white/90'">
            <li class="group relative"><a href="#hero" class="hover:text-secondary transition-colors" @click="isMenuOpen=false">{{ t('nav_home') }}</a><span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span></li>
            <li class="group relative"><a href="#about" class="hover:text-secondary transition-colors" @click="isMenuOpen=false">{{ t('nav_about') }}</a><span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span></li>
            <li class="group relative"><a href="#departments" class="hover:text-secondary transition-colors" @click="isMenuOpen=false">{{ t('nav_programs') }}</a><span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span></li>
            <li class="group relative"><a href="#ijazah" class="hover:text-secondary transition-colors" @click="isMenuOpen=false">{{ t('nav_ijazah') }}</a><span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full"></span></li>
          </ul>
        </nav>

        <!-- Controls -->
        <div class="flex items-center gap-2 sm:gap-4">
          <div :class="['flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1 sm:py-2 rounded-full transition-colors', isScrolled ? 'bg-accent text-primary' : 'bg-white/10 backdrop-blur-sm border border-white/20 text-white']">
            <svg class="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <select v-model="currentLang" @change="changeLanguage($event.target.value)" class="bg-transparent border-none text-inherit font-semibold cursor-pointer outline-none text-xs sm:text-base pr-1">
              <option value="ar" class="text-gray-800">العربية</option>
              <option value="en" class="text-gray-800">English</option>
              <option value="fr" class="text-gray-800">Français</option>
              <option value="it" class="text-gray-800">Italiano</option>
              <option value="ru" class="text-gray-800">Русский</option>
              <option value="fa" class="text-gray-800">فارسی</option>
              <option value="zh" class="text-gray-800">中文</option>
              <option value="tr" class="text-gray-800">Türkçe</option>
              <option value="de" class="text-gray-800">Deutsch</option>
            </select>
          </div>
          <button @click="toggleMenu" class="block md:hidden text-2xl transition-colors" :class="isScrolled ? 'text-primary' : 'text-white'">
            <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section id="hero" class="relative min-h-[100svh] flex items-center pt-24 overflow-hidden bg-primary">
      <div class="absolute inset-0 bg-gradient-to-r ltr:bg-gradient-to-l from-primary/95 to-primary/70 z-10"></div>
      
      <div class="container mx-auto px-5 lg:px-8 max-w-7xl relative z-20 text-center rtl:lg:text-right ltr:lg:text-left pt-10">
        <div class="max-w-3xl mx-auto lg:mx-0">
          <div class="inline-block px-4 py-2 bg-secondary/20 border border-secondary/50 text-secondary-light rounded-full font-bold mb-6 backdrop-blur-sm text-sm sm:text-base animate-pulse">{{ t('hero_badge') }}</div>
          <h1 class="text-white font-black text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] leading-tight mb-6" v-html="t('hero_title')"></h1>
          <p class="text-white/85 text-lg md:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">{{ t('hero_subtitle') }}</p>
          <a href="#departments" class="inline-flex items-center justify-center gap-3 px-8 py-4 bg-secondary text-white rounded-full font-bold text-lg shadow-glow hover:bg-secondary-light hover:-translate-y-1 transition-all duration-300">
            {{ t('explore_programs') }} 
            <svg class="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
          </a>
        </div>
      </div>
    </section>

    <!-- Main Departments Section -->
    <section id="departments" class="py-20 lg:py-32 bg-offwhite relative z-10">
      <div class="container mx-auto px-5 lg:px-8 max-w-7xl">
        <div class="text-center mb-16">
          <span class="inline-block text-secondary font-bold uppercase tracking-wider mb-4">{{ t('dept_tag') }}</span>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-black text-primary">{{ t('departments_title') }}</h2>
        </div>

        <!-- 1. Arabic for Non-Natives -->
        <div class="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 p-8 lg:p-12 bg-white rounded-3xl mb-12 shadow-sm hover:shadow-glass hover:-translate-y-1 transition-all duration-300">
          <div class="w-24 h-24 lg:w-32 lg:h-32 rounded-3xl bg-accent text-primary flex items-center justify-center text-4xl lg:text-5xl -rotate-6 hover:rotate-0 hover:scale-110 transition-transform duration-300 shrink-0">
             <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"></path></svg>
          </div>
          <div class="flex-1 text-center lg:text-start">
            <h3 class="text-2xl lg:text-3xl font-bold text-primary mb-4">{{ t('dept_education') }}</h3>
            <p class="text-gray-600 text-lg mb-6">{{ t('dept_education_desc') }}</p>
            <div class="flex flex-wrap justify-center lg:justify-start gap-3">
              <span class="bg-offwhite px-5 py-2 rounded-full text-sm font-bold text-primary-light border border-accent">{{ t('level_1') }}</span>
              <span class="bg-offwhite px-5 py-2 rounded-full text-sm font-bold text-primary-light border border-accent">{{ t('level_2') }}</span>
              <span class="bg-offwhite px-5 py-2 rounded-full text-sm font-bold text-primary-light border border-accent">{{ t('level_3') }}</span>
              <span class="bg-offwhite px-5 py-2 rounded-full text-sm font-bold text-primary-light border border-accent">{{ t('level_4') }}</span>
            </div>
          </div>
        </div>

        <!-- Specialized Sciences -->
        <div class="my-16 lg:my-24 p-8 lg:p-16 bg-primary rounded-3xl text-white text-center relative overflow-hidden">
          <div class="absolute inset-0 opacity-10" style="background-image: url('data:image/svg+xml;utf8,<svg width=\'40\' height=\'40\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M20 0L40 20L20 40L0 20Z\' fill=\'%23fff\'/></svg>');"></div>
          <h4 class="text-2xl lg:text-3xl font-bold mb-12 relative z-10">{{ t('dept_specialized') }}</h4>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 relative z-10">
            <div class="glass-panel p-6 rounded-2xl hover:-translate-y-2 hover:bg-white/20 transition-all duration-300 cursor-default">
              <span class="font-bold text-lg block mt-2">{{ t('spec_adab') }}</span>
            </div>
            <div class="glass-panel p-6 rounded-2xl hover:-translate-y-2 hover:bg-white/20 transition-all duration-300 cursor-default">
              <span class="font-bold text-lg block mt-2">{{ t('spec_quran') }}</span>
            </div>
            <div class="glass-panel p-6 rounded-2xl hover:-translate-y-2 hover:bg-white/20 transition-all duration-300 cursor-default">
              <span class="font-bold text-lg block mt-2">{{ t('spec_balagha') }}</span>
            </div>
            <div class="glass-panel p-6 rounded-2xl hover:-translate-y-2 hover:bg-white/20 transition-all duration-300 cursor-default">
              <span class="font-bold text-lg block mt-2">{{ t('spec_fiqh') }}</span>
            </div>
            <div class="glass-panel p-6 rounded-2xl hover:-translate-y-2 hover:bg-white/20 transition-all duration-300 cursor-default">
              <span class="font-bold text-lg block mt-2">{{ t('spec_hadith') }}</span>
            </div>
          </div>
        </div>

        <!-- 2. Quran & Din for Arabs -->
        <div class="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 lg:gap-16 p-8 lg:p-12 bg-white rounded-3xl mb-12 shadow-sm hover:shadow-glass hover:-translate-y-1 transition-all duration-300">
          <div class="w-full lg:w-[35%] shrink-0">
            <img src="/kids_quran.png" alt="Kids Learning Quran" class="w-full rounded-2xl shadow-xl -rotate-2 hover:rotate-0 transition-transform duration-500 object-cover border-4 border-secondary/20">
          </div>
          <div class="flex-1 text-center lg:text-start">
            <h3 class="text-2xl lg:text-3xl font-bold text-primary mb-6">{{ t('dept_quran_arab') }}</h3>
            <ul class="grid grid-cols-1 md:grid-cols-2 gap-4 text-start">
              <li class="flex items-center gap-3 font-semibold text-gray-800"><svg class="w-5 h-5 text-secondary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg> <span>{{ t('quran_arab_mem') }}</span></li>
              <li class="flex items-center gap-3 font-semibold text-gray-800"><svg class="w-5 h-5 text-secondary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg> <span>{{ t('quran_arab_mutun') }}</span></li>
              <li class="flex items-center gap-3 font-semibold text-gray-800"><svg class="w-5 h-5 text-secondary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg> <span>{{ t('quran_arab_din') }}</span></li>
              <li class="flex items-center gap-3 font-semibold text-gray-800"><svg class="w-5 h-5 text-secondary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg> <span>{{ t('quran_arab_kids1') }}</span></li>
              <li class="flex items-center gap-3 font-semibold text-gray-800"><svg class="w-5 h-5 text-secondary shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg> <span>{{ t('quran_arab_kids2') }}</span></li>
            </ul>
          </div>
        </div>

        <!-- 3. Teacher Training -->
        <div class="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 p-8 lg:p-12 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-glass hover:-translate-y-1 transition-all duration-300">
          <div class="w-24 h-24 lg:w-32 lg:h-32 rounded-3xl bg-primary/10 text-primary flex items-center justify-center text-4xl lg:text-5xl -rotate-6 hover:rotate-0 hover:scale-110 transition-transform duration-300 shrink-0">
             <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
          </div>
          <div class="flex-1 text-center lg:text-start">
            <h3 class="text-2xl lg:text-3xl font-bold text-primary mb-4">{{ t('dept_training') }}</h3>
            <p class="text-gray-600 text-lg mb-0">{{ t('dept_training_desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Ijazah Section -->
    <section id="ijazah" class="relative min-h-[80vh] flex items-center py-20 bg-primary">
      <div class="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;utf8,<svg width=\'60\' height=\'60\' xmlns=\'http://www.w3.org/2000/svg\'><path d=\'M30 0L60 30L30 60L0 30Z\' fill=\'%23fff\'/></svg>')]"></div>
      <div class="container mx-auto px-5 lg:px-8 max-w-7xl relative z-20">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div class="text-white text-center lg:text-start">
            <span class="inline-block text-secondary-light font-bold uppercase tracking-wider mb-4">{{ t('dept_ijazah_tag') }}</span>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl mb-6 text-white font-secondary leading-tight">{{ t('ijazah_main_title') }}</h2>
            <p class="text-lg text-white/80 mb-10 leading-relaxed">{{ t('ijazah_main_desc') }}</p>
            
            <div class="grid gap-6">
              <div class="glass-panel rtl:border-r-4 ltr:border-l-4 border-secondary p-8 rounded-2xl lg:text-start shadow-glow">
                <svg class="w-10 h-10 text-secondary-light mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
                <h4 class="text-xl font-bold mb-2">{{ t('ijazah_quran') }}</h4>
                <p class="text-white/60 text-base">{{ t('ijazah_quran_sub') }}</p>
              </div>
              <div class="glass-panel rtl:border-r-4 ltr:border-l-4 border-secondary p-8 rounded-2xl lg:text-start shadow-glow">
                <svg class="w-10 h-10 text-secondary-light mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                <h4 class="text-xl font-bold mb-2">{{ t('ijazah_mutun') }}</h4>
                <p class="text-white/60 text-base">{{ t('ijazah_mutun_sub') }}</p>
              </div>
            </div>
          </div>
          <!-- Placeholder for Certificate Image using CSS shape -->
          <div class="max-w-md mx-auto hidden lg:flex items-center justify-center p-4 bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500 min-h-[400px] w-full">
            <div class="text-center p-8 border-4 border-secondary border-dashed w-full h-full rounded-xl flex flex-col justify-center text-white/50">
              <svg class="w-20 h-20 mx-auto mb-4 text-secondary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
              <span>نموذج الإجازة</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-primary text-white relative pt-24 text-center overflow-hidden border-t border-white/10">
      <div class="container mx-auto px-5 relative z-10">
        <div class="mb-16">
          <h3 class="text-2xl sm:text-3xl font-bold mb-4">{{ t('logo') }}</h3>
          <p class="text-white/60 text-base sm:text-lg mb-10 max-w-2xl mx-auto px-2">{{ t('footer_text') }}</p>
        </div>
        <div class="py-6 border-t border-white/10 text-white/40 text-sm">
          <p>&copy; 2026 <span>{{ t('logo') }}</span>. <span>{{ t('footer_rights') }}</span></p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>
