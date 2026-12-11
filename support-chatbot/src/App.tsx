import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Message = {
  id: string
  role: 'assistant' | 'user'
  text: string
}

const starterPrompts = [
  'Where is my order?',
  'Tell me about shipping',
  'What is your return policy?',
]

const products = [
  { name: 'Sunday ceramic mug', category: 'Hand-finished stoneware', price: '$28', image: '/images/ceramic-mug.svg', tag: 'Bestseller' },
  { name: 'Soft form table lamp', category: 'Warm light, every night', price: '$96', image: '/images/table-lamp.svg', tag: 'New' },
  { name: 'Market day tote', category: 'Everyday, made easy', price: '$42', image: '/images/market-tote.svg', tag: '' },
]

function App() {
  const [isChatOpen, setIsChatOpen] = useState(true)
  const [messages, setMessages] = useState<Message[]>([
    { id: 'welcome', role: 'assistant', text: 'Hi there! I’m June, here to make your day a little easier. What can I help with?' },
  ])
  const [draft, setDraft] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [bagCount, setBagCount] = useState(0)
  const messageEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading, error])

  async function sendMessage(value = draft) {
    const text = value.trim()
    if (!text || isLoading) return

    setIsLoading(true)
    setError('')
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      if (!response.ok) throw new Error('Support request failed')
      const result: { reply?: unknown } = await response.json()
      if (typeof result.reply !== 'string') throw new Error('Support response was invalid')
      setMessages((current) => [
        ...current,
        { id: crypto.randomUUID(), role: 'user', text },
        { id: crypto.randomUUID(), role: 'assistant', text: result.reply as string },
      ])
      setDraft('')
    } catch {
      setError('We couldn’t reach the help desk. Check your connection and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void sendMessage()
  }

  function choosePrompt(prompt: string) {
    setDraft(prompt)
    void sendMessage(prompt)
  }

  return (
    <div className="storefront">
      <div className="announcement">A little something extra — free shipping on orders over $75</div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Morrow House home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>Morrow <small>HOUSE</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#shop">Shop</a>
          <a href="#story">Our story</a>
          <a href="#help">Good to know</a>
        </nav>
        <button className="bag-button" type="button" aria-label={`Shopping bag, ${bagCount} items`}>
          Bag <span>{bagCount}</span>
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> A softer kind of everyday</p>
            <h1>Make room for<br /><em>good things.</em></h1>
            <p className="hero-description">Considered pieces for slower mornings, longer dinners, and all the little moments in between.</p>
            <a className="primary-link" href="#shop">Shop the collection <span aria-hidden="true">↗</span></a>
            <div className="hero-note"><span className="note-star" aria-hidden="true">✳</span> Thoughtfully made, meant to be kept</div>
          </div>
          <div className="hero-art-wrap">
            <img className="hero-art" src="/images/hero-still-life.svg" alt="A calm still life of homeware in warm natural colors" />
            <div className="art-caption"><span>01 / 03</span><span>Objects for unhurried living</span></div>
            <div className="round-note" aria-hidden="true"><span>MADE FOR<br />THE MOMENT</span><b>✳</b></div>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div><p className="eyebrow">The good stuff</p><h2>Find your everyday favorite.</h2></div>
            <a className="text-link" href="#shop">Explore all <span aria-hidden="true">↗</span></a>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className={`product-image product-image-${index + 1}`}>
                  {product.tag && <span className="product-tag">{product.tag}</span>}
                  <img src={product.image} alt={product.name} />
                  <button className="quick-add" type="button" onClick={() => setBagCount((count) => count + 1)} aria-label={`Add ${product.name} to bag`}>+</button>
                </div>
                <div className="product-details"><div><h3>{product.name}</h3><p>{product.category}</p></div><span>{product.price}</span></div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-strip" id="story">
          <span className="story-symbol" aria-hidden="true">✳</span>
          <p>Less rush. More ritual. A home that feels a little more like you.</p>
          <a href="#help">A note from us <span aria-hidden="true">↗</span></a>
        </section>

        <section className="help-strip" id="help">
          <div><p className="eyebrow">We’re here for you</p><h2>Good things start with a conversation.</h2></div>
          <button className="help-button" type="button" onClick={() => setIsChatOpen(true)}>Ask us anything <span aria-hidden="true">↗</span></button>
        </section>
      </main>

      <footer className="site-footer"><a className="wordmark" href="#home">Morrow <small>HOUSE</small></a><span>Made for the moments that make a home.</span><span>© 2026 Morrow House</span></footer>

      {isChatOpen ? (
        <aside className="chat-panel" aria-label="Morrow House customer support">
          <div className="chat-header">
            <div className="agent-avatar" aria-hidden="true">J</div>
            <div className="agent-info"><strong>June <span className="online-dot" /></strong><span> Morrow House help desk</span></div>
            <button className="chat-close" type="button" onClick={() => setIsChatOpen(false)} aria-label="Minimize chat">−</button>
          </div>
          <div className="chat-body">
            <div className="chat-day-label"><span /> TODAY <span /></div>
            <div className="message-list" role="log" aria-label="Chat messages" aria-live="polite" aria-relevant="additions text" aria-busy={isLoading}>
              {messages.map((message) => (
                <div className={`message-row ${message.role}`} key={message.id}>
                  {message.role === 'assistant' && <span className="message-avatar" aria-hidden="true">J</span>}
                  <p className="message-bubble">{message.text}</p>
                </div>
              ))}
              {isLoading && <div className="message-row assistant"><span className="message-avatar" aria-hidden="true">J</span><p className="message-bubble typing-message"><span /> <span /> <span /><em>Finding a helpful answer…</em></p></div>}
              {error && <div className="chat-error" role="alert"><span>{error}</span><button type="button" onClick={() => void sendMessage()}>Try again</button></div>}
              <div ref={messageEndRef} />
            </div>
            {messages.length === 1 && !isLoading && (
              <div className="prompt-list" aria-label="Suggested questions">
                <span className="prompt-label">A few things I can help with</span>
                {starterPrompts.map((prompt) => <button type="button" key={prompt} onClick={() => choosePrompt(prompt)}>{prompt}<span aria-hidden="true">↗</span></button>)}
              </div>
            )}
          </div>
          <form className="chat-composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="chat-message">Your message</label>
            <input id="chat-message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a message…" maxLength={1000} disabled={isLoading} />
            <button className="send-button" type="submit" aria-label="Send message" disabled={!draft.trim() || isLoading}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12 20 4l-5.5 16-2.8-6.7L4 12Z" /><path d="m11.7 13.3 4.1-4.1" /></svg>
            </button>
          </form>
          <div className="chat-footnote">A friendly demo · no personal order details are accessed</div>
        </aside>
      ) : (
        <button className="chat-launcher" type="button" onClick={() => setIsChatOpen(true)} aria-label="Open customer support chat">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.4-.8L4 20l1.6-4.1a7.5 7.5 0 1 1 14.4-4.4Z" /><path d="M8.5 11.5h.01m3.49 0h.01m3.49 0h.01" /></svg>
          <span>Chat with us</span>
        </button>
      )}
    </div>
  )
}

export default App
