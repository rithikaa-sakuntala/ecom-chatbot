export function getSupportReply(message) {
  const normalized = message.toLowerCase()

  if (/\b(return|exchange|refund)\b/.test(normalized)) {
    return 'Our demo return policy gives you 30 days to return unused items in their original packaging. This is sample store information—update it with your real policy before launch.'
  }

  if (/\b(order|tracking|track|delivery status)\b/.test(normalized)) {
    return 'I can’t access personal order details in this demo. Check the order confirmation email for tracking, or contact the store team with your order number.'
  }

  if (/\b(ship|shipping|delivery|arrive)\b/.test(normalized)) {
    return 'For this demo, orders ship in 1–2 business days and delivery usually takes 3–5 business days. Add your store’s actual shipping times before launch.'
  }

  return 'I’m happy to help with shipping, returns, or order questions. For anything else, please reach out to the store team and they’ll take it from here.'
}
