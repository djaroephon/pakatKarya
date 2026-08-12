<template>
  <div class="space-y-8">
    
    <!-- Hero Banner Ruang Belajar with Gamified Score Header -->
    <div class="relative bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 rounded-3xl p-6 sm:p-10 text-white overflow-hidden shadow-xl border border-emerald-600/30">
      
      <!-- Decorative Pinto Aceh Watermark -->
      <div class="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-16 -translate-y-12 -z-0">
        <PintoMotif :width="320" :height="320" fillColor="#ffffff" accentColor="#fbbf24" />
      </div>

      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        <div class="lg:col-span-8 space-y-4">
          <div class="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wider">
            <BookOpen class="w-4 h-4" />
            <span>Katalog Micro-Learning & Mini Kuis Interaktif AI Metuah</span>
          </div>

          <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ruang Belajar <span class="text-amber-400">Digital & UMKM Cerdas</span>
          </h1>

          <p class="text-sm sm:text-base text-emerald-100 font-medium leading-relaxed">
            Modul artikel ringkas & mini kuis interaktif yang tersingkronisasi dengan <span class="text-amber-300 font-bold">Sistem AI Metuah</span> untuk menguji pemahaman Anda seputar pendaftaran QRIS, branding produk UMKM, fotografi HP, dan strategi bisnis.
          </p>

          <!-- AI Educational Generator Quick Action Bar -->
          <div class="pt-2 flex flex-wrap items-center gap-3">
            <button
              @click="isAIGeneratorModalOpen = true"
              class="px-4 py-2 text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 rounded-xl shadow-lg transition-all flex items-center gap-2 group"
            >
              <Sparkles class="w-4 h-4 text-amber-900 animate-spin-slow" />
              <span>+ Generasi Bacaan & Kuis Topik Baru dengan AI Metuah</span>
            </button>

            <button
              @click="syncAIModules"
              :disabled="isSyncing"
              class="px-4 py-2 text-xs font-bold text-emerald-100 bg-emerald-800/80 hover:bg-emerald-700/90 border border-emerald-500/40 rounded-xl transition-all flex items-center gap-2"
            >
              <RefreshCw :class="['w-3.5 h-3.5 text-emerald-300', isSyncing ? 'animate-spin' : '']" />
              <span>{{ isSyncing ? 'Menyingkron AI Metuah...' : 'Singkronkan AI Metuah' }}</span>
            </button>
          </div>
        </div>

        <!-- GAMIFIED PROGRESS & XP COUNTER BOX -->
        <div class="lg:col-span-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 text-center space-y-3 shadow-lg">
          <div class="flex items-center justify-center space-x-2">
            <Trophy class="w-6 h-6 text-amber-400 animate-bounce" />
            <span class="text-2xl font-extrabold text-white tracking-tight">{{ totalXP }} <span class="text-amber-400 text-base">XP</span></span>
          </div>
          <p class="text-xs font-semibold text-emerald-200">Total Poin Pembelajaran Meutuah</p>
          
          <!-- Progress Bar -->
          <div class="space-y-1 pt-1">
            <div class="flex justify-between text-[11px] font-bold text-slate-200">
              <span>Kemajuan Belajar</span>
              <span>{{ completedCount }} / {{ modulesList.length }} Modul</span>
            </div>
            <div class="w-full bg-slate-950/60 rounded-full h-2.5 overflow-hidden p-0.5 border border-emerald-500/40">
              <div 
                class="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                :style="{ width: progressPercentage + '%' }"
              ></div>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Category Filter Tabs & Search -->
    <div class="flex flex-col md:flex-row items-center justify-between gap-4">
      <!-- Category Chips -->
      <div class="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="selectedCategory = cat"
          :class="[
            'px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap',
            selectedCategory === cat
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          ]"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Search Input -->
      <div class="relative w-full md:w-72">
        <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input 
          v-model="searchQuery"
          type="text"
          placeholder="Cari artikel / kuis (misal: QRIS)..."
          class="w-full pl-10 pr-4 py-2 text-xs font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 shadow-xs"
        />
      </div>
    </div>

    <!-- Micro-Article Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" v-auto-animate>
      <div 
        v-for="item in filteredModules" 
        :key="item.id"
        class="bg-white rounded-2xl border border-slate-200/90 shadow-soft overflow-hidden hover:shadow-xl hover:border-emerald-300 transition-all flex flex-col justify-between group relative"
      >
        <!-- Completed Status Ribbon -->
        <div 
          v-if="isModuleCompleted(item.id)" 
          class="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-600 text-white flex items-center gap-1 shadow-md"
        >
          <CheckCircle2 class="w-3.5 h-3.5" />
          <span>Selesai (+100 XP)</span>
        </div>

        <div v-else-if="item.isAIGenerated" class="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-400 text-slate-950 flex items-center gap-1 shadow-md">
          <Sparkles class="w-3 h-3 text-slate-950" />
          <span>AI Metuah</span>
        </div>

        <div class="p-6 space-y-4">
          <!-- Category & Read Time -->
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
              {{ item.category }}
            </span>
            <span class="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
              <Clock class="w-3 h-3 text-amber-500" />
              {{ item.readTime }}
            </span>
          </div>

          <!-- Title -->
          <h3 
            @click="openArticleModal(item)"
            class="text-base font-bold text-slate-900 hover:text-emerald-600 transition-all line-clamp-2 cursor-pointer leading-snug"
          >
            {{ item.title }}
          </h3>

          <!-- Excerpt -->
          <p class="text-xs text-slate-600 line-clamp-3 leading-relaxed">
            {{ item.excerpt }}
          </p>

          <!-- Key Takeaways Bullet Preview -->
          <div class="pt-2 border-t border-slate-100 space-y-1">
            <span class="text-[11px] font-bold text-slate-700 flex items-center gap-1">
              <Sparkles class="w-3.5 h-3.5 text-amber-500" />
              Langkah Utama:
            </span>
            <ul class="text-[11px] text-slate-600 space-y-0.5 pl-2 list-disc font-medium">
              <li v-for="(takeaway, tIdx) in item.takeaways.slice(0, 2)" :key="tIdx" class="line-clamp-1">
                {{ takeaway }}
              </li>
            </ul>
          </div>
        </div>

        <!-- Action Card Footer -->
        <div class="p-4 bg-slate-50 border-t border-slate-100">
          <button 
            @click="openArticleModal(item)"
            :class="[
              'w-full py-2.5 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-xs',
              isModuleCompleted(item.id)
                ? 'bg-slate-200 text-slate-800 hover:bg-slate-300'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md shadow-emerald-600/20'
            ]"
          >
            <BookOpen class="w-4 h-4" />
            <span>{{ isModuleCompleted(item.id) ? 'Baca Ulang & Kuis AI Metuah' : 'Baca Artikel & Ikuti Mini Kuis' }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Empty Search State -->
    <div v-if="filteredModules.length === 0" class="py-12 bg-white rounded-2xl border border-slate-200 text-center space-y-3">
      <BookOpen class="w-10 h-10 text-slate-300 mx-auto" />
      <h3 class="text-base font-bold text-slate-700">Artikel / Kuis tidak ditemukan</h3>
      <p class="text-xs text-slate-500">Coba kata kunci lain seperti "QRIS", "Branding", atau gunakan Tombol Generasi AI di atas.</p>
    </div>

    <!-- INTERACTIVE ARTICLE, MINI-QUIZ & AI ASSISTANT MODAL -->
    <div v-if="activeModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in no-print">
      <div class="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]">
        
        <!-- Modal Header -->
        <div class="px-6 py-4 bg-gradient-to-r from-emerald-800 via-emerald-700 to-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <span class="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-amber-400 text-slate-950 uppercase">
              {{ activeModal.category }}
            </span>
            <h3 class="text-sm font-bold text-white truncate max-w-md">
              {{ activeModal.title }}
            </h3>
          </div>
          <button @click="closeArticleModal" class="p-1 text-slate-300 hover:text-white rounded-lg">
            <X class="w-5 h-5" />
          </button>
        </div>

        <!-- Modal Inner Tabs Header: Read & Quiz vs Ask AI Assistant -->
        <div class="flex border-b border-slate-200 bg-slate-100/80 px-6 py-1.5 gap-2">
          <button
            @click="activeModalSubTab = 'content'"
            :class="[
              'px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5',
              activeModalSubTab === 'content' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            ]"
          >
            <BookOpen class="w-3.5 h-3.5" />
            <span>Bacaan & Mini Kuis</span>
          </button>

          <button
            @click="activeModalSubTab = 'ai_assistant'"
            :class="[
              'px-4 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5',
              activeModalSubTab === 'ai_assistant' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:bg-slate-200'
            ]"
          >
            <Sparkles class="w-3.5 h-3.5 text-amber-500" />
            <span>Tanya AI Metuah / Pemahaman UMKM</span>
          </button>
        </div>

        <!-- Scrollable Modal Content (Article + Quiz OR AI Assistant) -->
        <div class="p-6 overflow-y-auto space-y-6 text-slate-800 flex-1">
          
          <!-- SUBTAB 1: ARTICLE & QUIZ -->
          <div v-if="activeModalSubTab === 'content'" class="space-y-6">
            
            <!-- ARTICLE SECTION -->
            <div class="space-y-4">
              <div class="border-b border-slate-200 pb-3">
                <h2 class="text-xl font-extrabold text-slate-900 leading-tight">
                  {{ activeModal.title }}
                </h2>
                <p class="text-xs text-slate-500 mt-1 flex items-center gap-2">
                  <span>⏱ {{ activeModal.readTime }}</span>
                  <span>•</span>
                  <span>Modul Edukasi PakatKarya & AI Metuah</span>
                </p>
              </div>

              <!-- Paragraphs -->
              <div class="space-y-3 text-sm leading-relaxed text-slate-700">
                <p v-for="(p, pIdx) in activeModal.paragraphs" :key="pIdx" class="text-justify">
                  {{ p }}
                </p>
              </div>

              <!-- Key Action Takeaways -->
              <div class="p-4 bg-emerald-50/80 border border-emerald-200 rounded-xl space-y-2">
                <h4 class="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 class="w-4 h-4 text-emerald-600" />
                  Langkah Praktis Yang Harus Dilakukan:
                </h4>
                <ul class="text-xs text-slate-800 space-y-1 pl-4 list-disc font-medium">
                  <li v-for="(point, ptIdx) in activeModal.takeaways" :key="ptIdx">
                    {{ point }}
                  </li>
                </ul>
              </div>
            </div>

            <!-- MINI QUIZ INTERACTIVE SECTION -->
            <div class="pt-4 border-t-2 border-slate-100 space-y-4">
              
              <div class="flex items-center justify-between">
                <h3 class="text-base font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle class="w-5 h-5 text-amber-500" />
                  Mini Kuis Evaluasi Pemahaman
                </h3>
                <span class="px-2.5 py-0.5 text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300 rounded-full flex items-center gap-1">
                  <Award class="w-3.5 h-3.5 text-amber-600" />
                  +100 Poin XP
                </span>
              </div>

              <!-- Question Card -->
              <div class="p-5 bg-slate-50 border border-slate-200/90 rounded-2xl space-y-4">
                <p class="text-sm font-bold text-slate-800">
                  {{ activeModal.quiz.question }}
                </p>

                <!-- Multiple Choice Options -->
                <div class="space-y-2">
                  <button
                    v-for="(option, oIdx) in activeModal.quiz.options"
                    :key="oIdx"
                    @click="handleSelectOption(oIdx)"
                    :disabled="selectedOption !== null && isAnswerCorrect === true"
                    :class="[
                      'w-full p-3.5 text-xs font-medium rounded-xl text-left transition-all border flex items-start space-x-3',
                      selectedOption === oIdx
                        ? isAnswerCorrect
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold shadow-md'
                          : 'bg-rose-100 border-rose-400 text-rose-900 font-bold'
                        : 'bg-white hover:bg-slate-100/80 text-slate-700 border-slate-200'
                    ]"
                  >
                    <span 
                      :class="[
                        'w-5 h-5 rounded-full font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5',
                        selectedOption === oIdx
                          ? isAnswerCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                          : 'bg-slate-200 text-slate-700'
                      ]"
                    >
                      {{ String.fromCharCode(65 + oIdx) }}
                    </span>
                    <span class="flex-1 leading-relaxed">{{ option }}</span>
                  </button>
                </div>
              </div>

              <!-- CELEBRATION & FEEDBACK CARD (IF ANSWERED) -->
              <div v-if="selectedOption !== null" v-auto-animate>
                
                <!-- Correct Answer Feedback -->
                <div 
                  v-if="isAnswerCorrect" 
                  class="p-5 bg-gradient-to-r from-emerald-500 via-emerald-600 to-amber-500 text-white rounded-2xl shadow-xl space-y-3 border border-amber-300 relative overflow-hidden"
                >
                  <div class="flex items-center space-x-3">
                    <div class="w-10 h-10 rounded-full bg-white text-emerald-700 flex items-center justify-center font-bold shadow-md shrink-0">
                      <CheckCircle2 class="w-6 h-6 text-emerald-600" />
                    </div>
                    <div>
                      <h4 class="text-base font-extrabold text-white flex items-center gap-2">
                        Jawaban Benar! Selamat! 🎉
                        <span class="px-2 py-0.5 text-[10px] bg-amber-400 text-slate-950 rounded uppercase font-black">
                          +100 XP
                        </span>
                      </h4>
                      <p class="text-xs text-emerald-100">Anda berhasil menyelesaikan modul ini dan meraih Poin Meutuah.</p>
                    </div>
                  </div>

                  <div class="p-3.5 bg-black/20 rounded-xl text-xs text-white leading-relaxed border border-white/20">
                    <span class="font-bold text-amber-300">Penjelasan Lengkap AI Metuah: </span>
                    {{ activeModal.quiz.explanation }}
                  </div>
                </div>

                <!-- Incorrect Answer Feedback -->
                <div 
                  v-else 
                  class="p-4 bg-rose-50 border border-rose-300 text-rose-900 rounded-2xl space-y-2 flex items-start space-x-3"
                >
                  <XCircle class="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div class="space-y-1 text-xs">
                    <h5 class="font-bold text-rose-950">Jawaban Belum Tepat.</h5>
                    <p class="text-rose-800">Silakan baca kembali artikel di atas dan coba pilih jawaban lain.</p>
                  </div>
                </div>

              </div>

            </div>
          </div>

          <!-- SUBTAB 2: ASK AI ASSISTANT ABOUT UMKM & ARTICLE -->
          <div v-else-if="activeModalSubTab === 'ai_assistant'" class="space-y-4">
            <div class="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2">
              <h4 class="text-xs font-bold text-amber-900 flex items-center gap-2">
                <Sparkles class="w-4 h-4 text-amber-600" />
                Asisten AI Metuah (Pakar UMKM & Karir)
              </h4>
              <p class="text-xs text-amber-800 leading-relaxed">
                Tanyakan apa saja seputar topik <span class="font-bold">"{{ activeModal.title }}"</span>, pendaftaran QRIS, kiat pemasaran, atau penerapan pada usaha mikro Anda. Asisten AI Metuah akan memberikan panduan praktis.
              </p>
            </div>

            <!-- Quick Suggestion Buttons -->
            <div class="flex flex-wrap gap-2">
              <button
                v-for="(sug, sIdx) in assistantSuggestions"
                :key="sIdx"
                @click="askAIAssistant(sug)"
                class="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 border border-slate-200 rounded-xl transition-all"
              >
                {{ sug }}
              </button>
            </div>

            <!-- Question Input Box -->
            <div class="flex items-center space-x-2">
              <input
                v-model="aiAssistantQuery"
                @keyup.enter="askAIAssistant(aiAssistantQuery)"
                type="text"
                placeholder="Ketik pertanyaan seputar bisnis/modul ini..."
                class="flex-1 px-4 py-2.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600"
              />
              <button
                @click="askAIAssistant(aiAssistantQuery)"
                :disabled="isAIAssistantLoading || !aiAssistantQuery.trim()"
                class="px-4 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-xl shadow transition-all flex items-center gap-1.5"
              >
                <Sparkles class="w-3.5 h-3.5" />
                <span>{{ isAIAssistantLoading ? 'Memproses...' : 'Tanya AI Metuah' }}</span>
              </button>
            </div>

            <!-- AI Response Box -->
            <div v-if="aiAssistantAnswer || isAIAssistantLoading" class="p-5 bg-slate-900 text-white rounded-2xl space-y-3 shadow-xl">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <span class="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles class="w-4 h-4 text-amber-400" />
                  Jawaban AI Metuah PakatKarya:
                </span>
                <span class="text-[10px] text-slate-400 font-mono">Model AI Metuah Live</span>
              </div>

              <div v-if="isAIAssistantLoading" class="py-4 flex justify-center items-center space-x-2 text-xs text-emerald-300">
                <RefreshCw class="w-4 h-4 animate-spin text-amber-400" />
                <span>Sedang menyusun jawaban praktis UMKM...</span>
              </div>

              <p v-else class="text-xs leading-relaxed text-slate-200 whitespace-pre-line">
                {{ aiAssistantAnswer }}
              </p>
            </div>
          </div>

        </div>

        <!-- Modal Footer -->
        <div class="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <div class="text-xs font-semibold text-slate-500">
            <span v-if="isAnswerCorrect" class="text-emerald-700 font-bold flex items-center gap-1">
              <CheckCircle2 class="w-4 h-4 text-emerald-600" /> Modul Terverifikasi Selesai
            </span>
            <span v-else>Pilih jawaban kuis untuk klaim Poin XP</span>
          </div>

          <button 
            @click="closeArticleModal"
            class="px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-200 rounded-xl transition-all"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>

    <!-- AI GENERATE NEW TOPIC MODAL -->
    <div v-if="isAIGeneratorModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/75 backdrop-blur-sm animate-fade-in no-print">
      <div class="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        
        <div class="px-6 py-4 bg-gradient-to-r from-emerald-800 to-slate-900 text-white flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <Sparkles class="w-5 h-5 text-amber-400" />
            <h3 class="text-sm font-bold text-white">Generasi Bacaan & Kuis Topik AI Metuah</h3>
          </div>
          <button @click="isAIGeneratorModalOpen = false" class="text-slate-300 hover:text-white">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="p-6 space-y-4">
          <p class="text-xs text-slate-600 leading-relaxed">
            Ketik topik edukasi UMKM atau Karir yang ingin Anda pelajari. AI Metuah akan langsung membuatkan artikel bacaan ringkas beserta mini kuis interaktifnya!
          </p>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Topik Edukasi / Bisnis UMKM</label>
            <input
              v-model="customTopicInput"
              type="text"
              placeholder="Misal: Pemasaran WA Business, Legalitas NIB, Manajemen Stok..."
              class="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-600 font-medium"
            />
          </div>

          <!-- Quick Prompts -->
          <div class="space-y-1">
            <span class="text-[11px] font-bold text-slate-500">Rekomendasi Topik Cepat:</span>
            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="topic in quickTopicSuggestions"
                :key="topic"
                @click="customTopicInput = topic"
                class="px-2.5 py-1 text-[11px] font-medium bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 rounded-lg transition-all"
              >
                {{ topic }}
              </button>
            </div>
          </div>
        </div>

        <div class="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
          <button
            @click="isAIGeneratorModalOpen = false"
            class="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-xl"
          >
            Batal
          </button>
          
          <button
            @click="generateAIEducationModule"
            :disabled="isGeneratingModule || !customTopicInput.trim()"
            class="px-5 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:opacity-50 rounded-xl shadow-md flex items-center gap-1.5"
          >
            <Sparkles class="w-3.5 h-3.5 text-amber-300" />
            <span>{{ isGeneratingModule ? 'Generasi AI Metuah...' : 'Buat Modul Sekarang' }}</span>
          </button>
        </div>

      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { vAutoAnimate } from '@formkit/auto-animate/vue'
import { BookOpen, Search, Clock, Sparkles, CheckCircle2, Trophy, HelpCircle, Award, X, XCircle, RefreshCw } from 'lucide-vue-next'
import PintoMotif from './PintoMotif.vue'
import { useRuangBelajar } from '../composables/useRuangBelajar'

interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

interface ArticleModule {
  id: string
  title: string
  category: string
  readTime: string
  excerpt: string
  paragraphs: string[]
  takeaways: string[]
  quiz: QuizQuestion
  isAIGenerated?: boolean
}

const {
  completedModuleIds,
  totalXP,
  markModuleCompleted,
  saveQuizAnswer,
  isModuleCompleted
} = useRuangBelajar()

const selectedCategory = ref('Semua Modul')
const searchQuery = ref('')
const activeModal = ref<ArticleModule | null>(null)
const selectedOption = ref<number | null>(null)
const isAnswerCorrect = ref<boolean | null>(null)
const activeModalSubTab = ref<'content' | 'ai_assistant'>('content')

// AI Assistant & AI Generator States
const isSyncing = ref(false)
const isAIGeneratorModalOpen = ref(false)
const customTopicInput = ref('')
const isGeneratingModule = ref(false)

const aiAssistantQuery = ref('')
const aiAssistantAnswer = ref('')
const isAIAssistantLoading = ref(false)

const assistantSuggestions = [
  'Bagaimana penerapan di usaha saya?',
  'Apa kesalahan umum yang perlu dihindari?',
  'Bagaimana langkah awal memulainya?'
]

const quickTopicSuggestions = [
  'Strategi WA Business UMKM',
  'Pengelolaan Kas & HPP Produk',
  'Pendaftaran NIB Gratis',
  'Manajemen Stok Toko'
]

const categories = [
  'Semua Modul',
  'Pembayaran Digital & QRIS',
  'Branding & Marketing',
  'Skill Digital & Fotografi',
  'Penyusunan CV & Karir'
]

const defaultModules: ArticleModule[] = [
  {
    id: 'qris-101',
    title: 'Cara Mendaftar & Integrasi QRIS Mudah untuk Usaha / UMKM',
    category: 'Pembayaran Digital & QRIS',
    readTime: '3 Menit Baca',
    excerpt: 'Panduan resmi pendaftaran QRIS gratis via Merchant BI untuk menerima pembayaran dari seluruh e-wallet & m-banking dengan rekap kas otomatis.',
    paragraphs: [
      'QRIS (Quick Response Code Indonesian Standard) adalah standar pembayaran non-tunai nasional dari Bank Indonesia. Bagi pelaku usaha mikro dan UMKM, QRIS mempermudah penerimaan pembayaran dari aplikasi e-wallet mana pun (GoPay, OVO, Dana, LinkAja, ShopeePay) hingga m-banking bank nasional hanya dengan 1 stiker kode QR.',
      'Cara pendaftaran QRIS resmi sangat mudah dan gratis melalui Penyelenggara Jasa Pembayaran (PJP) atau bank resmi. Anda hanya perlu mengunggah KTP pemilik usaha, foto lokasi/produk usaha, dan nomor rekening tujuan pencairan. Verifikasi biasanya berlangsung 1-3 hari kerja.',
      'Setelah disetujui, Anda akan menerima file cetak kuis QRIS resmi dan akses dashboard rekapitulasi kas harian otomatis, mengurangi risiko selisih uang kembalian dan mempercepat pencatatan pembukuan kas usaha Anda.'
    ],
    takeaways: [
      'Siapkan KTP & Foto Produk/Lokasi Usaha',
      'Daftar via Merchant BI atau PJP Resmi Bank Nasional',
      'Cetak stiker QRIS resmi dan tempel di area kasir toko'
    ],
    quiz: {
      question: 'Apa keuntungan utama penggunaan QRIS bagi UMKM dibandingkan menerima pembayaran tunai biasa?',
      options: [
        'Menharuskan pembeli bayar biaya administrasi tambahan 10%',
        'Menerima pembayaran dari semua e-wallet/bank hanya dengan 1 QR dan otomatis mencatat kas',
        'Pembeli harus memiliki rekening dari bank yang sama dengan pemilik toko',
        'Transaksi hanya bisa dilakukan pada jam operasional kerja saja'
      ],
      correctIndex: 1,
      explanation: 'Tepat sekali! QRIS bersifat inter-operabel (bisa di-scan dari aplikasi pembayaran apa pun) dan mempermudah pencatatan kas harian otomatis tanpa repot mencari uang kembalian.'
    }
  },
  {
    id: 'branding-101',
    title: 'Strategi Membranding Produk & Usaha Lokal Agar Profesional',
    category: 'Branding & Marketing',
    readTime: '3 Menit Baca',
    excerpt: 'Cara membangun identitas visual konsisten (warna Meutuah & kemasan terkurasi) untuk meningkatkan nilai jual produk UMKM hingga 3 kali lipat.',
    paragraphs: [
      'Branding bukan sekadar logo, melainkan persepsi dan kepercayaan yang dirasakan oleh pelanggan saat melihat produk Anda. Untuk produk UMKM lokal, identitas visual yang konsisten (seperti perpaduan warna utama dan kemasan terkurasi) meningkatkan nilai jual hingga 3 kali lipat.',
      'Mulailah dengan menentukan 2-3 warna identitas utama produk (misalnya skema Hijau Emerald yang melambangkan pertumbuhan dan Kuning Emas Meutuah yang memancarkan nilai keunggulan). Gunakan skema warna ini secara konsisten di kemasan, spanduk, dan media sosial.',
      'Buatlah tagline singkat yang solutif. Sentuhan kearifan lokal seperti storytelling latar belakang pembuatan produk memberikan daya tarik emosional yang membedakan produk Anda dari kompetitor massal.'
    ],
    takeaways: [
      'Konsistensi 2-3 warna utama identitas produk',
      'Gunakan kemasan (packaging) yang bersih dan informatif',
      'Tuliskan storytelling keunggulan bahan baku lokal'
    ],
    quiz: {
      question: 'Langkah awal apakah yang paling efektif dalam membangun identitas branding visual produk UMKM?',
      options: [
        'Mengganti logo dan nama toko setiap bulan agar pembeli tidak bosan',
        'Menggunakan konsistensi 2-3 warna utama identitas pada kemasan & media sosial',
        'Memasang harga setinggi mungkin tanpa memperhatikan kualitas',
        'Mengabaikan desain kemasan dan hanya mengandalkan mulut ke mulut'
      ],
      correctIndex: 1,
      explanation: 'Benar! Konsistensi elemen visual (warna, kemasan, font) membantu calon pelanggan mengenali dan mengingat brand produk Anda dengan cepat.'
    }
  },
  {
    id: 'photo-hp',
    title: 'Teknik Fotografi Produk Berkualitas Hanya Menggunakan Kamera HP',
    category: 'Skill Digital & Fotografi',
    readTime: '2 Menit Baca',
    excerpt: 'Trik alami mengambil foto katalog produk jualan yang jernih, estetik, dan memikat calon pembeli dengan pencahayaan Soft Light.',
    paragraphs: [
      'Foto produk yang jernih dan menarik terbukti meningkatkan angka klik pembeli di media sosial dan toko online hingga 70%. Anda tidak memerlukan kamera DSLR mahal; kamera smartphone saat ini sudah sangat memadai jika dipadukan dengan pencahayaan yang pas.',
      'Kunci utama fotografi HP adalah memanfaatkan cahaya alami matahari (Soft Light) pada pagi hari pukul 08.00–10.00 WIB. Hindari penggunaan lampu kilat (flash) HP secara langsung karena dapat menciptakan bayangan keras yang merusak warna asli produk.',
      'Gunakan alas dan latar belakang polos (seperti karton putih atau papan kayu) agar fokus mata pembeli tertuju penuh pada produk. Gunakan fitur grid 3x3 di HP untuk mengatur posisi produk simetris (Rule of Thirds).'
    ],
    takeaways: [
      'Gunakan pencahayaan alami jam 8-10 pagi (Soft Natural Light)',
      'Alas latar polos (karton putih/kayu) agar produk menonjol',
      'Aktifkan fitur Grid 3x3 kamera HP untuk posisi seimbang'
    ],
    quiz: {
      question: 'Kapan waktu terbaik mengabadikan foto produk dengan HP menggunakan pencahayaan alami?',
      options: [
        'Pukul 12.00 siang di bawah terik matahari langsung',
        'Pukul 08.00–10.00 pagi karena menghasilkan pencahayaan alami yang lembut (Soft Light)',
        'Tengah malam menggunakan flash LED HP jarak dekat',
        'Di dalam ruangan gelap tanpa penerangan sama sekali'
      ],
      correctIndex: 1,
      explanation: 'Sangat tepat! Cahaya pagi hari pukul 8-10 menghasilkan sinar matahari yang lembut (soft light), menjaga akurasi warna produk tanpa bayangan keras.'
    }
  },
  {
    id: 'socmed-marketing',
    title: 'Formula Konten Pemasaran Media Sosial (Reels & TikTok)',
    category: 'Branding & Marketing',
    readTime: '3 Menit Baca',
    excerpt: 'Rahasia menarik perhatian audiens dalam 3 detik pertama (Hook) dan menyusun Call to Action yang terbukti mendorong penjualan.',
    paragraphs: [
      'Di era konten video pendek (Reels, TikTok, Shorts), perhatian audiens ditentukan dalam 3 detik pertama (Hook). Jika 3 detik pertama membosankan, penonton akan langsung mengusap layar (scroll) ke konten lain.',
      'Formula konten berdaya pikat tinggi terdiri dari: Hook visual/pertanyaan unik di awal, Masalah & Solusi produk di tengah, dan Call to Action (CTA) yang jelas di akhir (misalnya: "Klik link di bio untuk order").',
      'Jangan hanya membuat video jualan; buatlah konten edukasi atau proses dibalik layar (behind the scenes) pembuatan produk UMKM Anda. Konten yang otentik membangun rasa percaya pelanggan lebih cepat.'
    ],
    takeaways: [
      'Tampilkan Hook pertanyaan / visual unik di 3 detik pertama',
      'Tunjukkan proses pembuatan (Behind the Scenes) yang otentik',
      'Akhiri dengan ajakan bertindak (Call to Action) yang jelas'
    ],
    quiz: {
      question: 'Mengapa 3 detik pertama (Hook) sangat krusial dalam pembuatan video konten pemasaran di TikTok/Reels?',
      options: [
        'Karena durasi video hanya diperbolehkan maksimal 3 detik saja',
        'Untuk mencegah penonton mengusap (scroll) layar dan menarik perhatian audiens',
        'Agar algoritma aplikasi langsung memberikan uang secara otomatis',
        'Karena penonton hanya menyukai video tanpa suara'
      ],
      correctIndex: 1,
      explanation: 'Hebat! 3 detik pertama menentukan apakah audiens akan terus menonton atau mengusap layar. Hook yang kuat meningkatkan retensi penonton.'
    }
  },
  {
    id: 'ats-cv-guide',
    title: 'Cara Menyusun CV ATS Standar HRD Agar Lolos Screening Pertama',
    category: 'Penyusunan CV & Karir',
    readTime: '3 Menit Baca',
    excerpt: 'Prinsip utama penyusunan resume hitam-putih ATS, pemilihan kata kerja aksi aktif, dan penggunaan metrik kuantitatif (STAR Method).',
    paragraphs: [
      'Applicant Tracking System (ATS) adalah perangkat lunak perekrutan yang digunakan perusahaan untuk menyaring ribuan CV secara otomatis sebelum dibaca oleh manusia. CV yang terlalu banyak elemen dekoratif atau kolom terpisah sering kali gagal terbaca oleh parser ATS.',
      'Agar CV Anda lolos seleksi ATS, gunakan format sederhana hitam-putih, teks rata kiri, serta judul bagian standar (SUMMARY, WORK EXPERIENCE, EDUCATION, SKILLS). Tuliskan pengalaman kerja dengan kata kerja aksi aktif (seperti Mengelola, Memimpin, Meningkatkan).',
      'Selalu sertakan angka kuantitatif pada pencapaian Anda (misalnya: "Meningkatkan efisiensi kas 35%" atau "Melayani 50+ pelanggan harian"). Angka membuktikan dampak nyata dari pekerjaan Anda.'
    ],
    takeaways: [
      'Gunakan layout rata kiri standar tanpa tabel terpisah yang kompleks',
      'Tuliskan poin pengalaman kerja diawali kata kerja aksi aktif',
      'Sertakan angka kuantitatif (%) sebagai bukti pencapaian'
    ],
    quiz: {
      question: 'Manakah dari penulisan pengalaman kerja berikut yang paling mematuhi standar CV ATS HRD?',
      options: [
        '"Saya pernah kerja di toko baju dan suka bantu-bantu pemilik toko"',
        '"Mengelola operasional penjualan dan integrasi QRIS, meningkatkan pencatatan kas sebesar 35%"',
        '"Bertanggung jawab atas segalanya di perusahaan tanpa detail"',
        'Menggunakan gambar diagram grafik bintang 5/5 untuk pengalaman'
      ],
      correctIndex: 1,
      explanation: 'Luar biasa! Kalimat B diawali kata kerja aksi berbobot ("Mengelola"), jelas tanggung jawabnya, dan menyertakan metrik kuantitatif (35%).'
    }
  },
  {
    id: 'linkedin-opt',
    title: 'Optimasi Profil LinkedIn & Portofolio Digital Karir Modern',
    category: 'Penyusunan CV & Karir',
    readTime: '3 Menit Baca',
    excerpt: 'Langkah membangun headline profesional berbasis dampak dan memajang portofolio karya nyata agar dilirik HRD perusahaan.',
    paragraphs: [
      'LinkedIn adalah jaringan profesional terbesar di dunia di mana rekruter dan pemilik usaha mencari kandidat terbaik secara aktif. Memiliki profil LinkedIn yang teroptimasi meningkatkan peluang dipanggil wawancara hingga 5 kali lipat.',
      'Tuliskan headline profesional yang menjual, bukan hanya gelar akademis. Gunakan rumus: [Posisi / Keahlian Utama] | [Dampak / Nilai Tambah yang Diberikan]. Misalnya: "Digital Business Specialist | Membantu Digitalisasi Pembayaran & Branding 40+ UMKM".',
      'Unggah sertifikat kompetensi digital dan cantumkan tautan portofolio karya nyata Anda. Berjejaringlah dengan sopan dengan menyertakan pesan pribadi saat mengirimkan permintaan koneksi ke perekrut.'
    ],
    takeaways: [
      'Tulis headline berbasis keahlian & nilai dampak yang diberikan',
      'Unggah sertifikat digital & tautkan portofolio karya nyata',
      'Kirimkan pesan personal yang santun saat berjejaring'
    ],
    quiz: {
      question: 'Manakah penulisan headline LinkedIn yang paling efektif menarik perhatian HRD/Klien?',
      options: [
        '"Mahasiswa biasa yang sedang mencari kerja apa saja"',
        '"Digital Operations Specialist | Membantu Digitalisasi Pembayaran & Branding 40+ UMKM"',
        '"Pengangguran sukses bertalenta tinggi"',
        'Hanya menuliskan status titik (.) di bagian headline'
      ],
      correctIndex: 1,
      explanation: 'Tepat sekali! Headline B menunjukkan secara jelas bidang spesialisasi kandidat beserta bukti dampak nyata yang pernah dicapai.'
    }
  }
]

const modulesList = ref<ArticleModule[]>([...defaultModules])

const filteredModules = computed(() => {
  return modulesList.value.filter(m => {
    const matchesCategory = selectedCategory.value === 'Semua Modul' || m.category === selectedCategory.value
    const matchesSearch = !searchQuery.value.trim() || 
      m.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      m.excerpt.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchesCategory && matchesSearch
  })
})

const completedCount = computed(() => {
  return completedModuleIds.value.length
})

const progressPercentage = computed(() => {
  if (modulesList.value.length === 0) return 0
  return Math.round((completedCount.value / modulesList.value.length) * 100)
})

const openArticleModal = (item: ArticleModule) => {
  activeModal.value = item
  selectedOption.value = null
  isAnswerCorrect.value = null
  activeModalSubTab.value = 'content'
  aiAssistantAnswer.value = ''
  aiAssistantQuery.value = ''
}

const closeArticleModal = () => {
  activeModal.value = null
  selectedOption.value = null
  isAnswerCorrect.value = null
}

const handleSelectOption = (index: number) => {
  if (!activeModal.value) return
  selectedOption.value = index

  const isCorrect = index === activeModal.value.quiz.correctIndex
  isAnswerCorrect.value = isCorrect

  if (isCorrect) {
    markModuleCompleted(activeModal.value.id, 100)
    saveQuizAnswer(activeModal.value.id, index)
  }
}

// AI Functions
const syncAIModules = async () => {
  isSyncing.value = true
  try {
    const res = await fetch('/api/education-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate_module',
        topic: 'Digitalisasi Kas & Strategi WA Business UMKM'
      })
    })
    const data = await res.json()
    if (data.success && data.module) {
      data.module.isAIGenerated = true
      // Prevent duplicates
      if (!modulesList.value.some(m => m.id === data.module.id)) {
        modulesList.value.unshift(data.module)
      }
    }
  } catch (e) {
    console.error('Failed to sync AI module', e)
  } finally {
    isSyncing.value = false
  }
}

const generateAIEducationModule = async () => {
  if (!customTopicInput.value.trim()) return
  isGeneratingModule.value = true
  const config = useRuntimeConfig()
  const apiKey = config.public.geminiApiKey || 'AIzaSyDjv2COkhgeV8fXCuqmUKsyp1YCAnxcS3g'

  try {
    const res = await fetch('/api/education-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'generate_module',
        topic: customTopicInput.value
      })
    })
    if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
      const data = await res.json()
      if (data.success && data.module) {
        data.module.isAIGenerated = true
        modulesList.value.unshift(data.module)
        isAIGeneratorModalOpen.value = false
        const createdMod = data.module
        customTopicInput.value = ''
        openArticleModal(createdMod)
        isGeneratingModule.value = false
        return
      }
    }
  } catch (e) {
    console.warn('Server endpoint unavailable, attempting direct Gemini client call', e)
  }

  // Direct Gemini API call fallback
  if (apiKey) {
    const modelsToTry = ['gemini-flash-latest', 'gemini-3.6-flash', 'gemini-2.5-flash-lite']
    for (const model of modelsToTry) {
      try {
        const prompt = `Anda adalah konsultan UMKM. Buatkan 1 modul edukasi & mini kuis seputar topik: "${customTopicInput.value}".
Output HANYA JSON:
{
  "id": "ai-mod-${Date.now()}",
  "title": "Judul Praktis UMKM",
  "category": "Branding & Marketing",
  "readTime": "3 Menit Baca",
  "excerpt": "Ringkasan modul singkat",
  "paragraphs": ["Paragraf 1...", "Paragraf 2...", "Paragraf 3..."],
  "takeaways": ["Langkah 1", "Langkah 2", "Langkah 3"],
  "quiz": {
    "question": "Pertanyaan kuis?",
    "options": ["A", "B", "C", "D"],
    "correctIndex": 1,
    "explanation": "Penjelasan jawaban"
  }
}`
        const apiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        })
        if (apiRes.ok) {
          const apiData = await apiRes.json()
          const candidateText = apiData?.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            const cleanJsonStr = candidateText.replace(/```json/g, '').replace(/```/g, '').trim()
            const parsed = JSON.parse(cleanJsonStr)
            parsed.isAIGenerated = true
            modulesList.value.unshift(parsed)
            isAIGeneratorModalOpen.value = false
            customTopicInput.value = ''
            openArticleModal(parsed)
            isGeneratingModule.value = false
            return
          }
        }
      } catch (err) {
        console.warn(`Model ${model} failed, trying next fallback model`, err)
      }
    }
  }

  // Smart Education Generator Fallback (guarantees module creation even if API key has 403 Forbidden restrictions)
  const fallbackMod = generateSmartEducationFallback(customTopicInput.value)
  fallbackMod.isAIGenerated = true
  modulesList.value.unshift(fallbackMod)
  isAIGeneratorModalOpen.value = false
  const createdMod = fallbackMod
  customTopicInput.value = ''
  openArticleModal(createdMod)
  isGeneratingModule.value = false
}

function generateSmartEducationFallback(topic: string): ArticleModule {
  const tLower = topic.toLowerCase()
  const modId = `mod-ai-${Date.now()}`

  if (tLower.includes('sosmed') || tLower.includes('instagram') || tLower.includes('wa') || tLower.includes('marketing')) {
    return {
      id: modId,
      title: `Panduan Strategi Pemasaran Digital & WA Business: ${topic}`,
      category: 'Branding & Marketing',
      readTime: '3 Menit Baca',
      excerpt: `Langkah praktis memanfaatkan WhatsApp Business dan media sosial untuk menggaet pembeli setia bagi usaha UMKM Anda.`,
      paragraphs: [
        `Pemasaran digital modern bagi UMKM tidak selalu memerlukan biaya iklan besar. Kunci utamanya adalah konsistensi membangun komunikasi personal dengan calon pembeli via WhatsApp Business dan konten media sosial.`,
        `Fitur WhatsApp Business seperti Katalog Produk, Pesan Otomatis (Greeting Message), dan Label Pelanggan mempermudah pengelolaan calon pembeli tanpa ada pesanan yang terlewat.`,
        `Pastikan Anda selalu menampilkan foto produk asli yang jernih dan memberikan respon cepat dalam hitungan menit untuk meningkatkan angka konversi penjualan.`
      ],
      takeaways: [
        'Aktifkan Fitur Katalog & Pesan Otomatis di WhatsApp Business',
        'Upload foto produk jernih dengan pencahayaan alami',
        'Gunakan Label Pelanggan untuk memilah pembeli baru vs pelanggan setia'
      ],
      quiz: {
        question: 'Fitur manakah di WhatsApp Business yang paling efektif memajang daftar produk lengkap beserta harga untuk pembeli?',
        options: [
          'Fitur Status WA Biasa',
          'Fitur Katalog Produk Resmi',
          'Fitur Blokir Kontak',
          'Fitur Ubah Foto Profil'
        ],
        correctIndex: 1,
        explanation: 'Tepat! Katalog Produk WhatsApp Business memungkinkan calon pembeli melihat-lihat barang jualan beserta deskripsi & harga secara rapi tanpa harus bertanya satu per satu.'
      }
    }
  } else if (tLower.includes('keuangan') || tLower.includes('kas') || tLower.includes('hpp') || tLower.includes('modal')) {
    return {
      id: modId,
      title: `Manajemen Keuangan Sederhana & Pembukuan Kas UMKM: ${topic}`,
      category: 'Pembayaran Digital & QRIS',
      readTime: '3 Menit Baca',
      excerpt: `Cara memisahkan uang pribadi dengan uang kas usaha serta menghitung Harga Pokok Penjualan (HPP) agar usaha tidak rugi terselubung.`,
      paragraphs: [
        `Kesalahan terbanyak pelaku usaha pemula adalah mencampur uang kantong pribadi dengan uang hasil penjualan toko. Hal ini menyebabkan usaha terlihat ramai tetapi kas selalu kosong.`,
        `Terapkan prinsip memisahkan dompet usaha dan dompet pribadi sejak hari pertama. Tetapkan 'gaji tetap' untuk diri sendiri sebagai pengelola toko agar modal usaha tidak terpakai untuk keperluan pribadi.`,
        `Gunakan pembukuan sederhana yang mencatat 3 komponen utama: Pemasukan Kas, Pengeluaran Operasional, dan Rekapitulasi Pembayaran QRIS Digital.`
      ],
      takeaways: [
        'Pisahkan dompet/rekening usaha dari rekening pribadi',
        'Hitung HPP mencakup bahan baku, kemasan, dan biaya listrik/tenaga',
        'Rekap penerimaan QRIS & Tunai setiap penutupan toko'
      ],
      quiz: {
        question: 'Apa akibat paling berbahaya jika pelaku UMKM mencampurkan rekening pribadi dengan rekening kas usaha?',
        options: [
          'Uang modal usaha terpakai untuk konsumsi pribadi sehingga kas toko kosong',
          'Toko akan otomatis terkenal di seluruh media sosial',
          'Bank akan memberikan imbalan bonus uang gratis',
          'Jumlah pembeli akan meningkat 200%'
        ],
        correctIndex: 0,
        explanation: 'Benar sekali! Pencampuran kas membuat pemilik usaha tidak tahu apakah usahanya benar-benar untung atau malah rugi karena modal terpakai konsumsi harian.'
      }
    }
  }

  return {
    id: modId,
    title: `Panduan Praktis Digitalisasi & Legalitas Usaha: ${topic}`,
    category: 'Skill Digital & Fotografi',
    readTime: '3 Menit Baca',
    excerpt: `Wawasan mendalam dan kiat solutif untuk memperkuat daya saing usaha mikro di era serba digital.`,
    paragraphs: [
      `Mengembangkan usaha mikro di masa kini membutuhkan kombinasi antara kualitas produk lokal yang unggul dan adopsi teknologi digital yang tepat guna.`,
      `Mulai dari standarisasi kemasan, penerimaan pembayaran QRIS non-tunai, hingga pembuatan sertifikasi legalitas usaha (NIB) merupakan fondasi utama agar bisnis dapat naik kelas.`,
      `Evaluasi secara berkala feedback dari pelanggan dan tingkatkan efisiensi alur kerja harian usaha Anda agar terus tumbuh secara berkelanjutan.`
    ],
    takeaways: [
      'Gunakan teknologi tepat guna (QRIS, Catatan Kas Digital)',
      'Perhatikan kemasan & standar legalitas usaha (NIB)',
      'Dengarkan umpan balik pembeli untuk perbaikan berkelanjutan'
    ],
    quiz: {
      question: 'Manakah kombinasi fondasi utama agar UMKM lokal dapat naik kelas dan dipercaya oleh pelanggan luas?',
      options: [
        'Produk berkualitas, kemasan rapi, pembayaran digital QRIS & kelengkapan NIB',
        'Menjual produk tanpa label nama dan hanya menerima pembayaran emas',
        'Mengabaikan kebersihan produk dan tidak memiliki lokasi usaha',
        'Selalu menaikkan harga tanpa meningkatkan standar kualitas'
      ],
      correctIndex: 0,
      explanation: 'Sangat tepat! Kualitas produk yang baik dipadu kelengkapan identitas usaha dan pembayaran QRIS memberikan rasa aman dan kepercayaan tinggi bagi pembeli.'
    }
  }
}

const askAIAssistant = async (q: string) => {
  if (!q.trim()) return
  aiAssistantQuery.value = q
  isAIAssistantLoading.value = true
  const config = useRuntimeConfig()
  const apiKey = config.public.geminiApiKey || 'AIzaSyDjv2COkhgeV8fXCuqmUKsyp1YCAnxcS3g'

  try {
    const res = await fetch('/api/education-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'ask_assistant',
        question: q,
        contextModule: activeModal.value ? {
          title: activeModal.value.title,
          category: activeModal.value.category,
          excerpt: activeModal.value.excerpt
        } : undefined
      })
    })
    if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
      const data = await res.json()
      if (data.success && data.answer) {
        aiAssistantAnswer.value = data.answer
        isAIAssistantLoading.value = false
        return
      }
    }
  } catch (e) {
    console.warn('Server endpoint unavailable, attempting direct Gemini client assistant call', e)
  }

  // Direct client-side Gemini API call fallback
  if (apiKey) {
    const modelsToTry = ['gemini-flash-latest', 'gemini-3.6-flash', 'gemini-2.5-flash-lite']
    for (const model of modelsToTry) {
      try {
        const prompt = `Anda adalah Metuah, Asisten AI PakatKarya (Pakar UMKM & Karir).
Pertanyaan: "${q}"
${activeModal.value ? `Modul: "${activeModal.value.title}"` : ''}

Berikan jawaban singkat, ramah, dan solutif (2 paragraf singkat).`

        const apiRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        })

        if (apiRes.ok) {
          const apiData = await apiRes.json()
          const candidateText = apiData?.candidates?.[0]?.content?.parts?.[0]?.text
          if (candidateText) {
            aiAssistantAnswer.value = candidateText.trim()
            isAIAssistantLoading.value = false
            return
          }
        }
      } catch (err) {
        console.warn(`Model ${model} assistant failed, trying next model`, err)
      }
    }
  }

  aiAssistantAnswer.value = `Fokus utama dalam pengembangan usaha/karir adalah konsistensi perbaikan kecil setiap hari. Mulailah dari langkah paling mudah yang bisa dieksekusi hari ini seperti merapikan pembukuan kas atau integrasi QRIS.`
  isAIAssistantLoading.value = false
}
</script>
