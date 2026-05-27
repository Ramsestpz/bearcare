<template>
  <div class="mx-auto max-w-6xl">
    <PageHeader
      title="Mensajes Médicos"
      description="Comunicación segura directa con tus pacientes."
    />

    <div
      class="flex h-[calc(100vh-220px)] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
    >
      <div class="flex w-80 flex-col border-r border-gray-100 bg-zinc-50/50">
        <div class="p-4">
          <input
            type="text"
            placeholder="Buscar conversación..."
            class="focus:ring-bearcare-cyan w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:ring-2 focus:outline-none"
          />
        </div>
        <div class="flex-1 divide-y divide-gray-50 overflow-y-auto">
          <ConversationItem
            v-for="conv in conversations"
            :key="conv.id"
            :name="conv.name"
            :initials="conv.initials"
            :last-message="conv.lastMessage"
            :active="conv.active"
            :online="conv.online"
            @click="selectConversation(conv)"
          />
        </div>
      </div>

      <div class="flex flex-1 flex-col bg-white">
        <div class="flex items-center gap-3 border-b border-gray-100 p-4">
          <div
            class="bg-bearcare-navy flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
          >
            {{ selectedConversation?.initials }}
          </div>
          <div>
            <h3 class="text-bearcare-navy text-sm font-bold">{{ selectedConversation?.name }}</h3>
            <span class="flex items-center gap-1 text-xs font-medium text-green-500">
              &bull; En línea
            </span>
          </div>
        </div>

        <div class="flex-1 space-y-4 overflow-y-auto bg-zinc-50/30 p-6">
          <ChatBubble
            v-for="msg in messages"
            :key="msg.id"
            :text="msg.text"
            :time="msg.time"
            :sent="msg.sent"
          />
        </div>

        <div class="flex gap-3 border-t border-gray-100 bg-white p-4">
          <input
            type="text"
            placeholder="Escribe un mensaje seguro..."
            class="focus:ring-bearcare-cyan flex-1 rounded-xl border border-gray-200 bg-zinc-50 px-4 py-3 text-sm focus:ring-2 focus:outline-none"
          />
          <button
            class="bg-bearcare-cyan text-bearcare-navy hover:bg-opacity-90 rounded-xl px-5 py-2 font-bold shadow-sm transition-colors"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' });

const { conversations, selectedConversation, messages, selectConversation } = useMessages();
</script>
