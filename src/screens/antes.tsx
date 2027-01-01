import { IconMessageCircle, IconPlus, IconSend } from '@tabler/icons-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Badge, Button, Card } from '../components'

type Message = {
  from: 'user' | 'assistant'
  text: string
  status?: string
}

// Conversación de ejemplo: la pantalla no está conectada a un asistente real
const exampleMessages: Message[] = [
  { from: 'user', text: '¿Qué hay sin gluten?' },
  {
    from: 'assistant',
    text: 'Tienes patatas bravas, ensalada de la huerta y brocheta de pollo.',
  },
  { from: 'user', text: '¿Cómo va mi pedido?' },
  {
    from: 'assistant',
    text: 'Ya puedes recogerlo en la caseta 4.',
    status: 'Listo',
  },
]

const suggestions = [
  '¿Qué me recomiendas?',
  '¿Qué hay sin gluten?',
  '¿Cómo va mi pedido?',
]

export default function Antes() {
  const [messages, setMessages] = useState(exampleMessages)
  const [text, setText] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  function send(value: string) {
    const question = value.trim()
    if (!question) return
    setMessages((previous) => [
      ...previous,
      { from: 'user', text: question },
      {
        from: 'assistant',
        text: 'Esta es una respuesta de ejemplo. El asistente todavía no está conectado.',
      },
    ])
    setText('')
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    send(text)
  }

  return (
    <main className="mx-auto flex h-full max-w-2xl flex-col">
      <header className="flex items-center justify-between gap-3 px-4 py-3">
        <h1 className="text-xl font-semibold">Asistente</h1>
        {messages.length > 0 && (
          <Button
            variant="ghost"
            iconLeft={IconPlus}
            onClick={() => setMessages([])}
          >
            Nueva conversación
          </Button>
        )}
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="flex min-h-full flex-col items-center justify-center gap-4 text-center">
            <IconMessageCircle
              size={48}
              stroke={1.5}
              aria-hidden
              className="text-blue-700"
            />
            <div>
              <h2 className="text-lg font-semibold">¿En qué te ayudo?</h2>
              <p className="mt-1 text-stone-600">
                Pregúntame por la carta o por tu pedido.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions.map((suggestion) => (
                <Button
                  key={suggestion}
                  variant="outline"
                  onClick={() => send(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}
        <div
          role="log"
          aria-label="Historial de mensajes"
          className="flex flex-col gap-4"
        >
          {messages.map((message, index) => {
            const isUser = message.from === 'user'
            return (
              <div
                key={index}
                className={`max-w-4/5 ${isUser ? 'self-end' : 'self-start'}`}
              >
                <p
                  className={`mb-1 text-sm text-stone-600 ${isUser ? 'text-right' : ''}`}
                >
                  {isUser ? 'Tú' : 'Asistente'}
                </p>
                <Card padding="sm" variant={isUser ? 'elevated' : 'outline'}>
                  {message.status && (
                    <Badge color="green" size="sm" className="mb-2">
                      {message.status}
                    </Badge>
                  )}
                  <p className="wrap-anywhere">{message.text}</p>
                </Card>
              </div>
            )
          })}
        </div>
        <div ref={endRef} className="scroll-mb-4" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex shrink-0 gap-2 border-t border-stone-200 p-4"
      >
        <label htmlFor="mensaje" className="sr-only">
          Escribe tu mensaje
        </label>
        <input
          id="mensaje"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Escribe tu mensaje"
          autoComplete="off"
          className="h-12 min-w-0 flex-1 rounded-full border border-stone-500 px-4 placeholder:text-stone-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        />
        <Button type="submit" size="lg" iconLeft={IconSend} disabled={!text.trim()}>
          Enviar
        </Button>
      </form>
    </main>
  )
}
