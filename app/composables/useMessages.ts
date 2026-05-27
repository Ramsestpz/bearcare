export interface Conversation {
  id: string
  patientId: string
  patientName: string
  lastMessage: string
  lastMessageTime: string
  initials: string
  active: boolean
  online?: boolean
}

export interface Message {
  id: string
  text: string
  time: string
  sent: boolean
}

export const useMessages = () => {
  const conversationsFetch = useFetch('/api/messages/conversations', {
    transform: (convs: any[]) =>
      convs.map((c, index) => ({
        id: c.id,
        patientId: c.patient_id,
        patientName: c.patient_name,
        lastMessage: c.last_message || '',
        lastMessageTime: c.last_message_time,
        initials: c.patient_name
          .split(' ')
          .map((s: string) => s[0])
          .join('')
          .toUpperCase()
          .slice(0, 2),
        active: index === 0,
        online: false,
      })),
  })

  const conversations = computed(() => conversationsFetch.data.value ?? [])
  const selectedConversation = ref<Conversation | null>(null)

  watch(
    conversations,
    (newVal) => {
      if (!selectedConversation.value && newVal.length > 0) {
        const first = newVal[0]
        if (first) selectedConversation.value = first
      }
    },
    { immediate: true }
  )

  const selectConversation = (conv: Conversation) => {
    conversations.value.forEach((c) => (c.active = false))
    conv.active = true
    selectedConversation.value = conv
  }

  const messagesUrl = computed(() =>
    selectedConversation.value?.id
      ? `/api/messages/${selectedConversation.value.id}`
      : '/api/messages/none'
  )

  const messagesFetch = useFetch(messagesUrl, {
    transform: (msgs: any[]) =>
      msgs.map((m) => ({
        id: m.id,
        text: m.text,
        time: new Date(m.created_at).toLocaleTimeString('es-MX', {
          hour: '2-digit',
          minute: '2-digit',
        }),
        sent: m.sender_type === 'doctor',
      })),
  })

  const messages = computed(() => messagesFetch.data.value ?? [])

  const sendMessage = async (text: string) => {
    if (!selectedConversation.value || !text.trim()) return
    try {
      await $fetch('/api/messages/send', {
        method: 'POST',
        body: {
          conversationId: selectedConversation.value.id,
          text,
        },
      })
      await messagesFetch.refresh()
    } catch (e) {
      console.error('Error al enviar mensaje', e)
    }
  }

  return {
    conversations,
    selectedConversation,
    messages,
    selectConversation,
    sendMessage,
    pending: conversationsFetch.pending,
    error: conversationsFetch.error,
  }
}